# AtlasStream IPTV — Website

Brand: **AtlasStream**
Slogan: **"Every match. Every movie. One atlas of TV."**
Homepage title: **IPTV UK, Ireland & NZ — Live TV, Sport & 4K | AtlasStream**
Live domain: https://atlasstream.vercel.app
WhatsApp: +1 343 308 5940 (https://wa.me/13433085940)
Email: noumanjan5257@gmail.com

## Important — domain claimability NOT proven

The `atlasstream.vercel.app` subdomain was recommended by rebrand research (2026-12-09) because no live deployment was returned when it was probed, but that does **not** prove it is free or claimable. Only attempting to claim it in the Vercel dashboard proves it. If it is taken, pick the next recommended name (OrbitStream or NovaLumen) and rebrand this package before launch. A UKIPO/EUIPO/IPONZ trade-mark clearance search (Classes 9/38/41/42) is still required before launch, and a matching `.co.uk`/`.com` domain should be bought for the long term.

## What this is

A Netflix-inspired (dark UI, red accent, content rows) IPTV website with original AtlasStream content. It is NOT affiliated with Netflix and uses no Netflix/Prime/Flix/Max branding, trademarks or copy. Example titles in the content rows are illustrative only; actual content availability varies by subscription and region. **No subscription prices are shown anywhere.** No specific licensed movies, channels or channel counts are claimed. Country pages describe channels viewers ask about (UK: BBC/Sky Sports/TNT Sports; Ireland: RTE/Virgin Media/TG4; NZ: TVNZ/Three/Sky Sport) without claiming AtlasStream carries them.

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
