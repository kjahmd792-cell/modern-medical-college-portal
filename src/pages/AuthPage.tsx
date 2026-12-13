import { useState, type FormEvent } from "react";
import { getLanguage, type Language } from "../preferences";

type AuthPageProps = { page: string };

const copy = {
  ar: {
    loginEyebrow: "بوابة الطالب الآمنة", loginTitle: "تسجيل الدخول", loginDescription: "ادخل إلى مقرراتك ومحاضراتك وتحليلاتك الأكاديمية.",
    registerEyebrow: "ابدأ رحلتك الأكاديمية", registerTitle: "إنشاء حساب جديد", registerDescription: "أنشئ حسابك للوصول إلى برامج الكلية ومسارك التعليمي.",
    logoutEyebrow: "إنهاء الجلسة", logoutTitle: "تسجيل الخروج", logoutDescription: "سيتم إنهاء جلستك الحالية على هذا الجهاز.",
    fullName: "الاسم الكامل", fullNamePlaceholder: "مثال: أحمد محمد العديني", studentId: "الرقم الجامعي", studentIdPlaceholder: "مثال: 2024-1182",
    email: "البريد الإلكتروني أو الرقم الجامعي", emailPlaceholder: "مثال: ahmed@modern-medical.edu", password: "كلمة المرور", passwordPlaceholder: "أدخل كلمة المرور", confirmPassword: "تأكيد كلمة المرور", confirmPlaceholder: "أعد كتابة كلمة المرور",
    remember: "تذكرني على هذا الجهاز", forgot: "هل نسيت كلمة المرور؟", login: "دخول إلى البوابة", register: "إنشاء الحساب", logout: "تسجيل الخروج الآن", cancel: "العودة إلى البوابة", switchToRegister: "ليس لديك حساب؟ إنشاء حساب جديد", switchToLogin: "لديك حساب؟ تسجيل الدخول", secure: "اتصال آمن ومشفر", demo: "للعرض التجريبي: استخدم أي بريد وكلمة مرور من 6 أحرف على الأقل.", logoutNote: "لن يتم حذف بياناتك الأكاديمية أو تفضيلات اللغة والمظهر.", invalidLogin: "أدخل بريدًا صحيحًا وكلمة مرور من 6 أحرف على الأقل.", invalidRegister: "أكمل البيانات وتأكد من تطابق كلمتي المرور.", language: "لغة النموذج", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
  },
  en: {
    loginEyebrow: "Secure student portal", loginTitle: "Sign in", loginDescription: "Access your courses, lectures and academic analytics.",
    registerEyebrow: "Start your academic journey", registerTitle: "Create an account", registerDescription: "Create your account to access college programs and your learning path.",
    logoutEyebrow: "End session", logoutTitle: "Sign out", logoutDescription: "Your current session will be ended on this device.",
    fullName: "Full name", fullNamePlaceholder: "e.g. Ahmed Mohammed Al-Adeni", studentId: "Student ID", studentIdPlaceholder: "e.g. 2024-1182",
    email: "Email address", emailPlaceholder: "e.g. ahmed@modern-medical.edu", password: "Password", passwordPlaceholder: "Enter your password", confirmPassword: "Confirm password", confirmPlaceholder: "Re-enter your password",
    remember: "Remember me on this device", forgot: "Forgot your password?", login: "Sign in to portal", register: "Create account", logout: "Sign out now", cancel: "Return to portal", switchToRegister: "New here? Create an account", switchToLogin: "Already have an account? Sign in", secure: "Secure encrypted connection", demo: "Demo mode: use any email and a password with at least 6 characters.", logoutNote: "Your academic data and language and appearance preferences will not be deleted.", invalidLogin: "Enter a valid email and a password with at least 6 characters.", invalidRegister: "Complete the fields and make sure both passwords match.", language: "Form language", show: "Show password", hide: "Hide password",
  },
} as const;

function navigate(href: string) {
  (window as Window & { __medportalNavigate?: (target: string) => void }).__medportalNavigate?.(href);
}

export function AuthPage({ page }: AuthPageProps) {
  const [language, setLanguage] = useState<Language>(getLanguage);
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const isLogout = page === "logout";
  const isRegister = page === "register";
  const text = copy[language];

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    window.localStorage.setItem("medportal-language", next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  const submitAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validLogin = email.includes("@") && password.length >= 6;
    const validRegister = fullName.trim().length >= 3 && studentId.trim().length >= 3 && validLogin && password === confirmPassword;
    if (isRegister ? !validRegister : !validLogin) {
      setInvalid(true);
      return;
    }
    window.localStorage.setItem("medportal-auth-session", JSON.stringify({ email, fullName, studentId, signedInAt: new Date().toISOString() }));
    navigate("/dashboard/");
  };

  const submitLogout = () => {
    window.localStorage.removeItem("medportal-auth-session");
    navigate("/login/");
  };

  return (
    <main className="flex min-h-[calc(100vh-5rem)] flex-1 items-center justify-center bg-background-50 px-4 py-10 md:px-8">
      <section className="grid w-full max-w-[980px] overflow-hidden rounded-3xl border border-background-200 bg-background-100 shadow-2xl shadow-background-950/20 md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative hidden overflow-hidden bg-background-950 p-8 md:flex md:flex-col md:justify-between">
          <div className="absolute -end-24 -top-24 h-64 w-64 rounded-full bg-primary-500/15 blur-3xl" />
          <div className="relative">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/15 text-primary-400"><i className="ri-shield-keyhole-line text-2xl" /></span>
            <h2 className="mt-8 whitespace-pre-line font-heading text-2xl font-bold leading-tight text-white">{language === "ar" ? "تعلم بثقة.\nوتقدم بوضوح." : "Learn with confidence.\nProgress with clarity."}</h2>
            <p className="mt-4 max-w-xs font-body text-xs leading-loose text-background-400">{language === "ar" ? "مساحتك الأكاديمية الآمنة لمتابعة المقررات والتدريب السريري والإنجاز اليومي." : "Your secure academic space for courses, clinical training and daily progress."}</p>
          </div>
          <div className="relative flex items-center gap-2 font-label text-[11px] text-secondary-400"><i className="ri-lock-2-line" />{text.secure}</div>
        </div>

        <div className="p-6 md:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <span className="font-label text-[11px] font-bold text-accent-500">{isLogout ? text.logoutEyebrow : isRegister ? text.registerEyebrow : text.loginEyebrow}</span>
              <h1 className="mt-2 font-heading text-2xl font-bold text-foreground-950 md:text-3xl">{isLogout ? text.logoutTitle : isRegister ? text.registerTitle : text.loginTitle}</h1>
              <p className="mt-2 max-w-md font-body text-xs leading-relaxed text-foreground-600">{isLogout ? text.logoutDescription : isRegister ? text.registerDescription : text.loginDescription}</p>
            </div>
            <div className="flex shrink-0 rounded-lg border border-background-200 bg-background-50 p-1" aria-label={text.language}>
              {(["ar", "en"] as Language[]).map((option) => <button key={option} type="button" onClick={() => changeLanguage(option)} className={`rounded-md px-2.5 py-1.5 font-label text-[10px] font-bold transition-colors ${language === option ? "bg-primary-500 text-background-950" : "text-foreground-500 hover:text-foreground-950"}`}>{option === "ar" ? "العربية" : "English"}</button>)}
            </div>
          </div>

          {isLogout ? (
            <div className="rounded-2xl border border-primary-500/20 bg-primary-500/5 p-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/12 text-primary-500"><i className="ri-logout-box-r-line text-2xl" /></div>
              <p className="mt-5 font-body text-sm leading-loose text-foreground-700">{text.logoutNote}</p>
              <button type="button" onClick={submitLogout} className="mt-6 w-full rounded-xl bg-primary-500 px-4 py-3 font-label text-sm font-bold text-background-950 transition-colors hover:bg-primary-400">{text.logout}</button>
              <button type="button" onClick={() => navigate("/dashboard/")} className="mt-3 w-full rounded-xl border border-background-200 px-4 py-3 font-label text-xs font-bold text-foreground-700 transition-colors hover:border-primary-500/40 hover:text-primary-500">{text.cancel}</button>
            </div>
          ) : (
            <form onSubmit={submitAuth} className="space-y-4">
              {isRegister ? <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-2 block font-label text-xs font-bold text-foreground-800">{text.fullName}</span><span className="flex items-center gap-2 rounded-xl border border-background-200 bg-background-50 px-3.5 py-3 focus-within:border-primary-500/60"><i className="ri-user-3-line text-lg text-foreground-400" /><input required value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder={text.fullNamePlaceholder} className="w-full bg-transparent font-body text-xs text-foreground-950 outline-none placeholder:text-foreground-500" /></span></label><label className="block"><span className="mb-2 block font-label text-xs font-bold text-foreground-800">{text.studentId}</span><span className="flex items-center gap-2 rounded-xl border border-background-200 bg-background-50 px-3.5 py-3 focus-within:border-primary-500/60"><i className="ri-id-card-line text-lg text-foreground-400" /><input required value={studentId} onChange={(event) => setStudentId(event.target.value)} placeholder={text.studentIdPlaceholder} className="w-full bg-transparent font-body text-xs text-foreground-950 outline-none placeholder:text-foreground-500" dir="ltr" /></span></label></div> : null}
              <label className="block"><span className="mb-2 block font-label text-xs font-bold text-foreground-800">{text.email}</span><span className="flex items-center gap-2 rounded-xl border border-background-200 bg-background-50 px-3.5 py-3 focus-within:border-primary-500/60"><i className="ri-mail-line text-lg text-foreground-400" /><input required value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder={text.emailPlaceholder} className="w-full bg-transparent font-body text-xs text-foreground-950 outline-none placeholder:text-foreground-500" dir="ltr" /></span></label>
              <label className="block"><span className="mb-2 block font-label text-xs font-bold text-foreground-800">{text.password}</span><span className="flex items-center gap-2 rounded-xl border border-background-200 bg-background-50 px-3.5 py-3 focus-within:border-primary-500/60"><i className="ri-lock-password-line text-lg text-foreground-400" /><input required value={password} onChange={(event) => setPassword(event.target.value)} type={showPassword ? "text" : "password"} placeholder={text.passwordPlaceholder} className="w-full bg-transparent font-body text-xs text-foreground-950 outline-none placeholder:text-foreground-500" dir="ltr" /><button type="button" aria-label={showPassword ? text.hide : text.show} onClick={() => setShowPassword((visible) => !visible)} className="text-foreground-400 hover:text-primary-500"><i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} /></button></span></label>
              {isRegister ? <label className="block"><span className="mb-2 block font-label text-xs font-bold text-foreground-800">{text.confirmPassword}</span><span className="flex items-center gap-2 rounded-xl border border-background-200 bg-background-50 px-3.5 py-3 focus-within:border-primary-500/60"><i className="ri-lock-check-line text-lg text-foreground-400" /><input required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} type={showPassword ? "text" : "password"} placeholder={text.confirmPlaceholder} className="w-full bg-transparent font-body text-xs text-foreground-950 outline-none placeholder:text-foreground-500" dir="ltr" /></span></label> : null}
              {!isRegister ? <div className="flex items-center justify-between gap-3"><label className="flex items-center gap-2 font-label text-[11px] text-foreground-600"><input type="checkbox" className="accent-primary-500" />{text.remember}</label><button type="button" className="font-label text-[11px] font-bold text-primary-500">{text.forgot}</button></div> : null}
              {invalid ? <p className="rounded-lg bg-red-500/10 px-3 py-2 font-label text-[11px] text-red-400">{isRegister ? text.invalidRegister : text.invalidLogin}</p> : null}
              <button type="submit" className="w-full rounded-xl bg-primary-500 px-4 py-3.5 font-label text-sm font-bold text-background-950 transition-colors hover:bg-primary-400">{isRegister ? text.register : text.login}<i className={`${language === "ar" ? "ri-arrow-left-line" : "ri-arrow-right-line"} ms-2`} /></button>
              <button type="button" onClick={() => navigate(isRegister ? "/login/" : "/register/")} className="w-full font-label text-[11px] font-bold text-primary-500 hover:text-primary-400">{isRegister ? text.switchToLogin : text.switchToRegister}</button>
              <p className="text-center font-body text-[10px] leading-relaxed text-foreground-500">{text.demo}</p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
