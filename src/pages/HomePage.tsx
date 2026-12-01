import { courses } from '../data/catalog'

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">اعتماد أكاديمي للمحاكاة والعلوم الصحية</span>
          <h1>تعلّم الطب والتقنية <em>بمعايير عالمية</em></h1>
          <p>منظومة تعليمية تجمع المحاكاة السريرية، المحتوى المعتمد، والتحليلات الأكاديمية في تجربة واحدة واضحة للطالب والممارس الصحي.</p>
          <div className="hero-actions"><a className="button primary" href="/courses/">استكشف المسارات</a><a className="button secondary" href="/classroom/">حضور محاضرة تجريبية</a></div>
          <div className="trust-row"><span>✓ شهادات رقمية موثّقة</span><span>✓ مختبرات محاكاة تفاعلية</span><span>✓ متابعة أكاديمية مستمرة</span></div>
        </div>
        <div className="hero-visual">
          <img src="/home/assets/images/search-image-7.jpeg" alt="مختبر محاكاة طبية متقدم" />
          <div className="visual-card"><span className="live-dot" /> بث سريري مباشر الآن<strong>وحدة محاكاة جراحة القلب المفتوح</strong><small>342 طالباً يشاهدون الآن</small></div>
        </div>
      </section>
      <section className="stats-strip" aria-label="إحصاءات الكلية">
        <div><strong>18,420</strong><span>طالب وطالبة</span></div><div><strong>96%</strong><span>اجتياز البورد السريري</span></div><div><strong>42</strong><span>مختبر محاكاة</span></div><div><strong>124</strong><span>شريكاً تدريبياً</span></div>
      </section>
      <section className="content-section">
        <div className="section-heading"><div><span className="eyebrow">المسارات الأكثر طلباً</span><h2>مقررات ودورات تصنع فرقاً في الممارسة</h2><p>بيانات المقررات أصبحت مركزية في React، ما يجعل التوسع في الفلترة ولوحات الإدارة خطوة مباشرة لاحقاً.</p></div><a className="text-link" href="/courses/">عرض الكتالوج ←</a></div>
        <div className="course-grid">{courses.slice(0, 3).map((course) => <article className="course-card" key={course.title}><img src={course.image} alt={course.title} /><div className="course-card-body"><div className="card-meta"><span className={`accent-${course.accent}`}>{course.type}</span><span>★ {course.rating}</span></div><h3>{course.title}</h3><p>{course.summary}</p><div className="card-footer"><span>{course.duration} · {course.lessons}</span><a href="/course-details/">التفاصيل</a></div></div></article>)}</div>
      </section>
    </>
  )
}
