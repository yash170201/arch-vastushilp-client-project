
from django.db import models

from config.validators import (
    services_upload_to,
    validate_image_extension,
    validate_image_size,
)


class Service(models.Model):

    title = models.CharField(max_length=200)

    description = models.TextField()

    image = models.ImageField(
        upload_to=services_upload_to,
        validators=[validate_image_extension, validate_image_size],
        blank=True,
        null=True
    )

    active = models.BooleanField(default=True)

    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
