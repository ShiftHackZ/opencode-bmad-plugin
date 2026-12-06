---
name: bmad-quick-dev
description: "Implements any user intent, requirement, story, bug fix or change request by producing clean working code artifacts that follow the project's existing architecture, patterns and conventions. Use when the user wants to build, fix, tweak, refactor, add or modify any code, component or feature."
---

# bmad-quick-dev · OpenCode edition

## Artifact storage

Use the **BMAD artifact storage** contract injected by the OpenCode BMAD plugin for this project. It names the selected backend, project root and exact artifact prefix. Call `bmad_storage` if the contract is missing or you need to refresh it. Read existing artifacts before editing, write complete Markdown, then read back and verify. Keep each artifact's logical name stable. Do not switch storage backends silently. The plugin is installed globally; project artifacts are scoped to the current repository. Source code changes remain in the repository. Bundled references may mention upstream project-local `_bmad` setup, config or scripts; use their methodology without requiring those files in the project. The selected storage contract overrides artifact paths in references.

## Workflow

This adapter changes artifact storage only. Follow the original step workflow in `reference/`; do not replace it with an immediate implement-and-report loop.

- Respect the current request's scope. “Inspect”, “explain”, or “prepare a spec” does not authorize implementation. An already approved specification resumes through its original state route; an explicit user waiver of a checkpoint for this task also persists. General permission to fix something is not approval of a newly drafted specification.
- Bind `{planning_artifacts}` and `{implementation_artifacts}` to the active artifact prefix, `{sprint_status}` to that prefix plus `sprint-status.yaml`, and resolve language/date from the current user/runtime. Do not run repository customization/setup scripts or create ambient AI memory files.
- Read **fully** `reference/step-01-clarify-and-route.md`, then load only the next step it names. Paths between step files resolve inside `reference/`. Preserve recognized spec states and original route conditions. The one-shot route is limited to its explicit, unambiguous, zero-blast-radius change; it still reaches review. A small-looking change alone is not a waiver.
- At the planning checkpoint, save/read back the draft and HALT for `[A] Approve` / `[E] Edit`. After approval, reread the saved artifact and honor external edits before marking `ready-for-dev`. Do not auto-approve a newly created draft or infer approval from invoking the skill.
- Review is mandatory as specified in `reference/step-04-review.md`: independent blind hunter, edge-case hunter, and acceptance auditor, without parent conversation context. If delegation is unavailable, store the three review prompts and report the original workflow's external-review requirement; a self-review does not satisfy it. Restrict any reversion to this task's own changes.
- A ready spec has explicit file/action tasks, dependency order, testable Given/When/Then acceptance, and no unresolved intent. Target one user-facing goal and 900–1600 tokens; the original split/keep checkpoints allow the user's override.
- Apply the BMAD artifact storage contract to **all** artifact operations in the references, including spec status transitions, deferred work, cached context and review prompts. Use the selected backend for existence checks, reads, writes and timestamps. Source code and user-provided input files remain filesystem operations.

**Primary artifact:** the verified `<prefix>spec-<slug>.md` selected by step 1, preserved across planning, implementation and review. Return the verified artifact path.

For QA, report each requested scenario against observed evidence; unit/build success does not establish device/UI behavior. After repeated unchanged native observations, reassess the target/focus preconditions before retrying. Where duplicate detection is part of the scenario, use a new owned fixture so a duplicate result is not mistaken for a fresh success.
