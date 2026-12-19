import { spawn, execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { createServer } from "node:net";
import { once } from "node:events";
import path from "node:path";
import assert from "node:assert/strict";
import { OpenCode } from "@opencode/client";
import { Bmad } from "../src/rpc.ts";

await mkdir(".test-data", { recursive: true });
const profile = await mkdtemp(path.resolve(".test-data/opencode-"));
const workspace = path.join(profile, "project");
await mkdir(workspace);
execFileSync("git", ["init", "-q", workspace]);
const config = path.join(profile, "config/opencode");
await mkdir(config, { recursive: true });
const withTencent = process.env.BMAD_QA_TENCENT === "1";
const plugins = [process.cwd()];
if (withTencent) plugins.push(path.resolve("../opencode-tencentdb-plugin"));
await writeFile(
  path.join(config, "opencode.json"),
  JSON.stringify({ plugins }),
);
const probe = createServer();
probe.listen(0, "127.0.0.1");
await once(probe, "listening");
const port = probe.address().port;
await new Promise((resolve) => probe.close(resolve));
const password = randomBytes(32).toString("hex");
const env = {
  PATH: process.env.PATH,
  TMPDIR: process.env.TMPDIR ?? "/tmp",
  HOME: profile,
  XDG_CONFIG_HOME: path.join(profile, "config"),
  XDG_DATA_HOME: path.join(profile, "data"),
  XDG_CACHE_HOME: path.join(profile, "cache"),
  XDG_STATE_HOME: path.join(profile, "state"),
  OPENCODE_DISABLE_PROJECT_CONFIG: "1",
  OPENCODE_DISABLE_CLAUDE_CODE: "1",
  OPENCODE_SERVER_PASSWORD: password,
  OPENCODE_SERVER_USERNAME: "opencode",
};
const logs = [];
const child = spawn(
  process.env.OPENCODE_BIN || "opencode",
  ["serve", "--hostname", "127.0.0.1", "--port", String(port)],
  {
    cwd: workspace,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  },
);
child.stdout.on("data", (chunk) => logs.push(chunk.toString()));
child.stderr.on("data", (chunk) => logs.push(chunk.toString()));
const client = OpenCode.make({
  baseUrl: `http://127.0.0.1:${port}`,
  headers: {
    Authorization: `Basic ${Buffer.from(`opencode:${password}`).toString("base64")}`,
  },
});

try {
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null)
      throw new Error(`OpenCode exited: ${logs.join("").slice(-3000)}`);
    try {
      await client.server.info({ signal: AbortSignal.timeout(500) });
      break;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  const location = { directory: workspace };
  let installed;
  for (let i = 0; i < 120; i++) {
    const plugins = await client.plugin.list({ location });
    installed = plugins.data.find(
      (plugin) => plugin.id === "opencode-bmad-plugin",
    );
    if (installed) break;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.equal(installed?.state.status, "active", JSON.stringify(installed));
  const skills = await client.skill.list({ location });
  const bmad = skills.data.filter((skill) => skill.name.startsWith("bmad-"));
  assert.equal(bmad.length, 12);
  assert(bmad.some((skill) => skill.name === "bmad-prd"));
  const second = path.join(profile, "other-project");
  await mkdir(second);
  execFileSync("git", ["init", "-q", second]);
  const otherLocation = { directory: second };
  let otherSkills;
  for (let i = 0; i < 120; i++) {
    otherSkills = await client.skill.list({ location: otherLocation });
    if (otherSkills.data.some((skill) => skill.name === "bmad-prd")) break;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.equal(
    otherSkills.data.filter((skill) => skill.name.startsWith("bmad-")).length,
    12,
  );
  const status = await client.rpc(Bmad).status({}, { location });
  assert.equal(status.storage, "repository");
  assert.equal(status.skills, 12);
  if (withTencent) {
    let available = status.tencentdbAvailable;
    for (let i = 0; i < 120 && !available; i++) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      available = (await client.rpc(Bmad).status({}, { location }))
        .tencentdbAvailable;
    }
    assert(available, "TencentDB plugin never became available");
    assert.equal(
      (
        await client
          .rpc(Bmad)
          .setStorage({ storage: "tencentdb" }, { location })
      ).storage,
      "tencentdb",
    );
    assert.equal(
      (await client.rpc(Bmad).status({}, { location })).storage,
      "tencentdb",
    );
    assert.equal(
      (await client.rpc(Bmad).status({}, { location: otherLocation })).storage,
      "tencentdb",
    );
  } else {
    assert.equal(status.tencentdbAvailable, false);
    await assert.rejects(() =>
      client.rpc(Bmad).setStorage({ storage: "tencentdb" }, { location }),
    );
    assert.equal(
      (await client.rpc(Bmad).status({}, { location })).storage,
      "repository",
    );
  }
  const gui = await client.plugin.gui({ id: "opencode-bmad-plugin", location });
  assert.equal(gui.data.directory, path.resolve("gui"));
  assert.equal(gui.data.manifest, path.resolve("gui/plugin.toml"));
  assert.match(
    await readFile(gui.data.manifest, "utf8"),
    /^entry = "init\.ts"$/m,
  );
  assert.match(await readFile("gui/init.ts", "utf8"), /plugin\.defineWindow/);
  console.log(
    "REAL_OPENCODE_BMAD_PASS",
    JSON.stringify({
      projects: 2,
      skills: bmad.length,
      storage: withTencent ? "tencentdb" : status.storage,
    }),
  );
} finally {
  child.kill("SIGTERM");
  await Promise.race([
    once(child, "exit"),
    new Promise((resolve) => setTimeout(resolve, 10000)),
  ]);
  if (child.exitCode === null && child.signalCode === null)
    child.kill("SIGKILL");
}
