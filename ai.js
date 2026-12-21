// Vercel Serverless Function: /api/ai
// Live AI & Tech RSS News Feed (no API key needed)

const FEEDS = [
  { id: "techcrunch", name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" },
  { id: "verge", name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", color: "text-violet-300 border-violet-400/35 bg-violet-500/15" },
  { id: "mittr", name: "MIT Tech Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "openai", name: "OpenAI News", url: "https://openai.com/news/rss.xml", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" }
];

function decodeXml(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pickTag(xml, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = xml.match(re);
  return m ? m[1] : "";
}

function pickAtomLink(xml) {
  const m = xml.match(/<link[^>]*href="([^"]+)"[^>]*\/?>/i);
  return m ? m[1] : "";
}

function parseFeed(xmlText, feed) {
  const items = [];
  const isAtom = !/<item\b/i.test(xmlText) && /<entry\b/i.test(xmlText);
  const blocks = xmlText.match(isAtom ? /<entry\b[\s\S]*?<\/entry>/gi : /<item\b[\s\S]*?<\/item>/gi) || [];

  for (let i = 0; i < Math.min(blocks.length, 6); i++) {
    const b = blocks[i];
    const title = decodeXml(pickTag(b, "title"));
    const link = isAtom
      ? (pickAtomLink(b) || decodeXml(pickTag(b, "link")) || "#")
      : (decodeXml(pickTag(b, "link")) || "#");
    const rawDesc = pickTag(b, isAtom ? "summary" : "description") || pickTag(b, "content");
    const summary = decodeXml(rawDesc).slice(0, 175);
    const pubDate = decodeXml(pickTag(b, isAtom ? "updated" : "pubDate")) || decodeXml(pickTag(b, "published"));
    if (!title) continue;
    items.push({
      id: `${feed.id}-${i}-${link.slice(-10)}`,
      sourceId: feed.id,
      sourceName: feed.name,
      sourceColor: feed.color,
      title,
      summary,
      link,
      pubDate,
      ts: Date.parse(pubDate) || 0
    });
  }
  return items;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

  try {
    const results = await Promise.allSettled(
      FEEDS.map(async (feed) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const r = await fetch(feed.url, {
            signal: controller.signal,
            headers: { "User-Agent": "Mozilla/5.0 EraShiftAIBot/1.0" }
          });
          if (!r.ok) return [];
          const xml = await r.text();
          return parseFeed(xml, feed);
        } finally {
          clearTimeout(timer);
        }
      })
    );

    const merged = [];
    for (const r of results) {
      if (r.status === "fulfilled" && Array.isArray(r.value)) merged.push(...r.value);
    }
    merged.sort((a, b) => b.ts - a.ts);

    res.status(200).json({
      status: merged.length > 0 ? "ok" : "empty",
      updatedAt: new Date().toISOString(),
      items: merged.slice(0, 24)
    });
  } catch (err) {
    res.status(200).json({ status: "error", items: [] });
  }
};
