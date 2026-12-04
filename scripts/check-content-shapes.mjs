import { readFile } from "node:fs/promises";

const expectations = {
  courses: { articles: 6, required: ["الخطة الدراسية", "الدورات التدريبية المهنية"] },
  "course-details": { articles: 12, required: ["خطة البرنامج", "المقرر"] },
  exams: { articles: 4, required: ["وزن الدرجة", "الاختبارات"] },
  dashboard: { articles: 0, required: ["تقدّم الخطة الدراسية", "لوحة الطالب"] },
};

for (const [page, expectation] of Object.entries(expectations)) {
  const html = await readFile(`public/legacy/${page}/index.html`, "utf8");
  const articles = (html.match(/<article\b/g) || []).length;
  if (articles !== expectation.articles) {
    throw new Error(
      `${page}: expected ${expectation.articles} article elements, found ${articles}`,
    );
  }
  for (const text of expectation.required) {
    if (!html.includes(text)) throw new Error(`${page}: missing required content "${text}"`);
  }
}

console.log("Content shape test passed: courses, course details, exams, and dashboard.");
