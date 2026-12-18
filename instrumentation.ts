import ledger from "./logika.json";
import pkg from "./package.json";

export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { init } = await import("logika-otel/node");
  init({ serviceVersion: pkg.version, ledger });
  // The AI SDK's calls become spans on the tracer provider init installed.
  const { registerTelemetry } = await import("ai");
  const { OpenTelemetry } = await import("@ai-sdk/otel");
  registerTelemetry(new OpenTelemetry());
}
