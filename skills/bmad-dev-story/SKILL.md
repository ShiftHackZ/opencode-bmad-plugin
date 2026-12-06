---
name: bmad-dev-story
description: 'Execute story implementation following a context filled story specification. Use when the user says "dev this story [story ID or artifact path]" or "implement the next story in the sprint plan"'
---

# bmad-dev-story · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read the selected story, relevant architecture/context and sprint status from artifact storage. Resolve the next eligible story only if no ID was supplied.
2. Implement its tasks in the source repository using existing conventions. Run focused tests against the acceptance criteria; investigate failures and record concrete evidence.
3. Update the same story document with completed tasks, changed code locations, test results and any remaining blockers. Preserve requirements and prior decisions.
4. Update `sprint-status.md` consistently. Mark done only when acceptance criteria and required checks pass; otherwise keep the accurate in-progress, review or blocked status.

**Primary artifact:** `stories/<story-id>.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/checklist.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
