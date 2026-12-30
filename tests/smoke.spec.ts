import { test, expect, type Page } from "@playwright/test";

// Every page of the site. Each one must load, render its own content, raise no
// script errors, fetch no missing same-origin file and fit the screen width.
const PAGES = [
  "/",
  "/what-is-waen/",
  "/what-is-scsa/",
  "/our-team/",
  "/ceo-message/",
  "/curriculum/",
  "/curriculum/education-pathways/",
  "/curriculum/learning-areas/",
  "/curriculum/assessment-grading/",
  "/wace/",
  "/ausmat/",
  "/opportunities/",
  "/opportunities/parents/",
  "/opportunities/students/",
  "/opportunities/faqs/",
  "/for-schools/",
  "/pathways/",
  "/community/",
  "/contact-us/",
  "/eoi-form/",
  "/kindergarten/",
  "/k-10/",
  "/future-study/",
  "/curriculum-support/",
  "/language-learning/",
  "/educational-partnerships/",
  "/cultural-exchange/",
  "/support/",
  "/faqs/certification-and-recognition-in-pakistan/",
];

// Served as a standalone HTML file from /public (not the React app), here and on Vercel.
const STATIC_PAGES = new Set(["/wace/"]);

/** Collect page errors, console errors and failed same-origin requests while a test runs. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    // Third-party resources (fonts, embeds) can fail offline; they are not site defects.
    const url = msg.location()?.url ?? "";
    if (url && !url.startsWith(new URL(page.url() || "http://localhost").origin)) return;
    if (/Failed to load resource/.test(text)) return; // reported via `response` below with its URL
    problems.push(`console: ${text}`);
  });
  page.on("response", (res) => {
    const url = new URL(res.url());
    const origin = new URL(page.url() || res.url()).origin;
    if (url.origin === origin && res.status() >= 400) problems.push(`HTTP ${res.status()}: ${url.pathname}`);
  });
  return problems;
}

/** Never send real e-mails or form posts from the tests. */
async function blockOutbound(page: Page) {
  await page.route(/formsubmit\.co/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: "true" }) }),
  );
}

test.describe("every page loads cleanly", () => {
  for (const path of PAGES) {
    test(path, async ({ page }) => {
      // The 3D journey is GPU-heavy; give it extra time when tests share the graphics card.
      if (path === "/for-schools/" || path === "/") test.slow();
      const problems = watch(page);
      await blockOutbound(page);
      await page.goto(path, { waitUntil: "load" });
      await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);

      // The page rendered something real (not an empty root or a blank screen). Some pages
      // are mostly canvas or an embedded document, so only a little text is required.
      if (!STATIC_PAGES.has(path)) await expect(page.locator("#root")).not.toBeEmpty();
      let text = await page.locator("body").innerText();
      if (await page.locator("iframe").count()) text += await page.frameLocator("iframe").first().locator("body").innerText();
      expect(text.trim().length).toBeGreaterThan(20);
      await expect(page).toHaveTitle(/\S/);

      // No sideways scrolling on any screen size.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(1);

      // Scroll through the page so lazy sections and scroll animations run too.
      // At most ~40 steps, driven from the test side, so very long scroll-driven pages (the 3D
      // journey, which is slow under software WebGL) still finish in time.
      const [height, viewport] = await page.evaluate(() => [document.documentElement.scrollHeight, window.innerHeight]);
      const step = Math.max(viewport * 0.8, height / 40);
      for (let y = 0; y < height; y += step) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(500);

      expect(problems, problems.join("\n")).toEqual([]);
    });
  }
});

test.describe("navigation", () => {
  test("header links open their pages", async ({ page, isMobile }, info) => {
    test.skip(isMobile || info.project.name === "tablet", "desktop header");
    const problems = watch(page);
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary navigation" });
    await expect(nav).toBeVisible();
    const hrefs = await nav.locator("a[href^='/']").evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
    expect(hrefs.length).toBeGreaterThan(3);
    for (const href of hrefs) {
      await nav.locator(`a[href='${href}']`).first().click();
      await expect(page).toHaveURL(new RegExp(href.replace(/[/.]/g, "\\$&")));
      await expect(page.locator("#root")).not.toBeEmpty();
      if (href !== "/") await page.goto("/");
    }
    expect(problems, problems.join("\n")).toEqual([]);
  });

  test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone layout");
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await toggle.click();
    const drawer = page.getByRole("dialog", { name: "Mobile Navigation" });
    await expect(drawer).toBeVisible();
    await drawer.locator("a[href='/contact-us/']").first().click();
    await expect(page).toHaveURL(/\/contact-us\/$/);
    await expect(drawer).toBeHidden();
  });

  test("unknown address does not crash", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/this-page-does-not-exist/");
    await expect(page.locator("#root")).not.toBeEmpty();
    expect(errors).toEqual([]);
  });
});

test.describe("forms", () => {
  test("contact form requires its fields", async ({ page }) => {
    await page.goto("/contact-us/");
    const form = page.locator("form.ct-form");
    await form.scrollIntoViewIfNeeded();
    const valid = await form.evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(valid).toBe(false);
    await form.getByLabel("Full name").fill("Test Person");
    await form.getByLabel("Email address").fill("test@example.com");
    await form.getByLabel("Phone number").fill("+92 300 0000000");
    await form.getByLabel("Message").fill("Smoke test message");
    expect(await form.evaluate((f: HTMLFormElement) => f.checkValidity())).toBe(true);
  });

  test("meeting booking walks through date, time and details", async ({ page }) => {
    await blockOutbound(page);
    await page.goto("/contact-us/");
    const booking = page.locator(".mb-steps").locator("xpath=ancestor::section[1]");
    await booking.scrollIntoViewIfNeeded();
    const day = page.locator("button[aria-label]:not([disabled])").filter({ hasText: /^\d{1,2}$/ }).first();
    await day.click();
    const slot = page.locator(".mb-slot:not([disabled])").first();
    await slot.click();
    const form = page.locator("form.mb-form");
    await expect(form).toBeVisible();
    await form.locator("input[type=email]").fill("test@example.com");
    await form.locator("textarea").fill("Smoke test");
    await form.locator("button[type=submit]").click();
    await expect(page.locator(".mb-form")).toBeHidden({ timeout: 10_000 });
  });

  test("school EOI form blocks an empty submit", async ({ page }) => {
    await page.goto("/eoi-form/");
    const form = page.locator("form").first();
    await expect(form).toBeVisible();
    expect(await form.evaluate((f: HTMLFormElement) => f.checkValidity())).toBe(false);
  });
});

test.describe("3D and animation", () => {
  test("for-schools 3D scene draws", async ({ page }) => {
    test.slow();
    const problems = watch(page);
    await page.goto("/for-schools/");
    const canvas = page.locator("canvas").first();
    await expect(canvas).toBeVisible({ timeout: 20_000 });
    const box = await canvas.boundingBox();
    expect(box && box.width > 100 && box.height > 100).toBeTruthy();
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(1000);
    expect(problems, problems.join("\n")).toEqual([]);
  });

  test("home 3D section loads when scrolled to", async ({ page }) => {
    const problems = watch(page);
    await page.goto("/");
    const before = await page.locator("canvas").count();
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
        if (document.querySelector("canvas")) break;
      }
    });
    await expect(page.locator("canvas").first()).toBeAttached({ timeout: 20_000 });
    expect(await page.locator("canvas").count()).toBeGreaterThan(before - 1);
    expect(problems, problems.join("\n")).toEqual([]);
  });
});
