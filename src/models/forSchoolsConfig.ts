/**
 * ============================================================================
 *  SITE CONFIG — the only file you need to edit to make this template yours.
 * ============================================================================
 *
 *  Everything the visitor reads (brand name, SEO metadata, navigation, all
 *  scroll-panel copy, the gallery, the events list and every contact link)
 *  lives here. The components read from this file; none of them hardcode copy.
 *
 *  Colours, fonts and 3D scene geometry are NOT here — see:
 *    app/globals.css              design tokens (colours, radii, shadows)
 *    app/layout.tsx               font choices (next/font/google)
 *    components/three/*           the 3D room, sky, particles
 *    lib/cameraPath.ts            the camera journey through the room
 *
 *  Search for "TODO" to find every value that must be replaced before launch.
 */

// ─────────────────────────────────────────────────────────────────────────────
//  TYPES
// ─────────────────────────────────────────────────────────────────────────────

/** A single line of a scroll-panel heading. `accent: true` renders it in the
 *  accent colour + italic — use it for the one line you want to land hardest. */
export interface HeadingLine {
  text: string;
  accent?: boolean;
}

/** One scroll-driven text panel. `start`/`end` are scroll progress (0–1) —
 *  the panel fades in at `start` and out at `end`. Windows may not overlap
 *  unless you want two panels on screen at once. */
export interface CopyPanel {
  id: string;
  start: number;
  end: number;
  /** Horizontal alignment of the panel within the viewport. */
  align: "center" | "left" | "right";
  /** Vertical alignment of the panel within the viewport. */
  valign: "top" | "center" | "bottom";
  /** Heading lines, rendered stacked. */
  lines: HeadingLine[];
  /** Optional small uppercase caption under the heading. */
  caption?: string;
  /** Optional thin glowing rule above the heading. */
  rule?: boolean;
  /** Renders as one large centred paragraph instead of stacked headings. */
  variant?: "stack" | "statement";
}

export interface GalleryImage {
  /** Path under /public — e.g. "/gallery/placeholder-01.svg". */
  src: string;
  /** Alt text. Keep it empty ("") for purely decorative imagery. */
  alt: string;
}

export interface EventItem {
  /** Day number shown large on the date chip, e.g. "27". */
  day: string;
  /** Short label under the day, e.g. "FRI" or "MAR". */
  month: string;
  /** Small uppercase event name. */
  name: string;
  /** One-sentence description, rendered in italic serif. */
  description: string;
  /** Small uppercase detail line, e.g. "Free entry · 40 seats". */
  detail: string;
  /** Status pill text, e.g. "OPEN" / "FILLING UP" / "SOLD OUT". */
  status: string;
  /** Status pill colour — any CSS colour. */
  statusColor: string;
  /** Optional link. Omit to render the card as non-clickable. */
  href?: string;
}

export interface SocialLink {
  /** Small uppercase label above the icon. */
  platform: string;
  /** The handle / address shown under the icon. */
  handle: string;
  href: string;
  /** Brand colour — drives the icon, glow and hover border. */
  color: string;
  /** Icon key — see SOCIAL_ICONS in components/SocialIcons.tsx.
   *  Add your own there if the platform you need isn't listed. */
  icon: SocialIconKey;
}

export type SocialIconKey =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "x"
  | "linkedin"
  | "facebook"
  | "discord"
  | "email"
  | "whatsapp"
  | "phone"
  | "globe"
  | "community";

export interface ContactRow {
  /** Small uppercase label. */
  label: string;
  /** The larger value line, e.g. a phone number or group name. */
  value: string;
  href: string;
  color: string;
  icon: SocialIconKey;
  /** `feature` gives the row the filled accent treatment (use for one row). */
  emphasis?: "subtle" | "feature";
}

// ============================================================================
// WAEN — user-supplied text, placed in the ORIGINAL 3D scroll template.
// Original camera, navigation visuals, overlay and image-stack interactions retained.
// ============================================================================
export const brand = {
  name: "Western Australia Education Network (WAEN)",
  wordmark: "WAEN",
  tagline: "Become a WA Curriculum School",
  locationCode: "PAKISTAN",
} as const;

export const seo = {
  url: "https://waen.com.au",
  description: "Schools in Pakistan can explore opportunities to deliver authorised Western Australian Curriculum programmes through the School Curriculum and Standards Authority (SCSA).",
  keywords: ["WAEN", "WA Curriculum School", "Western Australian Curriculum", "SCSA", "WACE", "Pakistan"],
  ogImage: "/og-image.svg",
  ogImageAlt: "Western Australia Education Network — For Schools",
  themeColor: "#6E308F",
  indexable: false, // Preview; set true only once integrated and approved for publication.
} as const;

export const nav = {
  links: [
    { label: "Framework", target: 0.18, from: 0.0, to: 0.25 },
    { label: "Affiliation", target: 0.34, from: 0.25, to: 0.43 },
    { label: "Process", target: 0.52, from: 0.43, to: 0.61 },
    { label: "Support", target: 0.68, from: 0.61, to: 0.75 },
    { label: "Network", target: 0.82, from: 0.75, to: 0.89 },
  ],
  cta: { label: "EOI FORM", target: 0.95, from: 0.89, to: 1.0 },
} as const;

export const journey = { pages: 10 } as const;
export function navTargetFor(target: number): number {
  return target;
}

export const hero = {
  eyebrow: "FOR SCHOOLS",
  wordmark: "Become a Partner School",
  tagline: "",
} as const;

export const copyPanels: CopyPanel[] = [
  {
    id: "intro", start: 0.12, end: 0.22,
    align: "left", valign: "bottom", rule: true,
    lines: [
      { text: "Bring Western Australian" },
      { text: "Education to Your" },
      { text: "Institution.", accent: true },
    ],
    caption: "SCHOOLS IN PAKISTAN · SCSA PROCESSES",
  },
  {
    id: "programmes", start: 0.24, end: 0.37,
    align: "right", valign: "center", rule: true,
    lines: [
      { text: "Kindergarten–Year 8" },
      { text: "Years 9–10" },
      { text: "Years 11–12 (WACE)", accent: true },
    ],
    caption: "DEPENDING ON PROGRAMME AVAILABILITY AND SCSA AUTHORISATION",
  },
  {
    id: "affiliation-journey", start: 0.39, end: 0.49,
    align: "center", valign: "center", rule: false,
    lines: [
      { text: "A Structured Journey" },
      { text: "from Initial Enquiry" },
      { text: "to Authorization.", accent: true },
    ],
  },
  {
    id: "academic-support", start: 0.64, end: 0.73,
    align: "left", valign: "center", rule: true,
    lines: [
      { text: "Institutional Coordination." },
      { text: "Professional Learning." },
      { text: "Academic Standards.", accent: true },
    ],
    caption: "WAEN PAKISTAN · SCSA INTERNATIONAL",
  },
  {
    id: "network", start: 0.74, end: 0.89,
    align: "center", valign: "center", variant: "statement",
    lines: [
      { text: "Connecting Leading Schools" },
      { text: "with Western Australian Curriculum.", accent: true },
    ],
  },
];

// Floating gallery image stack removed per user request
const galleryImages: GalleryImage[] = [];
export const gallery = {
  start: 0, end: 0,
  title: "",
  hint: "",
  images: galleryImages,
};

// No fictitious event dates or statuses. The real 5-step process appears
// in the fully readable information sections after the 3D journey.
const eventItems: EventItem[] = [];
export const events = { start: 0.73, end: 0.82, eyebrow: "", title: "", items: eventItems };

const socials: SocialLink[] = [];
const contactRows: ContactRow[] = [
  {
    label: "Expression of Interest",
    value: "Open WAEN EOI Form",
    href: "https://waen.com.au/eoi-form/",
    color: "#DFBE7A",
    icon: "globe",
    emphasis: "feature",
  },
  {
    label: "Contact",
    value: "Contact WAEN",
    href: "https://waen.com.au/contact-us/",
    color: "#C084FC",
    icon: "globe",
    emphasis: "subtle",
  },
];
export const contact = {
  start: 0.91, end: 1.0,
  eyebrow: "BEGIN YOUR SCHOOL'S AFFILIATION JOURNEY",
  title: "Expression of Interest",
  socials,
  rows: contactRows,
};
export const ui = { scrollHint: "SCROLL TO EXPLORE", closeLabel: "CLOSE" } as const;
