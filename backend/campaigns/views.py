from rest_framework import viewsets

from .models import Campaign, CampaignApplication
from .serializers import CampaignSerializer, CampaignApplicationSerializer


class CampaignViewSet(viewsets.ModelViewSet):
    queryset = Campaign.objects.all().order_by("-created_at")
    serializer_class = CampaignSerializer


class CampaignApplicationViewSet(viewsets.ModelViewSet):
    queryset = CampaignApplication.objects.all().order_by("-created_at")
    serializer_class = CampaignApplicationSerializer