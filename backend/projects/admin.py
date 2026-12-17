from django.contrib import admin
from django.utils.html import format_html

from .models import Project, ProjectImage

admin.site.site_header = "Vastushilp Design Space"
admin.site.site_title = "Vastushilp Admin"
admin.site.index_title = "Manage your website"


def _thumb(image, css="photo-thumb"):
    if not image:
        return "—"
    try:
        return format_html('<img class="{}" src="{}" alt="">', css, image.url)
    except ValueError:
        return "—"


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 3
    fields = ("preview", "image", "caption", "display_order")
    readonly_fields = ("preview",)
    ordering = ("display_order", "id")
    verbose_name = "photo"
    verbose_name_plural = "Photos (the photo with the lowest order number is the cover)"

    @admin.display(description="Preview")
    def preview(self, obj):
        return _thumb(obj.image) if obj and obj.pk else "Save to see preview"


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "cover",
        "title",
        "category",
        "location",
        "completion_year",
        "photo_count",
        "featured",
        "published",
    )
    list_display_links = ("cover", "title")
    list_editable = ("featured", "published")
    list_filter = ("category", "featured", "published")
    search_fields = ("title", "location", "description")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("-created_at",)
    inlines = [ProjectImageInline]
    save_on_top = True
    list_per_page = 25
    actions = ["make_featured", "remove_featured", "publish", "unpublish"]

    fieldsets = (
        ("1. Project details", {
            "description": "Name, type and place of the project. Shown on the website.",
            "fields": ("title", "slug", "category", "location", "completion_year"),
        }),
        ("2. Story", {
            "description": "A short paragraph about the project: the brief, the design idea, the result.",
            "fields": ("description",),
        }),
        ("3. Visibility", {
            "description": (
                "Published = visible on the website. "
                "Featured = also shown in the Home page carousel."
            ),
            "fields": ("published", "featured"),
        }),
    )

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related("images")

    @admin.display(description="Cover")
    def cover(self, obj):
        images = sorted(obj.images.all(), key=lambda i: (i.display_order, i.id))
        return _thumb(images[0].image, "photo-thumb-sm") if images else "No photo"

    @admin.display(description="Photos")
    def photo_count(self, obj):
        return len(obj.images.all())

    @admin.action(description="Show on Home page (featured)")
    def make_featured(self, request, queryset):
        queryset.update(featured=True)

    @admin.action(description="Remove from Home page")
    def remove_featured(self, request, queryset):
        queryset.update(featured=False)

    @admin.action(description="Publish on website")
    def publish(self, request, queryset):
        queryset.update(published=True)

    @admin.action(description="Hide from website")
    def unpublish(self, request, queryset):
        queryset.update(published=False)
