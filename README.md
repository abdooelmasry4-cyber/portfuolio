# A-ELMASRY — Portfolio

موقع بورتفوليو ستاتيك (HTML + CSS + Vanilla JS) — بدون أي مكتبات أو أدوات بناء.
جاهز للرفع مباشرة على **GitHub Pages**.

**Live-ready:** يفتح مباشرة من `index.html` بدون أي خادم.

---

## 📁 هيكل الملفات

```
/
├── index.html            ← الصفحة الرئيسية
├── style.css             ← الأنماط والألوان
├── script.js             ← السلوك (فلاتر + مودال + سلايدشو…)
├── data/
│   └── projects.js       ← ★ مصدر الحقيقة الوحيد للمشاريع ★
├── assets/
│   ├── images/           ← صور الموقع (Hero + Portrait)
│   │   ├── hero-banner.jpg
│   │   └── portrait-square.jpg
│   └── thumbnails/       ← (اختياري) صور مصغّرة محلية للمشاريع
├── .gitignore
└── README.md
```

---

## ✍️ تعديل النصوص والمشاريع

كل بيانات المشاريع في ملف واحد فقط: **`data/projects.js`**

افتحه، وستجد مصفوفة `window.PROJECTS`. شكل الكائن:

```js
{
  id: "falcon-car",
  title: "A Falcon & a Car",
  subtitle: "Cinematic Automotive Short",
  category: "Automotive",
  driveId: "1gu6Z3XtDd8AOV1cvUq8wNFDG_Po4YX7V",
  desc: "A cinematic AI-crafted short...",
  role: "Concept, Creative Direction, AI Production, Editing",
  featured: true
}
```

### الفئات المسموحة
`Automotive` · `Product` · `Campaign` · `Commercial` · `Brand Film`

### إضافة مشروع جديد
افتح `data/projects.js` وأضف كائناً جديداً في المصفوفة. الموقع يقرأ العدد تلقائياً ويحدّث كل الأرقام والفلاتر.

### تغيير رابط فيديو
1. من Drive: **Share** → **Anyone with the link (Viewer)**.
2. من الرابط `.../file/d/FILE_ID/view` انسخ الـ`FILE_ID`.
3. الصقه في حقل `driveId` للمشروع.

---

## 🖼️ الصور المصغّرة (اختياري)

الموقع يعمل بدون أي صور محلية — يجلبها تلقائياً من Google Drive.

لجودة أعلى: ضع صورة `1920×1080` (JPG) في `assets/thumbnails/{id}.jpg`
حيث `{id}` يطابق `id` المشروع.

**الترتيب:**
1. صورة محلية → 2. Drive thumbnail → 3. Placeholder برقم المشروع

---

## 🚀 الرفع على GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

من GitHub:
- **Settings** → **Pages**
- **Source**: `Deploy from a branch`
- **Branch**: `main` / `root`
- **Save**

الموقع سيكون متاح على `https://USERNAME.github.io/REPO/`
(أو `https://USERNAME.github.io/` لو اسم الريبو `USERNAME.github.io`).

### تحديث لاحقاً
```bash
git add .
git commit -m "Update projects"
git push
```

---

## 🎨 الهوية البصرية

- **الألوان:** أسود عميق `#030409` + نيون أزرق `#2f6bff` + off-white `#eef2fb`.
- **الخطوط:**
  - `Orbitron` — للعناوين الضخمة (تكنولوجي).
  - `Inter` — للنص العادي.
  - `JetBrains Mono` — للـmeta والأرقام والـtech labels.
  - `Cormorant Garamond Italic` — للـaccents الأنيقة.
- **التأثيرات:** neon glow, scan lines, film grain, corner brackets, pulse animations.

---

## 📊 ملخّص المحتوى

- **48 مشروع** كلها مربوطة بـGoogle Drive.
- **6 فلاتر:** All / Automotive / Product / Campaign / Commercial / Brand Film.
- **3 مشاريع مميزة** في Selected Work.

---

## ⚙️ ملاحظات فنية

- **بدون Build Step** — HTML/CSS/JS خام.
- **Responsive** كامل (Desktop / Laptop / Tablet / Mobile).
- **A11y:** keyboard nav, focus trap, ARIA, `prefers-reduced-motion`.
- **SEO:** JSON-LD, Open Graph, Twitter cards, canonical.
- **Performance:** صور lazy-loaded، iframe يُفرَّغ عند إغلاق المودال (يوقف الفيديو).

---

## 📬 التواصل

**Portfolio & Contact:** [bio.site/a.elmasry](https://bio.site/a.elmasry)
