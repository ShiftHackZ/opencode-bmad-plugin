import { Rpc } from "@opencode/plugin/rpc";
import { z } from "zod";

export const pluginID = "opencode-bmad-plugin";
export const storageMode = z.enum(["repository", "tencentdb"]);
export type StorageMode = z.infer<typeof storageMode>;

const empty = z.strictObject({});
const status = z.strictObject({
  storage: storageMode,
  tencentdbAvailable: z.boolean(),
  project: z.string(),
  skills: z.number().int(),
});

export const Bmad = Rpc.define({
  id: pluginID,
  methods: {
    status: { input: empty, output: status },
    setStorage: {
      input: z.strictObject({ storage: storageMode }),
      output: status,
      errors: { bmad_error: empty },
    },
  },
  events: {},
});
