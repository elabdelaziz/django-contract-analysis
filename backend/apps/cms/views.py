from rest_framework import generics
from .models import HelpIndexPage, HelpDetailPage
from .serializers import HelpIndexSerializer, HelpDetailSerializer

class HelpIndexView(generics.ListAPIView):
    serializer_class = HelpIndexSerializer
    queryset = HelpIndexPage.objects.live()

class HelpDetailView(generics.RetrieveAPIView):
    serializer_class = HelpDetailSerializer
    queryset = HelpDetailPage.objects.live()
    lookup_field = 'slug'