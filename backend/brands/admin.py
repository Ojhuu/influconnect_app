from django.contrib import admin

from .models import BrandProfile


@admin.register(BrandProfile)
class BrandProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "user", "industry", "created_at")
    search_fields = ("name", "user__username", "industry")
    list_filter = ("industry", "created_at")
