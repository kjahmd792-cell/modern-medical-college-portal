export type Language = "ar" | "en";
export type Theme = "dark" | "light";

const languageKey = "medportal-language";
const themeKey = "medportal-theme";

export function getLanguage(): Language {
  return window.localStorage.getItem(languageKey) === "en" ? "en" : "ar";
}

export function getTheme(): Theme {
  return window.localStorage.getItem(themeKey) === "light" ? "light" : "dark";
}

export function applyPreferences(language: Language = getLanguage(), theme: Theme = getTheme()) {
  const root = document.documentElement;
  root.lang = language === "ar" ? "ar" : "en";
  root.dir = language === "ar" ? "rtl" : "ltr";
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
}

export function saveLanguage(language: Language) {
  window.localStorage.setItem(languageKey, language);
  applyPreferences(language, getTheme());
}

export function saveTheme(theme: Theme) {
  window.localStorage.setItem(themeKey, theme);
  applyPreferences(getLanguage(), theme);
}
