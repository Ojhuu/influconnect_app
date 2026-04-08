from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/users/", include("users.urls")),
    path("api/influencers/", include("influencers.urls")),
    path("api/brands/", include("brands.urls")),
    path("api/campaigns/", include("campaigns.urls")),
    path("api/messaging/", include("messaging.urls")),
    path("api/reviews/", include("reviews.urls")),

    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]