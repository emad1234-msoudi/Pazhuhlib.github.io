# Projects — Authoring and Runtime Guide

[فارسی](#راهنمای-پروژهها) · [English](#english) · [Introduction](./INTRODUCTION.md)

## راهنمای پروژه‌ها

این سند قرارداد فعلی پوشهٔ `projects/` و فایل `data/projects.json` را توضیح می‌دهد. هدف آن این است که افزودن پروژهٔ جدید بدون تغییر کد اصلی کتابخانه ممکن باشد.

### ۱. ساختار هر پروژه

برای هر پروژه یک پوشهٔ مستقل بسازید. نام پوشه بهتر است با شناسهٔ پروژه در registry یکسان باشد:

```text
projects/
├── atom/
│   ├── index.html
│   ├── styles/
│   │   └── main.css
│   ├── scripts/
│   │   └── main.js
│   └── images/
│       └── diagram.svg
└── solar-system/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── assets/
```

این فقط یک الگوی پیشنهادی است؛ loader به نام فایل‌های داخلی یا ساختار خاصی وابسته نیست. تنها چیزی که باید در registry معرفی شود، فایل ورودی پروژه است.

### ۲. ثبت پروژه در projects.json

فایل `data/projects.json` یک شیء JSON با این ساختار کلی است:

```json
{
  "version": 1,
  "projects": [
    {
      "id": "atom",
      "title": "آشنایی با اتم",
      "description": "یک پژوهش تعاملی دربارهٔ ساختار اتم.",
      "category": "science",
      "categoryLabel": "علوم",
      "entry": "projects/atom/index.html",
      "icon": "⚛",
      "tags": ["شیمی", "اتم"]
    },
    {
      "id": "solar-system",
      "title": "منظومهٔ شمسی",
      "description": "کاوشی تعاملی در منظومهٔ شمسی.",
      "category": "science",
      "categoryLabel": "علوم",
      "entry": "projects/solar-system/index.html",
      "icon": "🪐",
      "tags": ["نجوم", "سیاره‌ها"]
    }
  ]
}
```

هر عضو آرایهٔ `projects` یک پروژه است. برای افزودن پروژه‌های بیشتر، اشیای بیشتری به همین آرایه اضافه کنید؛ بین اشیا ویرگول بگذارید و پس از آخرین شیء ویرگول قرار ندهید.

### ۳. فیلدهای هر پروژه

| فیلد | نوع | کاربرد |
| --- | --- | --- |
| `id` | string | شناسهٔ یکتا برای پروژه؛ بهتر است کوتاه و بدون فاصله باشد. |
| `title` | string | عنوانی که روی کارت و در نوار نمایشگر نشان داده می‌شود. |
| `description` | string | توضیح کوتاه پروژه. |
| `category` | string | شناسهٔ دسته‌بندی؛ برای فیلتر استفاده می‌شود. |
| `categoryLabel` | string | نام نمایشی دسته‌بندی. |
| `entry` | string | مسیر فایل ورودی پروژه از ریشهٔ سایت. |
| `icon` | string | نماد متنی/ایموجی کارت؛ در صورت نبود مقدار، نماد پیش‌فرض نمایش داده می‌شود. |
| `tags` | string[] | برچسب‌ها؛ برای جست‌وجو و نمایش روی کارت استفاده می‌شوند. |

**نکتهٔ سازگاری:** در پیاده‌سازی فعلی، `id` برای نمایش کارت‌ها مصرف نمی‌شود، اما باید برای شناسایی و نگهداری پروژه‌ها یکتا باشد. فیلدهای اصلی مورد استفادهٔ loader شامل `title`، `description`، `category` و `entry` هستند. `categoryLabel`، `icon` و `tags` رفتار جایگزین یا پیش‌فرض دارند.

### ۴. مسیرها و GitHub Pages

سایت با آدرس پروژه‌ای GitHub Pages منتشر می‌شود و ممکن است زیر مسیر `/Pazhuhlib.github.io/` قرار بگیرد. بنابراین:

- مقدار `entry` را از ریشهٔ سایت بنویسید، مانند `projects/atom/index.html`.
- در HTML پروژه، برای فایل‌های داخلی از مسیر نسبی استفاده کنید؛ مانند `styles.css` یا `images/diagram.svg`.
- از مسیرهایی مانند `/images/diagram.svg` پرهیز کنید، چون به ریشهٔ دامنه اشاره می‌کنند و ممکن است زیرمسیر GitHub Pages را نادیده بگیرند.
- نام و حروف بزرگ/کوچک مسیرها باید دقیقاً با نام فایل‌های commit شده مطابقت داشته باشد.

loader مسیر `entry` را با `new URL(project.entry, document.baseURI)` resolve می‌کند. مسیرهای نسبی داخل صفحهٔ پروژه نیز طبق قواعد عادی URL نسبت به آدرس همان صفحه resolve می‌شوند.

### ۵. وابستگی‌ها و اجرای مستقل

پروژه می‌تواند از HTML، CSS، JavaScript، SVG، تصویر، صدا، WebGL، کتابخانه‌های JavaScript یا WebAssembly استفاده کند؛ اما باید نیازمندی‌هایش روشن باشد:

- فایل‌های محلی موردنیاز را در پوشهٔ همان پروژه نگه دارید.
- اگر از CDN یا سرویس خارجی استفاده می‌کنید، نیاز به اینترنت را اعلام کنید.
- برای اجرای آفلاین، وابستگی‌های لازم باید به‌صورت محلی همراه پروژه باشند و مسیرها درست تنظیم شوند.
- پروژه را مستقیماً از مسیر منتشرشدهٔ خودش آزمایش کنید؛ اجرای فایل با `file://` جایگزین آزمایش روی HTTP نیست، به‌خصوص برای ES modules و fetch.
- اگر پروژه از API مرورگر مانند دوربین، میکروفون یا clipboard استفاده می‌کند، محدودیت‌های امنیتی و مجوزهای مرورگر را در نظر بگیرید.

### ۶. رفتار فعلی کتابخانه

کد فعلی در `assets/js/app.js` این کارها را انجام می‌دهد:

1. آدرس `data/projects.json` را نسبت به `document.baseURI` می‌سازد.
2. registry را با `fetch()` دریافت و JSON را parse می‌کند.
3. بررسی می‌کند که `data.projects` آرایه باشد.
4. گزینه‌های دسته‌بندی را از مقادیر `category` و `categoryLabel` می‌سازد.
5. کارت‌ها را از داده‌ها ایجاد می‌کند.
6. جست‌وجو را روی عنوان، توضیحات و برچسب‌ها انجام می‌دهد.
7. دسته‌بندی انتخاب‌شده را با مقدار `category` مقایسه می‌کند.
8. با انتخاب کارت، `entry` را resolve کرده و در iframe قرار می‌دهد.
9. همان URL را برای لینک بازکردن در زبانهٔ جدید تنظیم می‌کند.
10. هنگام بستن نمایشگر، منبع iframe را پاک می‌کند.

در صورت نبود نتیجه، پیام خالی نمایش داده می‌شود. اگر دریافت یا parse کردن registry شکست بخورد، پیام خطا در صفحه نشان داده و جزئیات در console ثبت می‌شود.

### ۷. نکتهٔ امنیتی دربارهٔ iframe

در نسخهٔ فعلی، iframe ویژگی `sandbox` ندارد. این انتخاب فعلی برای سازگاری پروژه‌های مورداعتماد است که ممکن است به قابلیت‌هایی مانند ماژول‌ها، WebGL یا WebAssembly نیاز داشته باشند؛ اما به معنی جداسازی امنیتی پروژه‌ها نیست.

بنابراین فقط محتوایی را در این مخزن منتشر کنید که به آن اعتماد دارید و اجازهٔ انتشارش را دارید. اگر قرار است محتوای افراد ناشناس یا غیرقابل‌اعتماد پذیرفته شود، باید قبل از آن مدل امنیتی iframe، ویژگی‌های sandbox، مجوزها و سیاست‌های منبع محتوا جداگانه طراحی و آزمایش شوند. افزودن sandbox بدون بررسی می‌تواند برخی پروژه‌ها را از کار بیندازد.

### ۸. چک‌لیست پیش از commit

- [ ] پوشهٔ پروژه در `projects/` ساخته شده است.
- [ ] فایل ورودی وجود دارد و نام و مسیر آن با `entry` یکسان است.
- [ ] `id` یکتا است.
- [ ] JSON معتبر است و ویرگول‌های اضافه ندارد.
- [ ] منابع محلی با مسیرهای نسبی درست بارگذاری می‌شوند.
- [ ] وابستگی اینترنتی یا APIهای موردنیاز مشخص شده‌اند.
- [ ] پروژه در GitHub Pages و داخل iframe آزمایش شده است.
- [ ] مجوز و اجازهٔ انتشار محتوا و منابع بررسی شده است.

---

## English

This document describes the current contract for `projects/` and `data/projects.json`. Its goal is to let contributors add projects without changing the library loader.

### 1. Project directory

Create one directory per project, preferably using the same short identifier as its registry `id`:

```text
projects/
└── solar-system/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── assets/
```

This is a suggested layout, not a loader requirement. The loader only needs a valid entry page path in the registry.

### 2. Registry format

`data/projects.json` is a JSON object with a `version` field and a `projects` array. Every object in that array describes one project. Add more objects to add more cards; separate objects with commas and do not leave a trailing comma after the last item.

See the complete two-project example in the Persian section above.

### 3. Project fields

| Field | Type | Purpose |
| --- | --- | --- |
| `id` | string | Unique project identifier. Keep it short and whitespace-free. |
| `title` | string | Card title and viewer title. |
| `description` | string | Short project description. |
| `category` | string | Category identifier used by the filter. |
| `categoryLabel` | string | Human-readable category label. |
| `entry` | string | Entry page path relative to the site root. |
| `icon` | string | Text/emoji card icon; a fallback is used if absent. |
| `tags` | string[] | Tags displayed on the card and included in search. |

The current loader does not use `id` when rendering cards, but identifiers should still be unique for maintainability. The loader directly uses `title`, `description`, `category`, and `entry`; the other fields have fallback behavior.

### 4. Paths and GitHub Pages

The site is hosted as a GitHub Pages project site, which means it can live below `/Pazhuhlib.github.io/` rather than at the domain root.

- Write `entry` from the site root, e.g. `projects/atom/index.html`.
- Use paths relative to the project page for local resources, e.g. `styles.css` or `images/diagram.svg`.
- Avoid root-absolute asset paths such as `/images/diagram.svg`; they can bypass the GitHub Pages repository prefix.
- Match filename capitalization exactly.

The loader resolves `entry` with `new URL(project.entry, document.baseURI)`. Relative resources inside a project page follow normal browser URL resolution relative to that page.

### 5. Dependencies and standalone execution

Projects may use HTML, CSS, JavaScript, SVG, images, audio, WebGL, JavaScript libraries, or WebAssembly. Keep dependencies explicit:

- Keep local runtime assets inside the project directory.
- Document dependencies loaded from a CDN or external service; they require network access.
- For offline operation, bundle all required assets locally and verify their paths.
- Test the project over HTTP on GitHub Pages. Opening an HTML file with `file://` is not an adequate substitute, especially for ES modules and fetch.
- Consider browser permissions and secure-context restrictions when using APIs such as camera, microphone, or clipboard.

### 6. Current loader behavior

The current `assets/js/app.js` implementation:

1. Resolves `data/projects.json` against `document.baseURI`.
2. Fetches and parses the registry.
3. Checks that `data.projects` is an array.
4. Builds category options from `category` and `categoryLabel`.
5. Creates project cards from registry entries.
6. Searches titles, descriptions, and tags.
7. Filters by the selected `category` value.
8. Resolves the selected project's `entry` and loads it in the iframe.
9. Uses the same URL for the open-in-new-tab link.
10. Clears the iframe source when the viewer closes.

An empty-state message is shown when no project matches. Registry fetch or parsing failures display an error message and are logged to the console.

### 7. iframe security note

The current iframe does **not** have a `sandbox` attribute. This is the current compatibility choice for trusted projects that may rely on modules, WebGL, or WebAssembly; it is not a security boundary.

Only publish content you trust and are allowed to distribute. If the library is ever opened to untrusted submissions, design and test an isolation model first, including iframe sandbox permissions and content policies. Adding sandbox restrictions without testing can break existing projects.

### 8. Pre-commit checklist

- [ ] The project directory exists under `projects/`.
- [ ] The entry file exists and matches the registry `entry` path.
- [ ] The `id` is unique.
- [ ] The JSON is valid and has no trailing commas.
- [ ] Local assets resolve using correct relative paths.
- [ ] Network dependencies and browser API requirements are documented.
- [ ] The project has been tested on GitHub Pages and inside the iframe.
- [ ] Publication rights and licenses for content and assets have been checked.
