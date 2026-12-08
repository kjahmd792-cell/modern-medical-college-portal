(() => {
const routes = {
  الرئيسية: "/home/",
  المقررات: "/courses/",
  المحاضرات: "/classroom/",
  الاختبارات: "/exams/",
  التحليلات: "/analytics/",
  إنجازي: "/dashboard/",
};

const pageRoute = document.body.dataset.page || "home";
if (window.__medportalSitePage === pageRoute) return;
window.__medportalSitePage = pageRoute;
const pagePath = `/${pageRoute}/`;
const navigate = (href) => {
  if (typeof window.__medportalNavigate === "function") window.__medportalNavigate(href);
  else location.href = href;
};
const handled = new WeakSet();
const byText = (selector, value) =>
  [...document.querySelectorAll(selector)].find((node) => node.textContent.trim().includes(value));
const allByText = (selector, value) =>
  [...document.querySelectorAll(selector)].filter((node) => node.textContent.trim().includes(value));

function on(element, event, handler) {
  if (!element) return;
  element.addEventListener(event, handler);
  handled.add(element);
}

function toast(message, tone = "primary") {
  document.querySelector(".local-toast")?.remove();
  const notice = document.createElement("div");
  notice.className = `local-toast local-toast--${tone}`;
  notice.setAttribute("role", "status");
  notice.textContent = message;
  document.body.append(notice);
  requestAnimationFrame(() => notice.classList.add("is-visible"));
  setTimeout(() => {
    notice.classList.remove("is-visible");
    setTimeout(() => notice.remove(), 250);
  }, 2600);
}

function modal(title, content) {
  document.querySelector(".local-modal")?.remove();
  const layer = document.createElement("div");
  layer.className = "local-modal";
  layer.innerHTML = `
    <section class="local-modal__card" role="dialog" aria-modal="true" aria-labelledby="local-modal-title">
      <div class="local-modal__head">
        <h2 id="local-modal-title">${title}</h2>
        <button type="button" class="local-modal__close" aria-label="إغلاق">×</button>
      </div>
      <div class="local-modal__body">${content}</div>
      <button type="button" class="local-modal__done">إغلاق</button>
    </section>`;
  const close = () => layer.remove();
  layer.addEventListener("click", (event) => {
    if (event.target === layer) close();
  });
  layer.querySelector(".local-modal__close").addEventListener("click", close);
  layer.querySelector(".local-modal__done").addEventListener("click", close);
  document.body.append(layer);
  layer.querySelector(".local-modal__close").focus();
}

function download(name, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  toast("بدأ تنزيل الملف بنجاح", "success");
}

function selectButton(buttons, selected) {
  buttons.forEach((button) => {
    const active = button === selected;
    button.classList.toggle("local-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

// Normalize every navigation target, including self-links from the static source.
document.querySelectorAll("header nav a").forEach((link) => {
  const target = routes[link.textContent.trim()];
  if (target) link.href = target;
});

document.querySelectorAll("a").forEach((link) => {
  const href = link.getAttribute("href") || "";
  const rules = [
    [/\/courses\/[ec]\d+(?:$|[?#])/, "/course-details/"],
    [/\/courses\?audience=external/, "/external-courses/"],
    [/\/courses(?:$|[?#])/, "/courses/"],
    [/\/classroom(?:$|[?#])/, "/classroom/"],
    [/\/exams(?:$|[?#])/, "/exams/"],
    [/\/analytics(?:$|[?#])/, "/analytics/"],
    [/\/dashboard(?:$|[?#])/, "/dashboard/"],
    [/\/home(?:$|[?#])/, "/home/"],
  ];
  if (href.startsWith("./index.html")) {
    link.href = `${pagePath}${href.includes("#") ? href.slice(href.indexOf("#")) : ""}`;
    return;
  }
  for (const [pattern, target] of rules) {
    if (pattern.test(href)) {
      link.href = target;
      break;
    }
  }
});

document.querySelectorAll('a[href*="#"]').forEach((link) => {
  const hash = new URL(link.href, location.href).hash;
  if (!hash || hash === "#") return;
  const target = document.querySelector(hash);
  if (!target) return;
  on(link, "click", (event) => {
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `${location.pathname}${hash}`);
  });
});

// Header search, notifications, and mobile navigation.
const headerSearch = document.querySelector("header form");
on(headerSearch, "submit", (event) => {
  event.preventDefault();
  const value = headerSearch.querySelector("input")?.value.trim() || "";
  navigate(`/courses/${value ? `?q=${encodeURIComponent(value)}` : ""}`);
});

const notificationButton = document.querySelector('header button[aria-label="التنبيهات"]');
on(notificationButton, "click", () => {
  modal(
    "التنبيهات",
    `<div class="local-list">
      <p><strong>موعد قريب</strong><span>تبدأ جلستك القادمة غداً الساعة 09:00 صباحاً.</span></p>
      <p><strong>تقييم جديد</strong><span>تم نشر نتيجة التقييم السريري الأخير.</span></p>
      <p><strong>إشعار أكاديمي</strong><span>التسجيل للفصل القادم متاح الآن.</span></p>
    </div>`,
  );
  notificationButton.querySelector(".absolute")?.remove();
});

const mobileButton = document.querySelector('header button[aria-label="القائمة"]');
if (mobileButton) {
  const menu = document.createElement("nav");
  menu.className = "local-mobile-nav";
  menu.setAttribute("aria-label", "التنقل الرئيسي");
  menu.innerHTML = Object.entries(routes)
    .map(
      ([label, href]) =>
        `<a href="${href}"${location.pathname.startsWith(href.replace(/\/$/, "")) ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");
  document.body.append(menu);
  on(mobileButton, "click", () => {
    const open = menu.classList.toggle("is-open");
    mobileButton.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !mobileButton.contains(event.target)) {
      menu.classList.remove("is-open");
      mobileButton.setAttribute("aria-expanded", "false");
    }
  });
}

// Course catalogue path switching.
const academicPath = byText("button", "مقرر أكاديمي لطلاب الكلية");
const externalPath = byText("button", "دورة تدريبية للمتدربين من خارج الكلية");
on(academicPath, "click", () => navigate("/courses/"));
on(externalPath, "click", () => navigate("/external-courses/"));
allByText("button", "مقررات طلاب الكلية").forEach((button) =>
  on(button, "click", () => navigate("/courses/")),
);
allByText("button", "دورات المتدربين من خارج الكلية").forEach((button) =>
  on(button, "click", () => navigate("/external-courses/")),
);

if (pageRoute === "external-courses") {
  academicPath?.classList.remove("local-selected");
  externalPath?.classList.add("local-selected-accent");
  const heading = byText("h2", "مقررات طلاب الكلية");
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

if (pageRoute === "courses" || pageRoute === "external-courses") {
  const cards = [...document.querySelectorAll("article")].filter((card) => card.querySelector("h3"));
  const wrappers = cards.map((card) => card.parentElement);
  const mainSearch = document.querySelector('main input[placeholder*="ابحث باسم"]');
  const selects = [...document.querySelectorAll("main select")];
  let category = "";

  const filterCards = () => {
    const query = mainSearch?.value.trim().toLowerCase() || "";
    const level = selects[0]?.value || "الكل";
    cards.forEach((card, index) => {
      const value = card.textContent.toLowerCase();
      const visible =
        (!query || value.includes(query)) &&
        (level === "الكل" || value.includes(level.toLowerCase())) &&
        (!category || value.includes(category.toLowerCase()));
      wrappers[index].style.display = visible ? "" : "none";
    });
  };
  mainSearch?.addEventListener("input", filterCards);
  selects[0]?.addEventListener("change", filterCards);
  selects[1]?.addEventListener("change", () => {
    const grid = wrappers[0]?.parentElement;
    if (!grid) return;
    const sorted = [...wrappers].sort((a, b) =>
      selects[1].value === "rating"
        ? (b.textContent.match(/4\\.[0-9]/)?.[0] || 0) - (a.textContent.match(/4\\.[0-9]/)?.[0] || 0)
        : a.textContent.localeCompare(b.textContent, "ar"),
    );
    sorted.forEach((wrapper) => grid.append(wrapper));
    toast("تم ترتيب البرامج");
  });
  const categoryLabels = [
    "جميع المسارات",
    "العلوم السريرية",
    "التمريض والرعاية",
    "التقنيات الطبية",
    "العلوم الصيدلانية",
    "البحث والتحليلات",
  ];
  const categoryButtons = categoryLabels.map((label) => byText("button", label)).filter(Boolean);
  categoryButtons.forEach((button) =>
    on(button, "click", () => {
      category = button.textContent.includes("جميع المسارات")
        ? ""
        : categoryLabels.find((label) => button.textContent.includes(label)) || "";
      selectButton(categoryButtons, button);
      filterCards();
    }),
  );
  const reset = byText("button", "إعادة تعيين");
  on(reset, "click", () => {
    if (mainSearch) mainSearch.value = "";
    selects.forEach((select) => (select.selectedIndex = 0));
    category = "";
    if (categoryButtons[0]) selectButton(categoryButtons, categoryButtons[0]);
    filterCards();
    toast("تمت إعادة تعيين البحث والفلاتر");
  });
  const more = byText("button", "عرض المزيد من البرامج");
  on(more, "click", () => {
    wrappers.forEach((wrapper) => (wrapper.style.display = ""));
    more.disabled = true;
    more.textContent = "تم عرض جميع البرامج";
    toast("جميع البرامج المتاحة معروضة الآن", "success");
  });
  const initialQuery = new URLSearchParams(location.search).get("q");
  if (initialQuery && mainSearch) {
    mainSearch.value = initialQuery;
    filterCards();
  }
}

if (pageRoute === "course-details") {
  document.querySelectorAll('button[aria-expanded]').forEach((button) => {
    on(button, "click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      const content = button.nextElementSibling;
      button.setAttribute("aria-expanded", String(!open));
      button.querySelector(".rotate-180")?.classList.toggle("rotate-180", open);
      if (content) content.hidden = open;
      else toast(open ? "تم إغلاق القسم" : "تم فتح القسم");
    });
  });
  const notes = document.querySelector("#booking-notes");
  const counter = notes?.nextElementSibling;
  notes?.addEventListener("input", () => {
    if (counter) counter.textContent = `${notes.value.length}/500`;
  });
  const bookingForm = document.querySelector("#seat-booking-form");
  on(bookingForm, "submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    bookingForm.reset();
    if (counter) counter.textContent = "0/500";
    modal(
      "تم استلام طلب الحجز",
      "<p>سيتواصل معك فريق القبول لتأكيد المقعد وخيارات السداد خلال يوم عمل واحد.</p>",
    );
  });
}

if (pageRoute === "exams") {
  const tabs = [
    byText("button", "الاختبارات القادمة"),
    byText("button", "الاختبارات المكتملة"),
    byText("button", "بنوك الأسئلة والتدريب"),
  ].filter(Boolean);
  const cards = [...document.querySelectorAll("article")];
  const container = cards[0]?.parentElement?.parentElement;
  const info = document.createElement("div");
  info.className = "local-state-panel";
  info.hidden = true;
  container?.append(info);
  tabs.forEach((tab, index) =>
    on(tab, "click", () => {
      selectButton(tabs, tab);
      cards.forEach((card) => (card.parentElement.style.display = index === 0 ? "" : "none"));
      info.hidden = index === 0;
      if (index === 1)
        info.innerHTML =
          "<strong>الاختبارات المكتملة</strong><span>تم اجتياز 18 اختباراً بمتوسط تراكمي 92.4%.</span>";
      if (index === 2)
        info.innerHTML =
          "<strong>بنوك الأسئلة والتدريب</strong><span>ثلاث حزم تدريبية متاحة للمراجعة قبل الاختبارات النهائية.</span>";
    }),
  );
  allByText("button", "ابدأ الاختبار").forEach((button) =>
    on(button, "click", () =>
      modal(
        "تأكيد بدء الاختبار",
        "<p>تأكد من استقرار الاتصال وإغلاق التطبيقات الأخرى. يبدأ احتساب الوقت بعد الضغط على زر البدء في نظام الاختبار.</p>",
      ),
    ),
  );
}

if (pageRoute === "classroom") {
  const initialSendButton = document.querySelector('button[aria-label="إرسال"]');
  if (initialSendButton) handled.add(initialSendButton);
  ["الميكروفون", "الكاميرا", "البث", "مشاركة الشاشة", "رفع اليد"].forEach((label) => {
    const button = document.querySelector(`button[aria-label="${label}"]`) || byText("button", label);
    on(button, "click", () => {
      const active = button.classList.toggle("local-selected");
      button.setAttribute("aria-pressed", String(active));
      toast(`${label}: ${active ? "مفعّل" : "متوقف"}`);
    });
  });
  on(byText("button", "مغادرة الجلسة"), "click", () =>
    modal("مغادرة الجلسة", "<p>تم حفظ تقدّمك ويمكنك العودة إلى الجلسة من لوحة المحاضرات.</p>"),
  );
  const sideTabs = ["النقاش المباشر", "المشاركون", "المواد", "ملاحظاتي"]
    .map((label) => byText("button", label))
    .filter(Boolean);
  const sidePanel = sideTabs[0]?.parentElement?.nextElementSibling;
  const chatMarkup = sidePanel?.innerHTML;
  sideTabs.forEach((tab, index) =>
    on(tab, "click", () => {
      selectButton(sideTabs, tab);
      if (!sidePanel) return;
      if (index === 0) sidePanel.innerHTML = chatMarkup;
      if (index === 1)
        sidePanel.innerHTML =
          '<div class="local-state-panel"><strong>342 مشاركاً</strong><span>المحاضر وطلاب المقرر متصلون الآن.</span></div>';
      if (index === 2)
        sidePanel.innerHTML =
          '<div class="local-list local-panel-padding"><p><strong>ملخص الحالة السريرية</strong><span>PDF — 1.8 MB</span></p><p><strong>دليل بروتوكول الإنعاش</strong><span>PDF — 2.4 MB</span></p></div>';
      if (index === 3)
        sidePanel.innerHTML =
          '<div class="local-panel-padding"><textarea class="local-notes" placeholder="اكتب ملاحظاتك أثناء المحاضرة..."></textarea><button class="local-action">حفظ الملاحظات</button></div>';
    }),
  );
  allByText("button", "انضم").forEach((button) =>
    on(button, "click", () => toast("تم تسجيل انضمامك إلى الجلسة", "success")),
  );
  const pollButtons = [...document.querySelectorAll("button")].filter((button) =>
    /\\d+%/.test(button.textContent),
  );
  pollButtons.forEach((button) =>
    on(button, "click", () => {
      selectButton(pollButtons, button);
      toast("تم اختيار الإجابة");
    }),
  );
  on(byText("button", "اختر إجابتك للتصويت"), "click", () =>
    toast(
      pollButtons.some((button) => button.classList.contains("local-selected"))
        ? "تم إرسال تصويتك"
        : "اختر إجابة أولاً",
      "success",
    ),
  );
  document.addEventListener("click", (event) => {
    const send = event.target.closest('button[aria-label="إرسال"]');
    if (send) {
      const input = send.parentElement?.querySelector("input");
      if (!input?.value.trim()) {
        toast("اكتب رسالتك أولاً");
        return;
      }
      toast("تم إرسال رسالتك إلى النقاش", "success");
      input.value = "";
    }
    if (event.target.closest(".local-action")) {
      toast("تم حفظ ملاحظات المحاضرة", "success");
    }
  });
}

if (pageRoute === "analytics") {
  const periods = ["هذا الفصل", "آخر 3 أشهر", "العام الأكاديمي"]
    .map((label) => byText("button", label))
    .filter(Boolean);
  periods.forEach((button) =>
    on(button, "click", () => {
      selectButton(periods, button);
      toast(`تم تحديث التحليلات: ${button.textContent.trim()}`);
    }),
  );
  on(byText("button", "تصدير التقرير التحليلي"), "click", () =>
    download(
      "تقرير-التحليلات.txt",
      "تقرير تحليلات الأداء السريري\\nالمعدل التراكمي: 3.87 من 4.00\\nدقة التشخيص: 91.6%\\nالترتيب: 7 من 186",
    ),
  );
  on(byText("button", "ابدأ حزمة المراجعة"), "click", () => navigate("/exams/"));
  on(byText("button", "احجز مقعدك"), "click", () => navigate("/classroom/"));
  on(byText("button", "افتح ملف الحالات"), "click", () => navigate("/dashboard/"));
  on(byText("button", "عرض الكل"), "click", () => toast("تم عرض سجل الأنشطة الكامل"));
}

if (pageRoute === "dashboard") {
  const transcript = "كشف الدرجات الرسمي\\nالمعدل التراكمي: 3.87 من 4.00\\nالساعات المعتمدة: 146 من 160";
  on(byText("button", "كشف الدرجات"), "click", () => download("كشف-الدرجات.txt", transcript));
  document.querySelectorAll('button[aria-label^="تنزيل"]').forEach((button) =>
    on(button, "click", () => download(`${button.getAttribute("aria-label")}.txt`, transcript)),
  );
  const share = document.querySelector('button[aria-label="مشاركة الملف"]');
  on(share, "click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      toast("تم نسخ رابط الملف الأكاديمي", "success");
    } catch {
      toast("رابط الملف جاهز للمشاركة");
    }
  });
  [...document.querySelectorAll("button")].filter((button) =>
    button.textContent.includes("عرض الشهادة"),
  ).forEach((button) =>
    on(button, "click", () =>
      modal("الشهادة الرقمية", `<p>${button.querySelector("h4")?.textContent || "شهادة أكاديمية موثّقة"}</p><p>الحالة: موثّقة وقابلة للتحقق.</p>`),
    ),
  );
}

// Social/policy placeholders now acknowledge the action instead of silently doing nothing.
document.querySelectorAll('a[href$="#"]').forEach((link) =>
  on(link, "click", (event) => {
    event.preventDefault();
    toast("هذا الرابط التعريفي جاهز للربط عند توفير عنوانه");
  }),
);

// Give every remaining source button visible feedback.
document.querySelectorAll("button").forEach((button) => {
  if (handled.has(button) || button.type === "submit" || button.disabled) return;
  on(button, "click", () => toast("تم تنفيذ الإجراء"));
});
})();
