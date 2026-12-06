# PazhuhLib — Introduction

[فارسی](#فارسی) · [English](#english) · [Project guide](./PROJECTS.md)

## فارسی

### PazhuhLib چیست؟

**PazhuhLib** یک کتابخانهٔ ایستا برای گردآوری، سازمان‌دهی و نمایش پژوهش‌ها و پروژه‌های آموزشی تعاملی تحت وب است. هر ورودی در کتابخانه می‌تواند یک پروژهٔ مستقل باشد که صفحهٔ ورودی و منابع خودش را دارد.

ایدهٔ اصلی ساده است: به‌جای پراکنده‌بودن پژوهش‌ها در پوشه‌ها و لینک‌های مختلف، آن‌ها را در یک فهرست واحد قرار دهیم تا بتوان آن‌ها را پیدا کرد، مرور کرد و اجرا کرد.

### هدف‌ها

- نگهداری پژوهش‌ها در پوشه‌های مستقل و قابل انتقال.
- ارائهٔ یک فهرست مرکزی برای معرفی و دسته‌بندی پروژه‌ها.
- اجرای پروژه‌ها بدون نیاز به backend اختصاصی.
- فراهم‌کردن تجربه‌ای ساده برای مرور، جست‌وجو و مشاهدهٔ پروژه‌ها.
- پایین نگه‌داشتن پیچیدگی و وابستگی‌های خود کتابخانه.

### ویژگی‌های فعلی

- میزبانی ایستا با GitHub Pages.
- خواندن فراداده از `data/projects.json`.
- ساخت کارت‌های پروژه و فیلتر دسته‌بندی.
- جست‌وجو در عنوان، توضیحات و برچسب‌ها.
- نمایش پروژهٔ انتخاب‌شده در `iframe`.
- بازکردن پروژه در زبانهٔ جدید و درخواست نمایش تمام‌صفحه.
- رابط فارسی راست‌چین و واکنش‌گرا.

### فناوری و معماری

خود کتابخانه با HTML، CSS و JavaScript معمولی نوشته شده است. در حال حاضر به فریم‌ورک JavaScript، فرایند build، سرور برنامه یا پایگاه داده نیاز ندارد.

جریان اصلی اجرا:

1. مرورگر صفحهٔ اصلی `index.html` را بارگذاری می‌کند.
2. `assets/js/app.js` فایل `data/projects.json` را با `fetch()` می‌خواند.
3. برنامه کارت‌ها و گزینه‌های دسته‌بندی را از داده‌ها می‌سازد.
4. با انتخاب یک کارت، مسیر `entry` پروژه نسبت به آدرس پایهٔ سایت resolve می‌شود.
5. همان آدرس در iframe قرار می‌گیرد؛ لینک بازکردن در زبانهٔ جدید نیز به همان مسیر اشاره می‌کند.

### ساختار مخزن

- `index.html`: پوسته و ساختار صفحهٔ اصلی.
- `assets/css/main.css`: ظاهر و چیدمان کتابخانه.
- `assets/js/app.js`: بارگذاری registry، جست‌وجو، فیلتر و نمایشگر.
- `assets/images/`: تصاویر مشترک رابط.
- `data/projects.json`: فهرست مرکزی پروژه‌ها.
- `projects/`: محتوای واقعی پروژه‌های مستقل.
- `docs/`: مستندات انسانی پروژه.
- `AGENTS.md` و `skills/`: راهنمای کار عامل‌های هوش مصنوعی و توسعه‌دهندگان.

### اصول طراحی

- **سادگی:** از پیچیده‌کردن معماری بدون نیاز واقعی پرهیز شود.
- **استقلال پروژه‌ها:** هر پروژه تا جای ممکن منابع و فایل‌های خودش را نگه دارد.
- **مسیرهای قابل‌انتقال:** سایت ممکن است در یک زیردایرکتوری GitHub Pages میزبانی شود؛ بنابراین مسیرهای منابع باید با این موضوع سازگار باشند.
- **شفافیت:** رفتار واقعی برنامه و محدودیت‌های آن باید در مستندات منعکس شوند.
- **توسعهٔ تدریجی:** تغییرات باید کوچک، قابل بررسی و بدون شکستن پروژه‌های موجود باشند.

### دامنهٔ مجوز

مجوز MIT در ریشهٔ مخزن برای کد و مستنداتی است که متعلق به خود PazhuhLib هستند و تحت پوشش آن قرار می‌گیرند. این مجوز به‌صورت خودکار آثار مستقل، تصاویر، فونت‌ها، کتابخانه‌ها یا محتوای اشخاص ثالث در `projects/` را پوشش نمی‌دهد. برای هر مورد، مجوز یا اجازهٔ انتشار مربوط به خودش را بررسی کنید.

---

## English

### What is PazhuhLib?

**PazhuhLib** is a static library for collecting, organizing, and presenting interactive educational and research projects on the web. Each entry can be an independent project with its own entry page and assets.

The central idea is to keep projects in one browsable place instead of scattering them across unrelated folders and links.

### Goals

- Keep projects in independent, portable directories.
- Maintain one central registry for project metadata and categories.
- Run without a dedicated application backend.
- Make projects easy to discover, browse, and open.
- Keep the library itself lightweight and minimally dependent.

### Current features

- Static hosting through GitHub Pages.
- Metadata loaded from `data/projects.json`.
- Dynamically generated project cards and category filters.
- Search across titles, descriptions, and tags.
- An embedded project viewer using an `iframe`.
- Open a project in a new tab or request fullscreen.
- Responsive Persian, right-to-left interface.

### Technology and architecture

The library is built with plain HTML, CSS, and JavaScript. It currently requires no JavaScript framework, build pipeline, application server, or database.

Runtime flow:

1. The browser loads the homepage, `index.html`.
2. `assets/js/app.js` fetches `data/projects.json`.
3. The application creates project cards and category options from the registry.
4. Selecting a card resolves its `entry` path against the site's base URL.
5. The resolved URL is loaded into the iframe and used by the open-in-new-tab link.

### Repository map

- `index.html`: homepage structure.
- `assets/css/main.css`: library styling and layout.
- `assets/js/app.js`: registry loading, search, filtering, and viewer behavior.
- `assets/images/`: shared interface images.
- `data/projects.json`: central project registry.
- `projects/`: actual independent project content.
- `docs/`: human-facing documentation.
- `AGENTS.md` and `skills/`: guidance for AI agents and maintainers.

### Design principles

- **Keep it simple:** avoid architectural complexity without a demonstrated need.
- **Project independence:** each project should keep its own assets together.
- **Portable paths:** the site may be hosted below a path prefix on GitHub Pages.
- **Document actual behavior:** documentation should describe the implementation, not imagined features.
- **Incremental development:** keep changes reviewable and avoid breaking existing projects.

### License scope

The root MIT license applies to PazhuhLib's own code and documentation covered by it. It does not automatically relicense independent projects, images, fonts, libraries, or third-party content under `projects/`. Check the relevant license or permission for each item separately.
