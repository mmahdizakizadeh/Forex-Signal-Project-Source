from django.urls import path
from .views import DashboardView, AnalysisListCreateView, AnalysisDetailView
urlpatterns = [path('dashboard/', DashboardView.as_view()), path('analyses/', AnalysisListCreateView.as_view()), path('analyses/<int:pk>/', AnalysisDetailView.as_view())]
