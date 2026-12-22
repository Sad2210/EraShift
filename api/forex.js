// Vercel Serverless Function: /api/forex
// Free Live Forex Exchange Rates (open.er-api.com) + Live Forex News RSS (no API key needed)

const PAIRS = [
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" }
];

const FOREX_FEEDS = [
  { id: "fxstreet", name: "FXStreet", url: "https://www.fxstreet.com/rss/news", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" },
  { id: "investing", name: "Investing Forex", url: "https://www.investing.com/rss/news_1.rss", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" }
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
    const ratePromise = (async () => {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), 7000);
      try {
        const r = await fetch("https://open.er-api.com/v6/latest/USD", { signal: c.signal });
        if (!r.ok) return [];
        const d = await r.json();
        if (!d || !d.rates) return [];
        return PAIRS.map(p => ({
          code: p.code,
          name: p.name,
          flag: p.flag,
          rate: typeof d.rates[p.code] === "number" ? d.rates[p.code] : null
        })).filter(x => x.rate !== null);
      } catch (e) {
        return [];
      } finally {
        clearTimeout(t);
      }
    })();

    const feedPromises = FOREX_FEEDS.map(async (feed) => {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), 7000);
      try {
        const r = await fetch(feed.url, {
          signal: c.signal,
          headers: { "User-Agent": "Mozilla/5.0 EraShiftForexBot/1.0" }
        });
        if (!r.ok) return [];
        const xml = await r.text();
        return parseItems(xml, feed);
      } catch (e) {
        return [];
      } finally {
        clearTimeout(t);
      }
    });

    const [rates, ...newsLists] = await Promise.all([ratePromise, ...feedPromises]);
    const items = newsLists.flat().sort((a, b) => b.ts - a.ts);

    res.status(200).json({
      status: (rates.length > 0 || items.length > 0) ? "ok" : "empty",
      updatedAt: new Date().toISOString(),
      rates,
      items: items.slice(0, 16)
    });
  } catch (err) {
    res.status(200).json({ status: "error", rates: [], items: [] });
  }
};
