
from rest_framework import generics
from .models import Project
from .serializers import ProjectSerializer

class ProjectListAPIView(generics.ListAPIView):

    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.filter(
            published=True
        ).order_by('-created_at')

        category = self.request.query_params.get('category')

        if category:
            queryset = queryset.filter(category=category)

        featured = self.request.query_params.get('featured')

        if featured == 'true':
            queryset = queryset.filter(featured=True)

        return queryset

class ProjectDetailAPIView(generics.RetrieveAPIView):

    queryset = Project.objects.filter(published=True)

    serializer_class = ProjectSerializer

    lookup_field = 'slug'