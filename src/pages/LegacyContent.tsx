import { createElement, useMemo } from "react";
import type { ReactNode } from "react";

type LegacyContentProps = {
  markup: string;
};

type LegacyBlockProps = {
  element: Element;
};

function reactProps(element: Element): Record<string, string> {
  const props: Record<string, string> = {};
  for (const attribute of Array.from(element.attributes)) {
    if (attribute.name === "class") props.className = attribute.value;
    else if (attribute.name === "for") props.htmlFor = attribute.value;
    else if (attribute.name === "tabindex") props.tabIndex = attribute.value;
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
        <LegacyBlock key={`${element.tagName}-${index}`} element={element} />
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
