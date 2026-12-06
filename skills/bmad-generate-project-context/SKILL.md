---
name: bmad-generate-project-context
description: 'Create project-context.md with AI rules. Use when the user says "generate project context" or "create project context"'
---

# bmad-generate-project-context · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

1. Read existing project guidance from artifact storage and inspect the code/configuration that establishes conventions. Retrieve relevant reusable rules.
2. Produce concise, actionable guidance for future agents: stack, code boundaries, style, important invariants, tests, commands and mistakes to avoid. Include only verified rules that affect decisions.
3. Deduplicate with existing guidance and remove superseded rules in place. Separate mandatory project constraints from preferences and provide evidence paths.
4. Save and verify `project-context.md` in the selected artifact storage. Do not modify AGENTS.md or CLAUDE.md as a side effect.

**Primary artifact:** `project-context.md`. Use a stable descriptive `<story-id>`, `<review-id>` or `<change-id>` where shown, and return its full verified artifact path.

## Optional method references

Read only the template or checklist needed for the current step, relative to this skill directory: `reference/project-context-template.md`. The references preserve upstream methodology; their filesystem writes, activation scripts and local artifact discovery are replaced by the BMAD artifact storage contract above. Do not load the entire upstream workflow or unrelated artifacts.
