import { Home, Courses, Classroom, Exams, Analytics, Dashboard } from './pages/SitePages';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (path === '/') return <Home />;
  if (path === '/courses' || path.startsWith('/courses/')) return <Courses />;
  if (path === '/classroom') return <Classroom />;
  if (path === '/exams') return <Exams />;
  if (path === '/analytics') return <Analytics />;
  if (path === '/dashboard') return <Dashboard />;
  return <Home />;
}
