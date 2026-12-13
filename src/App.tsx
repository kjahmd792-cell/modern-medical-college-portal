import { useEffect, useState } from 'react'
import { LegacyPage } from './LegacyPage'
import { applyPreferences } from './preferences'

const pages = new Set([
  'home',
  'courses',
  'external-courses',
  'course-details',
  'classroom',
  'exams',
  'analytics',
  'dashboard',
  'settings',
  'profile',
  'notifications',
  'help',
  'login',
  'logout',
  'register',
])

function pageFromPath(pathname: string) {
  const segment = pathname.split('/').filter(Boolean)[0] || 'home'
  return pages.has(segment) ? segment : 'home'
}

type AppWindow = Window & {
  __medportalNavigate?: (href: string) => void
}

export function App() {
  const [page, setPage] = useState(() => pageFromPath(window.location.pathname))

  useEffect(() => {
    applyPreferences()
  }, [])

  useEffect(() => {
    const navigate = (href: string) => {
      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return

      const segment = url.pathname.split('/').filter(Boolean)[0] || 'home'
      if (!pages.has(segment) && url.pathname !== '/') return

      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
      setPage(pageFromPath(url.pathname))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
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
      if (!pages.has(url.pathname.split('/').filter(Boolean)[0] || 'home') && url.pathname !== '/') return

      event.preventDefault()
      navigate(`${url.pathname}${url.search}${url.hash}`)
    }

    const appWindow = window as AppWindow
    appWindow.__medportalNavigate = navigate
    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onClick)
    return () => {
      delete appWindow.__medportalNavigate
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return <LegacyPage page={page} />
}
