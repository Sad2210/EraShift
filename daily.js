// Vercel Serverless Function: /api/daily
// Live Daily Updates RSS Feed (NPR World, DW News, BBC Top Stories — no API key needed)

const FEEDS = [
  { id: "bbc-top", name: "BBC Top", url: "https://feeds.bbci.co.uk/news/rss.xml", color: "text-sky-300 border-sky-400/35 bg-sky-500/15" },
  { id: "npr", name: "NPR World", url: "https://feeds.npr.org/1004/rss.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "dw", name: "DW News", url: "https://rss.dw.com/rdf/rss-en-top", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" }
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

function parseItems(xmlText, feed) {
  const items = [];
  const blocks = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (let i = 0; i < Math.min(blocks.length, 6); i++) {
    const b = blocks[i];
    const title = decodeXml(pickTag(b, "title"));
    const link = decodeXml(pickTag(b, "link")) || "#";
    const summary = decodeXml(pickTag(b, "description")).slice(0, 175);
    const pubDate = decodeXml(pickTag(b, "pubDate") || pickTag(b, "dc:date"));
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
  res.setHeader("Cache-Control", "s-maxage=180, stale-while-revalidate=360");

  try {
    const results = await Promise.allSettled(
      FEEDS.map(async (feed) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const r = await fetch(feed.url, {
            signal: controller.signal,
            headers: { "User-Agent": "Mozilla/5.0 EraShiftDailyBot/1.0" }
          });
          if (!r.ok) return [];
          const xml = await r.text();
          return parseItems(xml, feed);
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
