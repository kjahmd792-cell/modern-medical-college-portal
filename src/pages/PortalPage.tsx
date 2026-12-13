import { useMemo } from "react";
import { getLanguage, type Language } from "../preferences";

type PortalPageProps = { page: string };
type Icon = "user" | "notification" | "help";

type PageCopy = {
  eyebrow: string;
  title: string;
  description: string;
  icon: Icon;
  action?: string;
  sections: Array<{ title: string; description: string; icon: string; meta?: string }>;
};

const copy: Record<Language, Record<string, PageCopy>> = {
  ar: {
    profile: {
      eyebrow: "ملف الطالب",
      title: "الملف الشخصي",
      description: "راجع بياناتك الأكاديمية وتفضيلات حسابك من مكان واحد.",
      icon: "user",
      action: "تعديل البيانات",
      sections: [
        { title: "م. أحمد العديني", description: "طالب أمن سيبراني · المستوى الرابع", icon: "ri-user-3-line", meta: "الرقم الجامعي: 2024-1182" },
        { title: "بيانات التواصل", description: "ahmed@modern-medical.edu · +967 777 000 118", icon: "ri-mail-line", meta: "تم التحقق" },
        { title: "أمان الحساب", description: "كلمة المرور وتسجيلات الدخول والأجهزة الموثوقة", icon: "ri-shield-check-line", meta: "الحساب محمي" },
        { title: "التفضيلات", description: "اللغة والمظهر والتنبيهات وتجربة الاستخدام", icon: "ri-settings-3-line", meta: "إدارة الإعدادات" },
      ],
    },
    notifications: {
      eyebrow: "مركز التنبيهات",
      title: "الإشعارات",
      description: "تابع آخر المستجدات الأكاديمية والتنبيهات الخاصة بمسارك الدراسي.",
      icon: "notification",
      action: "تحديد الكل كمقروء",
      sections: [
        { title: "تذكير بالمحاضرة المباشرة", description: "تبدأ ورشة إدارة صدمة القلب الحادة بعد 25 دقيقة.", icon: "ri-live-line", meta: "منذ 5 دقائق" },
        { title: "تمت إضافة نتيجة جديدة", description: "صدرت نتيجة اختبار التشخيص الطبي بالذكاء الاصطناعي.", icon: "ri-file-chart-line", meta: "منذ ساعتين" },
        { title: "تحديث من المرشد الأكاديمي", description: "أرسل لك أ.د. خالد الشميري ملاحظة حول خطة المراجعة.", icon: "ri-chat-3-line", meta: "أمس" },
        { title: "موعد تسليم قادم", description: "تقرير تحليل الحالة السريرية مستحق يوم الخميس.", icon: "ri-calendar-check-line", meta: "منذ يومين" },
      ],
    },
    help: {
      eyebrow: "مركز الدعم",
      title: "المساعدة والدعم",
      description: "اعثر على إجابة سريعة أو تواصل مع فريق الدعم الأكاديمي والتقني.",
      icon: "help",
      action: "تواصل مع الدعم",
      sections: [
        { title: "الأسئلة الشائعة", description: "إجابات مختصرة حول المقررات والمحاضرات والاختبارات.", icon: "ri-question-answer-line", meta: "18 موضوعًا" },
        { title: "الدعم التقني", description: "حل مشاكل الدخول والصوت والكاميرا وتوافق الأجهزة.", icon: "ri-customer-service-2-line", meta: "متاح الآن" },
        { title: "الإرشاد الأكاديمي", description: "احجز موعدًا مع المرشد لمراجعة خطتك الدراسية.", icon: "ri-user-star-line", meta: "حجز موعد" },
        { title: "دليل استخدام البوابة", description: "تعرف على أدوات التعلم والمحاكاة ولوحات التحليل.", icon: "ri-book-open-line", meta: "قراءة الدليل" },
      ],
    },
  },
  en: {
    profile: {
      eyebrow: "Student account",
      title: "Profile",
      description: "Review your academic details and account preferences in one place.",
      icon: "user",
      action: "Edit details",
      sections: [
        { title: "Ahmed Al-Adeni", description: "Cybersecurity student · Level 4", icon: "ri-user-3-line", meta: "Student ID: 2024-1182" },
        { title: "Contact details", description: "ahmed@modern-medical.edu · +967 777 000 118", icon: "ri-mail-line", meta: "Verified" },
        { title: "Account security", description: "Password, sign-ins and trusted devices", icon: "ri-shield-check-line", meta: "Protected" },
        { title: "Preferences", description: "Language, appearance, notifications and experience", icon: "ri-settings-3-line", meta: "Manage settings" },
      ],
    },
    notifications: {
      eyebrow: "Notification center",
      title: "Notifications",
      description: "Keep up with academic updates and alerts related to your learning path.",
      icon: "notification",
      action: "Mark all as read",
      sections: [
        { title: "Live lecture reminder", description: "The acute cardiac trauma workshop starts in 25 minutes.", icon: "ri-live-line", meta: "5 minutes ago" },
        { title: "A new result is available", description: "Your AI medical diagnosis assessment result is ready.", icon: "ri-file-chart-line", meta: "2 hours ago" },
        { title: "Message from your advisor", description: "Dr. Khaled Al-Shumairi sent a note about your review plan.", icon: "ri-chat-3-line", meta: "Yesterday" },
        { title: "Upcoming submission", description: "The clinical case analysis report is due Thursday.", icon: "ri-calendar-check-line", meta: "2 days ago" },
      ],
    },
    help: {
      eyebrow: "Support center",
      title: "Help and support",
      description: "Find a quick answer or contact academic and technical support.",
      icon: "help",
      action: "Contact support",
      sections: [
        { title: "Frequently asked questions", description: "Quick answers about courses, lectures and exams.", icon: "ri-question-answer-line", meta: "18 topics" },
        { title: "Technical support", description: "Resolve sign-in, audio, camera and device compatibility issues.", icon: "ri-customer-service-2-line", meta: "Available now" },
        { title: "Academic advising", description: "Book an appointment to review your study plan.", icon: "ri-user-star-line", meta: "Book appointment" },
        { title: "Portal user guide", description: "Learn about learning, simulation and analytics tools.", icon: "ri-book-open-line", meta: "Read guide" },
      ],
    },
  },
};

const icons: Record<Icon, string> = {
  user: "ri-user-3-line",
  notification: "ri-notification-3-line",
  help: "ri-customer-service-2-line",
};

export function PortalPage({ page }: PortalPageProps) {
  const language = getLanguage();
  const content = useMemo(() => copy[language][page] ?? copy[language].help, [language, page]);

  return (
    <main className="flex-1">
      <section className="border-b border-background-200 bg-background-100">
        <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-4 py-10 md:px-8 md:py-14">
          <div>
            <span className="font-label text-[11px] font-bold text-accent-500">{content.eyebrow}</span>
            <h1 className="mt-3 font-heading text-3xl font-bold text-foreground-950 md:text-[2.6rem]">{content.title}</h1>
            <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-foreground-600">{content.description}</p>
          </div>
          <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 md:flex">
            <i className={`${icons[content.icon]} text-3xl`} />
          </span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1000px] px-4 py-8 md:px-8 md:py-12">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="font-label text-xs font-semibold text-foreground-500">{content.sections.length} {language === "ar" ? "عناصر" : "items"}</span>
          <button type="button" className="rounded-lg border border-background-200 bg-background-100 px-3 py-2 font-label text-xs font-bold text-primary-500 transition-colors hover:border-primary-500/40">
            {content.action}
          </button>
        </div>
        <div className="grid gap-3">
          {content.sections.map((section, index) => (
            <article key={section.title} className="group flex items-center gap-4 rounded-2xl border border-background-200 bg-background-100 p-4 transition-colors hover:border-primary-500/35 md:p-5">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${index === 0 ? "bg-primary-500/12 text-primary-500" : "bg-background-200 text-foreground-600"}`}>
                <i className={`${section.icon} text-xl`} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-sm font-bold text-foreground-950">{section.title}</h2>
                <p className="mt-1 font-body text-xs leading-relaxed text-foreground-600">{section.description}</p>
              </div>
              <span className="hidden shrink-0 font-label text-[10px] font-semibold text-foreground-500 sm:block">{section.meta}</span>
              <i className={`${language === "ar" ? "ri-arrow-left-s-line" : "ri-arrow-right-s-line"} text-lg text-foreground-400 transition-colors group-hover:text-primary-500`} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
