from django.db import models
from django.utils.text import slugify

from config.validators import (
    projects_upload_to,
    validate_image_extension,
    validate_image_size,
)


class Project(models.Model):

    CATEGORY_CHOICES = [
        ('residential', 'Residential'),
        ('commercial', 'Commercial'),
        ('interior', 'Interior Design'),
        ('institutional', 'Institutional'),
        ('hospitality', 'Hospitality'),
        ('landscape', 'Landscape'),
        ('other', 'Other'),
    ]

    title = models.CharField(max_length=200)

    slug = models.SlugField(
        unique=True,
        blank=True
    )

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES
    )

    location = models.CharField(max_length=200)

    completion_year = models.PositiveIntegerField(
        null=True,
        blank=True
    )

    description = models.TextField()

    featured = models.BooleanField(default=False)

    published = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            self.slug = base_slug

            counter = 1
            while Project.objects.filter(
                slug=self.slug
            ).exclude(pk=self.pk).exists():
                self.slug = f"{base_slug}-{counter}"
                counter += 1

        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ProjectImage(models.Model):

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name='images'
    )

    image = models.ImageField(
        upload_to=projects_upload_to,
        validators=[validate_image_extension, validate_image_size],
    )

    caption = models.CharField(
        max_length=200,
        blank=True
    )

    display_order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.project.title} - Image"
