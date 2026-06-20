from django.urls import path
from .views import create_route, get_routes

urlpatterns = [
    path("routes/", get_routes),
    path("routes/create/", create_route),
]