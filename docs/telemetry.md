# Telemetry rollout guide

This document outlines how to enable analytics and monitoring in a staged,
privacy-friendly way. The intent is to make telemetry opt-in for each
environment, with clear defaults and minimal runtime overhead.

## 1. Selecting an analytics provider

Set `NEXT_PUBLIC_ANALYTICS_PROVIDER` to the provider you want to use:

- `vercel`: loads `https://cdn.vercel-insights.com/v1/script.js` with
  `defer`/`async` and `requestIdleCallback` so rendering is never blocked.
- `plausible`: loads Plausible's manual script to keep control over when events
  are sent and to avoid automatic cookie usage.
- `none`: disables analytics entirely, even if other toggles are true.

If the provider is not specified, the bootstrapper chooses one based on the
other toggles:

1. If `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS=true`, Vercel Analytics wins.
2. Otherwise, if `NEXT_PUBLIC_ENABLE_PLAUSIBLE_ANALYTICS=true` (and the Plausible
   domain is set), Plausible is selected.
3. Failing both, analytics stay disabled.

## 2. Environment specific toggles

| Environment | Recommendation |
| --- | --- |
| Production | Explicitly set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` and choose the provider. Provide `SENTRY_DSN` once legal/privacy requirements are satisfied. |
| Staging | Mirror production but lower Sentry sample rates (`SENTRY_TRACES_SAMPLE_RATE=0.05`). |
| Preview / QA | Prefer `NEXT_PUBLIC_ANALYTICS_PROVIDER=none` so preview builds do not generate telemetry. |
| Local development | Leave everything unset. You can test Plausible by setting `NEXT_PUBLIC_PLAUSIBLE_TRACK_LOCALHOST=true`. |

Sample `.env.production`:

```
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=example.com
SENTRY_DSN=https://public@sentry.io/1
SENTRY_ENVIRONMENT=production
SENTRY_TRACES_SAMPLE_RATE=0.05
```

## 3. Privacy defaults

The bootstrapper opts into privacy-first behaviour:

- **Plausible**: disables automatic pageview tracking (`data-auto="false"`),
  keeps localhost traffic disabled by default and can enable hash-based routing
  to avoid leaking query parameters that may contain PII.
- **Vercel Analytics**: uses the official script without forcing automatic
  collection (`data-auto="false"`), giving you the option to call `window.va()`
  manually when appropriate.
- **Sentry**: initialises only when a DSN is provided. Session tracking is off
  by default, and IP addresses plus forwarding headers are stripped from the
  payload. Set `SENTRY_CAPTURE_CONSOLE=true` only when you need console logs in
  error reports.

## 4. Non-blocking execution

Analytics scripts are scheduled with `requestIdleCallback` when available. On
older browsers, a `setTimeout` fallback is used. This ensures critical rendering
path is unaffected while still loading telemetry soon after the app becomes
interactive.

## 5. Sentry integration checklist

1. Install the browser SDK: `npm install @sentry/browser`.
2. Set `SENTRY_DSN` in production/staging environments. When the DSN is missing
   the bootstrapper skips initialisation entirely.
3. Optionally define:
   - `SENTRY_RELEASE` for release health metrics.
   - `SENTRY_TRACES_SAMPLE_RATE` to enable tracing (keep values low to stay
     privacy-friendly).
   - `SENTRY_REPLAYS_SESSION_SAMPLE_RATE` and
     `SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE` if you are using Session Replay.

## 6. Verifying the setup

- Use the resolved configuration to verify behaviour:

  ```js
  import { resolveTelemetryConfig } from "@company/telemetry";

  console.table(resolveTelemetryConfig());
  ```

- Confirm that scripts are appended lazily by observing the network tab: there
  should be no telemetry requests before the application is interactive.
- For Plausible, open the console and run `window.plausible("demo-event")` to
  validate manual event dispatching.

By following these steps, analytics and error monitoring remain opt-in,
lightweight and respectful of user privacy.
