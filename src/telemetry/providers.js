const VERCEL_SCRIPT_ID = "vercel-analytics-script";
const PLAUSIBLE_SCRIPT_ID = "plausible-analytics-script";

const VERCEL_SCRIPT_URL = "https://cdn.vercel-insights.com/v1/script.js";
const VERCEL_DEBUG_SCRIPT_URL = "https://cdn.vercel-insights.com/v1/script.debug.js";

function isBrowserEnvironment() {
  return (
    typeof window !== "undefined" &&
    typeof document !== "undefined" &&
    typeof document.createElement === "function"
  );
}

function schedule(task, label) {
  if (!isBrowserEnvironment()) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    const runTask = () => {
      Promise.resolve()
        .then(task)
        .catch((error) => {
          if (typeof console !== "undefined" && console.error) {
            console.error(`[telemetry] ${label} failed`, error);
          }
        })
        .finally(resolve);
    };

    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(runTask, { timeout: 2000 });
      return;
    }

    setTimeout(runTask, 50);
  });
}

function ensureScript({ id, src, attributes = {} }) {
  if (!isBrowserEnvironment()) {
    return null;
  }

  const existing = document.getElementById(id);
  if (existing) {
    return existing;
  }

  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  script.defer = true;

  Object.entries(attributes).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }
    script.setAttribute(key, String(value));
  });

  if (document.head) {
    document.head.appendChild(script);
  } else {
    document.body.appendChild(script);
  }

  return script;
}

function loadVercelAnalytics(options = {}) {
  if (!isBrowserEnvironment()) {
    return Promise.resolve(false);
  }

  const { debug = false } = options;
  const script = ensureScript({
    id: VERCEL_SCRIPT_ID,
    src: debug ? VERCEL_DEBUG_SCRIPT_URL : VERCEL_SCRIPT_URL,
    attributes: {
      "data-auto": "false",
    },
  });

  if (!script) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    script.addEventListener("load", () => resolve(true), { once: true });
    script.addEventListener("error", () => resolve(false), { once: true });
  });
}

function loadPlausibleAnalytics(options = {}) {
  if (!isBrowserEnvironment()) {
    return Promise.resolve(false);
  }

  const {
    domain,
    scriptUrl = "https://plausible.io/js/script.manual.js",
    apiHost = "https://plausible.io/api/event",
    trackLocalhost = false,
    hashMode = true,
  } = options;

  if (!domain) {
    if (typeof console !== "undefined" && console.warn) {
      console.warn(
        "[telemetry] Unable to initialise Plausible analytics without a domain"
      );
    }
    return Promise.resolve(false);
  }

  const attributes = {
    "data-domain": domain,
    "data-api": apiHost,
    "data-track-localhost": trackLocalhost ? "true" : "false",
    "data-auto": "false",
    "data-hash-mode": hashMode ? "true" : "false",
  };

  const script = ensureScript({
    id: PLAUSIBLE_SCRIPT_ID,
    src: scriptUrl,
    attributes,
  });

  if (!script) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    script.addEventListener("load", () => resolve(true), { once: true });
    script.addEventListener("error", () => resolve(false), { once: true });
  });
}

function initialiseSentry(options = {}) {
  const { dsn, environment, release, tracesSampleRate = 0, replaysSessionSampleRate = 0, replaysOnErrorSampleRate = 1, captureConsole = false, scrubIp = true } = options;

  if (!dsn) {
    return Promise.resolve(false);
  }

  const loader = options.loader || (() => import("@sentry/browser"));

  return loader()
    .then((Sentry) => {
      const sdk = Sentry.default || Sentry;
      if (typeof sdk.init !== "function") {
        throw new Error("Invalid Sentry SDK loaded");
      }

      sdk.init({
        dsn,
        environment,
        release,
        tracesSampleRate,
        replaysSessionSampleRate,
        replaysOnErrorSampleRate,
        autoSessionTracking: false,
        enableTracing: tracesSampleRate > 0,
        integrations: (integrations = []) =>
          captureConsole
            ? integrations
            : integrations.filter(
                (integration) => integration && integration.name !== "Breadcrumbs"
              ),
        beforeBreadcrumb:
          captureConsole === true
            ? undefined
            : () => null,
        beforeSend: (event) => {
          if (!event) {
            return event;
          }
          if (scrubIp && event.user) {
            delete event.user.ip_address;
          }
          if (event.request && event.request.headers) {
            delete event.request.headers["x-forwarded-for"];
            delete event.request.headers["x-real-ip"];
          }
          return event;
        },
      });

      return true;
    })
    .catch((error) => {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[telemetry] Sentry initialisation failed", error);
      }
      return false;
    });
}

function trackCustomEvent(provider, name, payload = {}) {
  if (!isBrowserEnvironment()) {
    return false;
  }

  const normalisedName = String(name || "").trim();
  if (!normalisedName) {
    return false;
  }

  if (provider === "plausible" && typeof window.plausible === "function") {
    window.plausible(normalisedName, { props: payload });
    return true;
  }

  if (provider === "vercel" && typeof window.va === "function") {
    window.va(normalisedName, payload);
    return true;
  }

  return false;
}

module.exports = {
  schedule,
  ensureScript,
  loadVercelAnalytics,
  loadPlausibleAnalytics,
  initialiseSentry,
  trackCustomEvent,
  isBrowserEnvironment,
};
