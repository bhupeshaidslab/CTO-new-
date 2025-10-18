# Telemetry integration scaffold

This repository provides a lightweight telemetry bootstrapper that can be reused
across browser applications. It supports runtime toggles for Vercel Analytics
and Plausible, along with an opt-in Sentry integration that is only initialised
when a DSN is supplied.

* Non-blocking: analytics and error monitoring are scheduled with
  `requestIdleCallback` (falling back to `setTimeout`) to avoid delaying initial
  rendering.
* Privacy-by-default: Plausible is configured for cookie-less tracking and Sentry
  sessions are disabled unless explicitly enabled. IP addresses are scrubbed
  before events are sent to Sentry.
* Environment driven: the behaviour is controlled entirely via environment
  variables, enabling safe per-environment toggles without code changes.

## Usage

```js
import { bootstrapTelemetry, trackTelemetryEvent } from "./src";

const telemetry = bootstrapTelemetry();

telemetry.ready.then((outcomes) => {
  console.log("Telemetry initialised", outcomes);
});

trackTelemetryEvent("signup", { plan: "pro" });
```

The bootstrapper determines the active provider at runtime and exposes a
`trackTelemetryEvent` helper that calls `window.va` (Vercel Analytics) or
`window.plausible` when available. Custom events are ignored if the selected
provider is unavailable or disabled. You can inspect the resolved provider with
`getActiveTelemetryProvider()`.

## Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | Global on/off switch for analytics providers. | `false` |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | Explicit provider (`vercel`, `plausible`, `none`). | Auto-detected |
| `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` | Shortcut for enabling Vercel Analytics. | Mirrors `NEXT_PUBLIC_ENABLE_ANALYTICS` |
| `NEXT_PUBLIC_ENABLE_PLAUSIBLE_ANALYTICS` | Shortcut for enabling Plausible Analytics. | Mirrors `NEXT_PUBLIC_ENABLE_ANALYTICS` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Domain configured in Plausible. Required when Plausible is chosen. | – |
| `NEXT_PUBLIC_PLAUSIBLE_SCRIPT` | Override Plausible script URL. | `https://plausible.io/js/script.manual.js` |
| `NEXT_PUBLIC_PLAUSIBLE_API_HOST` | API endpoint for Plausible events. | `https://plausible.io/api/event` |
| `NEXT_PUBLIC_PLAUSIBLE_TRACK_LOCALHOST` | Emit analytics when running locally. | `false` |
| `NEXT_PUBLIC_PLAUSIBLE_HASH_MODE` | Use hash-based routing (`#/page`). | `true` |
| `NEXT_PUBLIC_VERCEL_ANALYTICS_DEBUG` | Load the debug build of Vercel Analytics. | `false` |
| `SENTRY_DSN` | Enables Sentry when set. | – |
| `SENTRY_ENVIRONMENT` | Overrides Sentry environment tag. | `NODE_ENV` |
| `SENTRY_RELEASE` | Optional release tag for Sentry. | – |
| `SENTRY_TRACES_SAMPLE_RATE` | Tracing sample rate (0 → disabled). | `0` |
| `SENTRY_REPLAYS_SESSION_SAMPLE_RATE` | Rate for session replays. | `0` |
| `SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE` | Rate for error replays. | `1` |
| `SENTRY_CAPTURE_CONSOLE` | Forward console logs to Sentry. | `false` |

### Privacy defaults

* Plausible loads the manual script with `data-auto="false"` and
  `data-track-localhost="false"`, keeping event collection under your control and
  avoiding development traffic unless explicitly re-enabled.
* Sentry initialisation disables auto session tracking, removes breadcrumb
  capture (unless `SENTRY_CAPTURE_CONSOLE=true`) and scrubs IP headers before
  the event is sent.
* No telemetry is initialised unless the corresponding environment variables are
  set, preventing accidental data collection.

### Recommended Vercel / Next.js snippet

Add the bootstrapper in your custom `_app.tsx` or root layout:

```tsx
import { useEffect } from "react";
import { bootstrapTelemetry } from "@company/telemetry";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const telemetry = bootstrapTelemetry();
    telemetry.ready.then((outcomes) => {
      console.debug("Telemetry ready", outcomes);
    });
  }, []);

  return <Component {...pageProps} />;
}
```

Ensure the required provider packages are installed when enabling Sentry:

```bash
npm install @sentry/browser
```

Vercel Analytics and Plausible do not require additional dependencies because
scripts are injected dynamically at runtime.

## Documentation

Additional details on the privacy guarantees and rollout strategy are available
in [`docs/telemetry.md`](./docs/telemetry.md).
