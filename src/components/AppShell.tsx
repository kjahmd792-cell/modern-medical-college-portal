import type { ReactNode } from 'react'

const navItems = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المقررات', href: '/courses/' },
  { label: 'المحاضرات', href: '/classroom/' },
  { label: 'الاختبارات', href: '/exams/' },
  { label: 'التحليلات', href: '/analytics/' },
  { label: 'إنجازي', href: '/dashboard/' },
]

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="الكلية العصرية للعلوم الطبية والتقنية">
          <img src="/home/assets/images/0758681c-fdaf-48c5-9895-c6309f3d2126_compressed_college-logo-xqz3p5qK.webp" alt="" />
          <span><strong>الكلية العصرية</strong><small>للعلوم الطبية والتقنية</small></span>
        </a>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="التنبيهات">◌</button>
          <a className="profile-chip" href="/dashboard/">
            <span className="avatar">أ</span>
            <span><strong>م. أحمد العديني</strong><small>طالب امتياز</small></span>
          </a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div><strong>الكلية العصرية</strong><span>تعليم طبي وتقني يربط المعرفة بالممارسة.</span></div>
        <span>© 2026 — بوابة الطالب الأكاديمية</span>
      </footer>
    </div>
  )
}
