import { useState } from 'react';
import { images, navItems } from '../data/siteData';

export function Header() {
  const [dark, setDark] = useState(true);
  return <header className="site-header"><a className="brand" href="/"><img src={images.logo} alt="شعار الكلية" /><span>الكلية العصرية<small>للعلوم الطبية والتقنية</small></span></a><nav>{navItems.map(([label, href]) => <a key={href} className={location.pathname === href ? 'active' : ''} href={href}>{label}</a>)}</nav><div className="header-actions"><a href="/dashboard" className="student-chip"><img src={images.student} alt="أحمد العديني" /><span>م. أحمد العديني<small>طالب امن سيبراني</small></span></a><button className="icon-button" onClick={() => { setDark(!dark); document.documentElement.classList.toggle('light', dark); }} aria-label="تبديل الوضع">◐</button></div></header>;
}

export function Footer() { return <footer><div className="footer-brand"><img src={images.logo} alt="شعار الكلية" /><strong>الكلية العصرية للعلوم الطبية والتقنية</strong><p>صرح أكاديمي رائد في التأهيل السريري والهندسي التقني وفق أعلى معايير الجودة والاعتماد العالمي.</p></div><div><h4>البوابات الأكاديمية</h4><a href="/courses">المكتبة الرقمية السريرية</a><a href="/classroom">مختبرات المحاكاة الافتراضية</a><a href="/exams">تقويم الامتحانات الشاملة</a><a href="/analytics">منصة الأبحاث والتحليلات</a></div><div><h4>شؤون الطلاب والدعم</h4><a href="/dashboard">خدمات الإرشاد الأكاديمي</a><a href="/dashboard">التحقق من الشهادات والوثائق</a><a href="/dashboard">الدعم التقني والتعليم الإلكتروني</a><a href="/dashboard">اللوائح والسياسات الجامعية</a></div><div><h4>الاعتمادات</h4><p>اعتماد البورد الدولي للمحاكاة الطبية</p><p>ISO 9001 — Medical Education</p><p>الاعتماد التقني الأكاديمي ABET</p></div><div className="copyright">© 2026 الكلية العصرية للعلوم الطبية والتقنية. جميع الحقوق محفوظة.</div></footer>; }

export function Page({ eyebrow, title, description, children }) { return <><Header /><main><section className="page-hero"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{children && <div className="hero-side">{children}</div>}</section></main></>; }

export function Stat({ value, label, accent = 'gold' }) { return <div className={`stat ${accent}`}><strong>{value}</strong><span>{label}</span></div>; }

export function CourseCard({ course }) { return <article className="course-card"><img src={course.image} alt={course.title} /><div className="card-body"><div className="tag-row"><span className="tag">{course.type}</span><span className="rating">★ {course.rating}</span></div><small>{course.category}</small><h3>{course.title}</h3><p>{course.instructor}</p><div className="course-meta"><span>{course.lessons}</span><span>{course.hours}</span><span>{course.students} طالب</span></div><a className="outline-button" href={`/courses/${course.id}`}>تفاصيل المقرر</a></div></article>; }
