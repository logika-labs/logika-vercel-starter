# Vercel starter

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flogika-labs%2Flogika-vercel-starter)

A Next.js app with Logika's enhancer started in `instrumentation.ts`, and the AI SDK's OpenTelemetry integration registered after it, so model calls arrive as spans beside the app's. `POST /api/orders` places an order; `POST /api/ask` asks a model through Vercel's AI Gateway. The ledger, `logika.json`, declares one event, `order`, whose amount must be positive.

## Set it up

You need the `logika` CLI (`curl -fsSL https://logika.host/install.sh | sh`) and a Logika account. In a clone of this repository:

```sh
logika login      # pick or create a project: its id goes into logika.json, a token into .env
logika sync       # send the starter's ledger, so what the app sends is judged by it
logika api keys create '{"ledger": "starter", "env": "prod"}'   # its secret is the app's key
```

Deploy it with the button above, or import your copy of this repository as a Vercel project: through Vercel's git integration each deployment carries its commit to Logika by itself. From the CLI, pass the commit: `npx vercel deploy --prod --env LOGIKA_COMMIT=$(git rev-parse HEAD)`. Then give it the key: connect it through Logika's Vercel integration, which sets the variable for Production, or set `OTEL_EXPORTER_OTLP_HEADERS` to `authorization=Bearer%20ls_…` yourself and redeploy. `/api/ask` needs the AI Gateway enabled on the Vercel team (locally, `AI_GATEWAY_API_KEY`).

## Try it

```sh
curl -X POST https://<your-app>.vercel.app/api/orders -d '{"amount": 12.5}'   # an order
curl -X POST https://<your-app>.vercel.app/api/orders -d '{"amount": -3}'     # an order the ledger refuses
```

Within five minutes the console shows the second as an issue, `order: amount must be > 0`, and `logika query` lists it for your coding agent. `logika init` adds the agent's hooks and skills when you build on the starter.

Guide: https://logika.host/docs/vercel/
