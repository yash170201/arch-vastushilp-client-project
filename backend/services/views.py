from rest_framework import generics
from .models import Service
from .serializers import ServiceSerializer

class ServiceListAPIView(generics.ListAPIView):

    queryset = Service.objects.filter(
        active=True
    ).order_by('display_order')

    serializer_class = ServiceSerializer