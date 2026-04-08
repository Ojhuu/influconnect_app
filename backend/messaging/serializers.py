from rest_framework import serializers

from .models import Message


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = [
            "id",
            "campaign",
            "sender",
            "recipient",
            "body",
            "is_read",
            "created_at",
        ]
