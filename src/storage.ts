import path from "node:path";
import type { StorageMode } from "./rpc.js";

export const settingsKey = "bmad/v1/storage";
export const tencentID = "opencode-tencentdb-plugin";

export function artifactContract(
  storage: StorageMode,
  project: string,
  hasTencentDB: boolean,
) {
  if (storage === "tencentdb") {
    if (!hasTencentDB)
      throw new Error(
        "TencentDB artifact storage is selected, but the TencentDB plugin is not active for this project. Enable it or choose repository storage in BMAD settings.",
      );
    return `BMAD artifact storage: TencentDB. Project root: ${project}. Call tdai_context with the task as query and this absolute root as workspace. Use its exact bmad_prefix as <prefix>. List with tdai_scenario_list(path_prefix: <prefix>), read with tdai_scenario_read(path: <prefix><name>), and write full Markdown with tdai_scenario_write(path: <prefix><name>, content, summary). Read back each write. When presenting an artifact, use a Markdown link such as [Open the report](bmad/<scope>/<name>.md) with its exact verified path as the relative target. Percent-encode spaces and other URL special characters in each path segment. Never derive a prefix from a project name. Never write BMAD artifacts to repository files while this mode is selected.`;
  }
  const folder = path.join(project, "_bmad-output");
  return `BMAD artifact storage: repository Markdown. Project root: ${project}. Artifact prefix: ${folder}/. Read existing Markdown in that folder before writing. Write complete artifacts under this folder with stable logical names such as prd.md, architecture.md, epics-and-stories.md, sprint-status.md, stories/<id>.md and reviews/<id>.md. Read back each write. Use normal OpenCode file tools. Do not write BMAD artifacts to TencentDB while this mode is selected.`;
}
