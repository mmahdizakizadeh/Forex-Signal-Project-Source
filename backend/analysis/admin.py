from django.contrib import admin
from .models import ChartAnalysis
@admin.register(ChartAnalysis)
class ChartAnalysisAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "symbol", "timeframe", "status", "created_at")
    list_filter = ("status", "market", "timeframe")
    search_fields = ("symbol", "user__username", "user__email")
    readonly_fields = ("created_at", "updated_at", "processing_ms", "provider_model")
