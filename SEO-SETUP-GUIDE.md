# EraShift — SEO & Google Analytics Quick Setup Guide

Your site already includes:
- Unique SEO `<title>`, `<meta name="description">`, `<meta name="keywords">`, `canonical`, and `hreflang` (EN / HI / UR) tags on every HTML page
- Open Graph & X (Twitter) social preview cards (`assets/og-card.svg`) + cosmic favicon (`assets/favicon.svg`)
- Rich Schema.org JSON-LD (`WebSite` + Sitelinks SearchAction, `Organization`, `CollectionPage`, `BreadcrumbList`, `FAQPage`, `VideoGame`)
- Google Analytics 4 (`gtag.js`) + automatic custom event tracking (`article_open`, `country_history_view`, `language_change`, `airdrop_check`, `share_on_x`, `game_over`)
- `robots.txt`, `sitemap.xml`, and `manifest.json`

## 4 Steps to Get Ranked & Recommended by Google
1. **Set Your Real Domain:** Find & replace `https://www.erashift.surf` with your live domain (e.g., `https://yourdomain.com`) in all `.html` files, `robots.txt`, and `sitemap.xml`.
2. **Activate Google Analytics 4 (GA4):** Create a free property at https://analytics.google.com, copy your Measurement ID (`G-NKE9H3KLXH`), and find & replace `G-NKE9H3KLXH` across the `.html` files.
3. **Verify in Google Search Console:** Go to https://search.google.com/search-console, add your domain, copy the verification code, and replace `YOUR_GOOGLE_SEARCH_CONSOLE_CODE` in the HTML `<head>`.
4. **Submit Your Sitemap:** In Google Search Console → **Sitemaps**, submit `sitemap.xml` and click **Request Indexing** on your homepage and key section pages.
