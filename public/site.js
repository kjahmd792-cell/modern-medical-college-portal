const routes = {
  الرئيسية: "/home/",
  المقررات: "/courses/",
  المحاضرات: "/classroom/",
  الاختبارات: "/exams/",
  التحليلات: "/analytics/",
  إنجازي: "/dashboard/",
};

const pageRoute = document.body.dataset.page;

document.querySelectorAll("header nav a").forEach((link) => {
  const label = link.textContent.trim();
  if (routes[label]) link.href = routes[label];
});

document.querySelectorAll("a").forEach((link) => {
  const href = link.getAttribute("href") || "";
  const rules = [
    [/\/courses\/e\d+(?:$|[?#])/, "/course-details/"],
    [/\/courses\/c\d+(?:$|[?#])/, "/course-details/"],
    [/\/courses\?audience=external/, "/external-courses/"],
    [/\/courses(?:$|[?#])/, "/courses/"],
    [/\/classroom(?:$|[?#])/, "/classroom/"],
    [/\/exams(?:$|[?#])/, "/exams/"],
    [/\/analytics(?:$|[?#])/, "/analytics/"],
    [/\/dashboard(?:$|[?#])/, "/dashboard/"],
  ];
  for (const [pattern, target] of rules) {
    if (pattern.test(href)) {
      link.href = target;
      break;
    }
  }
});

const mobileButton = [...document.querySelectorAll("header button")].find(
  (button) => button.getAttribute("aria-label") === "القائمة",
);

if (mobileButton) {
  const menu = document.createElement("nav");
  menu.className = "local-mobile-nav";
  menu.setAttribute("aria-label", "التنقل الرئيسي");
  menu.innerHTML = Object.entries(routes)
    .map(
      ([label, href]) =>
        `<a href="${href}"${location.pathname.startsWith(href) ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");
  document.body.append(menu);
  mobileButton.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    mobileButton.setAttribute("aria-expanded", String(open));
  });
}

const coursePathButtons = [...document.querySelectorAll("button")].filter((button) =>
  button.querySelector("h3"),
);
const academicPath = coursePathButtons.find((button) =>
  button.textContent.includes("مقرر أكاديمي لطلاب الكلية"),
);
const externalPath = coursePathButtons.find((button) =>
  button.textContent.includes("دورة تدريبية للمتدربين من خارج الكلية"),
);

if (academicPath) academicPath.addEventListener("click", () => (location.href = "/courses/"));
if (externalPath)
  externalPath.addEventListener("click", () => (location.href = "/external-courses/"));

if (pageRoute === "external-courses") {
  if (academicPath) {
    academicPath.style.borderColor = "oklch(var(--background-200))";
    academicPath.style.background = "oklch(var(--background-100))";
  }
  if (externalPath) {
    externalPath.style.borderColor = "oklch(var(--accent-500) / .6)";
    externalPath.style.background = "oklch(var(--accent-500) / .07)";
  }

  const heading = [...document.querySelectorAll("h2")].find((node) =>
    node.textContent.includes("مقررات طلاب الكلية"),
  );
  if (heading) {
    heading.textContent = "دورات المتدربين من خارج الكلية";
    const description = heading.parentElement?.querySelector("p");
    if (description)
      description.textContent =
        "التسجيل متاح للممارسين الصحيين والمتدربين من خارج الكلية مع شهادة إتمام موثّقة";
  }

  const titles = [
    "الصحة الرقمية والمعلوماتية الطبية",
    "الذكاء الاصطناعي في التشخيص الطبي",
    "محاكاة جراحة القلب المفتوح",
    "إدارة الجودة وسلامة المرضى",
    "تحليل البيانات الصحية المتقدم",
    "الإنعاش القلبي المتقدم ACLS",
  ];
  document.querySelectorAll("article").forEach((card, index) => {
    const title = card.querySelector("h3");
    if (!title || index >= titles.length) return;
    title.textContent = titles[index];
    card.querySelectorAll("a").forEach((link) => (link.href = "/course-details/"));
    const kind = [...card.querySelectorAll("span")].find((span) =>
      span.textContent.includes("مقرر أكاديمي"),
    );
    if (kind) kind.childNodes[kind.childNodes.length - 1].textContent = "دورة خارجية";
  });
}
