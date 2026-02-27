import os
import time
import json
import fitz # PyMuPDF
from celery import shared_task
import cohere
from openai import OpenAI

from apps.documents.models import Document
from .models import RiskAnalysis, RiskItem, DocumentChunk

def chunk_text(text, chunk_size=500, overlap=50):
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i:i+chunk_size])
        chunks.append(chunk)
        i += chunk_size - overlap
    return chunks

@shared_task(bind=True, max_retries=3)
def process_document(self, document_id):
    start_time = time.time()
    try:
        document = Document.objects.get(id=document_id)
        document.status = 'processing'
        document.save()

        # Read file
        if hasattr(document.file, 'path'):
            # Local dev
            doc_stream = open(document.file.path, 'rb').read()
        else:
            # S3 or remote
            doc_stream = document.file.read()

        pdf_doc = fitz.open(stream=doc_stream, filetype='pdf')
        
        full_text = ""
        page_texts = []
        for page_num in range(len(pdf_doc)):
            page = pdf_doc.load_page(page_num)
            text = page.get_text()
            full_text += text + "\n"
            page_texts.append({'page': page_num + 1, 'text': text})

        chunks = chunk_text(full_text)
        
        co = cohere.ClientV2(os.getenv('COHERE_API_KEY'))
        response = co.embed(
            texts=chunks,
            model="embed-v4.0",
            input_type="search_document",
            embedding_types=["float"]
        )
        embeddings = response.embeddings.float_

        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
            DocumentChunk.objects.create(
                document=document,
                chunk_index=i,
                chunk_text=chunk,
                embedding=embedding.tolist()
            )

        client = OpenAI(
            base_url=os.getenv('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1'),
            api_key=os.getenv('OPENROUTER_API_KEY')
        )

        prompt = f"""
        Analyze the following text for risks. Return a JSON object exactly with these fields:
        - "score": A float between 0 and 100 representing overall risk.
        - "summary": A string summarizing the risks.
        - "items": An array of objects, each having:
          - "category": string
          - "severity": "high", "medium", or "low"
          - "description": string
          - "page_number": integer
        
        Text to analyze:
        {full_text[:10000]} # Truncated for token limits in this generic example
        """

        response = client.chat.completions.create(
            model=os.getenv('OPENROUTER_MODEL', 'deepseek/deepseek-chat-v3-2'),
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": "You are a precise risk analysis tool that outputs valid JSON."},
                {"role": "user", "content": prompt}
            ]
        )

        content = response.choices[0].message.content
        result_json = json.loads(content)

        processing_time = time.time() - start_time

        analysis = RiskAnalysis.objects.create(
            document=document,
            overall_risk_score=result_json.get('score', 0),
            summary=result_json.get('summary', ''),
            model_used=os.getenv('OPENROUTER_MODEL', 'deepseek/deepseek-chat-v3-2'),
            processing_time=processing_time
        )

        for item in result_json.get('items', []):
            RiskItem.objects.create(
                analysis=analysis,
                category=item.get('category', 'General'),
                severity=item.get('severity', 'low').lower(),
                description=item.get('description', ''),
                page_number=item.get('page_number', 1),
                chunk_text='' # Simplification
            )

        document.status = 'done'
        document.save()

    except Exception as exc:
        document.status = 'failed'
        document.save()
        raise self.retry(exc=exc, countdown=60)