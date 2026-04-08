from django.contrib import admin

from .models import Campaign, CampaignApplication


@admin.register(Campaign)
class CampaignAdmin(admin.ModelAdmin):
    list_display = ("title", "brand", "budget", "start_date", "end_date", "created_at")
    search_fields = ("title", "brand__name", "brand__user__username")
    list_filter = ("start_date", "end_date", "created_at")
    filter_horizontal = ("influencers",)


@admin.register(CampaignApplication)
class CampaignApplicationAdmin(admin.ModelAdmin):
    list_display = ("campaign", "influencer", "status", "created_at", "updated_at")
    list_filter = ("status", "created_at")
    search_fields = ("campaign__title", "influencer__user__username")
