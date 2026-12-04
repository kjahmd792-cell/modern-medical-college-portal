# نسخة Readdy المسحوبة للتحليل

هذه نسخة منفصلة من معاينة Readdy للمشروع:

`https://readdy.cc/preview/74ab7a03-066b-402d-af04-03036acc54d8/16209123/`

تم حفظها داخل مجلد مستقل للتحليل فقط، ولم يتم دمجها مع مشروع GitHub أو تعديل `main`.

## المحتويات

- `raw/`: استجابات HTML الأولية للمسارات التي تم الوصول إليها.
- `assets/index-DYt8V-B6.js`: bundle JavaScript الرئيسي من Readdy.
- `assets/index-Ch3wrxVU.css`: CSS الرئيسي.
- `assets/font-awesome-6.4.0.css` و`assets/remixicon-4.5.0.min.css`: ملفات الأيقونات الخارجية.
- `assets/images/`: الصور التي أمكن استخراج روابطها من bundle وتنزيلها.
- `pages/*-rendered.md`: نص الصفحات بعد تشغيل JavaScript في المتصفح.
- `pages/classroom-rendered-after-jitsi.html`: DOM مرسوم لغرفة المحاضرات بعد فتح Jitsi.
- `analysis/`: روابط الصور وتقارير الأحجام والتحليل.
- `local-app/`: نسخة محلية قابلة للتشغيل من صفحات Readdy، مع خادم SPA وأصول الصور المحلية.

## التشغيل المحلي

لتشغيل نسخة Readdy محليًا دون تعديل تطبيق `medportal` الأساسي:

```bash
cd readdy-snapshot/local-app
pnpm prepare
pnpm dev
```

ثم افتح `http://127.0.0.1:4178/`. المسارات `/courses` و`/classroom` و`/exams` و`/analytics` و`/dashboard` مدعومة أيضًا. تبقى خدمة Jitsi الخارجية مطلوبة عند دخول غرفة المحاضرة.

## حدود النسخة

الـ HTML الأولي من Readdy هو shell بحجم صغير ويعتمد على JavaScript لرسم المحتوى. لذلك لا تمثل ملفات `raw/` وحدها كامل DOM المرئي. كما أن Jitsi، صور البحث، والخدمات الخارجية تبقى معتمدة على خدماتها الأصلية ولا تصبح محلية بالكامل بمجرد تنزيل الملفات.
