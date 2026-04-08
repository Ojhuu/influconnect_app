from rest_framework import serializers

from .models import Campaign, CampaignApplication


class CampaignSerializer(serializers.ModelSerializer):
    class Meta:
        model = Campaign
        fields = "__all__"


class CampaignApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampaignApplication
        fields = "__all__"
