from rest_framework.routers import DefaultRouter

from .views import InfluencerViewSet

router = DefaultRouter()
router.register(r"", InfluencerViewSet, basename="influencer")

urlpatterns = router.urls
