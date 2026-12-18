// One OpenTelemetry API for every route, the one logika-otel registers with: bundled, each kind of route has a copy
// of its own, and a Pages Router route loaded before instrumentation.ts runs would trace into nothing.
export default { serverExternalPackages: ["@opentelemetry/api"] };
