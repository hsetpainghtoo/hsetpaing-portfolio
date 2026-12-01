# SEO Roast Roadmap: hsetpaing-portfolio.vercel.app (2026-12-02)

Verdict: your best sales page does not exist yet. `/services` lives only on an unmerged branch, and the live site has no sitemap or robots file.

Checked: the live site (`main`), and the `hph-refine` branch on a local production build. No Search Console, Ahrefs or DataForSEO data was available, so indexing and link counts below are not measured.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | REVENUE | `/services` is not live: it is only on `hph-refine` (PR #22) | The one page that sells to clients cannot be found, crawled or shared | Merge PR #22 and let Vercel deploy | Hset | next |
| 2 | REVENUE | No `sitemap.xml` on the live site | Google and Bing discover pages only by following links, slowly | `app/sitemap.ts` lists all 6 pages | agent | shipped in branch |
| 3 | REVENUE | No `robots.txt` on the live site | No sitemap pointer for crawlers; nothing private is marked | `app/robots.ts`: allow all crawlers (incl. Bing and AI search), disallow `/api/`, link the sitemap | agent | shipped in branch |
| 4 | REVENUE | No canonical tags on any page | Query-string and preview-URL duplicates can split ranking signals | Canonical per page (`/`, `/services`, `/projects`, `/about`, `/contact`, `/privacy`) | agent | shipped in branch |
| 5 | REVENUE | Custom domain `www.hsetpainghtoo.com` is set up in Vercel but does not resolve | If it goes live without a redirect, two copies of the site compete | Decide the main domain. When it works: change `site.url` in `lib/projects.ts` (one line), and in Vercel set the other domain to redirect to it | Hset | decide |
| 6 | REVENUE | Site not verified in Google Search Console or Bing Webmaster Tools | No indexing data, no way to submit the sitemap or see search terms | Verify the domain in Search Console, submit `/sitemap.xml`, then import it into Bing Webmaster Tools | Hset | after #1 |
| 7 | REVENUE | Only 1 in-content link points to `/services` (the home hero line); nav and footer do not count | Google sees little evidence that `/services` is an important page | Add a sentence linking to `/services` on `/projects` (intro) and `/about` (what I do). Run the internal-linking skill if more pages are added | Hset + agent | next |
| 8 | REVENUE | Services title lacked a place | Searches like "web developer Bangkok" had nothing to match | Title is now "Web Development & Digital Solutions in Bangkok" | agent | shipped in branch |
| 9 | COMPOUNDING | No structured data for who you are or what you sell | AI answers and rich results have to guess | `Person` on the home page; `Service` + `Offer` (฿12,000, THB) and `FAQPage` on `/services`, built from the same data as the page | agent | shipped in branch |
| 10 | COMPOUNDING | No link loop from client work | Every Starter site you ship is a free link you are not collecting | Ask Starter clients for a small "Website by Hset Paing" footer credit linking to the home page (brand-name anchor, not keywords) | Hset | per client |
| 11 | COMPOUNDING | No Google Business Profile for your own service | You sell GBP setup to clients but are not in Maps results for "web developer Bangkok" | Create a service-area profile (no public address needed) linking to `/services` | Hset | optional |

## Passed

- 404s: unknown URLs return a real 404 (the catch-all route calls `notFound()`).
- No locale sprawl, no programmatic routes, no thin pages.
- First screen on `/services`: headline, value line and both CTAs visible at 1280px and 375px.
- Prices are plain text in the server HTML: GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot all see ฿12,000, ฿7,200, ฿1,400 and ฿400 without running JavaScript.
- No login wall: every contact route (Messenger, Viber, LINE, email) works without an account.

## Verify after merge

```bash
curl -A Bingbot https://hsetpaing-portfolio.vercel.app/robots.txt
curl -s https://hsetpaing-portfolio.vercel.app/sitemap.xml | grep -o "<loc>[^<]*</loc>"
curl -s https://hsetpaing-portfolio.vercel.app/services | grep -o '<link rel="canonical"[^>]*>'
curl -s -o /dev/null -w '%{http_code}\n' https://hsetpaing-portfolio.vercel.app/no-such-page-xyz   # 404
```

Then paste the `/services` URL into Google's Rich Results Test to confirm the FAQ and Offer data.

## Fluff (ignore until rows above ship)

- Root `keywords` meta lists "Singapore" and "Myanmar"; search engines ignore the tag.
- Pages other than home and `/services` reuse the home page's `og:url`; share previews still work.
- `/services` title is about 70 characters, so Google may trim "| Hset Paing Htoo".
