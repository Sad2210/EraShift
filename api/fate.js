module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const name = String(body.name || "").trim().slice(0, 80);
    const dob = String(body.dob || "").trim().slice(0, 30);
    const birthTime = String(body.birthTime || "").trim().slice(0, 30);
    const birthPlace = String(body.birthPlace || "").trim().slice(0, 80);
    const question = String(body.question || "").trim().slice(0, 300);
    const lang = ["en", "hi", "ur"].includes(body.lang) ? body.lang : "en";
    const zodiac = String(body.zodiac || "").trim().slice(0, 60);
    const rashi = String(body.rashi || "").trim().slice(0, 60);
    const lifePath = String(body.lifePath || "").trim().slice(0, 10);
    const moonPhase = String(body.moonPhase || "").trim().slice(0, 60);
    const palm = body.palm || {};

    if (!name && !dob && !question) {
      return res.status(400).json({ ok: false, error: "Please enter a name, date of birth, or question." });
    }

    const langInstruction =
      lang === "hi"
        ? "Write the entire reading in natural, warm, respectful Hindi (Devanagari script)."
        : lang === "ur"
        ? "Write the entire reading in natural, warm, respectful Urdu (Nastaliq/Arabic script)."
        : "Write the entire reading in warm, inspiring, clear English.";

    const userPrompt = [
      `You are EraShift's Cosmic Palmistry, Vedic/Western Astrology, and Astronomy Guide.`,
      langInstruction,
      `Create a structured, insightful, uplifting reading (450–650 words) for entertainment and self-reflection. Do not give medical diagnoses, guaranteed financial predictions, or fearful/negative prophecies.`,
      `User details:`,
      `- Name: ${name || "Cosmic Seeker"}`,
      dob ? `- Date of Birth: ${dob}` : null,
      birthTime ? `- Birth Time: ${birthTime}` : null,
      birthPlace ? `- Birth Place: ${birthPlace}` : null,
      zodiac ? `- Sun Sign: ${zodiac}` : null,
      rashi ? `- Vedic Rashi: ${rashi}` : null,
      lifePath ? `- Life Path Number: ${lifePath}` : null,
      moonPhase ? `- Birth Moon Phase: ${moonPhase}` : null,
      palm.heart || palm.head || palm.life || palm.fate
        ? `- Palm Lines: Heart=${palm.heart || "Balanced"}, Head=${palm.head || "Clear"}, Life=${palm.life || "Steady"}, Fate=${palm.fate || "Rising"}`
        : null,
      question ? `- User's Specific Question: "${question}"` : null,
      `Use exactly these markdown headings (translated into the target language):`,
      `## 1. Cosmic Personality & Destiny Overview`,
      `## 2. Palmistry Reading (Heart, Head, Life & Fate Lines)`,
      `## 3. Astronomy & Celestial Birth Alignment`,
      `## 4. Career, Growth & Relationships Outlook`,
      question ? `## 5. Guidance for Your Question` : `## 5. Practical Cosmic Advice for the Coming Months`
    ].filter(Boolean).join("\n");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const aiRes = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: "You are a warm, knowledgeable palmistry, astronomy, and astrology guide for EraShift." },
          { role: "user", content: userPrompt }
        ],
        model: "openai",
        seed: Math.floor(Math.random() * 100000)
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!aiRes.ok) {
      return res.status(200).json({ ok: false, source: "fallback_needed", status: aiRes.status });
    }

    const readingText = (await aiRes.text()).trim();
    if (!readingText || readingText.length < 80) {
      return res.status(200).json({ ok: false, source: "fallback_needed" });
    }
    // Guarantee target script for Hindi & Urdu (fallback if AI replied in English)
    if (lang === "hi") {
      const devCount = (readingText.match(/[\u0900-\u097F]/g) || []).length;
      if (devCount < 40) return res.status(200).json({ ok: false, source: "fallback_needed", reason: "wrong_script" });
    } else if (lang === "ur") {
      const urCount = (readingText.match(/[\u0600-\u06FF]/g) || []).length;
      if (urCount < 40) return res.status(200).json({ ok: false, source: "fallback_needed", reason: "wrong_script" });
    }

    return res.status(200).json({
      ok: true,
      source: "ai",
      reading: readingText
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      source: "fallback_needed",
      reason: err && err.name === "AbortError" ? "timeout" : "unavailable"
    });
  }
}
