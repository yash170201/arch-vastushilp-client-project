
from rest_framework import serializers
from .models import Project, ProjectImage

class ProjectImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProjectImage
        fields = [
            'id',
            'image',
            'caption',
            'display_order',
        ]

class ProjectSerializer(serializers.ModelSerializer):

    images = ProjectImageSerializer(many=True, read_only=True)

    # Human-readable category name, e.g. "Interior Design" for "interior".
    # `category` keeps the code, which the ?category= filter expects.
    category_label = serializers.CharField(
        source='get_category_display',
        read_only=True
    )

    class Meta:
        model = Project
        fields = [
            'id',
            'title',
            'slug',
            'category',
            'category_label',
            'location',
            'completion_year',
            'description',
            'featured',
            'images',
            'created_at',
        ]