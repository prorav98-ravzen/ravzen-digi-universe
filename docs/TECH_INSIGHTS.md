# RAVZEN Tech Insights operations

Public routes: `/tech-insights` and `/tech-insights/[slug]`. The homepage adds one section and one navigation link. Existing layout, settings, portfolio, reviews and contact features are preserved.

## Editorial calendar

Two separate automated editions are published each week at **09:00 Asia/Colombo**.

### Wednesday — Trending Fact Check

- Discover current Google Trends RSS topics from Sri Lanka, the US, India and the UK.
- Filter for AI, graphic design and technology topics; score by search-traffic signal, regional appearance and independent coverage.
- Require at least two accessible, allowlisted publisher sources before generating an article.
- Investigate the claims behind the trend and classify them as confirmed, false, misleading, disputed or not yet verifiable.
- Search popularity is never treated as proof. If Google Trends has no suitable technology/design/AI topic, the workflow may use a clearly labelled fallback based on coverage by multiple independent publishers; it must never describe that fallback as measured search volume. If neither signal has enough evidence, skip publication rather than invent a viral topic.

### Saturday — Deep Research

Choose one coherent, evidence-supported subject: technology, a major global development, Sri Lankan economic data, or an educational investigation. Curated sources include Google AI, GitHub Engineering, Microsoft Research, OpenAI, BBC Technology/World, The Verge, TechCrunch, Ars Technica, MIT Technology Review, WIRED and Engadget, plus the Central Bank of Sri Lanka RSS page when its feeds are accessible. The workflow also retrieves official World Bank Open Data indicators for Sri Lanka (GDP growth, inflation, unemployment, current account, reserves and remittances) as an economic-data fallback.

Economic articles must preserve each indicator's year and unit, name the institution that published it, distinguish real/nominal values, and separate observations from forecasts. World Bank figures must never be labelled as CBSL figures. CBSL figures are only attributed to the Central Bank when the original CBSL source itself was successfully retrieved. If the official source is inaccessible or evidence is insufficient, the workflow skips it or chooses a different Saturday subject.

All articles are written in Sinhala, with SEO title/excerpt, 5–7 substantial sections, takeaways and 2–8 exact source links. A Sinhala whitespace-delimited word-count gate prevents character-based undercounting. Wednesday articles require two distinct publishers. A second Gemini pass checks claims, numbers, dates, units and source support. Automated checks are not equivalent to human editorial verification; the article page discloses AI assistance.

## Production activation

The Vercel production project uses the existing sensitive `GEMINI_API_KEY` and `TECH_INSIGHTS_SECRET` variables. The matching publisher-secret hash is stored in the private Supabase schema and the secret itself is stored in Supabase Vault. Never place either value in source control, client code, a `NEXT_PUBLIC_` variable, prompts or logs.

Before activating a new production deployment, run both authenticated dry runs:

- `POST /api/cron/tech-insights?dryRun=1&edition=wednesday_trending`
- `POST /api/cron/tech-insights?dryRun=1&edition=saturday_research`

Use `Authorization: Bearer <TECH_INSIGHTS_SECRET>` from a trusted server environment. Expect `validated_not_published`; neither test inserts an article. If a dry run fails, leave the schedule inactive until its source, model or validation issue is fixed.

## Schedule and reliability

Supabase pg_cron uses UTC (Sri Lanka is UTC+05:30):

| Edition | Main attempts (UTC) | Retry attempts (UTC) | Sri Lanka target |
|---|---|---|---|
| Wednesday | 03:30 | 03:45, 04:00, 04:15 | 09:00 |
| Saturday | 03:30 | 03:45, 04:00, 04:15 | 09:00 |

The endpoint accepts a short 08:45–10:00 local publication window. Articles are timestamped for 09:00 and remain hidden by RLS until that timestamp. A retry after 09:00 can publish late; outages, provider quotas and inaccessible sources cannot guarantee exact-time delivery. Never publish unsupported content just to meet the deadline.

The scheduler uses a timestamped HMAC-SHA256 signature. Its pg_net queue contains only a short-lived signature, never the reusable publisher token. The public PostgREST RPC is a SECURITY INVOKER wrapper; its token-checking SECURITY DEFINER implementation lives in the non-exposed `ravzen_private` schema. Anonymous callers have no direct table access to the private run ledger or publisher configuration. A private run-ledger row per publication date, advisory transaction lock, six-minute lease, maximum eight attempts and source/content-hash checks prevent overlapping runs and repeat source use.

## Monitoring and recovery

```sql
select week, status, attempts, started_at, finished_at, error_code
from ravzen_private.tech_publish_runs order by week desc limit 20;

select jobname, schedule, active
from cron.job where jobname like 'ravzen-tech-insights%';

select edition, category, published_at, title
from public.tech_articles
order by published_at desc limit 20;
```

The article table's `week` field stores the actual publication date for the edition. `edition` distinguishes `wednesday_trending` from `saturday_research`. Existing articles without a matching completed scheduled run are classified as special/manual articles; prior completed scheduled editions retain their scheduled label. New manually created articles default to the special/manual edition.

Read Vercel logs for `tech_insights_run_failed` (run UUID and safe error code only). Missing Gemini configuration, model quota/availability failures, trend-source outages, insufficient independent evidence, validation failures and database failures return non-success responses and never publish partial content. Gemini output uses a response schema for both article and fact-check JSON, plus bounded parsing/retry for malformed or incomplete responses. Transient Gemini HTTP 429/5xx, network, timeout and malformed-output errors receive two bounded primary attempts with backoff. If the configured primary model continues returning a transient error, the publisher tries `gemini-3.5-flash-lite` and then `gemini-helium` once each (override with the server-side `GEMINI_FALLBACK_MODEL` and `GEMINI_SECONDARY_MODEL` variables). Source pages are fetched concurrently within strict time and size limits so the workflow stays inside the Vercel function timeout. Fallback use is logged by model name and safe error code only.

Pause by setting both cron jobs inactive. Existing published articles remain readable. For code rollback, restore the prior Vercel deployment and leave additive database columns and indexes in place.

## Validation

- `npm run type-check`
- `npm run build`
- `node --experimental-strip-types --test tests/tech-insights.test.ts`
- Run `tests/tech-insights-database.sql` through an authorized SQL connection; it rolls all fixtures back.
- Live checks: homepage/insights/sitemap return 200, nonexistent article returns 404, unauthenticated publisher POST returns 401, GET returns 405.
- Run both edition dry runs and confirm `validated_not_published` before enabling the Wednesday/Saturday cron schedules. Never publish a fabricated test article to production.
