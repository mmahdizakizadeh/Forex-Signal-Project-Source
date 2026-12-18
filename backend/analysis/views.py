from rest_framework import generics, permissions, status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import ChartAnalysis
from .serializers import ChartAnalysisCreateSerializer, ChartAnalysisSerializer
from .tasks import process_chart_analysis

class DashboardView(APIView):
    def get(self, request):
        qs = ChartAnalysis.objects.filter(user=request.user)
        return Response({
            "analysis_total": qs.count(),
            "analysis_processing": qs.filter(status__in=["queued", "processing"]).count(),
            "analysis_completed": qs.filter(status="completed").count(),
            "latest_analyses": ChartAnalysisSerializer(qs[:5], many=True).data,
            "market_data_status": "not_configured",
            "signals_status": "not_configured",
        })

class AnalysisListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]
    serializer_class = ChartAnalysisCreateSerializer
    def get_queryset(self):
        return ChartAnalysis.objects.filter(user=self.request.user)
    def get_serializer_class(self):
        if self.request.method == "GET":
            return ChartAnalysisSerializer
        return ChartAnalysisCreateSerializer
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        item = serializer.save(user=request.user)
        process_chart_analysis.delay(item.pk)
        return Response(ChartAnalysisSerializer(item).data, status=status.HTTP_202_ACCEPTED)

class AnalysisDetailView(generics.RetrieveAPIView):
    serializer_class = ChartAnalysisSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return ChartAnalysis.objects.filter(user=self.request.user)
