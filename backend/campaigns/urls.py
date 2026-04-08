from rest_framework.routers import DefaultRouter
from .views import CampaignViewSet, CampaignApplicationViewSet

router = DefaultRouter()

router.register(r"campaigns", CampaignViewSet, basename="campaign")
router.register(r"applications", CampaignApplicationViewSet, basename="application")

urlpatterns = router.urls