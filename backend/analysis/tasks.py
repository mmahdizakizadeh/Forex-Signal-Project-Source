import time
from celery import shared_task
from django.utils import timezone
from django.conf import settings
from .models import ChartAnalysis
from .ai_provider import OpenAICompatibleVisionProvider, ProviderNotConfigured, AIProviderError

@shared_task(bind=True, max_retries=2, default_retry_delay=15)
def process_chart_analysis(self, analysis_id):
    try:
        item = ChartAnalysis.objects.get(pk=analysis_id)
    except ChartAnalysis.DoesNotExist:
        return
    item.status = ChartAnalysis.Status.PROCESSING
    item.error_message = ""
    item.save(update_fields=["status", "error_message", "updated_at"])
    started = time.monotonic()
    try:
        provider = OpenAICompatibleVisionProvider()
        result = provider.analyze_chart(item.image.path, item.symbol, item.market, item.timeframe)
        item.result = result
        item.status = ChartAnalysis.Status.COMPLETED
        item.provider_model = settings.AI_MODEL
    except ProviderNotConfigured as exc:
        item.status = ChartAnalysis.Status.UNAVAILABLE
        item.error_message = str(exc)
    except AIProviderError as exc:
        item.status = ChartAnalysis.Status.FAILED
        item.error_message = str(exc)[:500]
    except Exception as exc:
        item.status = ChartAnalysis.Status.FAILED
        item.error_message = "خطای داخلی در پردازش تحلیل رخ داد."
        raise self.retry(exc=exc) if self.request.retries < self.max_retries else exc
    finally:
        item.processing_ms = int((time.monotonic() - started) * 1000)
        item.updated_at = timezone.now()
        item.save()
