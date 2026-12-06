---
name: bmad-create-story
description: 'Creates a dedicated story document with all the context the agent will need to implement it later. Use when the user says "create the next story" or "create story [story identifier]"'
---

# bmad-create-story · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read `epics-and-stories.md`, `sprint-status.md`, and the requested story if present. Use the user's story ID or the next eligible backlog story; preserve its ID.
2. Retrieve only relevant PRD and architecture sections, previous story lessons, and inspect affected source code. Resolve prerequisites before marking ready for development.
3. Create a self-contained story with goal, acceptance criteria, implementation tasks, exact code locations, constraints, test expectations, dependencies and source artifact paths.
4. Check completeness using the checklist. Save the story with `ready-for-dev` or a truthful blocked/draft status, then update its entry in `sprint-status.md` after reading the latest version.

**Primary artifact:** `stories/<story-id>.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/template.md`; `reference/checklist.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
