from rest_framework import serializers
from .models import BrandProfile


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrandProfile
        fields = "__all__"