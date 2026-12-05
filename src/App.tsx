import { useEffect, useState } from 'react'
import { LegacyPage } from './LegacyPage'

const pages = new Set([
  'home',
  'courses',
  'external-courses',
  'course-details',
  'classroom',
  'exams',
  'analytics',
  'dashboard',
])

function pageFromPath(pathname: string) {
  const segment = pathname.split('/').filter(Boolean)[0] || 'home'
  return pages.has(segment) ? segment : 'home'
}

export function App() {
  const [page, setPage] = useState(() => pageFromPath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setPage(pageFromPath(window.location.pathname))
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const target = event.target instanceof Element ? event.target.closest('a') : null
      if (!target || target.target === '_blank' || target.hasAttribute('download')) return

      const href = target.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return

      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return

      const nextPage = pageFromPath(url.pathname)
      if (!pages.has(url.pathname.split('/').filter(Boolean)[0] || 'home') && url.pathname !== '/') return

      event.preventDefault()
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
      setPage(nextPage)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return <LegacyPage page={page} />
}
