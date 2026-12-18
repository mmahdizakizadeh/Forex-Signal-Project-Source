import base64
import json
import mimetypes
from pathlib import Path
import requests
from django.conf import settings

class ProviderNotConfigured(Exception):
    pass

class AIProviderError(Exception):
    pass

class OpenAICompatibleVisionProvider:
    """Adapter for OpenAI-compatible Vision chat-completions APIs.

    TODO: After buying/creating the AI account, set AI_BASE_URL, AI_API_KEY,
    and AI_MODEL in the server environment. Some providers use different
    request/response formats; adjust this adapter to their official docs.
    TODO: If the provider requires IP allowlisting, add the production server's
    outbound public IP in the provider dashboard after the server is purchased.
    Never put API credentials in frontend environment variables.
    """
    def analyze_chart(self, image_path, symbol, market, timeframe):
        if not all([settings.AI_BASE_URL, settings.AI_API_KEY, settings.AI_MODEL]):
            raise ProviderNotConfigured(
                "سرویس هوش مصنوعی هنوز پیکربندی نشده است؛ کلید API، آدرس سرویس و مدل Vision لازم است."
            )
        path = Path(image_path)
        mime = mimetypes.guess_type(path.name)[0] or "image/png"
        encoded = base64.b64encode(path.read_bytes()).decode("ascii")
        prompt = (
            "Analyze the supplied financial chart image. Do not invent unreadable "
            "prices or indicators. Clearly separate visible observations from inference. "
            "Return ONLY valid JSON with keys: symbol, market, timeframe, reference_price, "
            "reference_price_time, probable_direction, market_structure, key_levels, "
            "bullish_scenario, bearish_scenario, invalidation, targets, risk_reward_estimate, "
            "reasons, limitations, confidence. Use null or empty arrays when evidence is "
            "insufficient. This is educational analysis, not a guarantee or personalized advice. "
            f"User metadata: symbol={symbol}, market={market}, timeframe={timeframe}."
        )
        url = f"{settings.AI_BASE_URL}/chat/completions"
        payload = {
            "model": settings.AI_MODEL,
            "temperature": 0.1,
            "response_format": {"type": "json_object"},
            "messages": [{
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {"type": "image_url", "image_url": {
                        "url": f"data:{mime};base64,{encoded}"
                    }}
                ]
            }]
        }
        try:
            response = requests.post(
                url, json=payload,
                headers={"Authorization": f"Bearer {settings.AI_API_KEY}"},
                timeout=(10, 100)
            )
            response.raise_for_status()
            body = response.json()
            content = body["choices"][0]["message"]["content"]
            parsed = json.loads(content)
            if not isinstance(parsed, dict):
                raise ValueError("AI response must be a JSON object")
            required = {"probable_direction", "reasons", "limitations"}
            if not required.issubset(parsed):
                raise ValueError("AI response is missing required fields")
            return parsed
        except (requests.RequestException, ValueError, KeyError, TypeError) as exc:
            raise AIProviderError(f"پاسخ معتبر از سرویس تحلیل دریافت نشد: {exc}") from exc
