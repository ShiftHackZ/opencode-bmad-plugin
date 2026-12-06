import {
  Command,
  Plugin,
  SettingsPage,
  usePlugin,
  type Context,
} from "@opencode/plugin/gui";
import { createResource, createSignal, Show } from "solid-js";
import { Bmad, type StorageMode } from "./rpc.js";

async function loadStatus(ctx: Context) {
  return ctx.client.rpc(Bmad).status({});
}

const statusCache = new WeakMap<
  Context,
  Awaited<ReturnType<typeof loadStatus>>
>();

function Settings() {
  const ctx = usePlugin();
  const ui = ctx.ui;
  const [status, { mutate, refetch }] = createResource(
    async () => {
      const result = await loadStatus(ctx);
      statusCache.set(ctx, result);
      return result;
    },
    { initialValue: statusCache.get(ctx) },
  );
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");

  async function choose(storage: StorageMode) {
    setBusy(true);
    setError("");
    try {
      const result = await ctx.client.rpc(Bmad).setStorage({ storage });
      statusCache.set(ctx, result);
      mutate(result);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusy(false);
    }
  }

  return (
    <ui.SettingsLayout
      title="BMAD Method"
      description="Global BMAD skills for every OpenCode project. Choose where project artifacts are stored."
      actions={<ui.Button onClick={() => void refetch()}>Refresh</ui.Button>}
    >
      <Show when={status.error || error()}>
        <p role="alert">
          {error() ||
            (status.error instanceof Error
              ? status.error.message
              : "Could not load BMAD settings.")}
        </p>
      </Show>
      <Show when={status()}>
        {(data) => (
          <ui.SettingsSection
            title="Artifact storage"
            footer={`${data().skills} global skills available`}
          >
            <ui.SettingsRow
              title="Repository Markdown"
              description="Default. Save BMAD artifacts in _bmad-output/ in each repository."
            >
              <ui.Button
                variant={
                  data().storage === "repository" ? "contrast" : undefined
                }
                disabled={busy() || data().storage === "repository"}
                onClick={() => void choose("repository")}
              >
                {data().storage === "repository"
                  ? "Selected"
                  : "Use repository"}
              </ui.Button>
            </ui.SettingsRow>
            <ui.SettingsRow
              title="TencentDB"
              description={
                data().tencentdbAvailable
                  ? "Save artifacts in this project's TencentDB document scope."
                  : "Install and activate opencode-tencentdb-plugin to enable this option."
              }
            >
              <ui.Button
                variant={
                  data().storage === "tencentdb" ? "contrast" : undefined
                }
                disabled={
                  busy() ||
                  !data().tencentdbAvailable ||
                  data().storage === "tencentdb"
                }
                onClick={() => void choose("tencentdb")}
              >
                {data().storage === "tencentdb" ? "Selected" : "Use TencentDB"}
              </ui.Button>
            </ui.SettingsRow>
          </ui.SettingsSection>
        )}
      </Show>
    </ui.SettingsLayout>
  );
}

export default Plugin.define({
  setup(ctx) {
    ctx.add(SettingsPage, {
      id: "bmad",
      title: "BMAD Method",
      icon: "file-tree",
      render: () => <Settings />,
    });
    ctx.add(Command, {
      id: "settings",
      title: "Open BMAD Settings",
      run: () => ctx.layout.settings("bmad"),
    });
  },
});
