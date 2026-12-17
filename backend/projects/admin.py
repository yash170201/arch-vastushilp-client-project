
from django.contrib import admin
from .models import Project, ProjectImage


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1
    fields = ('image', 'caption', 'display_order')
    ordering = ('display_order',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'category',
        'location',
        'completion_year',
        'featured',
        'published',
        'created_at',
    )

    list_filter = (
        'category',
        'featured',
        'published',
    )

    search_fields = (
        'title',
        'location',
        'description',
    )

    prepopulated_fields = {
        'slug': ('title',)
    }

    ordering = ('-created_at',)

    inlines = [ProjectImageInline]
