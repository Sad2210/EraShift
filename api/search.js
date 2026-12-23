// Vercel Serverless Function: /api/search
// Free zero-key AI Search returning answers in English (en), Hindi (hi), and Urdu (ur)

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const query = String(body.query || "").trim().slice(0, 400);
    if (!query) {
      return res.status(400).json({ ok: false, error: "Please enter a question or topic." });
    }

    const systemPrompt =
      "You are EraShift AI Search, a helpful, accurate, concise knowledge assistant. " +
      "Always respond ONLY with a valid JSON object containing exactly three string keys: " +
      '"en" (clear English answer, 3-5 sentences), ' +
      '"hi" (natural Hindi answer in Devanagari script, 3-5 sentences), and ' +
      '"ur" (natural Urdu answer in Urdu/Arabic script, 3-5 sentences). ' +
      "No markdown code fences, no extra keys, no commentary outside the JSON.";

    const userPrompt = `Answer this user query clearly and accurately in English, Hindi (Devanagari), and Urdu:\n"${query}"`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 11000);

    const aiRes = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        model: "openai",
        jsonMode: true,
        seed: Math.floor(Math.random() * 100000)
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!aiRes.ok) {
      return res.status(200).json({ ok: false, source: "fallback_needed", status: aiRes.status });
    }

    let raw = (await aiRes.text()).trim();
    // Strip markdown code fences if present
    raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

    // Extract JSON object if wrapped in prose
    const firstBrace = raw.indexOf("{");
    const lastBrace = raw.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      raw = raw.slice(firstBrace, lastBrace + 1);
    }

    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return res.status(200).json({ ok: false, source: "fallback_needed", reason: "invalid_json" });
    }

    const en = String(parsed.en || "").trim();
    const hi = String(parsed.hi || "").trim();
    const ur = String(parsed.ur || "").trim();

    if (!en && !hi && !ur) {
      return res.status(200).json({ ok: false, source: "fallback_needed" });
    }

    return res.status(200).json({
      ok: true,
      source: "ai",
      query,
      answers: {
        en: en || hi || ur,
        hi: hi || en || ur,
        ur: ur || en || hi
      }
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      source: "fallback_needed",
      reason: err && err.name === "AbortError" ? "timeout" : "unavailable"
    });
  }
};
