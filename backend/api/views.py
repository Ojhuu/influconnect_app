from rest_framework import viewsets

from .models import Influencer, Brand
from .serializers import InfluencerSerializer, BrandSerializer


class InfluencerViewSet(viewsets.ModelViewSet):
    queryset = Influencer.objects.all().order_by("-created_at")
    serializer_class = InfluencerSerializer


class BrandViewSet(viewsets.ModelViewSet):
    queryset = Brand.objects.all().order_by("-created_at")
    serializer_class = BrandSerializer
