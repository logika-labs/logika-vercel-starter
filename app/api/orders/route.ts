import { SpanStatusCode, trace } from "@opentelemetry/api";

const tracer = trace.getTracer("starter");

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as {
    amount?: unknown;
  } | null;
  const amount = Number(body?.amount);
  if (!Number.isFinite(amount)) {
    return Response.json(
      { error: 'send {"amount": 12.5}' },
      { status: 400 },
    );
  }
  const order_id = crypto.randomUUID();
  return tracer.startActiveSpan(
    "order",
    { attributes: { order_id, amount: amount.toFixed(2) } },
    async (span) => {
      try {
        // Store the order here: whatever this awaits is inside the span.
        return Response.json({ order_id, amount }, { status: 201 });
      } catch (error) {
        span.recordException(error as Error);
        span.setStatus({ code: SpanStatusCode.ERROR });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}
