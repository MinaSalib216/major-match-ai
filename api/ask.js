// Serverless function (Vercel Node runtime). Keeps the Anthropic API key
// server-side — the browser only ever talks to this endpoint, never to
// api.anthropic.com directly, so the key can never leak into client JS.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error: "Server is missing ANTHROPIC_API_KEY. Add it as an environment variable in your deployment.",
    });
    return;
  }

  const { system, user, max_tokens } = req.body || {};
  if (!user) {
    res.status(400).json({ error: 'Missing "user" in request body.' });
    return;
  }

  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5-20251001";

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: max_tokens || 1000,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(502).json({ error: "Could not reach Anthropic." });
  }
}
