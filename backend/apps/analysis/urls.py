from django.urls import path
from .views import RiskAnalysisView, RiskItemListView, DashboardStatsView, ChatView

urlpatterns = [
    path('dashboard/stats/', DashboardStatsView.as_view(), name='dashboard_stats'),
    path('<uuid:document_id>/', RiskAnalysisView.as_view(), name='analysis_detail'),
    path('<uuid:document_id>/items/', RiskItemListView.as_view(), name='analysis_items'),
    path('<uuid:document_id>/chat/', ChatView.as_view(), name='analysis_chat'),
]