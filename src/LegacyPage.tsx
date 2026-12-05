import { useEffect, useState } from "react";
import { SharedShell } from "./SharedShell";
import { LegacyPageContent } from "./pages/LegacyContent";

const pageTitles: Record<string, string> = {
  home: "الرئيسية",
  courses: "المقررات",
  "external-courses": "الدورات الخارجية",
  "course-details": "تفاصيل المقرر",
  classroom: "غرفة المحاضرات",
  exams: "الاختبارات",
  analytics: "التحليلات",
  dashboard: "لوحة الإنجاز",
};

const stylesheetNames = [
  "css2-2.css",
  "all.min.css",
  "remixicon.min.css",
  "index-ldWOwiY8.css",
  "css2.css",
];

function legacyStyles(page: string) {
  // These files are byte-identical across all legacy pages. A shared URL lets
  // the browser reuse the same CSS cache when the user moves between routes.
  return stylesheetNames.map((name) => `/legacy/shared/assets/css/${name}`).concat("/local.css");
}

type PreparedPage = {
  containerClass: string;
  headerClass: string;
  headerMarkup: string;
  mainClass: string;
  mainMarkup: string;
  footerClass: string;
  footerMarkup: string;
  fallbackMarkup: string;
  title: string;
};

function prepareBody(html: string, page: string): PreparedPage {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  parsed.querySelectorAll("script").forEach((script) => script.remove());
  parsed.querySelectorAll("img").forEach((image, index) => {
    image.setAttribute("decoding", "async");
    if (index > 1 && !image.hasAttribute("loading")) image.setAttribute("loading", "lazy");
  });

  const rewriteAssetPaths = (value: string) =>
    value
      .replaceAll("./assets/", `/legacy/${page}/assets/`)
      .replaceAll("./index.html", `/${page}/`);

  const root = parsed.querySelector("#root");
  const container = root?.firstElementChild;
  const children = container ? Array.from(container.children) : [];
  const header = children.find((element) => element.tagName.toLowerCase() === "header");
  const main = children.find((element) => element.tagName.toLowerCase() === "main");
  const footer = children.find((element) => element.tagName.toLowerCase() === "footer");

  if (!container || !header || !main || !footer) {
    return {
      containerClass: "",
      headerClass: "",
      headerMarkup: "",
      mainClass: "",
      mainMarkup: "",
      footerClass: "",
      footerMarkup: "",
      fallbackMarkup: rewriteAssetPaths(parsed.body.innerHTML),
      title: parsed.title || `الكلية العصرية | ${pageTitles[page]}`,
    };
  }

  return {
    containerClass: container.getAttribute("class") || "",
    headerClass: header.getAttribute("class") || "",
    headerMarkup: rewriteAssetPaths(header.innerHTML),
    mainClass: main.getAttribute("class") || "",
    mainMarkup: rewriteAssetPaths(main.innerHTML),
    footerClass: footer.getAttribute("class") || "",
    footerMarkup: rewriteAssetPaths(footer.innerHTML),
    fallbackMarkup: "",
    title: parsed.title || `الكلية العصرية | ${pageTitles[page]}`,
  };
}

export function LegacyPage({ page }: { page: string }) {
  const [preparedPage, setPreparedPage] = useState<PreparedPage | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const links = legacyStyles("home").map((href) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.dataset.legacyStyle = "shared";
      document.head.appendChild(link);
      return link;
    });

    return () => links.forEach((link) => link.remove());
  }, []);

  useEffect(() => {
    let cancelled = false;
    setPreparedPage(null);
    setError("");
    fetch(`/legacy/${page}/index.html`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((html) => {
        if (cancelled) return;
        const prepared = prepareBody(html, page);
        document.title = prepared.title;
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
        document.documentElement.className = "dark";
        document.body.dataset.page = page;
        setPreparedPage(prepared);
      })
      .catch(() => {
        if (!cancelled) setError("تعذّر تحميل الصفحة الأصلية.");
      });

    return () => {
      cancelled = true;
      document
        .querySelectorAll(`script[data-legacy-script="${page}"]`)
        .forEach((script) => script.remove());
    };
  }, [page]);

  useEffect(() => {
    if (!preparedPage || error) return;
    const script = document.createElement("script");
    script.src = "/site.js";
    script.dataset.legacyScript = page;
    document.body.appendChild(script);
    return () => script.remove();
  }, [preparedPage, error, page]);

  if (error)
    return (
      <main style={{ padding: 40, textAlign: "center" }}>
        <h1>{error}</h1>
      </main>
    );
  if (!preparedPage) return null;
  if (preparedPage.fallbackMarkup)
    return <div dangerouslySetInnerHTML={{ __html: preparedPage.fallbackMarkup }} />;

  return (
    <SharedShell
      containerClass={preparedPage.containerClass}
      headerClass={preparedPage.headerClass}
      headerMarkup={preparedPage.headerMarkup}
      mainClass={preparedPage.mainClass}
      mainContent={<LegacyPageContent page={page} markup={preparedPage.mainMarkup} />}
      footerClass={preparedPage.footerClass}
      footerMarkup={preparedPage.footerMarkup}
    />
  );
}
