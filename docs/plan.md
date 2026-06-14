# Implementation Plan — Align HackOverflow 4.0 with the Next.js Spec

> Gap analysis of the current repo against the "Next.js Project — Structure & Rules"
> spec, plus a phased plan to close every gap (structure, SEO/metadata, security, type
> safety, styling/tooling, error UX) and fix the bugs found in [map.md](./map.md).
>
> Companion docs: [map.md](./map.md) (navigation & content locations) ·
> [copy.txt](./copy.txt) (all event copy).

---

## A. Current state vs. spec — scorecard

| Spec area | Status | Notes |
| --- | --- | --- |
| App Router, `src/` layout, React 18 | ⚠️ partial | App Router + `src/` ✅; React 18 (spec wants 19, optional); `output: "standalone"` ❌ |
| TypeScript strict, `@/*` alias | ✅ mostly | `strict` ✅, alias ✅; `target` ES2020 (spec es2022), `jsx: react-jsx` (spec `preserve`) |
| Tailwind v4 via PostCSS, no JS config | ✅ | `postcss.config.mjs` ✅, no `tailwind.config.js` ✅ |
| Design tokens in `globals.css` + `@theme inline` | ❌ | Only dead Geist tokens; brand colors hardcoded in every component |
| `cn()` helper (clsx + tailwind-merge) | ❌ | Not present; deps not installed |
| Self-hosted fonts (`next/font/local`) | ❌ | Poppins via Google Fonts CDN (`@import` ×3); local fonts in `public/font` unused |
| Zod validation (env/body/form) | ➖ n/a | No backend, no forms, no env vars — not required yet |
| ESLint flat config | ✅ | `eslint.config.mjs` with next core-web-vitals + ts |
| `next.config` headers/CSP/images/standalone | ❌ | Config is empty |
| `lib/` (seo, helpers, data, services) | ❌ | No `src/lib` at all |
| `types/` | ❌ | No `src/types`; types inlined per component |
| `instrumentation.ts` / `proxy.ts` | ➖ n/a | Only needed with env/backend |
| SEO: centralized metadata, per-page meta | ❌ | Single static metadata in root layout; no per-page meta |
| `robots.ts`, `sitemap.ts`, `opengraph-image.tsx` | ❌ | None |
| `metadataBase`, canonical, OG, Twitter | ❌ | None |
| JSON-LD structured data | ❌ | None |
| Error/loading UX (`error/global-error/not-found/loading`) | ❌ | None |
| `next/image` usage | ✅ | Used widely (good) |
| `.env.example` | ➖ n/a | No env in use |
| README accuracy | ❌ | Drifted (Framer Motion, tailwind.config.js, Next 14, Theme countdown) |

**Backend pieces (Mongoose/Redis/S3/email, API routes, rate-limit, IP hashing) are not
applicable** — this is a static marketing site. The spec explicitly says to omit them.

---

## B. Bugs to fix first (cheap, high-impact)

See [map.md](./map.md) §7 for full context.

1. **Events route casing** — rename `src/app/Events/` → `src/app/events/` so the URL
   matches the Navbar's `/events` link (Next routing is case-sensitive; `/events`
   currently 404s). Keep the React component name `Events`.
2. **PDF path casing** — pick one. Recommended: rename `public/Docs/` → `public/docs/`
   and update the single `/Docs/osen-ppt.pdf` reference in `blogs/data.tsx`. This fixes the
   `/docs/...` links in Navbar, Footer (×3), and Sponsor that 404 on case-sensitive hosts.
3. **Hero scroll anchor** — Navbar `scrollTo("hero")` / default `activeSection = "hero"`
   but the section id is `home`. Standardize on `home`.
4. **Footer scope** — move `<Footer />` into the root layout so `/events` and `/blogs`
   also get a footer (currently only on `/`).
5. **Dead `export const icons`** in `layout.tsx` — fold into `metadata.icons` or delete.
6. **"Our Sponsors" `link: "#"`** — add real URLs or render non-anchor cards.
7. **Discord invite mismatch** — reconcile Footer (`6dJRD5jB`) vs README (`Pha3qubw`).
8. **Content errors** — see [copy.txt](./copy.txt) §18 (Real Cricket "robotics", participant
   numbers inconsistent across sections).

---

## C. Phased implementation

### Phase 0 — Config baseline
**`next.config.ts`** — add standalone output, strict mode, image formats, security headers
+ CSP, font cache, and hide the framework header:

```ts
import type { NextConfig } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hackoverflow4.tech";

// Strict baseline. Note: inline <style> blocks + styled-jsx + AOS may require
// 'unsafe-inline' in style-src today — treat as tech debt and migrate to tokens
// (Phase 4) so it can be removed. Google Maps embed needs frame-src + connect/img.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "frame-src https://maps.google.com https://www.google.com",
  "img-src 'self' data: blob: https://*.googleusercontent.com https://*.gstatic.com",
  "font-src 'self' data: https://fonts.gstatic.com",       // remove once fonts self-hosted
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // tighten after token migration
  "connect-src 'self'",
  "script-src 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: csp },
];

const config: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/font/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};
export default config;
```

**`tsconfig.json`** — bump `target` to `es2022`; optionally switch `jsx` to `preserve`
(both work with Next; low priority).

**`.env.example`** — add with `NEXT_PUBLIC_SITE_URL=https://hackoverflow4.tech` so SEO URLs
resolve. Commit example only; real `.env*` already git-ignored.

### Phase 1 — Structure
Create the missing folders and relocate data/types out of routes and components:

```
src/
├── lib/
│   ├── seo.ts            # buildMeta(), META_* presets, JSON-LD builders
│   ├── cn.ts             # clsx + tailwind-merge helper
│   └── data/
│       ├── events.ts     # move `events` array out of app/Events/page.tsx
│       ├── sponsors.ts   # move ourSponsors/pastSponsors out of Sponsor.tsx
│       ├── team.ts       # move principle/faculty/leads/heads out of Teams.tsx
│       └── (schedule, gallery, faq, judges, keydates as needed)
├── types/
│   └── content.ts        # TeamMember, EventType, BlogType, ScheduleEvent, etc.
└── components/
    └── seo/JsonLd.tsx    # <script type="application/ld+json"> with < escaping
```
- Keep pages thin: `app/.../page.tsx` imports from `lib/data` + renders a section.
- Move `app/blogs/data.tsx` content under `lib/data/` (or keep — it's a non-route module,
  allowed, but `lib/data` is the spec-preferred home).
- Install deps: `clsx`, `tailwind-merge`.

### Phase 2 — SEO & metadata
**`src/lib/seo.ts`** — single source of truth:
```ts
import type { Metadata } from "next";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const BRAND = "HackOverflow 4.0";

export const baseMeta: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: `%s | ${BRAND}`, default: `${BRAND} | 3-Day National Level Hackathon` },
  description: "<the layout.tsx description — see copy.txt §0>",
  applicationName: "HackOverflow",
  icons: { icon: "/favicon.ico" },
};

export function buildMeta(o: { title?: string; description?: string; path?: string;
  keywords?: string[]; noindex?: boolean }): Metadata { /* canonical, OG, Twitter, robots */ }

export const META_NOINDEX = { robots: { index: false, follow: false } };
// JSON-LD builders: organizationLd(), eventLd(), articleLd(), breadcrumbLd()
```
Then:
- Root `layout.tsx`: `export const metadata = baseMeta;` (uses title template).
- `app/page.tsx`: split into a Server Component that `export const metadata = buildMeta({ path: "/" })`
  and a `"use client"` child for the interactive sections (so the page can export metadata —
  a `"use client"` page cannot). Inject **Event** + **Organization** JSON-LD here.
- `app/events/page.tsx`: `buildMeta({ title: "Events", path: "/events" })`.
- `app/blogs/page.tsx`: `buildMeta({ title: "Blogs", path: "/blogs" })`.
- `app/blogs/[slug]/page.tsx`: add `generateMetadata` from the blog record; inject **Article**
  + **BreadcrumbList** JSON-LD.

**`src/app/robots.ts`**:
```ts
import type { MetadataRoute } from "next";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
```

**`src/app/sitemap.ts`** — static routes (`/`, `/events`, `/blogs`) + one entry per blog
slug from the blogs data, each with `lastModified`/`changeFrequency`/`priority`.

**`src/app/opengraph-image.tsx`** — root OG image via `next/og` `ImageResponse`
(`size = { width: 1200, height: 630 }`); optionally a per-slug one under `blogs/[slug]/`.
Once these exist, do **not** also set `openGraph.images` manually for the same routes.

### Phase 3 — Security
- Apply the headers/CSP from Phase 0.
- No `images.remotePatterns` needed (all images are local under `public/`). The only remote
  media are the Google Maps iframe and (until Phase 4) Google Fonts — covered by CSP, not the
  image optimizer.
- After Phase 4 removes inline styles/Google Fonts, **tighten CSP**: drop `'unsafe-inline'`
  from `style-src` and the `fonts.googleapis.com`/`fonts.gstatic.com` allowances. Roll out
  with `Content-Security-Policy-Report-Only` first.
- No user input → Zod/rate-limiting/IP-hashing not required. If a registration/contact form
  is ever added, validate with Zod server-side + honeypot + rate-limit per the spec §3.

### Phase 4 — Styling, tokens & fonts (largest effort)
- **Tokens in `globals.css`**: replace the dead Geist tokens with brand tokens and expose
  them via `@theme inline`:
```css
@import "tailwindcss";
:root {
  --color-brand-gold: #FCB216;
  --color-brand-orange: #E85D24;
  --color-brand-pink: #D91B57;
  --color-brand-purple: #63205F;
  --color-bg: #0F0F0F;
  --color-fg: #FFFFFF;
  --color-muted: #B0B0B0;
  --brand-gradient: linear-gradient(90deg,#FCB216 0%,#E85D24 35%,#D91B57 70%,#63205F 100%);
}
@theme inline {
  --color-brand-gold: var(--color-brand-gold);
  --color-brand-orange: var(--color-brand-orange);
  /* ...expose the rest as utilities (bg-brand-gold, text-muted, ...) */
}
```
- **Dedupe CSS-in-JSX**: every component injects its own `<style>` with repeated
  `.gradient-text`, `.container`, `.section-title`, `.glass-card`, etc. Migrate to Tailwind
  utilities + the tokens above (or shared component classes in `globals.css`). This is the
  single biggest cleanup and what unblocks dropping `'unsafe-inline'` from CSP.
- **`src/lib/cn.ts`**: `export const cn = (...i) => twMerge(clsx(i))`.
- **Self-host fonts** with `next/font/local`:
  - Add Poppins `.woff2` to `public/fonts/` (note: current folder is `public/font/`,
    singular — standardize to `public/fonts/`), wire via `next/font/local`, expose
    `--font-sans`, apply on `<html>`. Remove all three Google Fonts `@import`s
    (`globals.css`, `Overview.tsx`, `KeyDates.tsx`).
  - Drop unused `Hackone`/`Blanka`/`VeniteAdoremus` `@font-face` if truly unused, or wire
    them as display fonts.
- **`globals.css` body font** currently overrides to Arial — set it to the Poppins variable.

### Phase 5 — Error & loading UX
Add the App Router boundary files (spec §1 / §5):
- `src/app/loading.tsx` — root Suspense skeleton (+ colocated `loading.tsx` for `/events`,
  `/blogs`, `/blogs/[slug]`).
- `src/app/error.tsx` — `"use client"` with `reset()` retry.
- `src/app/global-error.tsx` — `"use client"`, renders its own `<html>/<body>` with inline
  styles (global CSS not applied here).
- `src/app/not-found.tsx` — branded 404 (the blog `notFound()` already needs this).
- `src/components/ui/Sk.tsx` — shared skeleton primitive reused by all `loading.tsx`.

### Phase 6 — Housekeeping
- Fix all bugs in §B.
- Rewrite README to match reality: Next 16, Tailwind v4 (no `tailwind.config.js`), AOS +
  Three.js/postprocessing (not Framer Motion), accurate component list, correct Discord link.
- Consider making the home page a Server Component shell with client islands (Hero/Gallery/
  Statistics/Schedule/FAQ stay client) so metadata can be exported and less ships as client JS.

---

## D. Scaffold checklist (spec §6) — what to add

Root config
- [ ] `next.config.ts` — standalone, security headers + CSP, image formats, font cache
- [ ] `tsconfig.json` — `target: es2022` (optional `jsx: preserve`)
- [ ] `.env.example` — `NEXT_PUBLIC_SITE_URL`

App shell
- [x] `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`
- [ ] `error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx`

SEO / metadata
- [ ] `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`
- [ ] `src/lib/seo.ts` (buildMeta + presets + JSON-LD) and `components/seo/JsonLd.tsx`
- [ ] per-page `metadata` / `generateMetadata`

Type safety / structure
- [ ] `src/types/` (shared content types)
- [ ] `src/lib/data/` (move event/sponsor/team/blog data out of components/routes)

Styling / UI
- [ ] `globals.css` brand tokens + `@theme inline` (replace dead Geist tokens)
- [ ] `src/lib/cn.ts` + install `clsx`, `tailwind-merge`
- [ ] Self-hosted fonts in `public/fonts/*.woff2` + `next/font/local`; remove Google Fonts
- [ ] Migrate per-component `<style>` blocks to tokens/Tailwind (enables CSP tightening)
- [ ] `src/components/ui/Sk.tsx` skeleton

Backend — **N/A** (static site; revisit only if forms/DB are added)

---

## E. Suggested order & effort

| Step | Effort | Risk | Payoff |
| --- | --- | --- | --- |
| §B bug fixes (routes, PDF case, footer, dead code) | S | low | broken links fixed |
| Phase 0 config + Phase 3 headers | S | low | security + standalone build |
| Phase 2 SEO (seo.ts, robots, sitemap, OG, per-page meta) | M | low | discoverability, social cards |
| Phase 5 error/loading files | S | low | resilience + UX |
| Phase 1 structure (lib/data, types) | M | med | maintainability |
| Phase 4 tokens + self-host fonts + de-dupe styles | L | med | perf, theming, CSP tightening |
| Phase 6 README + server/client split | M | low | accuracy, less client JS |

Recommended sequence: **§B → Phase 0/3 → Phase 2 → Phase 5 → Phase 1 → Phase 4 → Phase 6.**
Do Phase 4 last (or incrementally per component) since it's the largest and gates the final
CSP hardening.
