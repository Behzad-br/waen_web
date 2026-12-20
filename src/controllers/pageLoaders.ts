/*
 * Code for each page, loaded only when needed.
 * App.tsx uses these for its lazy routes, and links call prefetchRoute() on hover or touch,
 * so the next page is usually ready before the click lands.
 */

export const pageLoaders = {
  home: () => import("../views/pages/home/HomePage"),
  about: () => import("../views/pages/about/App"),
  scsa: () => import("../views/pages/scsa/ScsaJourneyPage"),
  curriculum: () => import("../views/pages/curriculum/CurriculumScrollPage"),
  wace: () => import("../views/pages/wace/WacePage"),
  opportunities: () => import("../views/pages/opportunities/OpportunitiesScrollPage"),
  forSchools: () => import("../views/pages/for-schools/ForSchoolsPage"),
  ibcc: () => import("../views/pages/ibcc/IbccPage"),
  contact: () => import("../views/pages/contact/ContactScrollPage"),
  eoi: () => import("../views/pages/eoi/SchoolEoiPage"),
  ceo: () => import("../views/pages/ceo/CeoMessagePage"),
  community: () => import("../views/pages/community/CommunityPage"),
};

type PageKey = keyof typeof pageLoaders;

const routes: [RegExp, PageKey][] = [
  [/^\/$/, "home"],
  [/^\/(what-is-waen|about)\b/, "about"],
  [/^\/(what-is-scsa|scsa)\b/, "scsa"],
  [/^\/curriculum\b/, "curriculum"],
  [/^\/(wace|ausmat|wam)\b/, "wace"],
  [/^\/opportunities\b/, "opportunities"],
  [/^\/for-schools\/eoi\b/, "eoi"],
  [/^\/for-schools\b/, "forSchools"],
  [/^\/(pathways|education-pathways)\b/, "ibcc"],
  [/^\/contact-us\b/, "contact"],
  [/^\/eoi-form\b/, "eoi"],
  [/^\/ceo-message\b/, "ceo"],
  [/^\/(crowd|community)\b/, "community"],
];

const started = new Set<PageKey>();

/** Start downloading the code for the page at `path` (does nothing if it is already loading). */
export function prefetchRoute(path: string | undefined) {
  if (!path) return;
  const pathname = path.split(/[?#]/)[0] || "/";
  const match = routes.find(([re]) => re.test(pathname));
  if (!match || started.has(match[1])) return;
  started.add(match[1]);
  void pageLoaders[match[1]]().catch(() => started.delete(match[1]));
}

/**
 * After the first page has settled, quietly fetch the light pages on fast connections.
 * Skipped on phones, slow networks and data saver, where background downloads cost scroll smoothness;
 * the heavy 3D page is left to hover/touch prefetching.
 */
export function prefetchLightPages() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || (conn?.effectiveType && conn.effectiveType !== "4g")) return () => undefined;
  if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return () => undefined;

  const order: PageKey[] = ["curriculum", "ibcc", "wace", "about", "opportunities", "contact", "scsa", "eoi", "ceo"];
  let cancelled = false;
  // Safari has no requestIdleCallback
  const idle = (cb: () => void) =>
    typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(cb, { timeout: 4000 })
      : globalThis.setTimeout(cb, 1500);
  const run = (i: number) => {
    if (cancelled || i >= order.length) return;
    const key = order[i];
    if (started.has(key)) return run(i + 1);
    started.add(key);
    pageLoaders[key]().catch(() => started.delete(key)).finally(() => idle(() => run(i + 1)));
  };
  const start = window.setTimeout(() => idle(() => run(0)), 4000);
  return () => {
    cancelled = true;
    window.clearTimeout(start);
  };
}
