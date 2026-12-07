# Portfolio Website Development Guide

## Project roots and verified setup

- The Git repository root is `Tina-Loman-Git/` (the directory containing this file).
- The Eleventy project root is `Tina-Loman/`.
- Eleventy reads `Tina-Loman/src`, includes templates from `Tina-Loman/src/_includes`, writes generated output to `Tina-Loman/_site`, and copies `src/assets` and stylesheets as passthrough assets. Build and serve commands should run from `Tina-Loman/`.
- The installed Eleventy version was verified as 3.1.2.
- `Tina-Loman/package.json` currently has no `dev` or `build` script. The working development command is `npx --no-install @11ty/eleventy --serve`, run from `Tina-Loman/`.
- Verify installed dependencies, package manifests, and actual configuration before making claims about the technology stack. Preserve the current working environment; do not upgrade Eleventy or install/remove dependencies without explicit approval.
- The package manifest has an unusually large dependency list (147 regular dependencies and 1 development dependency at the time this guide was written). Consider a dependency audit in a separately approved phase.

## Architecture and quality

- Preserve the existing Eleventy and Nunjucks architecture, Bootstrap-style layout conventions, and custom CSS organization. Do not change the technology stack.
- Maintain the established visual design, content hierarchy, responsive behavior, and accessibility. Check meaningful image alt text, semantic structure, keyboard operation, and visible focus when changing interfaces.
- Keep source files under `Tina-Loman/src` distinct from generated output under `Tina-Loman/_site`. Never manually edit generated `_site` files; change source and regenerate only when authorized.
- Verify routes, asset paths, template references, and relevant CSS/JavaScript hooks whenever a file or identifier is renamed.
- Preserve existing public URLs unless the user explicitly authorizes a URL change.

## Scope, confidentiality, and workspace safety

- Modify only the case study or files within the scope the user authorized. Do not modify unrelated case studies.
- Do not access or modify the separate Team Up project.
- Do not expose credentials, passwords, confidential information, or internal project materials. Treat anonymization and password protection as insufficient proof of publication permission; flag uncertain material for manual review.
- Preserve pre-existing uncommitted changes and untracked files. Inspect Git status before and after work, and do not overwrite, remove, or incorporate unrelated workspace changes.
- Do not delete files, install dependencies, modify Git history, commit, push, or deploy without explicit approval. Do not edit package manifests or lockfiles unless explicitly authorized.

## Workflow and communication

- Work in phases. Complete only the currently approved phase and wait for user approval before proceeding to the next phase.
- Explain significant technical decisions, assumptions, risks, and verification results in clear terms so the user can learn from the development process.
- Do not run tests or builds unless the user asks for verification or the approved phase explicitly includes it.
- Before proposing or making changes, inspect the relevant source, configuration, dependencies, and repository state rather than relying on assumptions.

## Future development-script suggestion

If a future approved phase chooses to add convenience scripts, the proposed commands are `"dev": "eleventy --serve"` and `"build": "eleventy"` in `Tina-Loman/package.json`. This is a suggestion only; no package file or lockfile was changed as part of establishing this guide.
