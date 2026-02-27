from django.urls import path
from .views import HelpIndexView, HelpDetailView

urlpatterns = [
    path('help/', HelpIndexView.as_view(), name='help_index'),
    path('help/<slug:slug>/', HelpDetailView.as_view(), name='help_detail'),
]