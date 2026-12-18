import { generateText } from "ai";

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as {
    question?: unknown;
  } | null;
  if (typeof body?.question !== "string") {
    return Response.json(
      { error: 'send {"question": "…"}' },
      { status: 400 },
    );
  }
  // Through Vercel's AI Gateway: on Vercel it signs in by itself, locally with AI_GATEWAY_API_KEY.
  const { text } = await generateText({
    model: "openai/gpt-5-mini",
    prompt: body.question,
    telemetry: { functionId: "ask" },
  });
  return Response.json({ answer: text });
}
