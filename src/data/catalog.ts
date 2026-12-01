export type Course = {
  title: string
  track: string
  type: 'أكاديمي' | 'مهني'
  level: string
  summary: string
  duration: string
  lessons: string
  rating: string
  image: string
  accent: 'gold' | 'teal' | 'green'
}

export const courses: Course[] = [
  {
    title: 'محاكاة جراحة القلب المفتوح',
    track: 'العلوم السريرية',
    type: 'مهني',
    level: 'متقدم',
    summary: 'تدريب سريري مكثف على تقنيات المجازة التاجية واستبدال الصمامات داخل مختبر محاكاة عالي الدقة.',
    duration: '12 أسبوعاً',
    lessons: '32 درساً',
    rating: '4.9',
    image: '/home/assets/images/search-image-6.jpeg',
    accent: 'gold',
  },
  {
    title: 'الذكاء الاصطناعي في التشخيص الطبي',
    track: 'التقنيات الطبية',
    type: 'مهني',
    level: 'متقدم',
    summary: 'بناء نماذج تشخيصية ذكية من صور الأشعة والسجلات السريرية مع تطبيقات عملية على بيانات حقيقية.',
    duration: '10 أسابيع',
    lessons: '24 درساً',
    rating: '4.8',
    image: '/home/assets/images/search-image-5.jpeg',
    accent: 'teal',
  },
  {
    title: 'تمريض العناية المركزة السريري',
    track: 'التمريض والرعاية',
    type: 'أكاديمي',
    level: 'متوسط',
    summary: 'إتقان بروتوكولات رعاية المرضى في الحالات الحرجة وأجهزة التنفس الصناعي ومراقبة العلامات الحيوية.',
    duration: '8 أسابيع',
    lessons: '20 درساً',
    rating: '4.7',
    image: '/home/assets/images/search-image-4.jpeg',
    accent: 'green',
  },
  {
    title: 'أساسيات التشريح السريري',
    track: 'العلوم السريرية',
    type: 'أكاديمي',
    level: 'تمهيدي',
    summary: 'مدخل بصري وتطبيقي إلى التشريح الوظيفي ومهارات قراءة الحالات السريرية الأساسية.',
    duration: '6 أسابيع',
    lessons: '18 درساً',
    rating: '4.8',
    image: '/home/assets/images/search-image-3.jpeg',
    accent: 'teal',
  },
  {
    title: 'التصوير الطبي والأشعة التشخيصية',
    track: 'التقنيات الطبية',
    type: 'أكاديمي',
    level: 'متوسط',
    summary: 'قراءة الصور التشخيصية وربطها بالقرار السريري داخل مختبر أشعة تعليمي تفاعلي.',
    duration: '9 أسابيع',
    lessons: '30 درساً',
    rating: '4.7',
    image: '/home/assets/images/search-image-2.jpeg',
    accent: 'gold',
  },
  {
    title: 'الصحة الرقمية والمعلوماتية الطبية',
    track: 'البحث والتحليلات',
    type: 'أكاديمي',
    level: 'متقدم',
    summary: 'تصميم حلول صحية رقمية تفهم البيانات السريرية وتحسن تجربة المريض وجودة القرار الطبي.',
    duration: '7 أسابيع',
    lessons: '22 درساً',
    rating: '4.6',
    image: '/home/assets/images/search-image-1.jpeg',
    accent: 'green',
  },
]
