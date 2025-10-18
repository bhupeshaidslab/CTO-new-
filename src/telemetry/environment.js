const FALLBACK_ENV = (() => {
  if (typeof process !== "undefined" && process.env) {
    return process.env;
  }
  return {};
})();

function parseBoolean(value, defaultValue = false) {
  if (value === undefined || value === null) {
    return defaultValue;
  }
  if (typeof value === "boolean") {
    return value;
  }
  const normalized = String(value).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) {
    return true;
  }
  if (["0", "false", "no", "off", ""].includes(normalized)) {
    return false;
  }
  return defaultValue;
}

function parseNumber(value, defaultValue) {
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : defaultValue;
}

function parseSampleRate(value, defaultValue) {
  const parsed = parseNumber(value, defaultValue);
  if (parsed < 0) {
    return 0;
  }
  if (parsed > 1) {
    return 1;
  }
  return parsed;
}

function normalizeString(value) {
  if (value === undefined || value === null) {
    return undefined;
  }
  const normalized = String(value).trim();
  return normalized.length === 0 ? undefined : normalized;
}

function resolveProvider(env, toggles) {
  const explicitProvider = normalizeString(
    env.NEXT_PUBLIC_ANALYTICS_PROVIDER || env.ANALYTICS_PROVIDER
  );
  if (explicitProvider) {
    const provider = explicitProvider.toLowerCase();
    if (["vercel", "plausible", "none"].includes(provider)) {
      return provider;
    }
  }

  if (toggles.vercelEnabled) {
    return "vercel";
  }
  if (toggles.plausibleEnabled) {
    return "plausible";
  }
  return "none";
}

function resolveTelemetryConfig(env = FALLBACK_ENV) {
  const analyticsToggle = parseBoolean(
    env.NEXT_PUBLIC_ENABLE_ANALYTICS ?? env.ENABLE_ANALYTICS,
    false
  );
  const vercelToggle = parseBoolean(
    env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS ?? env.ENABLE_VERCEL_ANALYTICS,
    analyticsToggle
  );
  const plausibleToggle = parseBoolean(
    env.NEXT_PUBLIC_ENABLE_PLAUSIBLE_ANALYTICS ?? env.ENABLE_PLAUSIBLE_ANALYTICS,
    analyticsToggle
  );

  const toggles = {
    analyticsEnabled: analyticsToggle,
    vercelEnabled: vercelToggle,
    plausibleEnabled: plausibleToggle,
  };

  const provider = resolveProvider(env, toggles);

  const plausibleDomain = normalizeString(
    env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? env.PLAUSIBLE_DOMAIN
  );
  const plausibleScriptUrl =
    normalizeString(
      env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT ?? env.PLAUSIBLE_SCRIPT
    ) || "https://plausible.io/js/script.manual.js";
  const plausibleApiHost =
    normalizeString(
      env.NEXT_PUBLIC_PLAUSIBLE_API_HOST ?? env.PLAUSIBLE_API_HOST
    ) || "https://plausible.io/api/event";

  const analyticsConfig = {
    enabled:
      provider !== "none" &&
      (provider === "vercel" || (provider === "plausible" && !!plausibleDomain)),
    provider,
    vercel: {
      enabled: provider === "vercel",
      debug: parseBoolean(
        env.NEXT_PUBLIC_VERCEL_ANALYTICS_DEBUG ?? env.VERCEL_ANALYTICS_DEBUG,
        false
      ),
    },
    plausible: {
      enabled: provider === "plausible" && !!plausibleDomain,
      domain: plausibleDomain,
      scriptUrl: plausibleScriptUrl,
      apiHost: plausibleApiHost,
      trackLocalhost: parseBoolean(
        env.NEXT_PUBLIC_PLAUSIBLE_TRACK_LOCALHOST ?? env.PLAUSIBLE_TRACK_LOCALHOST,
        false
      ),
      hashMode: parseBoolean(
        env.NEXT_PUBLIC_PLAUSIBLE_HASH_MODE ?? env.PLAUSIBLE_HASH_MODE,
        true
      ),
    },
  };

  const sentryDsn = normalizeString(env.SENTRY_DSN);
  const sentryEnvironment = normalizeString(
    env.SENTRY_ENVIRONMENT ?? env.NODE_ENV
  );
  const sentryRelease = normalizeString(env.SENTRY_RELEASE);

  const sentryConfig = {
    enabled: Boolean(sentryDsn),
    dsn: sentryDsn,
    environment: sentryEnvironment,
    release: sentryRelease,
    tracesSampleRate: parseSampleRate(
      env.SENTRY_TRACES_SAMPLE_RATE,
      0.0
    ),
    replaysSessionSampleRate: parseSampleRate(
      env.SENTRY_REPLAYS_SESSION_SAMPLE_RATE,
      0.0
    ),
    replaysOnErrorSampleRate: parseSampleRate(
      env.SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE,
      1.0
    ),
    captureConsole: parseBoolean(
      env.SENTRY_CAPTURE_CONSOLE ?? env.NEXT_PUBLIC_SENTRY_CAPTURE_CONSOLE,
      false
    ),
  };

  return {
    analytics: analyticsConfig,
    sentry: sentryConfig,
    rawEnv: { ...env },
  };
}

module.exports = {
  resolveTelemetryConfig,
  parseBoolean,
  parseSampleRate,
  normalizeString,
};
