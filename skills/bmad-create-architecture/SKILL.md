---
name: bmad-create-architecture
description: 'Create architecture solution design decisions for AI agent consistency. Use when the user says "lets create architecture" or "create technical architecture" or "create a solution design"'
---

# bmad-create-architecture · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read the PRD, project context and existing architecture from artifact storage. Inspect relevant code and dependency manifests to establish actual constraints.
2. Decide the system boundaries, data ownership, interfaces, security, deployment, failure handling and observability needed by those requirements. Reuse the existing stack where it fits.
3. Record alternatives, selected choices and reasons. Define concrete code placement, naming and integration conventions that multiple agents can follow.
4. Check requirement coverage and contradictions, distinguish unresolved choices from decisions, and record validation evidence.

**Primary artifact:** `architecture.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/architecture-decision-template.md`; `reference/steps/step-07-validation.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
