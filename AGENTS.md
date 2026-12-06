# Repository instructions for AI agents

These instructions apply to the entire PazhuhLib repository.

## Read first

Before making changes, read the relevant documentation:

- `docs/INTRODUCTION.md` — project purpose, architecture, and design principles.
- `docs/PROJECTS.md` — project registry schema, project layout, runtime behavior, and testing checklist.
- `skills/pazhuhlib-maintainer/SKILL.md` — focused workflow for common maintenance tasks.

## Project boundaries

- PazhuhLib is currently a static website built with plain HTML, CSS, and JavaScript.
- Do not introduce a framework, package manager, build system, backend, or database unless the user explicitly requests and approves that architectural change.
- Preserve GitHub Pages compatibility, including deployment below a repository path prefix.
- Keep project payloads under `projects/<project-id>/`; keep the library loader and shared UI under `assets/`.
- Keep the central registry at `data/projects.json`. Do not migrate it to TOML/YAML or another format unless explicitly requested.
- Keep documentation accurate to the implementation. Do not describe planned behavior as an existing feature.

## Registry rules

- The registry is JSON with a top-level `version` and `projects` array.
- Each project should have a unique, stable `id`.
- The `entry` field must point to an existing HTML entry page relative to the site root, e.g. `projects/example/index.html`.
- Preserve existing project entries when adding or editing another entry.
- Validate JSON syntax after edits. Do not add trailing commas.
- Do not silently rename project IDs, directories, or entry paths; these are linked by the registry.

## Paths and hosting

- The site is a GitHub Pages project site. Do not assume it is hosted at the domain root.
- The loader resolves registry and project entry paths against `document.baseURI`.
- Prefer project-relative asset paths inside project HTML (e.g. `assets/image.svg`); avoid root-absolute paths beginning with `/` unless there is a specific verified reason.
- Preserve case-sensitive path correctness.

## Runtime and security

- The current project viewer uses an iframe without a `sandbox` attribute. Treat submitted projects as trusted repository content.
- Do not claim that iframe content is sandboxed or isolated.
- Do not add iframe sandbox restrictions or change permissions without examining compatibility with existing project APIs and getting user approval for a material behavior change.
- Do not add third-party dependencies or remote scripts without a clear need; document network requirements.

## Change discipline

- Inspect the current implementation before changing behavior.
- Prefer small, focused changes that preserve the existing visual language and accessibility.
- Do not rewrite or reformat unrelated files.
- Do not overwrite project content or remove assets without explicit authorization.
- When adding a project, verify the entry file and its local dependencies before registering it.
- When changing loader behavior, update `docs/PROJECTS.md` if its documented behavior changes.
- Keep Persian and English documentation aligned when editing shared concepts.
- Never invent test results. If browser testing is unavailable, state what was and was not verified.

## Validation

For documentation-only changes, check links and code examples for consistency.

For registry changes, parse `data/projects.json` as JSON and verify every `entry` path exists in the repository.

For application changes, at minimum inspect the affected HTML/CSS/JS and run available static checks. Test the deployed GitHub Pages URL when browser access is available.

## Communication

Summarize changed files, behavior changes, and validation performed. Call out assumptions or unverified behavior. Ask before making broad architectural changes.
