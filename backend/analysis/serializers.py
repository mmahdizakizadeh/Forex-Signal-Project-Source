from rest_framework import serializers
from PIL import Image, UnidentifiedImageError
from .models import ChartAnalysis

class ChartAnalysisCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChartAnalysis
        fields = ("id", "symbol", "market", "timeframe", "image")
        read_only_fields = ("id",)
    def validate_symbol(self, value):
        value = value.strip().upper()
        if not value or len(value) > 32:
            raise serializers.ValidationError("نماد معاملاتی معتبر نیست.")
        return value
    def validate_image(self, value):
        allowed = {"image/png", "image/jpeg", "image/webp"}
        if value.content_type not in allowed:
            raise serializers.ValidationError("فرمت مجاز: PNG، JPEG یا WEBP.")
        if value.size > 8 * 1024 * 1024:
            raise serializers.ValidationError("حداکثر حجم تصویر ۸ مگابایت است.")
        try:
            image = Image.open(value)
            image.verify()
        except (UnidentifiedImageError, OSError, ValueError):
            raise serializers.ValidationError("فایل انتخاب‌شده تصویر معتبر نیست.")
        value.seek(0)
        return value

class ChartAnalysisSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChartAnalysis
        fields = ("id", "symbol", "market", "timeframe", "status", "result",
                  "error_message", "provider_model", "processing_ms", "created_at")
        read_only_fields = fields
