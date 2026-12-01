import { useMemo, useState } from 'react'
import { courses } from '../data/catalog'

export function CoursesPage({ external = false }: { external?: boolean }) {
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('الكل')
  const visibleCourses = useMemo(() => courses.filter((course) => {
    const matchesQuery = `${course.title} ${course.summary} ${course.track}`.includes(query.trim())
    const matchesTrack = track === 'الكل' || course.track === track
    const matchesType = external ? course.type === 'مهني' : true
    return matchesQuery && matchesTrack && matchesType
  }), [external, query, track])
  const tracks = ['الكل', ...new Set(courses.map((course) => course.track))]

  return <section className="content-section catalog-page">
    <div className="page-intro"><span className="eyebrow">المكتبة الأكاديمية</span><h1>{external ? 'الدورات المهنية المفتوحة' : 'المقررات الأكاديمية والدورات'}</h1><p>كتالوج موحّد قابل للتوسع، مع بحث وتصفية يعتمد على مصدر بيانات React واحد بدل تكرار المحتوى في كل صفحة.</p></div>
    <div className="catalog-toolbar"><label>ابحث<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="اسم المقرر أو المسار..." /></label><div className="filter-list">{tracks.map((item) => <button className={item === track ? 'selected' : ''} key={item} onClick={() => setTrack(item)}>{item}</button>)}</div></div>
    <div className="course-grid">{visibleCourses.map((course) => <article className="course-card" key={course.title}><img src={course.image} alt={course.title} /><div className="course-card-body"><div className="card-meta"><span className={`accent-${course.accent}`}>{course.type}</span><span>{course.level}</span></div><h2>{course.title}</h2><p>{course.summary}</p><div className="card-footer"><span>{course.duration} · {course.lessons}</span><a href="/course-details/">التفاصيل ←</a></div></div></article>)}</div>
    {!visibleCourses.length && <div className="empty-state">لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى أو أعد ضبط المسار.</div>}
  </section>
}
