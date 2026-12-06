---
name: bmad-document-project
description: 'Document brownfield projects for AI context. Use when the user says "document this project" or "generate project docs"'
---

# bmad-document-project · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read existing documentation artifacts before scanning the repository. Identify the parts changed or missing; reuse validated descriptions.
2. Inspect entry points, modules, dependencies, public contracts, data flows, build/run/test commands and deployment configuration. Record evidence paths without copying secrets.
3. Write a navigable project overview with architecture, responsibilities, workflows, integration boundaries and verified operational commands. Split large sections into linked artifacts only when needed.
4. Validate statements against the source and mark uncertain or unverified details. Keep generated project documentation in the selected artifact storage.

**Primary artifact:** `project-documentation.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/templates/project-overview-template.md`; `reference/checklist.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
