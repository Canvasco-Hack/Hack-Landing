import type { Metadata } from "next";

/** Site-wide constants. Single source of truth for brand + URLs. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hackoverflow4.tech";
export const BRAND = "HackOverflow 4.0";
export const CONTACT_EMAIL = "hackoverflow@mes.ac.in";

export const SITE_DESCRIPTION =
  "HackOverflow 4.0, a 3-day national-level hackathon by the Department of Computer " +
  "Engineering at Pillai HOC College of Engineering and Technology (PHCET), Rasayani. " +
  "Conducted 11th-13th March 2026 in offline mode with prizes, food, accommodation, " +
  "placement opportunities and goodies for all participants.";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/hackoverflow.tech/",
  youtube: "https://www.youtube.com/@hackoverflow_tech",
  discord: "https://discord.gg/6dJRD5jB",
  linkedin: "https://www.linkedin.com/company/hack-overflow/",
};

const KEYWORDS = [
  "hackoverflow", "hackoverflow 4.0", "hack overflow", "National Hackathon", "PHCET",
  "Computer Engineering", "Hackathon", "Prize Pool", "Registrations",
  "Pillai HOC College of Engineering and Technology", "Innovation", "Sponsors",
  "Schedule", "Theme", "FAQ", "Offline Track Registration",
];

/** Base metadata applied at the root layout. Sets metadataBase + title template. */
export const baseMeta: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: `%s | ${BRAND}`, default: `${BRAND} | 3-Day Long National Level Hackathon` },
  description: SITE_DESCRIPTION,
  applicationName: "HackOverflow",
  keywords: KEYWORDS,
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND,
    title: `${BRAND} | 3-Day Long National Level Hackathon`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} | 3-Day Long National Level Hackathon`,
    description: SITE_DESCRIPTION,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

/** Build per-page metadata from a small set of options. */
export function buildMeta(opts: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noindex?: boolean;
}): Metadata {
  const { title, description, path = "/", keywords, noindex } = opts;
  const desc = description ?? SITE_DESCRIPTION;
  return {
    title,
    description: desc,
    keywords,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: path,
      siteName: BRAND,
      title: title ?? BRAND,
      description: desc,
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? BRAND,
      description: desc,
    },
  };
}

/** Indexing preset for legal/utility pages. */
export const META_NOINDEX: Metadata = { robots: { index: false, follow: false } };

/* ----------------------------- JSON-LD builders ----------------------------- */

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: `${SITE_URL}/images/Logo.png`,
    sameAs: Object.values(SOCIAL_LINKS),
  };
}

export function eventLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: BRAND,
    description: SITE_DESCRIPTION,
    startDate: "2026-03-11",
    endDate: "2026-03-13",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Pillai HOC College of Engineering and Technology",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Rasayani, Raigad",
        addressRegion: "Maharashtra",
        postalCode: "410207",
        addressCountry: "IN",
      },
    },
    organizer: { "@type": "Organization", name: BRAND, url: SITE_URL },
    url: SITE_URL,
  };
}

export function articleLd(opts: {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    author: { "@type": "Person", name: opts.author },
    datePublished: opts.datePublished,
    image: opts.image ? `${SITE_URL}${opts.image}` : undefined,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    publisher: { "@type": "Organization", name: BRAND, logo: `${SITE_URL}/images/Logo.png` },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
