import plugin from "@opencode/plugin";
import ui from "@opencode/ui";

interface Status {
  storage: "repository" | "tencentdb";
  tencentdbAvailable: boolean;
  skills: number;
}

export default plugin.defineWindow((ctx) => {
  const app = ctx.GetService("App");
  const server = ctx.GetService("Server");
  const changed = ctx.CreateSignal();
  let status: Status | undefined;
  let isBusy = false;
  let error = "";

  async function load(storage?: Status["storage"]) {
    if (isBusy) return;
    isBusy = true;
    error = "";
    changed.Fire();
    try {
      const result = await server.RpcAsync<{
        output?: Status;
        message?: string;
      }>(
        ctx.id,
        storage ? "setStorage" : "status",
        storage ? { storage } : {},
        { server: "local" },
      );
      if (!result.ok || !result.json?.output) {
        error =
          result.json?.message ||
          result.error ||
          "Could not load BMAD settings.";
      } else {
        status = result.json.output;
      }
    } catch (cause) {
      error = String(cause);
    } finally {
      isBusy = false;
      changed.Fire();
    }
  }

  function choice(
    storage: Status["storage"],
    title: string,
    description: string,
  ) {
    const isSelected = status?.storage === storage;
    return ui.settingsRow(
      { id: storage, title, description },
      ui.button({
        text: isSelected
          ? "Selected"
          : storage === "repository"
            ? "Use repository"
            : "Use TencentDB",
        variant: isSelected ? "contrast" : "neutral",
        disabled:
          isBusy ||
          isSelected ||
          (storage === "tencentdb" && !status?.tencentdbAvailable),
        onPress: () => load(storage),
      }),
    );
  }

  function refresh() {
    return load();
  }

  let isSettingsOpen = false;
  app.RouteChanged.Connect(({ settingsPage }) => {
    if (!isSettingsOpen || settingsPage === `${ctx.id}.bmad`) return;
    isSettingsOpen = false;
    changed.Fire();
  });
  server.Connected.Connect((isConnected) => {
    if (isConnected && isSettingsOpen) task.spawn(refresh);
  });

  ctx.AddSettingsPage({
    id: "bmad",
    title: "BMAD Method",
    description:
      "Global BMAD skills for every OpenCode project. Choose where project artifacts are stored.",
    icon: "file-tree",
    renderActions: (view) =>
      view.Memo("refresh", changed.Version(), () =>
        ui.button({ text: "Refresh", disabled: isBusy, onPress: refresh }),
      ),
    render: (view) => {
      if (!isSettingsOpen) {
        isSettingsOpen = true;
        task.defer(() => {
          if (isSettingsOpen) return refresh();
        });
      }
      return view.Memo("storage", changed.Version(), () =>
        ui.col({ w: "full", gap: 10 }, [
          error &&
            ui.text(error, {
              role: "alert",
              color: "status-danger",
              wrap: true,
            }),
          !status &&
            !error &&
            ui.text("Loading BMAD settings…", { role: "status" }),
          status &&
            ui.settingsList({ title: "Artifact storage" }, [
              choice(
                "repository",
                "Repository Markdown",
                "Default. Save BMAD artifacts in _bmad-output/ in each repository.",
              ),
              choice(
                "tencentdb",
                "TencentDB",
                status.tencentdbAvailable
                  ? "Save artifacts in this project's TencentDB document scope."
                  : "Install and activate opencode-tencentdb-plugin to enable this option.",
              ),
            ]),
          status &&
            ui.text(`${status.skills} global skills available`, {
              color: "text-weak",
              size: 12,
            }),
        ]),
      );
    },
  });
  ctx.AddCommand({
    id: "settings",
    title: "Open BMAD Settings",
    run: () => ctx.GetService("Layout").OpenSettings("bmad"),
  });
});
