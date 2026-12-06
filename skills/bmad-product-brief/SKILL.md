---
name: bmad-product-brief
description: Create, update, or validate a product brief. Use when the user wants help producing, editing, or validating a brief.
---

# bmad-product-brief · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read any prior brief and project decisions. Establish the problem, who has it, current alternatives and the user's proposed value.
2. Capture the product vision, primary audience, differentiators, success measures, MVP scope, exclusions and assumptions. Scale depth to the project; avoid prematurely specifying architecture.
3. Review the brief with the user, distinguish their decisions from your inferences, and record remaining questions. Mark it final only when ready to guide a PRD.

**Primary artifact:** `product-brief.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/assets/brief-template.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
