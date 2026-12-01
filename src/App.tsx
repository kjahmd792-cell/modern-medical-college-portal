import { AppShell } from './components/AppShell'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'

export function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isCourses = path === '/courses' || path === '/external-courses'

  return (
    <AppShell>
      {isCourses ? <CoursesPage external={path === '/external-courses'} /> : <HomePage />}
    </AppShell>
  )
}
