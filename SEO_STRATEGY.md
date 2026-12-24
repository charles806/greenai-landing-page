# Green AI — SEO Strategy

Production domain: **https://www.greenai.cv** — the only public route today is `/` (login lives at `https://www.greenai.cv/login`, outside this app).

All keyword items below are **hypotheses for validation**, not measured data. No search volume, difficulty or traffic figures have been invented. Validate in Google Search Console (Queries tab) and Bing Webmaster Tools after launch.

## Brand disambiguation

"Green AI" is widely used for environmental/sustainability computing research. Copy and metadata must make clear Green AI (greenai.cv) is a **software product — an AI-powered workspace** — not a sustainability research project. Keep the "AI workspace" phrase near the brand in titles, hero copy and structured data.

## Primary positioning

| Priority | Positioning phrase | Intent | Target |
|---|---|---|---|
| 1 | AI workspace | Commercial / navigational | Homepage `<title>`, H1, meta description, Org/WebSite JSON-LD |
| 2 | AI workspace for developers and creators | Commercial | Homepage title/description, hero, FAQ |
| 3 | AI-powered workspace for research, writing and coding | Commercial | Homepage title/description, Features section |

## Supporting intents (homepage sections; later dedicated pages)

| Intent phrase | Intent type | Where it is served today | Future page |
|---|---|---|---|
| AI research assistant | Commercial investigation | `#features` (AI research assistant card) | `/product#research` |
| AI writing assistant | Commercial investigation | `#features` (AI writing assistant card) | `/product#write` |
| AI coding assistant | Commercial investigation | `#features` (AI coding assistant card) | `/product#code` |
| AI image creation / AI image generator | Commercial | `#features` (AI image creation card) | `/product#images` |
| AI learning assistant | Informational | `#features` (AI learning assistant card) | `/product#learn` |
| AI productivity workspace / all-in-one AI workspace | Commercial | Homepage H1, description, Features intro | `/product` |
| AI tools for developers | Commercial / listicle intent | How It Works, FAQ | `/product` |
| Multiple AI models in one workspace | Commercial | `#model-ecosystem` | `/models` |
| Bring your own model / BYOM / BYOK | Commercial | `#model-ecosystem`, pricing FAQ | `/models`, `/pricing` |
| AI workspace pricing / AI subscription plans | Transactional | `#pricing-preview` (marked **proposed**) | `/pricing` (only after pricing is approved) |

## Content facts that must stay accurate

- Capabilities: research, writing, coding, image creation, learning.
- Available model providers: **Gemini, OpenAI**. Coming soon: **Claude, DeepSeek**. Never describe Claude/DeepSeek as available.
- Model selection is currently **automatic** — users do not pick a model per task.
- Bring Your Own Model is supported for compatible integrations; do not promise specific integrations.
- Pricing is **proposed** (`PRICING_IS_PROPOSED`); never put prices in metadata or structured data.
- "Interactive preview" responses in How It Works are simulated on-device — say so, don't present as live AI.

## Recommended page targeting (future architecture — do not create empty pages)

| Route | Title (≤60 chars) | Description focus | Primary intent | Structured data |
|---|---|---|---|---|
| `/` | Green AI \| AI Workspace for Research, Writing & Coding | All five capabilities, Gemini/OpenAI, BYOM | Brand + "AI workspace" | Organization, WebSite, SoftwareApplication |
| `/product` | Green AI Product \| AI Research, Writing, Coding & Image Tools | Explain each capability with original screenshots/examples | Five capability intents | SoftwareApplication (with `featureList`), BreadcrumbList |
| `/models` | Supported AI Models \| Green AI | Gemini & OpenAI available; Claude & DeepSeek coming soon; automatic selection; BYOM | Multiple AI models, BYOM | WebPage, BreadcrumbList (no fake offers) |
| `/pricing` | Green AI Pricing \| Plans, Credits & BYOK | Final approved plans, credits/quotas, BYOK | Transactional pricing | Only after approval: `Product`/`Offer` if real offers exist |
| `/about` | About Green AI \| The AI Workspace Team | Who builds Green AI and why (only verified facts) | Brand trust | Organization, AboutPage, BreadcrumbList |

Add each new route to `app/sitemap.ts` and give it its own `metadata` (unique title via template, unique description, `alternates.canonical`, `openGraph.url`). Use `app/opengraph-image.tsx` as the shared fallback until page-specific art exists.

## Search-result title patterns observed

Competitor and category results for "AI workspace" tend to use:

- `Brand | All-in-one AI workspace for X and Y`
- `Brand — AI workspace for research, writing & coding`
- `Brand: AI chat, writing, coding and image generation`

Green AI's homepage title follows the `Brand | Positioning` pattern; future pages use the root template `%s | Green AI`.

## Internal linking plan

- Header/footer link only to real destinations (homepage section anchors today; real routes once implemented). See `lib/site.ts`.
- When `/product`, `/models`, `/pricing`, `/about` ship, swap `lib/site.ts` hrefs to those routes and add contextual links from FAQ answers and feature cards.
- Every link uses descriptive anchor text (avoid bare "Click here").

## Not doing (deliberately)

- No FAQPage JSON-LD (Google discontinued FAQ rich results).
- No fake reviews, ratings, aggregateRating, offers, addresses, contacts or social profiles.
- No `llms.txt` as a ranking play.
- No doorway pages or keyword-stuffed copy.
