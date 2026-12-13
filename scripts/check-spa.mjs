import { spawn } from "node:child_process";
import process from "node:process";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright-core";

const routes = [
  "/",
  "/home/",
  "/courses/",
  "/external-courses/",
  "/course-details/",
  "/classroom/",
  "/exams/",
  "/analytics/",
  "/dashboard/",
  "/settings/",
];

const pageNames = new Set(routes.map((route) => route.split("/").filter(Boolean)[0] || "home"));
const baseUrl = (process.env.BASE_URL || "http://127.0.0.1:4179").replace(/\/$/, "");
const ownsServer = !process.env.BASE_URL;
const server = ownsServer
  ? spawn("pnpm", ["dev", "--host", "127.0.0.1", "--port", "4179"], {
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, BROWSER: "none" },
      detached: true,
    })
  : null;

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`);
      if (response.ok) return;
    } catch {}
    await delay(250);
  }
  throw new Error(`SPA server did not become ready at ${baseUrl}`);
}

function pageName(route) {
  return route.split("/").filter(Boolean)[0] || "home";
}

function routeFromHref(href) {
  try {
    const url = new URL(href, `${baseUrl}/`);
    if (url.origin !== baseUrl) return null;
    return url.pathname;
  } catch {
    return null;
  }
}

async function waitForRoute(page, route) {
  await page.waitForFunction(
    (expected) => document.body.dataset.page === expected && document.querySelector("#root")?.textContent?.trim().length > 100,
    pageName(route),
  );
}

async function assertNoErrors(errors, context) {
  if (errors.length > 0) {
    throw new Error(`${context} produced browser errors:\n${errors.join("\n")}`);
  }
}

const browser = await (async () => {
  await waitForServer();
  return chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
})();

const page = await browser.newPage();
const browserErrors = [];
const legacyHtmlRequests = [];
page.on("pageerror", (error) => browserErrors.push(`pageerror: ${error.message}`));
page.on("request", (request) => {
  if (/\/legacy\/[^/]+\/index\.html(?:$|\?)/.test(new URL(request.url()).pathname + new URL(request.url()).search)) {
    legacyHtmlRequests.push(request.url());
  }
});
page.on("console", (message) => {
  if (message.type() === "error") {
    const location = message.location().url;
    browserErrors.push(`console: ${message.text()}${location ? ` @ ${location}` : ""}`);
  }
});

try {
  const discoveredLinks = new Map();

  for (const route of routes) {
    browserErrors.length = 0;
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    await waitForRoute(page, route);

    if (route === "/") {
      const cssState = await page.evaluate(() => {
        const header = document.querySelector("header");
        const body = getComputedStyle(document.body);
        return {
          headerPosition: header ? getComputedStyle(header).position : "missing",
          bodyBackground: body.backgroundColor,
          bodyFont: body.fontFamily,
        };
      });
      if (cssState.headerPosition !== "sticky" || cssState.bodyBackground === "rgba(0, 0, 0, 0)" || !cssState.bodyFont.includes("Cairo")) {
        throw new Error(`Shared CSS was not applied: ${JSON.stringify(cssState)}`);
      }
    }

    const pageLinks = await page.locator("a[href]").evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")).filter(Boolean),
    );
    for (const href of pageLinks) {
      const path = routeFromHref(href);
      if (!path || path.includes("/local.css") || path.startsWith("/legacy/")) continue;
      const segment = pageName(path);
      if (path !== "/" && !pageNames.has(segment)) {
        throw new Error(`${route} contains unsupported internal link: ${href}`);
      }
      if (!href.startsWith("#")) discoveredLinks.set(path, { from: route, href });
    }

    const contentLength = await page.locator("#root").textContent().then((text) => text?.trim().length || 0);
    const imageCount = await page.locator("img").count();
    if (contentLength <= 100) throw new Error(`${route} rendered too little content`);
    if (imageCount === 0) throw new Error(`${route} rendered no images`);
    await assertNoErrors(browserErrors, route);
  }

  if (legacyHtmlRequests.length > 0) {
    throw new Error(`React pages requested legacy HTML:\n${legacyHtmlRequests.join("\n")}`);
  }

  const anchorTests = [
    { from: "/", href: "/courses/", to: "/courses/" },
    { from: "/courses/", href: "/home/", to: "/home/" },
    { from: "/courses/", href: "/course-details/", to: "/course-details/" },
    { from: "/course-details/", href: "/external-courses/", to: "/external-courses/" },
    { from: "/external-courses/", href: "/course-details/", to: "/course-details/" },
    { from: "/course-details/", href: "/classroom/", to: "/classroom/" },
    { from: "/classroom/", href: "/exams/", to: "/exams/" },
    { from: "/exams/", href: "/analytics/", to: "/analytics/" },
    { from: "/analytics/", href: "/dashboard/", to: "/dashboard/" },
    { from: "/dashboard/", href: "/settings/", to: "/settings/" },
  ];

  for (const test of anchorTests) {
    browserErrors.length = 0;
    await page.goto(`${baseUrl}${test.from}`, { waitUntil: "networkidle" });
    await waitForRoute(page, test.from);
    await page.evaluate(() => {
      window.__spaTestDocument = document;
    });
    const link = page.locator(`a[href="${test.href}"]`).first();
    if ((await link.count()) === 0) throw new Error(`Missing link ${test.href} on ${test.from}`);
    await link.click();
    await waitForRoute(page, test.to);
    const stayedOnDocument = await page.evaluate(() => window.__spaTestDocument === document);
    if (!stayedOnDocument) throw new Error(`Full reload detected: ${test.from} -> ${test.to}`);
    await assertNoErrors(browserErrors, `${test.from} -> ${test.to}`);
  }

  const buttonTests = [
    { from: "/courses/", label: "دورة تدريبية للمتدربين", to: "/external-courses/" },
    { from: "/analytics/", label: "ابدأ حزمة المراجعة", to: "/exams/" },
    { from: "/analytics/", label: "احجز مقعدك", to: "/classroom/" },
    { from: "/analytics/", label: "افتح ملف الحالات", to: "/dashboard/" },
  ];

  for (const test of buttonTests) {
    browserErrors.length = 0;
    await page.goto(`${baseUrl}${test.from}`, { waitUntil: "networkidle" });
    await waitForRoute(page, test.from);
    await page.evaluate(() => {
      window.__spaTestDocument = document;
    });
    const button = page.locator("button", { hasText: test.label }).first();
    if ((await button.count()) === 0) throw new Error(`Missing button ${test.label} on ${test.from}`);
    await button.click();
    await waitForRoute(page, test.to);
    const stayedOnDocument = await page.evaluate(() => window.__spaTestDocument === document);
    if (!stayedOnDocument) throw new Error(`Full reload detected from button ${test.label}`);
    await assertNoErrors(browserErrors, `${test.from} button ${test.label}`);
  }

  browserErrors.length = 0;
  await page.goto(`${baseUrl}/classroom/`, { waitUntil: "networkidle" });
  await waitForRoute(page, "/classroom/");
  const microphone = page.locator('button[aria-label="الميكروفون"]');
  await microphone.click();
  if ((await microphone.getAttribute("aria-pressed")) !== "true") {
    throw new Error("Classroom microphone control did not toggle");
  }
  const participants = page.getByRole("button", { name: "المشاركون" });
  await participants.click();
  if (!(await participants.getAttribute("class"))?.includes("local-selected")) {
    throw new Error("Classroom participant tab did not activate");
  }
  await assertNoErrors(browserErrors, "classroom React controls");

  browserErrors.length = 0;
  await page.goto(`${baseUrl}/settings/`, { waitUntil: "networkidle" });
  await waitForRoute(page, "/settings/");
  const lightTheme = page.getByRole("button", { name: /الوضع الفاتح|Light mode/ }).first();
  await lightTheme.click();
  if ((await page.evaluate(() => document.documentElement.classList.contains("dark")))) {
    throw new Error("Settings light theme control did not remove dark mode");
  }
  if ((await page.evaluate(() => localStorage.getItem("medportal-theme"))) !== "light") {
    throw new Error("Settings theme choice was not persisted");
  }
  const english = page.getByRole("button", { name: "English" }).first();
  await english.click();
  const documentPreferences = await page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, language: localStorage.getItem("medportal-language") }));
  if (documentPreferences.lang !== "en" || documentPreferences.dir !== "ltr" || documentPreferences.language !== "en") {
    throw new Error("Settings language choice was not applied and persisted");
  }
  await assertNoErrors(browserErrors, "settings React controls");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseUrl}/home/`, { waitUntil: "networkidle" });
  await waitForRoute(page, "/home/");
  const menuButton = page.getByRole("button", { name: "القائمة" });
  await menuButton.click();
  if ((await menuButton.getAttribute("aria-expanded")) !== "true") {
    throw new Error("Mobile navigation menu did not open");
  }
  const mobileNavigation = page.getByRole("navigation", { name: "التنقل الرئيسي للهاتف" });
  if (!(await mobileNavigation.isVisible())) throw new Error("Mobile navigation is not visible");
  await page.evaluate(() => {
    window.__spaTestDocument = document;
  });
  await mobileNavigation.getByRole("link", { name: "الإعدادات" }).click();
  await waitForRoute(page, "/settings/");
  if (!(await page.evaluate(() => window.__spaTestDocument === document))) {
    throw new Error("Mobile navigation caused a full reload");
  }

  console.log(`SPA navigation test passed: ${routes.length} routes, ${discoveredLinks.size} internal paths, ${anchorTests.length} links, ${buttonTests.length + 5} buttons and classroom controls.`);
} finally {
  await browser.close();
  if (server) {
    try {
      process.kill(-server.pid, "SIGKILL");
    } catch {
      server.kill("SIGKILL");
    }
  }
}
