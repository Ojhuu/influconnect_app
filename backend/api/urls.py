from rest_framework.routers import DefaultRouter

from .views import InfluencerViewSet, BrandViewSet

router = DefaultRouter()
router.register(r"influencers", InfluencerViewSet, basename="influencer")
router.register(r"brands", BrandViewSet, basename="brand")

urlpatterns = router.urls
