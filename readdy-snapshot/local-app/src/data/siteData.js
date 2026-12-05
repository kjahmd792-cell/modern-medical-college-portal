export const images = {
  logo: '/images/28-925a9cb05a.webp',
  student: '/images/04-06e0b7d288.webp',
  hero: '/images/05-3c33d9e526.webp',
  classroom: '/images/26-e776a08012.webp',
  studentProfile: '/images/27-f8b524fa1f.webp',
};

export const navItems = [
  ['الرئيسية', '/'], ['المقررات', '/courses'], ['المحاضرات', '/classroom'],
  ['الاختبارات', '/exams'], ['التحليلات', '/analytics'], ['إنجازي', '/dashboard'],
];

export const courses = [
  { id: 'c1', title: 'أساسيات التشريح السريري', category: 'العلوم السريرية', level: 'تمهيدي', rating: '4.8', instructor: 'د. منى الحربي', image: '/images/09-243fec6493.webp', lessons: '24 درساً', hours: '36 ساعة', students: '3,120', type: 'مقرر أكاديمي' },
  { id: 'c2', title: 'الجراحة العامة التطبيقية', category: 'العلوم السريرية', level: 'متقدم', rating: '4.9', instructor: 'أ.د. خالد الشمري', image: '/images/10-50cf51cad4.webp', lessons: '42 درساً', hours: '70 ساعة', students: '1,980', type: 'مقرر أكاديمي' },
  { id: 'c3', title: 'رعاية المرضى الحرجة', category: 'التمريض والرعاية', level: 'متقدم', rating: '4.8', instructor: 'أ. هدى الزهراني', image: '/images/11-987c12c9fe.webp', lessons: '34 درساً', hours: '58 ساعة', students: '1,740', type: 'مقرر أكاديمي' },
  { id: 'c5', title: 'التصوير الطبي والأشعة التشخيصية', category: 'التقنيات الطبية', level: 'متوسط', rating: '4.7', instructor: 'د. ريم العسيري', image: '/images/13-865f5abc84.webp', lessons: '30 درساً', hours: '52 ساعة', students: '2,410', type: 'مقرر أكاديمي' },
  { id: 'c6', title: 'صحة الطفل والتمريض التخصصي', category: 'التمريض والرعاية', level: 'تمهيدي', rating: '4.6', instructor: 'أ. أمل القحطاني', image: '/images/14-bd208afead.webp', lessons: '20 درساً', hours: '30 ساعة', students: '2,260', type: 'مقرر أكاديمي' },
  { id: 'c8', title: 'طب الطوارئ والإسعاف المتقدم', category: 'العلوم السريرية', level: 'امتياز', rating: '4.8', instructor: 'د. عمر الغامدي', image: '/images/16-c1762e3047.webp', lessons: '32 درساً', hours: '56 ساعة', students: '2,050', type: 'مقرر أكاديمي' },
  { id: 'e1', title: 'الذكاء الاصطناعي في التشخيص الطبي', category: 'التقنيات الطبية', level: 'متقدم', rating: '4.8', instructor: 'م. سليم العتيبي', image: '/images/07-86656b6f6a.webp', lessons: '28 درساً', hours: '62 ساعة', students: '2,210', type: 'دورة تدريبية' },
  { id: 'e2', title: 'محاكاة جراحة القلب المفتوح', category: 'العلوم السريرية', level: 'امتياز', rating: '4.9', instructor: 'أ.د. خالد الشمري', image: '/images/06-e54a2fbffc.webp', lessons: '36 درساً', hours: '84 ساعة', students: '1,840', type: 'دورة تدريبية' },
];

export const exams = [
  ['التقييم الشامل في جراحة القلب', 'محاكاة جراحة القلب المفتوح', '26 نوفمبر 2026', '09:00 صباحاً', '120 دقيقة', '80 سؤالاً', '35%'],
  ['امتحان منتصف الفصل — الأشعة التشخيصية', 'التصوير الطبي والأشعة التشخيصية', '29 نوفمبر 2026', '11:30 صباحاً', '75 دقيقة', '50 سؤالاً', '25%'],
  ['تقييم مهارات العناية المركزة', 'تمريض العناية المركزة السريري', '02 ديسمبر 2026', '08:00 صباحاً', '90 دقيقة', '60 سؤالاً', '20%'],
  ['الاختبار العملي — الأجهزة الطبية', 'التقنيات الحيوية والأجهزة الطبية', '07 ديسمبر 2026', '01:00 مساءً', '150 دقيقة', '40 سؤالاً', '30%'],
];

export const student = { name: 'م. أحمد العديني', program: 'طالب امتياز — الجراحة العامة والقلبية', id: 'MED-2026-04817', gpa: '3.87', credits: '146', rank: '7 / 186', attendance: '96%' };

export const sessions = ['محاضرة: تقنيات التخييط الجراحي الدقيق', 'ورشة: قراءة الأشعة الصدرية بمنظور سريري', 'جلسة نقاش: أخلاقيات الممارسة الطبية', 'تدريب عملي: أجهزة التنفس الصناعي'];
