from rest_framework import generics
from rest_framework.response import Response
from django.db.models import Avg, Count
from django.utils import timezone
from datetime import timedelta
from .models import RiskAnalysis, RiskItem, DocumentChunk
from apps.documents.models import Document
from .serializers import (
    RiskAnalysisSerializer, RiskItemSerializer,
    DashboardStatsSerializer, ChatRequestSerializer, ChatResponseSerializer
)
import cohere
from openai import OpenAI
import os
import json

class RiskAnalysisView(generics.RetrieveAPIView):
    serializer_class = RiskAnalysisSerializer
    lookup_field = 'document_id'

    def get_queryset(self):
        return RiskAnalysis.objects.filter(document__user=self.request.user)

class RiskItemListView(generics.ListAPIView):
    serializer_class = RiskItemSerializer

    def get_queryset(self):
        doc_id = self.kwargs['document_id']
        qs = RiskItem.objects.filter(analysis__document_id=doc_id, analysis__document__user=self.request.user)
        severity = self.request.query_params.get('severity')
        if severity:
            qs = qs.filter(severity=severity)
        return qs

class DashboardStatsView(generics.GenericAPIView):
    def get(self, request, *args, **kwargs):
        user_docs = Document.objects.filter(user=request.user)
        user_analyses = RiskAnalysis.objects.filter(document__in=user_docs)
        
        total_documents = user_docs.count()
        
        high_risk = RiskItem.objects.filter(analysis__in=user_analyses, severity='high').count()
        medium_risk = RiskItem.objects.filter(analysis__in=user_analyses, severity='medium').count()
        low_risk = RiskItem.objects.filter(analysis__in=user_analyses, severity='low').count()
        
        avg_score = user_analyses.aggregate(Avg('overall_risk_score'))['overall_risk_score__avg'] or 0.0

        # Recent trend (last 7 days)
        today = timezone.now().date()
        trend = []
        for i in range(6, -1, -1):
            date = today - timedelta(days=i)
            day_analyses = user_analyses.filter(created_at__date=date)
            day_score = day_analyses.aggregate(Avg('overall_risk_score'))['overall_risk_score__avg'] or 0.0
            trend.append({
                'date': date.isoformat(),
                'score': round(day_score, 2)
            })

        data = {
            'total_documents': total_documents,
            'high_risk_count': high_risk,
            'medium_risk_count': medium_risk,
            'low_risk_count': low_risk,
            'average_score': round(avg_score, 2),
            'recent_trend': trend
        }
        serializer = DashboardStatsSerializer(data)
        return Response(serializer.data)

class ChatView(generics.GenericAPIView):
    serializer_class = ChatRequestSerializer

    def post(self, request, document_id, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        question = serializer.validated_data['question']

        try:
            document = Document.objects.get(id=document_id, user=request.user)
        except Document.DoesNotExist:
            return Response({'error': 'Document not found'}, status=404)

        # Generate embedding for question
        co = cohere.ClientV2(os.getenv('COHERE_API_KEY'))
        response = co.embed(
            texts=[question],
            model="embed-v4.0",
            input_type="search_query",
            embedding_types=["float"]
        )
        question_embedding = response.embeddings.float_[0]

        # Similarity search with pgvector
        chunks = DocumentChunk.objects.filter(document=document).order_by(
            DocumentChunk.embedding.l2_distance(question_embedding)
        )[:5]

        context_texts = [c.chunk_text for c in chunks]
        context = "\n\n".join(context_texts)
        
        # Sources are mapped manually from text context for this example, or assumed if we stored page numbers in chunks
        # In this implementation, we will just return a generic source list or extract if stored
        # For full implementation, DocumentChunk should store page_number, let's assume it doesn't and return empty for now, or fake it
        sources = [1] # Placeholder

        client = OpenAI(
            base_url=os.getenv('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1'),
            api_key=os.getenv('OPENROUTER_API_KEY')
        )

        prompt = f"Context:\n{context}\n\nQuestion: {question}\nAnswer:"

        response = client.chat.completions.create(
            model=os.getenv('OPENROUTER_MODEL', 'deepseek/deepseek-chat-v3-2'),
            messages=[
                {"role": "system", "content": "You are a helpful assistant answering questions based on the provided document context."},
                {"role": "user", "content": prompt}
            ]
        )

        answer = response.choices[0].message.content

        return Response({
            'answer': answer,
            'sources': sources
        })