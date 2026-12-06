# PazhuhLib

**A lightweight library for interactive educational and research projects.**  
**کتابخانه‌ای سبک برای نگهداری و نمایش پژوهش‌های تعاملی تحت وب.**

[Live website](https://emad1234-msoudi.github.io/Pazhuhlib.github.io/) · [GitHub repository](https://github.com/emad1234-msoudi/Pazhuhlib.github.io)

## Documentation

- **[Introduction](docs/INTRODUCTION.md)** — purpose, goals, features, architecture, and repository overview.
- **[Projects guide](docs/PROJECTS.md)** — how to add projects, registry fields, path rules, runtime behavior, and validation checklist.
- **[AI agent instructions](AGENTS.md)** — repository-wide rules for AI coding agents and contributors.
- **[Maintainer skill](skills/pazhuhlib-maintainer/SKILL.md)** — focused workflow for adding, reviewing, and troubleshooting projects.

## Quick start

1. Create a directory under `projects/<project-id>/`.
2. Put the project's HTML entry page and required assets there.
3. Add a matching object to the `projects` array in `data/projects.json`.
4. Set `entry` to the entry page path, such as `projects/<project-id>/index.html`.
5. Commit and push to `main`; GitHub Pages publishes the updated site.

Read the [Projects guide](docs/PROJECTS.md) for the complete instructions and JSON schema.

## Repository layout

```text
.
├── AGENTS.md
├── README.md
├── LICENSE
├── index.html
├── assets/
│   ├── css/
│   ├── images/
│   └── js/
├── data/
│   └── projects.json
├── docs/
│   ├── INTRODUCTION.md
│   └── PROJECTS.md
├── projects/
│   └── <project-id>/
└── skills/
    └── pazhuhlib-maintainer/
        └── SKILL.md
```

## License

The root [MIT License](LICENSE) applies to PazhuhLib's own code and documentation covered by it. It does not automatically relicense independent projects, images, fonts, libraries, or third-party content placed under `projects/`. Check the relevant license or permission for each project and asset separately.
