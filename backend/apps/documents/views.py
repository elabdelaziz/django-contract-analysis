from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Document
from .serializers import DocumentSerializer, DocumentUploadSerializer
from apps.analysis.tasks import process_document

class DocumentViewSet(viewsets.ModelViewSet):
    parser_classes = (MultiPartParser, FormParser)

    def get_queryset(self):
        return Document.objects.filter(user=self.request.user).order_by('-uploaded_at')

    def get_serializer_class(self):
        if self.action == 'create':
            return DocumentUploadSerializer
        return DocumentSerializer

    def perform_create(self, serializer):
        file_obj = self.request.data.get('file')
        filename = file_obj.name if file_obj else 'untitled.pdf'
        doc = serializer.save(user=self.request.user, filename=filename)
        # Trigger celery task
        process_document.delay(str(doc.id))

    @action(detail=True, methods=['get'])
    def status(self, request, pk=None):
        document = self.get_object()
        return Response({'status': document.status})