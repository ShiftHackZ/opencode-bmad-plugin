---
name: bmad-sprint-planning
description: 'Generate sprint status tracking from epics. Use when the user says "run sprint planning" or "generate sprint plan"'
---

# bmad-sprint-planning · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read `epics-and-stories.md`, existing sprint status and relevant story documents from artifact storage. Preserve stable story IDs and verified progress.
2. Order work by dependencies and user priorities. Track each epic/story with an explicit state such as backlog, ready-for-dev, in-progress, review, done or blocked, and a artifact path.
3. Record blockers, next action and owner where known. Do not reset done work or fabricate estimates/completion evidence.
4. Save readable Markdown with a status table or fenced YAML. Verify all planned stories exist in the epic list and prerequisites precede dependants.

**Primary artifact:** `sprint-status.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/checklist.md`; `reference/sprint-status-template.yaml`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
