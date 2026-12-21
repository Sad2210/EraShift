// Vercel Serverless Function: /api/cricket
// Live Cricket Scores ticker & breaking Cricket RSS headlines (no API key needed)

const SCORE_FEED = "https://static.cricinfo.com/rss/livescores.xml";
const NEWS_FEEDS = [
  { id: "cricinfo", name: "ESPNcricinfo", url: "https://www.espncricinfo.com/rss/content/story/feeds/0.xml", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" },
  { id: "bbcsport", name: "BBC Cricket", url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" }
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

async function fetchXml(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const r = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 EraShiftCricketBot/1.0" }
    });
    if (!r.ok) return "";
    return await r.text();
  } catch (e) {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=240");

  try {
    const [scoreXml, ...newsXmls] = await Promise.all([
      fetchXml(SCORE_FEED),
      ...NEWS_FEEDS.map(f => fetchXml(f.url))
    ]);

    // Parse live scores
    const scores = [];
    const scoreMatches = scoreXml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
    for (let i = 0; i < Math.min(scoreMatches.length, 10); i++) {
      const b = scoreMatches[i];
      const title = decodeXml(pickTag(b, "title"));
      const link = decodeXml(pickTag(b, "link")) || "#";
      if (title) scores.push({ title, link });
    }

    // Parse cricket news
    const items = [];
    newsXmls.forEach((xml, idx) => {
      const feed = NEWS_FEEDS[idx];
      const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
      for (let i = 0; i < Math.min(blocks.length, 8); i++) {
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
    });
    items.sort((a, b) => b.ts - a.ts);

    res.status(200).json({
      status: (scores.length > 0 || items.length > 0) ? "ok" : "empty",
      updatedAt: new Date().toISOString(),
      scores,
      items: items.slice(0, 16)
    });
  } catch (err) {
    res.status(200).json({ status: "error", scores: [], items: [] });
  }
};
