---
name: pazhuhlib-maintainer
description: Maintain the PazhuhLib static project library. Use when adding, reviewing, documenting, or troubleshooting projects, the JSON registry, project paths, the iframe viewer, or the GitHub Pages site.
---

# PazhuhLib Maintainer Skill

Use this skill when working on this repository or helping a contributor prepare a project for it.

## Required context

Read `AGENTS.md` first. For project-specific work, also read `docs/PROJECTS.md`. For architectural or product changes, read `docs/INTRODUCTION.md`.

## Repository model

- Static GitHub Pages site; no application backend.
- Plain HTML, CSS, and JavaScript.
- Central registry: `data/projects.json`.
- Shared library UI: `index.html` and `assets/`.
- Independent project payloads: `projects/<id>/`.
- The current loader is `assets/js/app.js`.

Do not change these architectural choices unless the user explicitly asks.

## Workflow: add a project

1. Inspect the supplied project files and identify the intended HTML entry page.
2. Review the project tree and identify all local assets, external dependencies, network requirements, and browser APIs.
3. Check that the project can be hosted below the GitHub Pages repository prefix. Look for root-absolute paths such as `/assets/file`, hard-coded domain-root URLs, and assumptions about the current working directory.
4. Prefer a self-contained directory under `projects/<unique-id>/`. Preserve the author's internal structure when practical.
5. Choose a stable, unique registry `id`. Avoid spaces; use lowercase kebab-case.
6. Add one object to the existing `projects` array in `data/projects.json`. Do not replace the array or remove other entries.
7. Set `entry` to the actual HTML entry path relative to the website root, for example `projects/<id>/index.html`.
8. Validate JSON syntax and verify that the entry path and referenced local files exist.
9. Test over HTTP and inside the library iframe when possible. A local `file://` test is insufficient for features such as ES modules and fetch.
10. Update `docs/PROJECTS.md` only if the registry contract or supported workflow changes.

## Registry object

The current fields are:

- `id`: unique stable identifier.
- `title`: visible project title.
- `description`: short summary.
- `category`: category key used by the filter.
- `categoryLabel`: visible category name.
- `entry`: site-root-relative path to the project's HTML entry page.
- `icon`: optional text/emoji icon.
- `tags`: optional array of searchable/displayed strings.

The registry remains JSON. Keep valid JSON syntax: double-quoted keys and strings, commas between array objects, and no trailing comma.

## Workflow: troubleshoot a project

Check these in order:

1. Does the registry load successfully?
2. Is `data.projects` an array?
3. Is the project object present and valid?
4. Does `entry` point to an existing file with exact case?
5. Does the entry URL include the GitHub Pages repository prefix?
6. Do CSS, JS, images, fonts, and other assets resolve relative to the project page?
7. Are external scripts, fonts, APIs, or CDN resources blocked or unavailable?
8. Does the project depend on a browser permission or secure context?
9. Does the project behave differently inside an iframe than in a top-level tab?

Use browser developer tools when available. Distinguish a registry-loading error from an error inside the project itself.

## Workflow: change the library

- Inspect `assets/js/app.js`, `index.html`, and `assets/css/main.css` before editing.
- Preserve the no-build, static-hosting model.
- Preserve the Persian RTL layout and responsive behavior unless the requested change intentionally affects them.
- Use DOM APIs and safe text insertion; do not inject registry strings as raw HTML.
- Keep accessibility in mind: labels, button semantics, iframe title, keyboard operation, and reduced-motion preferences.
- Update the project guide when user-visible runtime behavior or the registry contract changes.

## Trust and licensing

The current iframe has no `sandbox` attribute. This is a compatibility choice for trusted project content, not isolation. Do not describe it as sandboxed. Do not enable untrusted submissions without a deliberate security review.

Check whether the user has permission to publish submitted project content and assets. The repository's root MIT license does not automatically apply to independent projects or third-party assets under `projects/`.

## Completion report

When finished, report:

- Which files were added or changed.
- Which project/registry behavior changed, if any.
- Which validation steps were actually performed.
- Any external dependencies, publication-rights questions, or tests that remain unresolved.

Never claim that a project was tested in a browser or deployed unless that was actually verified.
