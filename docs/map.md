# Site Map — HackOverflow 4.0

> What every page is, what every button/link does and where it goes, and where each
> piece of content physically lives in the codebase (so you know which file to edit).
>
> Generated from a full survey of `src/` on `main`. Stack: Next.js 16 (App Router,
> `src/` layout), React 18, Tailwind v4 (PostCSS), TypeScript. Styling is almost entirely
> per-component CSS injected via `<style>` blocks (CSS-in-JSX), not Tailwind tokens.

---

## 1. Routes overview

| URL | File | Type | Rendering |
| --- | --- | --- | --- |
| `/` | [src/app/page.tsx](../src/app/page.tsx) | Page | **Client** (`"use client"`) — composes all home sections |
| `/Events` | [src/app/Events/page.tsx](../src/app/Events/page.tsx) | Page | Client — card grid + in-page detail view |
| `/blogs` | [src/app/blogs/page.tsx](../src/app/blogs/page.tsx) | Page | Server — lists blogs from `data.tsx` |
| `/blogs/[slug]` | [src/app/blogs/[slug]/page.tsx](../src/app/blogs/[slug]/page.tsx) | Dynamic page | Server, `generateStaticParams` (SSG) |
| (data) | [src/app/blogs/data.tsx](../src/app/blogs/data.tsx) | Non-route module | Blog content (JSX) — not a route |
| Root layout | [src/app/layout.tsx](../src/app/layout.tsx) | Layout | Owns `<html>/<body>`, renders `<Navbar />` + page |

**Special files present:** `layout.tsx`, `globals.css`, `favicon.ico` only.
**Special files MISSING:** `error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx`,
`robots.ts`, `sitemap.ts`, `opengraph-image.tsx`. (See [plan.md](./plan.md).)

> ⚠️ **Broken route case:** the folder is `app/Events/` so the real URL is **`/Events`**,
> but the Navbar links to **`/events`** (lowercase). Next.js routing is case-sensitive →
> the Navbar "Events" link 404s. Fix in [plan.md](./plan.md) §6.

---

## 2. Global chrome

### Navbar — [src/components/Navbar.tsx](../src/components/Navbar.tsx)
Fixed top bar on every page. Links are defined in the `navLinks` array (lines 8–17).

| Element | Action | Destination |
| --- | --- | --- |
| Logo (`HO 4.0 Logo.svg`) | `scrollTo("hero")` | Smooth-scroll to top of home. ⚠️ scrolls to id `hero`, but the section id is `home` — falls back to top-of-page on `/`, no-op-ish on subpages |
| Home | scroll | `#home` (on subpages → `/#home`) |
| Gallery | scroll | `#gallery` |
| Statistics | scroll | `#stats` |
| Schedule | scroll | `#schedule` |
| Sponsors | scroll | `#sponsors` |
| Team | scroll | `#teams` |
| Events | route `<Link>` | `/events` ⚠️ **404 — folder is `/Events`** |
| Blogs | route `<Link>` | `/blogs` |
| **Brochure** (button, right) | download | `/docs/publicityBrochure.pdf` ⚠️ **case mismatch — file is `public/Docs/publicityBrochure.pdf`** |
| Hamburger (≤1024px) | toggles mobile menu | same links |

Scroll links from a subpage redirect to `/#<id>` via `window.location.href` (Navbar.tsx:55-57).

### Footer — [src/components/Footer.tsx](../src/components/Footer.tsx)
Rendered at the bottom of the home page only (inside `page.tsx`). Not on `/Events` or `/blogs`.

| Group | Element | Destination |
| --- | --- | --- |
| Social | Instagram | `https://www.instagram.com/hackoverflow.tech/` |
| Social | YouTube | `https://www.youtube.com/@hackoverflow_tech` |
| Social | Discord | `https://discord.gg/6dJRD5jB` (⚠️ README lists a different invite `Pha3qubw`) |
| Social | LinkedIn | `https://www.linkedin.com/company/hack-overflow/` |
| Navigation Links | Gallery / Statistics / Schedule / Theme / Sponsors / FaQs / About | `/#gallery`, `/#stats`, `/#schedule`, `/#theme`, `/#sponsors`, `/#faq`, `/#about` |
| Resources | Publicity Brochure | `/docs/publicityBrochure.pdf` ⚠️ case mismatch (`public/Docs/`) |
| Resources | Sponsorship Brochure | `/docs/sponsorBrochure.pdf` ⚠️ case mismatch |
| Resources | Code of Conduct | `/docs/coc.pdf` ⚠️ case mismatch |
| Contact | Email | `mailto:hackoverflow@mes.ac.in` |
| Bottom | © text | "Copyright © 2026 HackOverflow 4.0 | All rights reserved." |

---

## 3. Home page `/` — section order & buttons

Defined in [src/app/page.tsx](../src/app/page.tsx). Sections render in this exact order;
the `id` is what Navbar/Footer anchors scroll to.

| # | Section id | Component (file) | Interactive elements → destination |
| --- | --- | --- | --- |
| 1 | `home` | [Hero](../src/components/Hero.tsx) | **Register Now** → `https://unstop.com/hackathons/hackoverflow-40-pillai-hoc-college-of-engineering-technology-phcet-maharashtra-1613166` · **Explore Event** → `#gallery` |
| 2 | — | [Special](../src/components/Special.tsx) | none (3 date cards: Mar 11/12/13) |
| 3 | — | [Overview](../src/components/Overview.tsx) | none (text + stat counters) |
| 4 | `gallery` | [Gallery](../src/components/Gallery.tsx) | Year buttons **1.0 / 2.0 / 3.0** → swap shown photos (state only, no nav) |
| 5 | `stats` | [Statistics](../src/components/Statistics.tsx) | Year buttons **HackOverflow 1.0/2.0/3.0** → swap stats (state only) |
| 6 | `schedule` | [Schedule](../src/components/Schedule.tsx) | **Day 1 / 2 / 3** buttons → swap timeline (state only) |
| 7 | `judges` | [JudgesMentors](../src/components/JudgesMentors.tsx) | LinkedIn icon per person → external LinkedIn profile |
| 8 | — | [KeyDates](../src/components/KeyDates.tsx) | none (4 milestone cards) |
| 9 | `theme` | [Theme](../src/components/Theme.tsx) | none — shows "THEME REVEALING…" for 3s, then auto-plays `/images/Theme/citywebsite0000-0180-1.mp4` |
| 10 | `sponsors` | [Sponsor](../src/components/Sponsor.tsx) | **Download Brochure** → `/docs/sponsorBrochure.pdf` ⚠️ case · **Email Us** → `mailto:hackoverflow@mes.ac.in` · "Our Sponsors" logos → `#` (no-op) · "Past Sponsors" marquee logos → external sites |
| 11 | `teams` | [Teams](../src/components/Teams.tsx) | LinkedIn / GitHub / Email icons per member → external / mailto |
| 12 | `faq` | [FAQ](../src/components/FAQ.tsx) | Search box (filter) · Category chips (filter) · Accordion rows (expand/collapse) — all state only |
| 13 | `about` | [About](../src/components/About.tsx) | **Open in Maps** → `https://maps.app.goo.gl/ZM6jyMdmwdNiZHxM9` · embedded Google Maps iframe |
| 14 | — | [Footer](../src/components/Footer.tsx) | see §2 |

Shared heading component: [SectionHeader](../src/components/SectionHeader.tsx) (badge + title + gradient word + subtitle).
Background visual for Hero: [Gridscan](../src/components/Gridscan.tsx) (Three.js / postprocessing canvas).

### Past-sponsor marquee links (Sponsor.tsx `pastSponsors`)
devfolio, polygon, imfs, AMstudy(amstudyabroad), apptech(aptechlearning), BSidesMumbai,
bobble, BlueStar, parnika, quillbot, unlox, tvsmotor, replit, solana — each opens its
official site in a new tab. "Our Sponsors" cards currently all use `link: "#"` (dead).

---

## 4. Events page `/Events` — [src/app/Events/page.tsx](../src/app/Events/page.tsx)

Two views controlled by `selectedEvent` state (no separate routes).

**Card grid view:**
- Each event card (click anywhere) → opens the in-page **detail view** for that event.
- Events live in the `events` array (Events/page.tsx:80-212): Blender Basics Workshop,
  AECC Study Abroad Session, Free Fire, Real Cricket, BGMI, Cosplay.

**Detail view:**
| Element | Action |
| --- | --- |
| **← Back to Events** | clears `selectedEvent`, returns to grid |
| Image **‹ / ›** arrows | previous/next image (auto-advances every 3s) |
| Click image | opens full-screen zoom modal (✕ or click to close) |
| **REGISTRATION CLOSED** | disabled button (all events `isRegistrationOpen: false`, `registrationLink: "#"`) |
| **SHARE EVENT** | `navigator.share()` if available, else copies URL to clipboard + alert |

---

## 5. Blogs `/blogs` — [src/app/blogs/page.tsx](../src/app/blogs/page.tsx)

- Each blog card → `/blogs/<slug>` (Next `<Link>`).
- "More articles in the works…" card → no link (placeholder).
- Blog list/content source: [src/app/blogs/data.tsx](../src/app/blogs/data.tsx).

**Blog post `/blogs/[slug]`** — [src/app/blogs/[slug]/page.tsx](../src/app/blogs/[slug]/page.tsx)
| Element | Action |
| --- | --- |
| **← Back to Knowledge Hub** | `/blogs` |
| In-article links | per post (see below) |

Slugs that exist (`generateStaticParams`):
1. `hackathons-where-future-engineers-begin` — body links to `https://www.imfs.co.in`.
2. `osen-gold-sponsor` — body has **Download OSEN Presentation (PDF)** → `/Docs/osen-ppt.pdf`
   (note: this one uses the *correct* `/Docs/` casing — the others on the site do not).

Any other slug → `notFound()` → default Next 404 (no custom `not-found.tsx`).

---

## 6. Where each piece of content is written (edit map)

All copy is hardcoded in component files (no CMS, no DB, no JSON). To change content:

| Content | File | Symbol / location |
| --- | --- | --- |
| Page `<title>`, meta description, keywords | [layout.tsx](../src/app/layout.tsx) | `export const metadata` |
| Nav labels & link targets | [Navbar.tsx](../src/components/Navbar.tsx) | `navLinks` |
| Hero headline, tagline, CTA URLs | [Hero.tsx](../src/components/Hero.tsx) | JSX in `hero-content` |
| "Dates" cards (Mar 11/12/13) | [Special.tsx](../src/components/Special.tsx) | `events` |
| "What is HackOverflow" + 36h/₹100000+/250+ | [Overview.tsx](../src/components/Overview.tsx) | JSX `about-text`, `stats-row` |
| Gallery years/themes/photo captions | [Gallery.tsx](../src/components/Gallery.tsx) | `galleryData` |
| Past-edition statistics (1.0/2.0/3.0) | [Statistics.tsx](../src/components/Statistics.tsx) | `statsData` |
| 3-day schedule items | [Schedule.tsx](../src/components/Schedule.tsx) | `scheduleData` |
| Judges & Mentors | [JudgesMentors.tsx](../src/components/JudgesMentors.tsx) | `judges`, `mentors` |
| Registration milestone dates | [KeyDates.tsx](../src/components/KeyDates.tsx) | `timelineData` |
| Theme reveal text + video | [Theme.tsx](../src/components/Theme.tsx) | JSX + `<source>` path |
| Sponsor CTAs, stats, benefits, sponsor lists | [Sponsor.tsx](../src/components/Sponsor.tsx) | `ourSponsors`, `pastSponsors`, `stats`, `benefits` |
| Organizing team (principal/faculty/leads/heads) | [Teams.tsx](../src/components/Teams.tsx) | `principle`, `facultyCoordinator`, `leads`, `heads` |
| FAQ questions/answers/categories | [FAQ.tsx](../src/components/FAQ.tsx) | `faqData` |
| About blurb, campus features, map address | [About.tsx](../src/components/About.tsx) | `features` + JSX |
| Footer socials, quick links, resources, email | [Footer.tsx](../src/components/Footer.tsx) | `socialLinks`, `quickLinks`, `resources` |
| Events (all 6, with dates/details/images) | [Events/page.tsx](../src/app/Events/page.tsx) | `events` |
| Blog posts (metadata + full body) | [blogs/data.tsx](../src/app/blogs/data.tsx) | `blogs` |
| PDFs (brochures, CoC, OSEN ppt) | `public/Docs/` | static files |
| Images (events, gallery, team, sponsors) | `public/images/...` | static files |
| Fonts | `public/font/` + Google Fonts CDN | `globals.css` `@font-face` + `@import` |

---

## 7. Link & asset issues found during the survey

These are documented here and carried into [plan.md](./plan.md) §6 for fixing.

1. **`/events` vs `/Events`** — Navbar route link 404s (folder is capitalized).
2. **PDF path casing** — Navbar, Footer (×3), Sponsor link to `/docs/...` but files are in
   `public/Docs/`. Works on macOS (case-insensitive) but **404s on Vercel/Linux**.
   Only the blog's `/Docs/osen-ppt.pdf` is correct. Standardize one casing.
3. **Logo/Hero scroll target** — Navbar scrolls to id `hero`, but Hero's section id is
   `home`; the `activeSection` default is also `"hero"`. Inconsistent anchor name.
4. **"Our Sponsors" logos** link to `#`** — dead links (no sponsor site).
5. **Discord invite mismatch** — Footer `6dJRD5jB` vs README `Pha3qubw`.
6. **README drift** — claims Framer Motion (not installed), `tailwind.config.js` (doesn't
   exist — Tailwind v4 is config-less), a Theme countdown timer (Theme has none), Next 14
   (actually Next 16). Update README.
7. **Dead `export const icons`** in `layout.tsx` — Next ignores it; favicon works only via
   the `app/favicon.ico` convention. Move into `metadata.icons` or delete.
8. **Footer only on home** — `/Events` and `/blogs` have no footer. Consider moving Footer
   into the root layout.
