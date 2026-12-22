// Vercel Serverless Function: /api/trending
// Live Trending News RSS (Google News Top Stories, BBC Technology, The Guardian International — no API key needed)

const FEEDS = [
  { id: "gnews", name: "Google Top", url: "https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en", color: "text-orange-300 border-orange-400/35 bg-orange-500/15" },
  { id: "bbctech", name: "BBC Tech", url: "https://feeds.bbci.co.uk/news/technology/rss.xml", color: "text-fuchsia-300 border-fuchsia-400/35 bg-fuchsia-500/15" },
  { id: "guardian-int", name: "Guardian Global", url: "https://www.theguardian.com/international/rss", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" }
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
    const pubDate = decodeXml(pickTag(b, "pubDate"));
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
            headers: { "User-Agent": "Mozilla/5.0 EraShiftTrendingBot/1.0" }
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
