---
name: bmad-help
description: "Analyzes current state and user query to answer BMad questions or recommend the next skill(s) to use. Use when user asks for help, bmad help, what to do next, or what to start with in BMad."
---

# bmad-help · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read the artifact catalog for this project and the user's question. Identify the current work and missing prerequisite documents.
2. Route to the smallest appropriate installed skill: brief → `bmad-product-brief`; requirements → `bmad-prd`; design → `bmad-create-architecture`; decomposition → `bmad-create-epics-and-stories`; sprint → `bmad-sprint-planning`; detailed story → `bmad-create-story`; implementation → `bmad-dev-story` or `bmad-quick-dev`; review → `bmad-code-review`; brownfield docs → `bmad-document-project`; guidance → `bmad-generate-project-context`.
3. Explain the recommendation with the relevant existing artifact paths. Answer help questions directly; do not launch another workflow without the user's request.
4. Update `method-index.md` only when project stage, artifact links or an agreed next action changed.

**Primary artifact:** `method-index.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.
