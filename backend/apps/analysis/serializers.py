from rest_framework import serializers
from .models import RiskAnalysis, RiskItem

class RiskItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = RiskItem
        fields = '__all__'

class RiskAnalysisSerializer(serializers.ModelSerializer):
    items = RiskItemSerializer(many=True, read_only=True)

    class Meta:
        model = RiskAnalysis
        fields = '__all__'

class DashboardStatsSerializer(serializers.Serializer):
    total_documents = serializers.IntegerField()
    high_risk_count = serializers.IntegerField()
    medium_risk_count = serializers.IntegerField()
    low_risk_count = serializers.IntegerField()
    average_score = serializers.FloatField()
    recent_trend = serializers.ListField(
        child=serializers.DictField()
    )

class ChatRequestSerializer(serializers.Serializer):
    question = serializers.CharField(required=True)

class ChatResponseSerializer(serializers.Serializer):
    answer = serializers.CharField()
    sources = serializers.ListField(
        child=serializers.IntegerField()
    )