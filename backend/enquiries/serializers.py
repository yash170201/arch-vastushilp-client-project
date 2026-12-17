import re

from rest_framework import serializers

from .models import Enquiry

PHONE_PATTERN = re.compile(r'^[0-9+\s-]{10,16}$')
CONTROL_CHARS = re.compile(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]')

MAX_MESSAGE_LENGTH = 2000


def clean_text(value):
    """Trim whitespace and drop control characters."""
    return CONTROL_CHARS.sub('', value).strip()


class EnquirySerializer(serializers.ModelSerializer):

    # Honeypot: hidden on the real form, so only bots fill it in.
    website = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        max_length=200,
    )

    class Meta:
        model = Enquiry

        fields = [
            'id',
            'name',
            'email',
            'phone',
            'service',
            'message',
            'website',
            'status',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'status',
            'created_at',
        ]

        # The website form treats email as optional; phone is the main contact.
        extra_kwargs = {
            'email': {'required': False, 'allow_blank': True},
        }

    def validate_name(self, value):
        value = clean_text(value)

        if not value:
            raise serializers.ValidationError('Name cannot be empty.')

        return value

    def validate_phone(self, value):
        value = clean_text(value)

        if not PHONE_PATTERN.match(value):
            raise serializers.ValidationError(
                'Please enter a valid phone number.'
            )

        return value

    def validate_service(self, value):
        value = clean_text(value)

        if not value:
            raise serializers.ValidationError('Please choose a service.')

        return value

    def validate_message(self, value):
        value = clean_text(value)

        if len(value) < 10:
            raise serializers.ValidationError(
                'Please share a few details about your project.'
            )

        if len(value) > MAX_MESSAGE_LENGTH:
            raise serializers.ValidationError(
                f'Message is too long (maximum {MAX_MESSAGE_LENGTH} characters).'
            )

        return value

    def validate(self, attrs):
        if attrs.pop('website', ''):
            # Deliberately vague: do not tell bots what tripped the check.
            raise serializers.ValidationError('Invalid request.')

        return attrs
