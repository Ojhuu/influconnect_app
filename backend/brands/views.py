from rest_framework import viewsets

from .models import BrandProfile
from .serializers import BrandSerializer


class BrandViewSet(viewsets.ModelViewSet):
    queryset = BrandProfile.objects.all().order_by("-created_at")
    serializer_class = BrandSerializer
