const baseUrl = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const routes = [
  "home",
  "courses",
  "external-courses",
  "course-details",
  "classroom",
  "exams",
  "analytics",
  "dashboard",
];

async function check(path) {
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
  return response;
}

for (const route of routes) {
  await check(`/${route}/`);
  await check(`/legacy/${route}/index.html`);
}

await check("/manus-routes.json");
console.log(`Route smoke test passed: ${routes.length} routes and their legacy sources.`);
