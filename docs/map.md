# Site Map — HackOverflow 4.0

> What every page is, what every button/link does and where it goes, and where each
> piece of content physically lives in the codebase (so you know which file to edit).
>
> Generated from a full survey of `src/` on `main`. Stack: Next.js 16 (App Router,
> `src/` layout), React 18, Tailwind v4 (PostCSS), TypeScript. Iconography uses
> [lucide-react](https://lucide.dev) (no emoji). Styling is mostly per-component CSS
> injected via `<style>` blocks (CSS-in-JSX) on top of brand tokens in `globals.css`.
> Companion: [copy.txt](./copy.txt) (all event copy).

---

## 1. Routes overview

| URL | File | Type | Rendering |
| --- | --- | --- | --- |
| `/` | [src/app/page.tsx](../src/app/page.tsx) | Page | **Server** shell — exports metadata + JSON-LD, renders [HomeSections](../src/app/HomeSections.tsx) (`"use client"`) |
| `/events` | [src/app/events/page.tsx](../src/app/events/page.tsx) | Page | Server (metadata) → [EventsClient](../src/app/events/EventsClient.tsx) (`"use client"`) — card grid + in-page detail view |
| `/blogs` | [src/app/blogs/page.tsx](../src/app/blogs/page.tsx) | Page | Server — lists blogs from `lib/data/blogs` |
| `/blogs/[slug]` | [src/app/blogs/[slug]/page.tsx](../src/app/blogs/[slug]/page.tsx) | Dynamic page | Server, `generateStaticParams` (SSG) + `generateMetadata` |
| `/robots.txt` | [src/app/robots.ts](../src/app/robots.ts) | Metadata route | Static |
| `/sitemap.xml` | [src/app/sitemap.ts](../src/app/sitemap.ts) | Metadata route | Static (home/events/blogs + one entry per blog slug) |
| `/opengraph-image` | [src/app/opengraph-image.tsx](../src/app/opengraph-image.tsx) | OG image | `next/og` `ImageResponse` (1200×630) |
| Root layout | [src/app/layout.tsx](../src/app/layout.tsx) | Layout | Owns `<html>/<body>`, Poppins via `next/font`, renders `<Navbar />` + page + `<Footer />` |

**Special files present:** `layout.tsx`, `globals.css`, `favicon.ico`, `error.tsx`,
`global-error.tsx`, `not-found.tsx`, `loading.tsx`, plus `robots.ts`, `sitemap.ts`,
`opengraph-image.tsx`.

**Shared library:** [lib/seo.ts](../src/lib/seo.ts) (metadata + JSON-LD builders),
[lib/cn.ts](../src/lib/cn.ts), [lib/data/](../src/lib/data) (events, blogs),
[types/content.ts](../src/types/content.ts), [components/seo/JsonLd.tsx](../src/components/seo/JsonLd.tsx),
[components/ui/Sk.tsx](../src/components/ui/Sk.tsx) (skeleton).

---

## 2. Global chrome

### Navbar — [src/components/Navbar.tsx](../src/components/Navbar.tsx)
Fixed top bar on every page. Links are defined in the `navLinks` array.

| Element | Action | Destination |
| --- | --- | --- |
| Logo (`HO 4.0 Logo.svg`) | `scrollTo("home")` | Smooth-scroll to top of home |
| Home | scroll | `#home` (on subpages → `/#home`) |
| Gallery | scroll | `#gallery` |
| Statistics | scroll | `#stats` |
| Schedule | scroll | `#schedule` |
| Sponsors | scroll | `#sponsors` |
| Team | scroll | `#teams` |
| Events | route `<Link>` | `/events` |
| Blogs | route `<Link>` | `/blogs` |
| **Brochure** (button, right) | download | `/docs/publicityBrochure.pdf` |
| Hamburger (≤1024px) | toggles mobile menu | same links |

Scroll links from a subpage redirect to `/#<id>` via `window.location.href`.

### Footer — [src/components/Footer.tsx](../src/components/Footer.tsx)
Rendered in the **root layout**, so it appears on every page (`/`, `/events`, `/blogs`, `/blogs/[slug]`).

| Group | Element | Destination |
| --- | --- | --- |
| Social | Instagram | `https://www.instagram.com/hackoverflow.tech/` |
| Social | YouTube | `https://www.youtube.com/@hackoverflow_tech` |
| Social | Discord | `https://discord.gg/6dJRD5jB` |
| Social | LinkedIn | `https://www.linkedin.com/company/hack-overflow/` |
| Navigation Links | Gallery / Statistics / Schedule / Theme / Sponsors / FaQs / About | `/#gallery`, `/#stats`, `/#schedule`, `/#theme`, `/#sponsors`, `/#faq`, `/#about` |
| Resources | Publicity Brochure | `/docs/publicityBrochure.pdf` |
| Resources | Sponsorship Brochure | `/docs/sponsorBrochure.pdf` |
| Resources | Code of Conduct | `/docs/coc.pdf` |
| Contact | Email | `mailto:hackoverflow@mes.ac.in` |
| Bottom | © text | "Copyright © 2026 HackOverflow 4.0 \| All rights reserved." |

---

## 3. Home page `/` — section order & buttons

Sections are composed in [src/app/HomeSections.tsx](../src/app/HomeSections.tsx) in this
exact order; the `id` is what Navbar/Footer anchors scroll to.

| # | Section id | Component (file) | Interactive elements → destination |
| --- | --- | --- | --- |
| 1 | `home` | [Hero](../src/components/Hero.tsx) | **Register Now** → Unstop registration · **Explore Event** → `#gallery` |
| 2 | — | [Special](../src/components/Special.tsx) | none (3 date cards: Mar 11/12/13) |
| 3 | — | [Overview](../src/components/Overview.tsx) | none (text + 36h / ₹100000+ / 250+ stats) |
| 4 | `gallery` | [Gallery](../src/components/Gallery.tsx) | Year buttons **1.0 / 2.0 / 3.0** → swap shown photos (state only) |
| 5 | `stats` | [Statistics](../src/components/Statistics.tsx) | Year buttons → swap stats (state only). Achievement rows use lucide icons |
| 6 | `schedule` | [Schedule](../src/components/Schedule.tsx) | **Day 1 / 2 / 3** → swap timeline (state only). Timeline nodes use lucide icons |
| 7 | `judges` | [JudgesMentors](../src/components/JudgesMentors.tsx) | LinkedIn icon per person → external profile |
| 8 | — | [KeyDates](../src/components/KeyDates.tsx) | none (4 milestone cards) |
| 9 | `theme` | [Theme](../src/components/Theme.tsx) | none — "THEME REVEALING…" for 3s, then auto-plays `/images/Theme/citywebsite0000-0180-1.mp4` |
| 10 | `sponsors` | [Sponsor](../src/components/Sponsor.tsx) | **Download Brochure** → `/docs/sponsorBrochure.pdf` · **Email Us** → mailto · "Our Sponsors" logos → `#` · "Past Sponsors" marquee → external sites. Stat/benefit icons use lucide |
| 11 | `teams` | [Teams](../src/components/Teams.tsx) | LinkedIn / GitHub / Email icons per member → external / mailto |
| 12 | `faq` | [FAQ](../src/components/FAQ.tsx) | Search box · Category chips · Accordion rows (all state only). Search uses lucide icon |
| 13 | `about` | [About](../src/components/About.tsx) | **Open in Maps** → `https://maps.app.goo.gl/ZM6jyMdmwdNiZHxM9` · embedded Google Maps iframe. Feature icons use lucide |

Shared heading: [SectionHeader](../src/components/SectionHeader.tsx) (badge + title + gradient word + subtitle).
Hero background visual: [Gridscan](../src/components/Gridscan.tsx) (Three.js / postprocessing canvas).

### Past-sponsor marquee links (Sponsor.tsx `pastSponsors`)
devfolio, polygon, imfs, AMstudy, apptech, BSidesMumbai, bobble, BlueStar, parnika,
quillbot, unlox, tvsmotor, replit, solana — each opens its official site in a new tab.
"Our Sponsors" cards currently all use `link: "#"`.

---

## 4. Events page `/events` — [src/app/events/EventsClient.tsx](../src/app/events/EventsClient.tsx)

Two views controlled by `selectedEvent` state (no separate routes). Event data lives in
[lib/data/events.ts](../src/lib/data/events.ts): Blender Basics Workshop, AECC Study Abroad
Session, Free Fire, Real Cricket, BGMI, Cosplay.

**Card grid view:** each card (click anywhere) → opens the in-page **detail view**.

**Detail view:**
| Element | Action |
| --- | --- |
| **← Back to Events** (lucide ArrowLeft) | clears `selectedEvent`, returns to grid |
| Image **‹ / ›** (lucide chevrons) | previous/next image (auto-advances every 3s) |
| Click image | full-screen zoom modal (lucide X or click to close) |
| **REGISTRATION CLOSED** | disabled button (all events `isRegistrationOpen: false`) |
| **SHARE EVENT** | `navigator.share()` if available, else copies URL to clipboard |

---

## 5. Blogs `/blogs` — [src/app/blogs/page.tsx](../src/app/blogs/page.tsx)

- Each blog card → `/blogs/<slug>` (Next `<Link>`).
- "More articles in the works…" card → no link (placeholder).
- Blog list/content source: [src/lib/data/blogs.tsx](../src/lib/data/blogs.tsx).

**Blog post `/blogs/[slug]`** — [src/app/blogs/[slug]/page.tsx](../src/app/blogs/[slug]/page.tsx).
Injects Article + BreadcrumbList JSON-LD; **← Back to Knowledge Hub** → `/blogs`.

Slugs that exist (`generateStaticParams`):
1. `hackathons-where-future-engineers-begin` — body links to `https://www.imfs.co.in`.
2. `osen-gold-sponsor` — body has **Download OSEN Presentation (PDF)** → `/docs/osen-ppt.pdf`.

Any other slug → `notFound()` → branded [not-found.tsx](../src/app/not-found.tsx).

---

## 6. Where each piece of content is written (edit map)

Copy lives in component files and `lib/data` (no CMS/DB). To change content:

| Content | File | Symbol / location |
| --- | --- | --- |
| Site title/description/keywords, OG, JSON-LD | [lib/seo.ts](../src/lib/seo.ts) | `baseMeta`, `buildMeta`, `*Ld()` |
| Per-page metadata | each `page.tsx` | `metadata` / `generateMetadata` |
| Nav labels & link targets | [Navbar.tsx](../src/components/Navbar.tsx) | `navLinks` |
| Hero headline, tagline, CTA URLs | [Hero.tsx](../src/components/Hero.tsx) | JSX in `hero-content` |
| "Dates" cards (Mar 11/12/13) | [Special.tsx](../src/components/Special.tsx) | `events` |
| "What is HackOverflow" + stats | [Overview.tsx](../src/components/Overview.tsx) | JSX `about-text`, `stats-row` |
| Gallery years/themes/captions | [Gallery.tsx](../src/components/Gallery.tsx) | `galleryData` |
| Past-edition statistics (1.0/2.0/3.0) | [Statistics.tsx](../src/components/Statistics.tsx) | `statsData` |
| 3-day schedule items | [Schedule.tsx](../src/components/Schedule.tsx) | `scheduleData` |
| Judges & Mentors | [JudgesMentors.tsx](../src/components/JudgesMentors.tsx) | `judges`, `mentors` |
| Registration milestone dates | [KeyDates.tsx](../src/components/KeyDates.tsx) | `timelineData` |
| Theme reveal text + video | [Theme.tsx](../src/components/Theme.tsx) | JSX + `<source>` path |
| Sponsor CTAs, stats, benefits, lists | [Sponsor.tsx](../src/components/Sponsor.tsx) | `ourSponsors`, `pastSponsors`, `stats`, `benefits` |
| Organizing team | [Teams.tsx](../src/components/Teams.tsx) | `principle`, `facultyCoordinator`, `leads`, `heads` |
| FAQ questions/answers/categories | [FAQ.tsx](../src/components/FAQ.tsx) | `faqData` |
| About blurb, campus features, map | [About.tsx](../src/components/About.tsx) | `features` + JSX |
| Footer socials, links, resources, email | [Footer.tsx](../src/components/Footer.tsx) | `socialLinks`, `quickLinks`, `resources` |
| Events (all 6) | [lib/data/events.ts](../src/lib/data/events.ts) | `events` |
| Blog posts (metadata + full body) | [lib/data/blogs.tsx](../src/lib/data/blogs.tsx) | `blogs` |
| PDFs (brochures, CoC, OSEN ppt) | `public/docs/` | static files |
| Images (events, gallery, team, sponsors) | `public/images/...` | static files |
| Display font (`Hackone`) | `public/font/` + [globals.css](../src/app/globals.css) | `@font-face` |

---

## 7. Known notes

- **"Our Sponsors" logos** link to `#` (no per-sponsor site yet) — see Sponsor.tsx `ourSponsors`.
- **CSP `unsafe-inline`** is intentional tech debt while components use inline `<style>` /
  `style={{}}`; see the comment in [next.config.ts](../next.config.ts).
- Bugs previously listed here (events route casing, PDF path casing, hero scroll anchor,
  footer scope, dead `export const icons`, unused assets) have been **fixed**.
