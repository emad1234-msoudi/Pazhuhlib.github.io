# PazhuhLib

**A lightweight library for interactive, web-based research projects.**  
**کتابخانه‌ای سبک برای نگهداری و نمایش پژوهش‌های تعاملی تحت وب.**

[فارسی](#فارسی) · [English](#english) · [Live website](https://emad1234-msoudi.github.io/Pazhuhlib.github.io/) · [Repository](https://github.com/emad1234-msoudi/Pazhuhlib.github.io)

---

## فارسی

### دربارهٔ پروژه

**PazhuhLib** یک کتابخانهٔ ساده و ایستا برای گردآوری، دسته‌بندی و نمایش پژوهش‌ها و ارائه‌های آموزشی مبتنی بر وب است. هر پژوهش می‌تواند یک پروژهٔ مستقل HTML باشد و از فناوری‌هایی مانند HTML، CSS و JavaScript استفاده کند؛ همچنین می‌تواند شامل انیمیشن، نمودار تعاملی، صدا، تصویر، WebGL، Three.js، ماژول‌های JavaScript یا WebAssembly باشد.

هدف این مخزن این است که پژوهش‌ها در یک محل منظم و قابل مرور در دسترس باشند و هر پروژه بدون نیاز به یک backend اختصاصی اجرا شود.

### ویژگی‌ها

- میزبانی ایستا با **GitHub Pages**؛ بدون سرور یا پایگاه دادهٔ اختصاصی.
- فهرست پروژه‌ها با یک فایل JSON مرکزی.
- جست‌وجو و دسته‌بندی پروژه‌ها.
- نمایش پروژه در یک پنجرهٔ داخلی با استفاده از `iframe`.
- امکان بازکردن پروژه در زبانهٔ جدید و نمایش تمام‌صفحه.
- رابط فارسی و راست‌چین، با طراحی واکنش‌گرا.
- پشتیبانی از پروژه‌های مستقل HTML5 و منابع همراه آن‌ها.

### ساختار مخزن

```text
.
├── index.html              # صفحهٔ اصلی کتابخانه
├── README.md               # مستندات فارسی و انگلیسی
├── LICENSE                 # مجوز MIT برای کد خود مخزن
├── .nojekyll               # غیرفعال‌کردن پردازش Jekyll در GitHub Pages
├── data/
│   └── projects.json       # فهرست و فرادادهٔ پروژه‌ها
├── assets/
│   ├── css/
│   │   └── main.css        # سبک و چیدمان رابط
│   ├── js/
│   │   └── app.js          # بارگذاری، جست‌وجو و نمایش پروژه‌ها
│   └── images/
│       └── logo.svg        # نشان کتابخانه
└── projects/
    └── atom/
        └── index.html      # فایل ورودی پروژهٔ نمونهٔ اتم
```

### چگونه یک پژوهش جدید اضافه کنیم؟

۱. در پوشهٔ `projects/` یک پوشهٔ جداگانه با شناسه‌ای کوتاه و یکتا بسازید؛ برای مثال:

```text
projects/
└── solar-system/
    ├── index.html
    ├── styles.css
    ├── script.js
    └── images/
```

۲. فایل ورودی پروژه را آماده کنید. مسیر آن باید در مرورگر قابل اجرا باشد؛ معمولاً این فایل `index.html` است. فایل‌های CSS، JavaScript، تصاویر، صداها و سایر منابع پروژه را نیز در همان پوشه نگه دارید.

۳. فایل `data/projects.json` را باز کنید و یک شیء جدید به آرایهٔ `projects` اضافه کنید. نمونه:

```json
{
  "id": "solar-system",
  "title": "آشنایی با منظومهٔ شمسی",
  "description": "یک پژوهش تعاملی دربارهٔ سیاره‌های منظومهٔ شمسی.",
  "category": "science",
  "categoryLabel": "علوم",
  "entry": "projects/solar-system/index.html",
  "icon": "🪐",
  "tags": ["نجوم", "سیاره‌ها", "علوم"]
}
```

۴. مقدار `entry` باید مسیر فایل ورودی پروژه از ریشهٔ سایت باشد. مقدار `id` را یکتا انتخاب کنید و در JSON به ویرگول‌ها و کوتیشن‌ها دقت کنید.

۵. تغییرات را به شاخهٔ `main` ارسال کنید. پس از انتشار GitHub Pages، پروژه از طریق فهرست کتابخانه در دسترس قرار می‌گیرد.

**نکته:** هر پروژه باید تا حد امکان مستقل و قابل اجرا از مسیر خودش باشد. اگر پروژه به کتابخانه یا فایل خارجی نیاز دارد، وابستگی‌ها و نیازمندی اتصال اینترنت را در توضیحات همان پروژه مشخص کنید. برای اجرای آفلاین، همهٔ منابع موردنیاز باید همراه پروژه باشند.

### نقش پوشهٔ `projects/`

این پوشه محل نگهداری **خود پژوهش‌ها و فایل‌های اجرایی آن‌ها** است؛ نه محل مستندات فنی یا حقوقی مخزن. هر زیرپوشه یک پروژهٔ مستقل محسوب می‌شود و می‌تواند فایل‌های HTML، CSS، JavaScript، رسانه‌ها و منابع موردنیاز خود را داشته باشد.

محتوای این پوشه ممکن است شامل پژوهش‌ها و مطالب آموزشی یا کلاسی باشد. بنابراین مجوز MIT ریشهٔ مخزن را نباید به‌طور خودکار مجوز این محتوا تلقی کرد. حقوق و شرایط استفاده از هر پروژه باید جداگانه و با توجه به پدیدآورندگان و منابع آن مشخص شود. فقط محتوایی را اضافه کنید که اجازهٔ انتشار آن را دارید و از قراردادن اطلاعات شخصی یا محرمانه خودداری کنید.

### فناوری‌ها و نحوهٔ کار

PazhuhLib از HTML، CSS و JavaScript معمولی استفاده می‌کند. فایل `assets/js/app.js` اطلاعات را با `fetch()` از `data/projects.json` می‌خواند، کارت‌ها و فیلترها را می‌سازد و پروژهٔ انتخاب‌شده را در یک `iframe` نمایش می‌دهد. برای میزبانی، GitHub Pages کافی است.

این پروژه در حال توسعهٔ مرحله‌ای است؛ اولویت نسخهٔ اولیه، بارگذاری مطمئن پروژه‌ها و سازگاری آن‌هاست.

### مجوز

کد و فایل‌های اصلی خود کتابخانه که تحت پوشش این مخزن هستند، طبق مجوز **MIT** منتشر می‌شوند. متن مجوز در فایل [LICENSE](./LICENSE) قرار دارد.

این مجوز به‌خودی‌خود شامل آثار، تصاویر، فونت‌ها، کتابخانه‌ها یا محتوای مستقلی که توسط دیگران در پوشهٔ `projects/` قرار گرفته‌اند نمی‌شود؛ برای آن موارد باید مجوز یا اجازهٔ مربوط به همان اثر بررسی شود.

---

## English

### About

**PazhuhLib** is a lightweight, static library for collecting, organizing, and presenting educational research and web-based projects. Each entry can be an independent HTML project built with HTML, CSS, and JavaScript. Projects may also include animations, interactive charts, audio, images, WebGL, Three.js, JavaScript modules, or WebAssembly.

The goal is to make these projects easy to browse and share from one place, without requiring a dedicated backend or database.

### Features

- Static hosting with **GitHub Pages**.
- A central JSON project registry.
- Project search and category filtering.
- An embedded project viewer powered by an `iframe`.
- Open projects in a new tab or use fullscreen mode.
- Persian, right-to-left interface with responsive layout.
- Support for independent HTML5 projects and their local assets.

### Repository structure

See the tree in the Persian section above. In short:

- `index.html` is the library homepage.
- `data/projects.json` contains project metadata.
- `assets/css/` and `assets/js/` contain the library interface styles and loader.
- `assets/images/` contains shared interface images.
- `projects/` contains the actual project directories.
- `LICENSE` contains the MIT license for the repository's own code.

### Adding a project

1. Create a uniquely named directory inside `projects/`, such as `projects/solar-system/`.
2. Put the project's entry page (usually `index.html`) and its required CSS, JavaScript, images, audio, and other assets in that directory.
3. Add a new object to the `projects` array in `data/projects.json`. For example:

```json
{
  "id": "solar-system",
  "title": "Exploring the Solar System",
  "description": "An interactive research project about the planets.",
  "category": "science",
  "categoryLabel": "Science",
  "entry": "projects/solar-system/index.html",
  "icon": "🪐",
  "tags": ["astronomy", "planets", "science"]
}
```

4. Keep `id` unique. Set `entry` to the path of the project's entry file, relative to the website root. Make sure the JSON syntax is valid.
5. Commit and push your changes to the `main` branch. GitHub Pages will publish the updated library.

Each project should be able to run from its own directory. Document external dependencies and internet requirements. For offline use, include all required assets with the project.

### What belongs in `projects/`?

The `projects/` directory is reserved for **project content and runtime files**, not for repository-level technical or legal documentation. Each subdirectory represents an independent project and may contain HTML, CSS, JavaScript, media, and other required assets.

Some entries may contain school or classroom research material. The repository's root MIT license does **not** automatically relicense those independent works. Copyright and reuse terms for each project must be considered separately, according to its authors and source materials. Only publish content you have permission to share, and do not include private or confidential information.

### Technology and operation

PazhuhLib uses plain HTML, CSS, and JavaScript. The loader in `assets/js/app.js` fetches `data/projects.json`, builds the project cards and filters, and opens the selected entry page in an `iframe`. GitHub Pages is sufficient to host the site; no custom backend is required.

Development is incremental. The initial priority is reliable project loading and compatibility, followed by additional features and visual improvements.

### License

The library's own code and files covered by this repository are released under the **MIT License**, available in [LICENSE](./LICENSE).

The MIT license does not automatically apply to independent projects, images, fonts, libraries, or other third-party materials placed under `projects/`. Check the applicable license or obtain permission for each such work separately.

---

## Links

- **Website:** https://emad1234-msoudi.github.io/Pazhuhlib.github.io/
- **Source code:** https://github.com/emad1234-msoudi/Pazhuhlib.github.io
