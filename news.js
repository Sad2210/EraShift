// Vercel Serverless Function: /api/news
// Fetches live World News RSS feeds server-side (zero CORS issues, edge-cached 3 min)

const FEEDS = [
  { id: "bbc", name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", color: "text-rose-300 border-rose-400/35 bg-rose-500/15" },
  { id: "aljazeera", name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "un", name: "UN News", url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" },
  { id: "guardian", name: "The Guardian", url: "https://www.theguardian.com/world/rss", color: "text-indigo-300 border-indigo-400/35 bg-indigo-500/15" }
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

function parseRssItems(xmlText, feed) {
  const items = [];
  const matches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (let i = 0; i < Math.min(matches.length, 6); i++) {
    const block = matches[i];
    const title = decodeXml(pickTag(block, "title"));
    const link = decodeXml(pickTag(block, "link")) || "#";
    const summary = decodeXml(pickTag(block, "description")).slice(0, 175);
    const pubDate = decodeXml(pickTag(block, "pubDate"));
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
  res.setHeader("Cache-Control", "s-maxage=180, stale-while-revalidate=300");

  try {
    const results = await Promise.allSettled(
      FEEDS.map(async (feed) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const r = await fetch(feed.url, {
            signal: controller.signal,
            headers: { "User-Agent": "Mozilla/5.0 EraShiftNewsBot/1.0" }
          });
          if (!r.ok) return [];
          const xml = await r.text();
          return parseRssItems(xml, feed);
        } finally {
          clearTimeout(timer);
        }
      })
    );

    const merged = [];
    for (const r of results) {
      if (r.status === "fulfilled" && Array.isArray(r.value)) {
        merged.push(...r.value);
      }
    }
    merged.sort((a, b) => b.ts - a.ts);

    res.status(200).json({
      status: merged.length > 0 ? "ok" : "empty",
      updatedAt: new Date().toISOString(),
      items: merged.slice(0, 24)
    });
  } catch (err) {
    res.status(500).json({ status: "error", items: [] });
  }
};
