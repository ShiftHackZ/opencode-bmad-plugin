---
name: bmad-create-epics-and-stories
description: 'Break requirements into epics and user stories. Use when the user says "create the epics and stories list"'
---

# bmad-create-epics-and-stories · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read the current PRD, architecture and any UX requirements from artifact storage. Identify stable requirement IDs and implementation constraints.
2. Group work into user-valued epics with explicit dependencies. Split each epic into independently testable stories sized for one implementation run.
3. Give every story a stable ID, goal, acceptance criteria in observable terms, prerequisites and relevant requirement links. Preserve existing IDs and completion state during updates.
4. Validate requirement coverage, sequencing and testability. Link to detailed `stories/<story-id>.md` documents when they exist.

**Primary artifact:** `epics-and-stories.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/templates/epics-template.md`; `reference/steps/step-04-final-validation.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
