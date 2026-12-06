---
name: bmad-code-review
description: 'Review code changes adversarially using parallel review layers (Blind Hunter, Edge Case Hunter, Acceptance Auditor) with structured triage into actionable categories. Use when the user says "run code review" or "review this code"'
---

# bmad-code-review · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Establish the diff or files under review and retrieve their requirements, architecture and relevant prior decisions. Reuse the requested review/change ID.
2. Inspect correctness, edge cases and acceptance coverage. Use independent blind, edge-case and acceptance reviewers when useful; give each the scoped artifact paths and storage protocol.
3. Triage findings against actual code evidence: include file/line, failure scenario, impact and a concrete remedy. Separate verified bugs, uncertainty and deferred risks; omit speculative noise.
4. Save the full review and report the actionable findings. Do not mark a requirement verified without evidence; apply fixes only when requested or already authorized.

**Primary artifact:** `reviews/<review-id>.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/steps/step-02-review.md`; `reference/steps/step-03-triage.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
