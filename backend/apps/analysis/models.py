import uuid
from django.db import models
from pgvector.django import VectorField
from apps.documents.models import Document

class RiskAnalysis(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.OneToOneField(Document, on_delete=models.CASCADE, related_name='analysis')
    overall_risk_score = models.FloatField() # 0-100
    summary = models.TextField()
    model_used = models.CharField(max_length=255)
    processing_time = models.FloatField() # seconds
    created_at = models.DateTimeField(auto_now_add=True)

class RiskItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    analysis = models.ForeignKey(RiskAnalysis, on_delete=models.CASCADE, related_name='items')
    category = models.CharField(max_length=255)
    
    SEVERITY_CHOICES = (
        ('high', 'High'),
        ('medium', 'Medium'),
        ('low', 'Low'),
    )
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES)
    description = models.TextField()
    page_number = models.IntegerField()
    chunk_text = models.TextField()

class DocumentChunk(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.ForeignKey(Document, on_delete=models.CASCADE, related_name='chunks')
    chunk_index = models.IntegerField()
    chunk_text = models.TextField()
    embedding = VectorField(dimensions=384)
    created_at = models.DateTimeField(auto_now_add=True)