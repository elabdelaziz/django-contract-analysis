from django.contrib import admin
from django.urls import path, include
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from wagtail.admin import urls as wagtailadmin_urls
from wagtail import urls as wagtail_urls
from wagtail.documents import urls as wagtaildocs_urls

@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    return Response({'status': 'ok'})

urlpatterns = [
    path('django-admin/', admin.site.urls),
    
    # API URLs
    path('api/v1/health/', health_check, name='health_check'),
    path('api/v1/auth/', include('apps.users.urls')),
    path('api/v1/documents/', include('apps.documents.urls')),
    path('api/v1/analysis/', include('apps.analysis.urls')),
    path('api/v1/cms/', include('apps.cms.urls')),

    # Wagtail URLs
    path('cms/', include(wagtailadmin_urls)),
    path('documents/', include(wagtaildocs_urls)),
    
    # Optional: Wagtail standard pages (if you want wagtail to serve frontend pages too, we won't really use this since React is frontend)
    path('pages/', include(wagtail_urls)),
]
