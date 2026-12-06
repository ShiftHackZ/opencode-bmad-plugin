---
name: bmad-prd
description: Create, update, or validate a PRD. Use when the user wants help producing, editing, or validating a PRD.
---

# bmad-prd · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read the existing PRD, product brief and relevant decisions from artifact storage; distinguish create, update and validate intent. Reuse a draft when resuming.
2. Capture the user's problem, target users, desired outcome and constraints. Follow their requested pace; a fast path uses explicit assumptions for non-blocking gaps. Ask only questions that change the requirements.
3. Draft scope, user journeys when useful, numbered functional requirements, measurable nonfunctional requirements, success measures, exclusions and open questions. Keep technical options in `prd-addendum.md` when they need separate depth.
4. Reconcile inputs, surface contradictions, and review against the task's stakes. Validate mode produces `reviews/prd-validation.md` without altering the PRD. Finalize only after resolving blockers; preserve draft status otherwise.

**Primary artifact:** `prd.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/assets/prd-template.md`; `reference/assets/prd-validation-checklist.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
