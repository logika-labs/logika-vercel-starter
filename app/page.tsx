export default function Home() {
  return (
    <main>
      <p>
        <code>POST /api/orders</code> with <code>{'{"amount": 12.5}'}</code> places an order. An
        amount of 0 or less breaks the ledger&apos;s rule, and Logika raises an issue.
      </p>
      <p>
        <code>POST /api/ask</code> with <code>{'{"question": "…"}'}</code> answers through the AI
        SDK, whose spans Logika stores beside the app&apos;s.
      </p>
    </main>
  );
}
