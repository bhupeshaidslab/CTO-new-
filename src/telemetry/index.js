const {
  resolveTelemetryConfig,
  parseBoolean,
  parseSampleRate,
  normalizeString,
} = require("./environment");
const {
  schedule,
  loadVercelAnalytics,
  loadPlausibleAnalytics,
  initialiseSentry,
  trackCustomEvent,
  isBrowserEnvironment,
} = require("./providers");

let activeProvider = "none";

function bootstrapTelemetry(options = {}) {
  const config = options.config || resolveTelemetryConfig(options.env);
  activeProvider = config.analytics?.enabled ? config.analytics.provider : "none";

  const outcomes = {
    analytics: false,
    sentry: false,
  };

  const tasks = [];

  if (config.analytics && config.analytics.enabled) {
    const provider = config.analytics.provider;
    if (provider === "vercel") {
      tasks.push(
        schedule(() => loadVercelAnalytics(config.analytics.vercel), "vercel")
          .then((result) => {
            outcomes.analytics = result;
            return result;
          })
      );
    } else if (provider === "plausible") {
      tasks.push(
        schedule(
          () => loadPlausibleAnalytics(config.analytics.plausible),
          "plausible"
        ).then((result) => {
          outcomes.analytics = result;
          return result;
        })
      );
    }
  }

  if (config.sentry && config.sentry.enabled) {
    if (isBrowserEnvironment()) {
      tasks.push(
        schedule(() => initialiseSentry(config.sentry), "sentry").then(
          (result) => {
            outcomes.sentry = result;
            return result;
          }
        )
      );
    } else {
      // Allow server-side environments to initialise immediately without scheduling.
      tasks.push(
        initialiseSentry(config.sentry).then((result) => {
          outcomes.sentry = result;
          return result;
        })
      );
    }
  }

  const ready =
    tasks.length > 0
      ? Promise.allSettled(tasks).then(() => ({ ...outcomes }))
      : Promise.resolve({ ...outcomes });

  return {
    config,
    ready,
    outcomes,
    track: (name, payload) => trackCustomEvent(activeProvider, name, payload),
  };
}

function trackTelemetryEvent(name, payload = {}, overrideProvider) {
  const provider = overrideProvider || activeProvider;
  return trackCustomEvent(provider, name, payload);
}

function getActiveTelemetryProvider() {
  return activeProvider;
}

module.exports = {
  bootstrapTelemetry,
  trackTelemetryEvent,
  getActiveTelemetryProvider,
  resolveTelemetryConfig,
  parseBoolean,
  parseSampleRate,
  normalizeString,
};
