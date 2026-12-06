import path from "node:path";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Plugin, Skill } from "@opencode/plugin";
import { Schema } from "effect";
import { z } from "zod";
import { Bmad, pluginID, storageMode, type StorageMode } from "./rpc.js";
import { artifactContract, settingsKey, tencentID } from "./storage.js";

const skillsRoot = fileURLToPath(new URL("../skills/", import.meta.url));
const result = <T>(output: T) => ({ content: JSON.stringify(output), output });

export default Plugin.define({
  id: pluginID,
  async setup(ctx) {
    const names = (await readdir(skillsRoot, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory() && entry.name.startsWith("bmad-"))
      .map((entry) => entry.name)
      .sort();
    const skills = await Promise.all(
      names.map(async (name) => {
        const file = path.join(skillsRoot, name, "SKILL.md");
        const source = await readFile(file, "utf8");
        const match = source.match(
          /^---\r?\n[\s\S]*?^description:\s*(.+)\r?\n[\s\S]*?^---\r?\n/m,
        );
        if (!match) throw new Error(`Invalid BMAD skill: ${file}`);
        const description = match[1].trim().replace(/^['"]|['"]$/g, "");
        return Schema.decodeUnknownSync(Skill.Info)({
          id: name,
          name,
          description,
          autoinvoke: false,
          path: file,
          content: source,
        });
      }),
    );

    async function selected(): Promise<StorageMode> {
      const value = await ctx.storage.get(settingsKey);
      return storageMode.parse(value ?? "repository");
    }

    async function hasTencentDB() {
      const plugins = await ctx.plugin.list();
      return plugins.data.some(
        (plugin) => plugin.id === tencentID && plugin.state.status === "active",
      );
    }

    async function status() {
      return {
        storage: await selected(),
        tencentdbAvailable: await hasTencentDB(),
        project: ctx.location.project.canonical,
        skills: skills.length,
      };
    }

    await ctx.skill.transform((editor) => {
      for (const skill of skills) if (!editor.get(skill.id)) editor.add(skill);
    });

    await ctx.session.hook("context", async (event) => {
      const mode = await selected();
      const available = await hasTencentDB();
      const contract =
        mode === "tencentdb" && !available
          ? "TencentDB storage is selected but the TencentDB plugin is unavailable. BMAD artifact writes must wait until the plugin is active or repository storage is selected in BMAD settings."
          : artifactContract(mode, ctx.location.project.canonical, available);
      event.system.push({
        type: "text",
        text: `OpenCode BMAD plugin. The globally registered BMAD skills use this current storage contract when invoked. ${contract}`,
      });
    });

    await ctx.tool.transform((editor) => {
      editor.add({
        name: "bmad_storage",
        description:
          "Read the current project's BMAD artifact storage contract and availability.",
        input: z.strictObject({}),
        output: z.strictObject({ storage: storageMode, contract: z.string() }),
        async execute() {
          const mode = await selected();
          return result({
            storage: mode,
            contract: artifactContract(
              mode,
              ctx.location.project.canonical,
              await hasTencentDB(),
            ),
          });
        },
      });
    });

    await ctx.rpc.register(Bmad, {
      status: async () => status(),
      async setStorage({ storage }, rpc) {
        if (storage === "tencentdb" && !(await hasTencentDB())) {
          return rpc.error(
            "bmad_error",
            "TencentDB plugin is not active for this project.",
            {},
          );
        }
        await ctx.storage.set(settingsKey, storage);
        return status();
      },
    });
  },
});
