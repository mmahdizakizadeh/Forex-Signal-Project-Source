from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion

class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [migrations.CreateModel(name="ChartAnalysis", fields=[
        ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
        ("symbol", models.CharField(max_length=32)),
        ("market", models.CharField(blank=True, max_length=32)),
        ("timeframe", models.CharField(max_length=16)),
        ("image", models.ImageField(upload_to="charts/%Y/%m/")),
        ("status", models.CharField(choices=[("queued", "در صف"), ("processing", "در حال پردازش"), ("completed", "تکمیل‌شده"), ("failed", "ناموفق"), ("unavailable", "سرویس تنظیم نشده")], default="queued", max_length=16)),
        ("result", models.JSONField(blank=True, null=True)),
        ("error_message", models.CharField(blank=True, max_length=500)),
        ("provider_model", models.CharField(blank=True, max_length=120)),
        ("processing_ms", models.PositiveIntegerField(blank=True, null=True)),
        ("created_at", models.DateTimeField(auto_now_add=True)),
        ("updated_at", models.DateTimeField(auto_now=True)),
        ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="chart_analyses", to=settings.AUTH_USER_MODEL)),
    ], options={"ordering": ["-created_at"]})]
