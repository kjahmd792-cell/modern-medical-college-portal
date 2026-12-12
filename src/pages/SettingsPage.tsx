import { useEffect, useState } from "react";
import { applyPreferences, getLanguage, getTheme, saveLanguage, saveTheme, type Language, type Theme } from "../preferences";

type SettingsPageProps = { page: string };

const copy = {
  ar: {
    eyebrow: "تخصيص البوابة",
    title: "الإعدادات",
    description: "تحكم في لغة الواجهة ومظهر البوابة على هذا الجهاز.",
    languageTitle: "لغة الواجهة",
    languageDescription: "اختر اللغة المستخدمة في عناصر النظام والإعدادات.",
    arabic: "العربية",
    english: "English",
    languageNote: "المحتوى الأكاديمي الحالي متوفر بالعربية. اختيار English يطبّق اتجاه اللغة وتسميات صفحة الإعدادات فقط.",
    themeTitle: "مظهر البوابة",
    themeDescription: "اختر المظهر المناسب للاستخدام اليومي.",
    dark: "الوضع الداكن",
    darkDescription: "ألوان مريحة للاستخدام داخل القاعات والمنصات التعليمية.",
    light: "الوضع الفاتح",
    lightDescription: "مظهر فاتح للاستخدام في البيئات شديدة الإضاءة.",
    saved: "يتم حفظ الاختيارات تلقائيًا على هذا الجهاز.",
  },
  en: {
    eyebrow: "Portal preferences",
    title: "Settings",
    description: "Control the interface language and portal appearance on this device.",
    languageTitle: "Interface language",
    languageDescription: "Choose the language used by system controls and settings.",
    arabic: "العربية",
    english: "English",
    languageNote: "Academic content is currently available in Arabic. English currently applies document direction and settings labels only.",
    themeTitle: "Portal appearance",
    themeDescription: "Choose the appearance that suits your daily use.",
    dark: "Dark mode",
    darkDescription: "Comfortable colors for classrooms and learning platforms.",
    light: "Light mode",
    lightDescription: "A light appearance for bright environments.",
    saved: "Your choices are saved automatically on this device.",
  },
} as const;

export function SettingsPage({ page }: SettingsPageProps) {
  const [language, setLanguage] = useState<Language>(getLanguage);
  const [theme, setTheme] = useState<Theme>(getTheme);
  const text = copy[language];

  useEffect(() => {
    applyPreferences(language, theme);
  }, [language, theme]);

  const chooseLanguage = (next: Language) => {
    setLanguage(next);
    saveLanguage(next);
  };

  const chooseTheme = (next: Theme) => {
    setTheme(next);
    saveTheme(next);
  };

  return (
    <main className="flex-1">
      <section className="border-b border-background-200 bg-background-100">
        <div className="mx-auto w-full max-w-[1400px] px-4 py-10 md:px-8 md:py-14">
          <span className="font-label text-[11px] font-bold text-accent-500">{text.eyebrow}</span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-foreground-950 md:text-[2.6rem]">{text.title}</h1>
          <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-foreground-600">{text.description}</p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1000px] gap-5 px-4 py-8 md:px-8 md:py-12">
        <div className="rounded-2xl border border-background-200 bg-background-100 p-5 md:p-7">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-500">
              <i className="ri-translate-2 text-xl" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground-950">{text.languageTitle}</h2>
              <p className="mt-1 font-body text-xs leading-relaxed text-foreground-600">{text.languageDescription}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {(["ar", "en"] as Language[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => chooseLanguage(option)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-start transition-colors ${language === option ? "border-primary-500/50 bg-primary-500/10 text-primary-500" : "border-background-200 bg-background-50 text-foreground-700 hover:border-primary-500/30"}`}
              >
                <span className="font-label text-sm font-bold">{option === "ar" ? text.arabic : text.english}</span>
                <i className={language === option ? "ri-checkbox-circle-fill text-lg" : "ri-checkbox-blank-circle-line text-lg text-foreground-400"} />
              </button>
            ))}
          </div>
          <p className="mt-4 rounded-lg bg-background-50 px-3 py-2 font-body text-[11px] leading-relaxed text-foreground-500">{text.languageNote}</p>
        </div>

        <div className="rounded-2xl border border-background-200 bg-background-100 p-5 md:p-7">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <i className="ri-contrast-2-line text-xl" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground-950">{text.themeTitle}</h2>
              <p className="mt-1 font-body text-xs leading-relaxed text-foreground-600">{text.themeDescription}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {(["dark", "light"] as Theme[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={theme === option}
                onClick={() => chooseTheme(option)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-start transition-colors ${theme === option ? "border-primary-500/50 bg-primary-500/10" : "border-background-200 bg-background-50 hover:border-primary-500/30"}`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${option === "dark" ? "bg-background-950 text-primary-300" : "bg-background-200 text-foreground-800"}`}>
                  <i className={option === "dark" ? "ri-moon-line text-lg" : "ri-sun-line text-lg"} />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-label text-sm font-bold text-foreground-950">{option === "dark" ? text.dark : text.light}</span>
                  <span className="font-body text-[11px] text-foreground-600">{option === "dark" ? text.darkDescription : text.lightDescription}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center font-label text-[11px] text-foreground-500">{text.saved}</p>
      </section>
    </main>
  );
}
