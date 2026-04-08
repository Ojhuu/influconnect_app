from rest_framework import viewsets
from .models import InfluencerProfile
from .serializers import InfluencerSerializer


class InfluencerViewSet(viewsets.ModelViewSet):
    queryset = InfluencerProfile.objects.all().order_by("-created_at")
    serializer_class = InfluencerSerializer