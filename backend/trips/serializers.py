from rest_framework import serializers
from .models import Route, RouteStop


class RouteStopSerializer(serializers.ModelSerializer):
    class Meta:
        model = RouteStop
        fields = [
            'id',
            'order',
            'label',
            'longitude',
            'latitude',
        ]


class RouteSerializer(serializers.ModelSerializer):
    stops = RouteStopSerializer(many=True, read_only=True)

    class Meta:
        model = Route
        fields = [
            'id',
            'name',
            'distance',
            'duration',
            'geometry',
            'created_at',
            'stops',
        ]