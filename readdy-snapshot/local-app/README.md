# نسخة Readdy المحلية

هذه نسخة تشغيل محلية مستقلة من معاينة Readdy، منفصلة عن تطبيق `medportal` الأساسي. تحتوي الآن على مصدر React منظم داخل `src/`، بينما بقي bundle الأصلي داخل `assets/index.js` كمرجع احتياطي.

## التشغيل

من هذا المجلد:

```bash
pnpm prepare
pnpm dev
```

ثم افتح:

```text
http://127.0.0.1:4178/
```

المسارات المدعومة:

- `/`
- `/courses`
- `/classroom`
- `/exams`
- `/analytics`
- `/dashboard`

يمكن تغيير المنفذ:

```bash
PORT=5000 pnpm dev
```

## ما أصبح محليًا

- JavaScript وCSS الرئيسيان.
- Font Awesome وRemix Icon.
- الصور الثلاثون التي أمكن تنزيلها من نسخة Readdy.
- جميع مسارات SPA، مع fallback إلى `index.html` عند إعادة تحميل أي مسار.
- خادم Node صغير بلا تبعيات خارجية.

## تطوير المصدر المنظم

المصدر القابل للتعديل موجود في:

```text
src/
├── App.jsx
├── main.jsx
├── components/Layout.jsx
├── data/siteData.js
├── pages/SitePages.jsx
└── styles/site.css
```

بعد تعديل ملفات `src` شغّل:

```bash
pnpm dev
```

ولإنشاء نسخة إنتاجية:

```bash
pnpm build
```

البيانات الأساسية للمقررات والاختبارات والطالب موجودة في `src/data/siteData.js`، والمكونات المشتركة في `src/components/Layout.jsx`.

## حدود مهمة

- دخول غرفة المحاضرة يفتح Jitsi من `meet.jit.si` لأنه خدمة مؤتمرات حية، وليس ملفًا ثابتًا يمكن نسخه.
- بعض endpoints الخاصة بـReaddy قد تبقى داخل bundle لأغراض المعاينة أو النماذج، لكنها لا تمنع تشغيل الصفحات المحلية.
- البيانات المعروضة هي بيانات المعاينة الأصلية وليست backend حقيقيًا أو نظام دخول فعليًا.
- هذه النسخة لا تعدّل `src/` أو `public/` في المشروع الأساسي.
- المصدر الموجود هنا إعادة بناء منظمة اعتمادًا على المعاينة والـbundle، وليس ملفات Readdy الأصلية الحرفية.
