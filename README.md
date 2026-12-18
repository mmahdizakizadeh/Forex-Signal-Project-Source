# Nava Signal — Full-Stack Trading Analysis Platform

A locally runnable, Persian RTL foundation for a financial-analysis SaaS. The repository includes a React + TypeScript frontend and Django REST Framework backend, PostgreSQL, Redis, Celery, Docker Compose, JWT authentication, private chart uploads, an asynchronous AI-analysis pipeline, provider adapters, and Django admin.

> **Important delivery boundary:** This is an executable engineering foundation with real integrations wired behind environment variables. It is not honestly possible to certify a complete commercial financial platform without provider credentials, payment-gateway access, deployment infrastructure, live-data entitlements, and end-to-end testing in the target environment. Features requiring those external accounts are explicitly marked `NOT CONFIGURED`; no fake market prices, signals, AI results, or payments are generated.

## Requirements

- Docker Desktop / Docker Engine with Compose
- A modern browser
- Optional: AI provider credentials and a compatible Vision endpoint

## Start locally

1. Copy `.env.example` to `.env`.
2. Leave external credentials blank initially.
3. Run:

```bash
docker compose up --build
```

4. Frontend: http://localhost:5173  
   Backend API: http://localhost:8000/api/  
   Django admin: http://localhost:8000/admin/

Create an administrator:

```bash
docker compose exec backend python manage.py createsuperuser
```

## AI provider configuration

The AI adapter uses an OpenAI-compatible Chat Completions endpoint with image input. Configure:

- `AI_API_KEY`
- `AI_BASE_URL` — TODO: replace with the provider's API base URL after purchasing/creating the provider account.
- `AI_MODEL` — TODO: set a vision-capable model available to your account.

The backend sends the chart image to the provider only when the key and endpoint are configured. Otherwise the task is marked unavailable and the API returns a clear configuration error. Never put these values in frontend code.

## Market data configuration

`MARKET_DATA_BASE_URL` and `MARKET_DATA_API_KEY` are placeholders for a licensed market-data provider. The adapter refuses to invent prices. Configure the provider's actual endpoint/response mapping before enabling live market displays.

## Production TODOs

Search the repository for `TODO:`. In particular, set:

- Domain, DNS, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, CORS origins
- HTTPS termination and secure cookies
- PostgreSQL credentials and backups
- Redis availability and worker monitoring
- AI and market-data provider credentials, IP allowlists if required by the provider
- Payment gateway merchant credentials and server-to-server verification
- SMTP provider credentials
- Object/private file storage and retention policy
- Monitoring, logging, rate limits, secrets management, and deployment pipeline

The Compose setup is for local development, not a hardened production deployment.

## Tests

```bash
docker compose exec backend python manage.py test
```

Frontend:

```bash
cd frontend
npm install
npm run build
```

## Included functional scope

- Persian RTL landing and application shell
- Light/dark theme persisted in browser storage
- JWT registration/login/current-user/logout
- Authenticated dashboard summary
- Secure chart image upload
- Celery-based asynchronous analysis request lifecycle
- Provider-based Vision integration with strict JSON parsing and unavailable-state handling
- User-owned analysis history and detail retrieval
- Django admin
- PostgreSQL + Redis + Celery wiring
- Docker Compose and environment template

## Not yet enabled / requires further implementation and external access

Public signals/performance engine, licensed live OHLCV ingestion, economic calendar/news/sentiment providers, complete subscription entitlements and payment gateway, PDF export, AI chat, full editorial/blog CMS, production-grade observability, and deployment-specific hardening are not represented as completed features. They should be implemented and tested before commercial launch.
