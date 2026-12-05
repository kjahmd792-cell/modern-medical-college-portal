import { createElement, useMemo } from "react";
import type { ReactNode } from "react";

type LegacyContentProps = {
  markup: string;
};

type LegacyBlockProps = {
  element: Element;
};

function cssPropertyName(name: string) {
  return name.startsWith("--")
    ? name
    : name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

function reactStyle(element: Element): Record<string, string> {
  const style: Record<string, string> = {};
  for (const declaration of element.getAttribute("style")?.split(";") ?? []) {
    const separator = declaration.indexOf(":");
    if (separator < 0) continue;
    const property = declaration.slice(0, separator).trim();
    const value = declaration.slice(separator + 1).trim();
    if (property && value) style[cssPropertyName(property)] = value;
  }
  return style;
}

function reactProps(element: Element): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const attribute of Array.from(element.attributes)) {
    if (attribute.name === "class") props.className = attribute.value;
    else if (attribute.name === "for") props.htmlFor = attribute.value;
    else if (attribute.name === "tabindex") props.tabIndex = attribute.value;
    else if (attribute.name === "style") props.style = reactStyle(element);
    else props[attribute.name] = attribute.value;
  }
  return props;
}

function LegacyBlock({ element }: LegacyBlockProps) {
  const tagName = element.tagName.toLowerCase();
  return createElement(tagName, {
    ...reactProps(element),
    dangerouslySetInnerHTML: { __html: element.innerHTML },
  });
}

function LegacyNode({ element }: LegacyBlockProps) {
  if (!element.querySelector("react-course-card")) return <LegacyBlock element={element} />;

  const children = Array.from(element.childNodes).map((node, index) => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    const child = node as Element;
    return child.querySelector("react-course-card") ? (
      <LegacyNode key={`${child.tagName}-${index}`} element={child} />
    ) : (
      <LegacyBlock key={`${child.tagName}-${index}`} element={child} />
    );
  });

  return createElement(element.tagName.toLowerCase(), reactProps(element), children);
}

function useLegacyBlocks(markup: string) {
  return useMemo(() => {
    const parsed = new DOMParser().parseFromString(`<main>${markup}</main>`, "text/html");
    return Array.from(parsed.body.firstElementChild?.children ?? []);
  }, [markup]);
}

function LegacyMainBlocks({ markup }: LegacyContentProps) {
  const blocks = useLegacyBlocks(markup);
  return (
    <>
      {blocks.map((element, index) => (
        <LegacyNode key={`${element.tagName}-${index}`} element={element} />
      ))}
    </>
  );
}

export function HomePage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function CoursesPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function ExternalCoursesPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function CourseDetailsPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function ClassroomPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function ExamsPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function AnalyticsPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function DashboardPage({ markup }: LegacyContentProps) {
  return <LegacyMainBlocks markup={markup} />;
}

export function LegacyPageContent({ page, markup }: { page: string; markup: string }): ReactNode {
  const pageComponents: Record<string, (props: LegacyContentProps) => ReactNode> = {
    home: HomePage,
    courses: CoursesPage,
    "external-courses": ExternalCoursesPage,
    "course-details": CourseDetailsPage,
    classroom: ClassroomPage,
    exams: ExamsPage,
    analytics: AnalyticsPage,
    dashboard: DashboardPage,
  };
  const PageComponent = pageComponents[page] ?? HomePage;
  return <PageComponent markup={markup} />;
}
