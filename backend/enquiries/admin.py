
from django.contrib import admin
from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'email',
        'phone',
        'service',
        'status',
        'created_at',
    )

    list_filter = (
        'status',
        'created_at',
    )

    search_fields = (
        'name',
        'email',
        'phone',
        'service',
    )

    list_editable = (
        'status',
    )

    ordering = (
        '-created_at',
    )

    readonly_fields = (
        'created_at',
    )
