from django.contrib import admin

from .models import InfluencerProfile


@admin.register(InfluencerProfile)
class InfluencerProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "niche", "created_at")
    search_fields = ("user__username", "user__email", "niche")
    list_filter = ("niche", "created_at")
