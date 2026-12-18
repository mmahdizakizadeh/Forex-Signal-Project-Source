# Production readiness checklist

Do not deploy commercially until every applicable item is verified.

- [ ] Purchase domain; configure DNS A/AAAA records.
- [ ] Provision server; record public IPv4/IPv6 and outbound IP.
- [ ] If AI/data provider uses IP allowlisting, register the server's outbound public IP.
- [ ] Configure TLS certificate and HTTPS reverse proxy (Nginx).
- [ ] Set `DJANGO_DEBUG=0`, strong `DJANGO_SECRET_KEY`, `ALLOWED_HOSTS`.
- [ ] Set exact frontend/API origins in CORS and CSRF settings.
- [ ] Use managed/private PostgreSQL and tested backups.
- [ ] Use private object storage or persistent encrypted storage for user chart images.
- [ ] Configure AI Vision provider endpoint, model, key, quotas and data-retention terms.
- [ ] Configure licensed market data provider and validate symbol/timeframe mappings.
- [ ] Implement and verify payment gateway callbacks/server-to-server verification.
- [ ] Configure SMTP and domain authentication (SPF/DKIM/DMARC).
- [ ] Add monitoring, error tracking, log retention and alerting.
- [ ] Add privacy policy, terms, risk disclosure and data deletion workflow.
- [ ] Run security review, load tests, browser tests and backup restore drill.
