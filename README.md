# AtlasStream IPTV — Website

Brand: **AtlasStream**
Slogan: **"Every match. Every movie. One atlas of TV."**
Homepage title: **IPTV UK, Ireland & NZ — Live TV, Sport & 4K | AtlasStream**
Live domain: https://atlasstream.vercel.app
WhatsApp: +92 342 7308233 (https://wa.me/923427308233)
Email: noumanjan5257@gmail.com

## Important — domain claimability NOT proven

The `atlasstream.vercel.app` subdomain was recommended by rebrand research (2026-12-09) because no live deployment was returned when it was probed, but that does **not** prove it is free or claimable. Only attempting to claim it in the Vercel dashboard proves it. If it is taken, pick the next recommended name (OrbitStream or NovaLumen) and rebrand this package before launch. A UKIPO/EUIPO/IPONZ trade-mark clearance search (Classes 9/38/41/42) is still required before launch, and a matching `.co.uk`/`.com` domain should be bought for the long term.

## What this is

A Netflix-inspired (dark UI, red accent, content rows) IPTV website with original AtlasStream content. It is NOT affiliated with Netflix and uses no Netflix/Prime/Flix/Max branding, trademarks or copy. Titles shown in the content rows are for illustration; actual content availability varies by subscription and region. **Pricing shown:** Basic £19 / 1 month, Standard £49 / 6 months (Most Popular), Premium £69 / 1 year (2 months free), Ultimate £89 / 1 year — no other prices anywhere. No specific licensed channels or channel counts are claimed. Country pages describe channels viewers ask about (UK: BBC/Sky Sports/TNT Sports; Ireland: RTE/Virgin Media/TG4; NZ: TVNZ/Three/Sky Sport) without claiming AtlasStream carries them.

**What changed in the Dec 9, 2026 rebuild (approved in chat):** real Unsplash photos on all content cards with titles as small overlays (all fictional example titles removed); StreamZone-style layout (hero stats, countries grid, 6 "why switch" cards, sports chips, Trending Top 10, Continue Watching with progress bars, devices section, 4-step setup); green WhatsApp icon bottom-right on every page; Poppins headings + Nunito Sans body; HD/4K/8K badges with the honest note that 4K/8K depend on device, content and broadband; pricing as above with WhatsApp order buttons; auto-rotating upcoming matches/events banner (Fury vs Joshua 11 Dec 2026, Big Bash opener 12 Dec 2026, Premier League Matchweek 15, Avengers: Doomsday & Dune: Part Three 18 Dec 2026, F1 Bahrain GP 14 Mar 2027) with venue, date/time, live countdowns and LIVE badge only while on — finished events prune themselves; cards enlarged to 320×470px with smooth auto-scrolling rows (arrows + pause on hover); red atlas-globe logo with orbit ring and play triangle in header/footer plus matching favicon; atlasstream.vercel.app shown as a badge next to the logo, in the footer, on the Contact page and in meta tags. The events list is a snapshot from 8 Dec 2026 — it prunes finished events itself, but keeping it perpetually fresh needs the GitHub/Vercel auto-deploy to be live.

## Pages (20 in sitemap + 404)

Home, IPTV UK, IPTV Ireland, IPTV New Zealand, Movies, TV Series, Sports, Devices, Features, Entertainment, Free Trial, FAQ, Contact, Blog hub, 6 blog guides (UK, Firestick setup, Ireland, New Zealand, Smart TV setup, buffering), 404 (noindex).

## Deploy — GitHub → Vercel (auto-deploy)

1. Push this folder to a GitHub repo (e.g. `atlasstream-iptv`).
2. In Vercel: Add New → Project → Import the Git repo. Framework: Other. No build command, no output directory. Deploy.
3. Claim the domain: Settings → Domains → Add `atlasstream.vercel.app`. If Vercel says it is taken, stop and rebrand before continuing.
4. Check `https://atlasstream.vercel.app/sitemap.xml` shows 20 URLs and `/blog` loads.
5. In Google Search Console, add a new URL-prefix property for `https://atlasstream.vercel.app/`, re-verify ownership (see below), submit `sitemap.xml`, and request indexing for Home, IPTV UK, IPTV Ireland and IPTV New Zealand.

## Search Console — re-verification required

The included Google verification file `googlec21c0584269d1c23.html` was issued for the old `streamnovaiptv.vercel.app` property. It is kept in this package, but a new domain property must be verified in Search Console — Google may issue a new verification file or tag for `atlasstream.vercel.app`. Replace the file if Google gives you a different one, redeploy, then verify.

## Redirects from the old site

Once AtlasStream is live, 301-redirect the old StreamNova URLs to the matching AtlasStream URLs (same paths) so the old site's history does not stay live as duplicate content. Do not leave both sites live.

## SEO notes

- Every page has a unique title, meta description, one H1, canonical, Open Graph/Twitter tags, hreflang (en-GB/en-IE/en-NZ + x-default) and JSON-LD (Organization, WebSite, WebPage, Breadcrumb, FAQ/Article where relevant).
- `keyword-research.csv` maps the top relevant keywords from the Google Keyword Planner export (2026-12-07) to pages. Volumes are planner figures from that export, not guarantees.
- Before taking payments, add real Terms, Privacy and Refund pages and only sell content you are authorised to distribute.

## Giving the assistant Vercel access (so it can deploy for you)

Vercel has no safe "share my login" option. The recommended routes:
- **GitHub (best):** push this folder to a GitHub repo and connect the repo to Vercel. Then the assistant can update the site files in the repo and Vercel redeploys automatically.
- **Vercel CLI token:** create a Vercel token (Account Settings → Tokens) and share it only through Muse's secure credential flow — never paste it in chat. The assistant can then run `vercel --prod` for this project.

Do NOT share your Vercel password or 2FA codes.
