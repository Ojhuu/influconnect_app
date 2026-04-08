from django.contrib import admin

from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("campaign", "influencer", "reviewer", "rating", "created_at")
    list_filter = ("rating", "created_at")
    search_fields = (
        "campaign__title",
        "influencer__user__username",
        "reviewer__username",
        "comment",
    )
