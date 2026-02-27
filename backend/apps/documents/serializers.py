from rest_framework import serializers
from .models import Document
import os

class DocumentSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = Document
        fields = ('id', 'filename', 'status', 'uploaded_at', 'file_url')
        read_only_fields = ('id', 'filename', 'status', 'uploaded_at', 'file_url')

    def get_file_url(self, obj):
        if obj.file:
            return obj.file.url
        return None

class DocumentUploadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = ('file',)

    def validate_file(self, value):
        if not value.name.lower().endswith('.pdf'):
            raise serializers.ValidationError('Only PDF files are allowed.')
        
        # 20MB limit
        if value.size > 20 * 1024 * 1024:
            raise serializers.ValidationError('File size cannot exceed 20MB.')
            
        return value
