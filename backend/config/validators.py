"""Upload validation and safe file naming for images added in the admin."""

import os
import uuid

from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator

MAX_IMAGE_SIZE_MB = 8

validate_image_extension = FileExtensionValidator(
    allowed_extensions=['jpg', 'jpeg', 'png', 'webp']
)


def validate_image_size(image):
    if image.size > MAX_IMAGE_SIZE_MB * 1024 * 1024:
        raise ValidationError(
            f'Image is too large. Maximum size is {MAX_IMAGE_SIZE_MB} MB.'
        )


def _random_name(folder, filename):
    """Store uploads under a random name so user-supplied file names (spaces,
    odd characters, path tricks) never reach the file system."""
    extension = os.path.splitext(filename)[1].lower()
    return f'{folder}/{uuid.uuid4().hex}{extension}'


def projects_upload_to(instance, filename):
    return _random_name('projects', filename)


def services_upload_to(instance, filename):
    return _random_name('services', filename)
