import { useEffect, useState } from 'react'

const pageTitles: Record<string, string> = {
  home: 'الرئيسية',
  courses: 'المقررات',
  'external-courses': 'الدورات الخارجية',
  'course-details': 'تفاصيل المقرر',
  classroom: 'غرفة المحاضرات',
  exams: 'الاختبارات',
  analytics: 'التحليلات',
  dashboard: 'لوحة الإنجاز',
}

const stylesheetNames = ['css2-2.css', 'all.min.css', 'remixicon.min.css', 'index-ldWOwiY8.css', 'css2.css']

function legacyStyles(page: string) {
  return stylesheetNames.map((name) => `/legacy/${page}/assets/css/${name}`).concat('/local.css')
}

function prepareBody(html: string, page: string) {
  const parsed = new DOMParser().parseFromString(html, 'text/html')
  parsed.querySelectorAll('script').forEach((script) => script.remove())
  const body = parsed.body.innerHTML
    .replaceAll('./assets/', `/legacy/${page}/assets/`)
    .replaceAll('./index.html', `/${page}/`)
  return { body, title: parsed.title || `الكلية العصرية | ${pageTitles[page]}` }
}

export function LegacyPage({ page }: { page: string }) {
  const [markup, setMarkup] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setMarkup('')
    setError('')
    fetch(`/legacy/${page}/index.html`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text()
      })
      .then((html) => {
        if (cancelled) return
        const prepared = prepareBody(html, page)
        document.title = prepared.title
        document.documentElement.lang = 'ar'
        document.documentElement.dir = 'rtl'
        document.documentElement.className = 'dark'
        document.body.dataset.page = page
        setMarkup(prepared.body)
      })
      .catch(() => {
        if (!cancelled) setError('تعذّر تحميل الصفحة الأصلية.')
      })

    const links = legacyStyles(page).map((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.dataset.legacyStyle = page
      document.head.appendChild(link)
      return link
    })

    return () => {
      cancelled = true
      links.forEach((link) => link.remove())
      document.querySelectorAll(`script[data-legacy-script="${page}"]`).forEach((script) => script.remove())
    }
  }, [page])

  useEffect(() => {
    if (!markup || error) return
    const script = document.createElement('script')
    script.src = '/site.js'
    script.dataset.legacyScript = page
    document.body.appendChild(script)
    return () => script.remove()
  }, [markup, error, page])

  if (error) return <main style={{ padding: 40, textAlign: 'center' }}><h1>{error}</h1></main>
  return <div dangerouslySetInnerHTML={{ __html: markup }} />
}
