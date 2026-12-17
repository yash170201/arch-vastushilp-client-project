from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

from .models import Enquiry
from .serializers import EnquirySerializer


class EnquiryThrottle(AnonRateThrottle):
    """The endpoint is public, so limit how often one visitor can submit."""

    rate = '10/hour'


class EnquiryCreateAPIView(generics.CreateAPIView):
    """Accepts new enquiries only. Stored enquiries are never readable
    through the API; the studio reads them in the admin."""

    queryset = Enquiry.objects.all()

    serializer_class = EnquirySerializer

    throttle_classes = [EnquiryThrottle]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        # Do not echo the saved record back to the (anonymous) caller.
        return Response({'status': 'received'}, status=status.HTTP_201_CREATED)
