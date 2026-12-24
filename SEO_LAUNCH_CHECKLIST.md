# Green AI — SEO Launch Checklist

Production domain: **https://www.greenai.cv**
Nothing in the Google/Bing sections below has been performed yet — these are manual steps for whoever controls the domain and deployment.

## Before launch (engineering)

- [ ] Set `GOOGLE_SITE_VERIFICATION` in Vercel → Project Settings → Environment Variables → Production and redeploy (metadata only emits the tag when the variable is set; no fake tokens).
- [ ] Set `BING_SITE_VERIFICATION` the same way (`msvalidate.01` meta tag).
- [ ] Confirm Vercel production build env has `VERCEL_ENV=production` (automatic on Vercel). Preview/deployments get `Disallow: /` in `robots.txt` and `noindex` meta automatically from `lib/seo.ts` (`IS_INDEXABLE`).
- [ ] `www.greenai.cv` must be the canonical host — redirect apex `greenai.cv` → `www.greenai.cv` in Vercel Domains.
- [ ] Confirm `https://www.greenai.cv/login` is the live login URL (used by all "Get Started" CTAs).
- [ ] Replace placeholder favicon/icon/apple-icon/OG brand mark with the official logo when available (`app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`, `components/layout/BrandLogo.tsx`).
- [ ] Decide whether `/animation-lab` should stay deployed in production (it's `noindex` either way); block it at the edge if not.
- [ ] Replace `public/logo.png` (used in Organization JSON-LD) with an official square logo asset if branding changes.

## Google Search Console

1. Go to Search Console → Add property → **Domain** property for `greenai.cv` (covers www + apex).
2. Verify ownership by **DNS TXT record** added at the DNS provider.
3. Once the production site is live, open **Sitemaps** → submit `sitemap.xml` (resolves to `https://www.greenai.cv/sitemap.xml`).
4. Use **URL Inspection** → enter `https://www.greenai.cv/` → confirm "URL is on Google" / request **Request indexing** after deploy.
5. Check **Pages** for excluded `noindex` routes and confirm `/animation-lab` is excluded, `robots.txt` is reachable, and there are no soft-404s.
6. Monitor **Performance** (Queries/Pages) weekly; use it to validate `SEO_STRATEGY.md` keyword hypotheses instead of guessing.

## Bing Webmaster Tools

1. Go to Bing Webmaster Tools → Add site → `https://www.greenai.cv` (import from Google Search Console if easier).
2. Verify via `BING_SITE_VERIFICATION` meta tag (preferred, after the env var is set) or DNS.
3. Submit `https://www.greenai.cv/sitemap.xml` in **Sitemaps**.
4. Review **Site Explorer / Crawl Control** for crawl errors and **IndexNow** (optional; not wired up yet).
5. Check **Search Performance** after 1–2 weeks.

## Post-deploy verification

```bash
curl -sI https://www.greenai.cv/ | head -1
curl -s https://www.greenai.cv/ | grep -oE '<title>[^<]+|<meta name="description"[^>]+|<link rel="canonical"[^>]+|og:image[^>]+|twitter:card[^>]+'
curl -s https://www.greenai.cv/robots.txt
curl -s https://www.greenai.cv/sitemap.xml
```

- [ ] Validate JSON-LD in Google Rich Results Test / Schema Markup Validator.
- [ ] Validate social preview in X Card Validator / Facebook Sharing Debugger.
- [ ] Re-run Lighthouse/CWV on the deployed production URL (never trust scores from a preview).
