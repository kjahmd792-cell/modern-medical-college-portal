import { lazy, Suspense, useEffect } from "react";
import { SharedShell } from "./SharedShell";

const pageTitles: Record<string, string> = {
  home: "الرئيسية",
  courses: "المقررات",
  "external-courses": "الدورات الخارجية",
  "course-details": "تفاصيل المقرر",
  classroom: "غرفة المحاضرات",
  exams: "الاختبارات",
  analytics: "التحليلات",
  dashboard: "لوحة الإنجاز",
  settings: "الإعدادات",
  profile: "الملف الشخصي",
  notifications: "الإشعارات",
  help: "المساعدة والدعم",
  login: "تسجيل الدخول",
  logout: "تسجيل الخروج",
  register: "إنشاء حساب جديد",
};

type StaticPageProps = { page: string };

const pageComponents: Record<string, ReturnType<typeof lazy>> = {
  home: lazy(() => import("./pages/static/HomePage").then((module) => ({ default: module.HomePage }))),
  courses: lazy(() => import("./pages/static/CoursesPage").then((module) => ({ default: module.CoursesPage }))),
  "external-courses": lazy(() => import("./pages/static/ExternalCoursesPage").then((module) => ({ default: module.ExternalCoursesPage }))),
  "course-details": lazy(() => import("./pages/static/CourseDetailsPage").then((module) => ({ default: module.CourseDetailsPage }))),
  classroom: lazy(() => import("./pages/static/ClassroomPage").then((module) => ({ default: module.ClassroomPage }))),
  exams: lazy(() => import("./pages/static/ExamsPage").then((module) => ({ default: module.ExamsPage }))),
  analytics: lazy(() => import("./pages/static/AnalyticsPage").then((module) => ({ default: module.AnalyticsPage }))),
  dashboard: lazy(() => import("./pages/static/DashboardPage").then((module) => ({ default: module.DashboardPage }))),
  settings: lazy(() => import("./pages/SettingsPage").then((module) => ({ default: module.SettingsPage }))),
  profile: lazy(() => import("./pages/PortalPage").then((module) => ({ default: module.PortalPage }))),
  notifications: lazy(() => import("./pages/PortalPage").then((module) => ({ default: module.PortalPage }))),
  help: lazy(() => import("./pages/PortalPage").then((module) => ({ default: module.PortalPage }))),
  login: lazy(() => import("./pages/AuthPage").then((module) => ({ default: module.AuthPage }))),
  logout: lazy(() => import("./pages/AuthPage").then((module) => ({ default: module.AuthPage }))),
  register: lazy(() => import("./pages/AuthPage").then((module) => ({ default: module.AuthPage }))),
};

const containerClass = "flex min-h-screen flex-col bg-background-50";
const headerClass = "sticky top-0 z-50 border-b border-background-200/80 bg-background-50/85 backdrop-blur-xl";
const mainClass = "flex-1";
const footerClass = "mt-20 w-full border-t border-background-200/80 bg-background-100";

export function LegacyPage({ page }: StaticPageProps) {
  const PageComponent = pageComponents[page] ?? pageComponents.home;

  useEffect(() => {
    document.title = `الكلية العصرية | ${pageTitles[page] ?? pageTitles.home}`;
    document.body.dataset.page = page;
  }, [page]);

  return (
    <SharedShell
      page={page}
      containerClass={containerClass}
      headerClass={headerClass}
      headerMarkup=""
      mainClass={mainClass}
      mainContent={
        <Suspense fallback={null}>
          <PageComponent page={page} />
        </Suspense>
      }
      footerClass={footerClass}
      footerMarkup=""
    />
  );
}
