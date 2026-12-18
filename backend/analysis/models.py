from django.conf import settings
from django.db import models

class ChartAnalysis(models.Model):
    class Status(models.TextChoices):
        QUEUED = "queued", "در صف"
        PROCESSING = "processing", "در حال پردازش"
        COMPLETED = "completed", "تکمیل‌شده"
        FAILED = "failed", "ناموفق"
        UNAVAILABLE = "unavailable", "سرویس تنظیم نشده"
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="chart_analyses")
    symbol = models.CharField(max_length=32)
    market = models.CharField(max_length=32, blank=True)
    timeframe = models.CharField(max_length=16)
    image = models.ImageField(upload_to="charts/%Y/%m/")
    status = models.CharField(max_length=16, choices=Status.choices, default=Status.QUEUED)
    result = models.JSONField(null=True, blank=True)
    error_message = models.CharField(max_length=500, blank=True)
    provider_model = models.CharField(max_length=120, blank=True)
    processing_ms = models.PositiveIntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering = ["-created_at"]
    def __str__(self):
        return f"{self.user_id}:{self.symbol}:{self.status}"
