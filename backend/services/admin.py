
from django.contrib import admin
from .models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'active',
        'display_order',
        'created_at',
    )

    list_filter = (
        'active',
    )

    search_fields = (
        'title',
        'description',
    )

    list_editable = (
        'active',
        'display_order',
    )

    ordering = (
        'display_order',
        '-created_at',
    )
