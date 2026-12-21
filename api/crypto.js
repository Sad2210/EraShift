// Vercel Serverless Function: /api/crypto
// Live Top Crypto Assets + Pi Network ($PI) via CoinGecko public API (no API key needed)

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", icon: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { id: "solana", symbol: "SOL", name: "Solana", icon: "◎" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", icon: "◆" },
  { id: "ripple", symbol: "XRP", name: "XRP", icon: "✕" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", icon: "Ð" },
  { id: "cardano", symbol: "ADA", name: "Cardano", icon: "₳" },
  { id: "pi-network", symbol: "PI", name: "Pi Network", icon: "π" }
];

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");

  try {
    const ids = COINS.map(c => c.id).join(",");
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,inr&include_24hr_change=true`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    let data = {};
    try {
      const r = await fetch(url, {
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0 EraShiftCryptoBot/1.0", "Accept": "application/json" }
      });
      if (!r.ok) throw new Error("CoinGecko status " + r.status);
      data = await r.json();
    } finally {
      clearTimeout(timer);
    }

    const assets = COINS.map(c => {
      const row = data[c.id];
      if (!row || typeof row.usd !== "number") return null;
      return {
        id: c.id,
        symbol: c.symbol,
        name: c.name,
        icon: c.icon,
        usd: row.usd,
        inr: typeof row.inr === "number" ? row.inr : null,
        change24h: typeof row.usd_24h_change === "number" ? row.usd_24h_change : 0
      };
    }).filter(Boolean);

    res.status(200).json({
      status: assets.length > 0 ? "ok" : "empty",
      updatedAt: new Date().toISOString(),
      assets
    });
  } catch (err) {
    res.status(200).json({ status: "error", assets: [] });
  }
};
