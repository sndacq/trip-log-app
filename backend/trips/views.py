from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def generate_trip(request):
    data = request.data

    return Response({
        "message": "Trip endpoint working",
        "data": data,
    })
