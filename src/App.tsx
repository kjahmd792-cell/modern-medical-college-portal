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

export function App() {
  const segment = window.location.pathname.split('/').filter(Boolean)[0] || 'home'
  const page = pages.has(segment) ? segment : 'home'
  return <LegacyPage page={page} />
}
