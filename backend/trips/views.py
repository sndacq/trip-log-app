from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Route, RouteStop
from .serializers import RouteSerializer

@api_view(['POST'])
def create_route(request):
    data = request.data

    route_data = data.get('routeData')
    pickup_data = data.get('pickupLocation')
    dropoff_data = data.get('dropoffLocation')

    try:
        pickup_stop_name = pickup_data.get('name')
        dropoff_stop_name = dropoff_data.get('name')

        new_route = Route.objects.create(
            name=f"{pickup_stop_name} to {dropoff_stop_name}",
            distance=route_data.get("distance"),
            duration=route_data.get("duration"),
            geometry=route_data.get("geometry"),
        )

        RouteStop.objects.create(
            route=new_route,
            order=1,
            label=pickup_stop_name,
            longitude=pickup_data['coordinates']['longitude'],
            latitude=pickup_data['coordinates']['latitude'],
        )

        RouteStop.objects.create(
            route=new_route,
            order=2,
            label=dropoff_stop_name,
            longitude=dropoff_data['coordinates']['longitude'],
            latitude=dropoff_data['coordinates']['latitude'],
        )
        route = RouteSerializer(new_route)

        return Response({
            "message": "Route Created",
            "data": route.data,
        })
    except:
        return Response({"error": "An error occurred"}, status=500)

@api_view(['GET'])
def get_routes(request):
    routes = Route.objects.prefetch_related('stops').all().order_by('-created_at')

    serializer = RouteSerializer(routes, many=True)

    return Response({
        "message": "Routes fetched successfully",
        "count": routes.count(),
        "routes": serializer.data,
    })
