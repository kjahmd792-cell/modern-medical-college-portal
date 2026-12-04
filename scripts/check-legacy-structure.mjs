import { readFile } from "node:fs/promises";

const pages = [
  "home",
  "courses",
  "external-courses",
  "course-details",
  "classroom",
  "exams",
  "analytics",
  "dashboard",
];

for (const page of pages) {
  const html = await readFile(`public/legacy/${page}/index.html`, "utf8");
  const headerCount = (html.match(/<header\b/g) || []).length;
  const mainCount = (html.match(/<main\b/g) || []).length;
  const footerCount = (html.match(/<footer\b/g) || []).length;
  if (headerCount !== 1 || mainCount !== 1 || footerCount !== 1) {
    throw new Error(`${page}: expected one header, main, and footer`);
  }
  if (!/<main\s+class="[^"]*flex-1/.test(html)) {
    throw new Error(`${page}: original main class was not found`);
  }
}

console.log(`Legacy structure test passed: ${pages.length} pages.`);
