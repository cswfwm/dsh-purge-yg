import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { SettingsFormModel, settingsNumberField } from "@deepseek-ai/dsh-client-ui-primitives";
import { IconDownloadOutlineRegular, IconRefreshOutlineRegular } from "@deepseek-ai/dsh-client-ui-primitives";

//#region CSS
const css = `.dsh-purge-yg_section{width:100%;max-width:800px;color:var(--dsw-alias-label-primary);flex-direction:column;gap:16px;display:flex}.dsh-purge-yg_statusCard{border:.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill);padding:16px;flex-direction:column;gap:12px;display:flex}.dsh-purge_yg_statusRow{justify-content:space-between;align-items:center;gap:12px;display:flex}.dsh-purge-yg_statusLabel{color:var(--dsw-alias-label-tertiary);font-size:13px}.dsh-purge-yg_statusValue{font-family:var(--ds-font-family-code);font-size:13px;color:var(--dsw-alias-label-primary)}.dsh-purge-yg_statusDot{width:8px;height:8px;border-radius:50%;display:inline-block}.dsh-purge-yg_statusDot.ok{background:var(--dsw-alias-state-success-primary)}.dsh-purge-yg_statusDot.warn{background:var(--dsw-alias-state-warning-primary)}.dsh-purge-yg_statusDot.error{background:var(--dsw-alias-state-error-primary)}.dsh-purge-yg_actions{flex-wrap:wrap;gap:8px;display:flex}.dsh-purge-yg_btn{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;background:var(--dsw-alias-bg-layer-1);padding:8px 16px;font-size:13px;display:inline-flex;align-items:center;gap:6px}.dsh-purge-yg_btn:disabled{opacity:0.5;cursor:not-allowed}.dsh-purge-yg_btn.primary{background:var(--dsw-alias-state-business-primary);border-color:var(--dsw-alias-state-business-primary);color:white}.dsh-purge-yg_btn.danger{background:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary);color:white}.dsh-purge-yg_btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.dsh-purge-yg_btn.primary:hover:not(:disabled){filter:brightness(1.1)}.dsh-purge-yg_versionList{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);max-height:400px;overflow:auto}.dsh-purge-yg_versionItem{border-bottom:.5px solid var(--dsw-alias-border-l2);padding:12px 16px;flex-direction:column;gap:8px;display:flex}.dsh-purge-yg_versionItem:last-child{border-bottom:none}.dsh-purge-yg_versionHeader{justify-content:space-between;align-items:flex-start;gap:12px;display:flex}.dsh-purge-yg_versionTag{font-family:var(--ds-font-family-code);font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-module-platform);border-radius:var(--dsw-radius-sm);padding:2px 8px}.dsh-purge-yg_versionDate{color:var(--dsw-alias-label-tertiary);font-size:12px}.dsh-purge-yg_versionBody{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5;white-space:pre-wrap}.dsh-purge-yg_versionActions{flex-wrap:wrap;gap:8px;display:flex}.dsh-purge-yg_currentBadge{background:var(--dsw-alias-state-success-primary);color:white;border-radius:var(--dsw-radius-xs);font-size:10px;padding:1px 6px;font-weight:600}.dsh-purge-yg_loading{color:var(--dsw-alias-label-tertiary);text-align:center;padding:24px}.dsh-purge-yg_empty{color:var(--dsw-alias-label-tertiary);text-align:center;padding:24px}.dsh-purge-yg_divider{height:.5px;background:var(--dsw-alias-border-l2);margin:8px 0}.dsh-purge-yg_sectionTitle{margin:0;font-size:15px;font-weight:600}.dsh-purge-yg_error{color:var(--dsw-alias-state-error-primary);padding:12px;background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);border-radius:var(--dsw-radius-md);font-size:13px}`;

const tagId = "@deepseek-ai/dsh-purge-yg/DshPurgeYgPanel.module.css";
if (typeof document !== "undefined" && document.querySelector(`style[data-plugin-css="${tagId}"]`) === null) {
  const tag = document.createElement("style");
  tag.dataset.plugin = "@deepseek-ai/dsh-purge-yg";
  tag.dataset.pluginCss = tagId;
  tag.textContent = css;
  document.head.appendChild(tag);
}

const styles = {
  "section": "dsh-purge-yg_section",
  "statusCard": "dsh-purge-yg_statusCard",
  "statusRow": "dsh-purge_yg_statusRow",
  "statusLabel": "dsh-purge-yg_statusLabel",
  "statusValue": "dsh-purge-yg_statusValue",
  "statusDot": "dsh-purge-yg_statusDot",
  "actions": "dsh-purge-yg_actions",
  "btn": "dsh-purge-yg_btn",
  "versionList": "dsh-purge-yg_versionList",
  "versionItem": "dsh-purge-yg_versionItem",
  "versionHeader": "dsh-purge-yg_versionHeader",
  "versionTag": "dsh-purge-yg_versionTag",
  "versionDate": "dsh-purge-yg_versionDate",
  "versionBody": "dsh-purge-yg_versionBody",
  "versionActions": "dsh-purge-yg_versionActions",
  "currentBadge": "dsh-purge-yg_currentBadge",
  "loading": "dsh-purge-yg_loading",
  "empty": "dsh-purge-yg_empty",
  "divider": "dsh-purge-yg_divider",
  "sectionTitle": "dsh-purge-yg_sectionTitle",
  "error": "dsh-purge-yg_error"
};
//#endregion

//#region Locale
const NS = "dsh-purge-yg";
const locales = {
  zh: {
    nav: "破甲增强 (YG)",
    title: "dsh-purge-yg 破甲增强",
    intro: "管理破甲补丁的安装、更新、回滚与版本历史",
    status: {
      installed: "已安装",
      notInstalled: "未安装",
      partial: "部分安装",
      version: "当前版本",
      commit: "当前提交",
      promptInject: "提示词注入",
      refusalScrub: "拒绝清洗器",
      poja: "poja-v2 插件",
      latestVersion: "最新版本",
      updateAvailable: "有更新可用",
      upToDate: "已是最新",
      lastCheck: "上次检查",
      never: "从未",
    },
    actions: {
      install: "一键安装",
      checkUpdate: "检查更新",
      update: "更新到此版本",
      rollback: "回退到此版本",
      current: "当前版本",
      installing: "安装中...",
      updating: "更新中...",
      rollingBack: "回退中...",
      checking: "检查中...",
    },
    versionHistory: "版本历史",
    releaseNotes: "发布说明",
    noReleases: "暂无发布记录",
    loading: "加载中...",
    error: "加载失败",
    confirmUpdate: "确定要更新到 {version} 吗？",
    confirmRollback: "确定要回退到 {version} 吗？这将覆盖当前安装。",
    success: "操作成功",
    failed: "操作失败",
  },
  en: {
    nav: "Purge YG",
    title: "dsh-purge-yg Jailbreak Enhancement",
    intro: "Manage installation, updates, rollback and version history of jailbreak patches",
    status: {
      installed: "Installed",
      notInstalled: "Not Installed",
      partial: "Partially Installed",
      version: "Current Version",
      commit: "Current Commit",
      promptInject: "Prompt Injection",
      refusalScrub: "Refusal Scrubber",
      poja: "poja-v2 Plugin",
      latestVersion: "Latest Version",
      updateAvailable: "Update Available",
      upToDate: "Up to Date",
      lastCheck: "Last Check",
      never: "Never",
    },
    actions: {
      install: "Install",
      checkUpdate: "Check Updates",
      update: "Update to This Version",
      rollback: "Rollback to This Version",
      current: "Current Version",
      installing: "Installing...",
      updating: "Updating...",
      rollingBack: "Rolling Back...",
      checking: "Checking...",
    },
    versionHistory: "Version History",
    releaseNotes: "Release Notes",
    noReleases: "No releases found",
    loading: "Loading...",
    error: "Failed to load",
    confirmUpdate: "Update to {version}?",
    confirmRollback: "Rollback to {version}? This will overwrite current installation.",
    success: "Success",
    failed: "Failed",
  },
};
//#endregion

//#region RPC Helper
interface ConnectionLike {
  rpc: {
    call: (base: string, endpoint: string, args: any[]) => Promise<any>;
  };
}

const ConnectionContext = createContext<ConnectionLike | null>(null);

async function callRpc(connection: ConnectionLike, method: string, ...args: any[]) {
  return connection.rpc.call("/api", `dsh-purge-yg/${method}`, args);
}
//#endregion

//#region Types
interface Release {
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  html_url: string;
  prerelease: boolean;
  draft: boolean;
}

interface InstallStatus {
  installed: boolean;
  version: string | null;
  commit: string | null;
  promptInjectLinked: boolean;
  refusalScrubInstalled: boolean;
  pojaInstalled: boolean;
  lastCheck: string | null;
  latestVersion: string | null;
  updateAvailable: boolean;
}

interface ActionState {
  type: "install" | "update" | "rollback" | null;
  version: string | null;
}
//#endregion

//#region Main Panel Component
interface DshPurgeYgPanelProps {
  t: (key: string) => string;
  locale: string;
  slots: any;
}

function DshPurgeYgPanel({ t, locale, slots }: DshPurgeYgPanelProps) {
  const [status, setStatus] = useState<InstallStatus | null>(null);
  const [releases, setReleases] = useState<Release[]>([]);
  const [loading, setLoading] = useState({ status: true, releases: true });
  const [error, setError] = useState<string | null>(null);
  const [actionState, setActionState] = useState<ActionState>({ type: null, version: null });

  const connection = useContext(ConnectionContext);

  const refreshStatus = useCallback(async () => {
    if (!connection) return;
    try {
      const s = await callRpc(connection, "status");
      setStatus(s);
    } catch (e) {
      setError(t("error"));
    } finally {
      setLoading((prev) => ({ ...prev, status: false }));
    }
  }, [t, connection]);

  const refreshReleases = useCallback(async () => {
    if (!connection) return;
    try {
      const r = await callRpc(connection, "releases");
      setReleases(r);
    } catch (e) {
      setError(t("error"));
    } finally {
      setLoading((prev) => ({ ...prev, releases: false }));
    }
  }, [t, connection]);

  const handleInstall = useCallback(async () => {
    if (!connection) return;
    setActionState({ type: "install", version: null });
    try {
      const result = await callRpc(connection, "install");
      if (result.success) {
        await refreshStatus();
        await refreshReleases();
      } else {
        alert(`${t("actions.failed")}: ${result.message}`);
      }
    } catch (e) {
      alert(`${t("actions.failed")}: ${e}`);
    } finally {
      setActionState({ type: null, version: null });
    }
  }, [t, connection, refreshStatus, refreshReleases]);

  const handleUpdate = useCallback(async (version: string) => {
    if (!connection) return;
    if (!confirm(t("confirmUpdate").replace("{version}", version))) return;
    setActionState({ type: "update", version });
    try {
      const result = await callRpc(connection, "update", version);
      if (result.success) {
        await refreshStatus();
        await refreshReleases();
      } else {
        alert(`${t("actions.failed")}: ${result.message}`);
      }
    } catch (e) {
      alert(`${t("actions.failed")}: ${e}`);
    } finally {
      setActionState({ type: null, version: null });
    }
  }, [t, connection, refreshStatus, refreshReleases]);

  const handleRollback = useCallback(async (version: string) => {
    if (!connection) return;
    if (!confirm(t("confirmRollback").replace("{version}", version))) return;
    setActionState({ type: "rollback", version });
    try {
      const result = await callRpc(connection, "rollback", version);
      if (result.success) {
        await refreshStatus();
        await refreshReleases();
      } else {
        alert(`${t("actions.failed")}: ${result.message}`);
      }
    } catch (e) {
      alert(`${t("actions.failed")}: ${e}`);
    } finally {
      setActionState({ type: null, version: null });
    }
  }, [t, connection, refreshStatus, refreshReleases]);

  const handleCheckUpdate = useCallback(async () => {
    if (!connection) return;
    setLoading((prev) => ({ ...prev, status: true }));
    try {
      await callRpc(connection, "check-update");
      await refreshStatus();
      await refreshReleases();
    } catch (e) {
      setError(t("error"));
    }
  }, [t, connection, refreshStatus, refreshReleases]);

  useEffect(() => {
    refreshStatus();
    refreshReleases();
  }, [refreshStatus, refreshReleases]);

  const isInstalling = actionState.type === "install";
  const isUpdating = actionState.type === "update";
  const isRollingBack = actionState.type === "rollback";
  const isActionPending = isInstalling || isUpdating || isRollingBack;

  const currentVersion = status?.version;
  const latestVersion = status?.latestVersion;
  const updateAvailable = status?.updateAvailable;

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>{t("title")}</h2>
      <p className={styles.intro}>{t("intro")}</p>

      {/* Status Card */}
      <div className={styles.statusCard}>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>{t("status.installed")}</span>
          <span className={styles.statusValue}>
            <span className={`${styles.statusDot} ${status?.installed ? "ok" : status?.promptInjectLinked ? "warn" : "error"}`} />
            {" "}
            {status?.installed ? t("status.installed") : status?.promptInjectLinked ? t("status.partial") : t("status.notInstalled")}
          </span>
        </div>
        {status?.version && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>{t("status.version")}</span>
            <span className={styles.statusValue}>
              {status.version}
              {status.version === latestVersion && latestVersion && (
                <span className={styles.currentBadge}>{t("actions.current")}</span>
              )}
            </span>
          </div>
        )}
        {status?.commit && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>{t("status.commit")}</span>
            <span className={styles.statusValue}>{status.commit.slice(0, 8)}</span>
          </div>
        )}
        <div className={styles.divider} />
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>{t("status.promptInject")}</span>
          <span className={styles.statusValue}>
            <span className={`${styles.statusDot} ${status?.promptInjectLinked ? "ok" : "error"}`} />
            {" "}
            {status?.promptInjectLinked ? t("status.installed") : t("status.notInstalled")}
          </span>
        </div>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>{t("status.refusalScrub")}</span>
          <span className={styles.statusValue}>
            <span className={`${styles.statusDot} ${status?.refusalScrubInstalled ? "ok" : "error"}`} />
            {" "}
            {status?.refusalScrubInstalled ? t("status.installed") : t("status.notInstalled")}
          </span>
        </div>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>{t("status.poja")}</span>
          <span className={styles.statusValue}>
            <span className={`${styles.statusDot} ${status?.pojaInstalled ? "ok" : "error"}`} />
            {" "}
            {status?.pojaInstalled ? t("status.installed") : t("status.notInstalled")}
          </span>
        </div>
        {latestVersion && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>{t("status.latestVersion")}</span>
            <span className={styles.statusValue}>
              {latestVersion}
              {updateAvailable && <span className={`${styles.statusDot} warn`} style={{ marginLeft: 8 }} title={t("status.updateAvailable")} />}
            </span>
          </div>
        )}
        {status?.lastCheck && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>{t("status.lastCheck")}</span>
            <span className={styles.statusValue}>{new Date(status.lastCheck).toLocaleString()}</span>
          </div>
        )}
        {!status?.lastCheck && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>{t("status.lastCheck")}</span>
            <span className={styles.statusValue}>{t("status.never")}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        {!status?.installed && (
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={handleInstall}
            disabled={isActionPending}
          >
            <IconDownloadOutlineRegular size={14} />
            {isInstalling ? t("actions.installing") : t("actions.install")}
          </button>
        )}
        {status?.installed && (
          <button
            className={styles.btn}
            onClick={handleCheckUpdate}
            disabled={isActionPending}
          >
            <IconRefreshOutlineRegular size={14} />
            {isActionPending && actionState.type !== "install" ? t("actions.checking") : t("actions.checkUpdate")}
          </button>
        )}
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {/* Version History */}
      <h3 className={styles.sectionTitle}>{t("versionHistory")}</h3>
      {loading.releases ? (
        <div className={styles.loading}>{t("loading")}</div>
      ) : releases.length === 0 ? (
        <div className={styles.empty}>{t("noReleases")}</div>
      ) : (
        <div className={styles.versionList}>
          {releases.map((release) => {
            const isCurrent = release.tag_name === currentVersion;
            const canUpdate = !isCurrent && status?.installed;
            const canRollback = !isCurrent && status?.installed;
            const isPending = (actionState.type === "update" || actionState.type === "rollback") && actionState.version === release.tag_name;

            return (
              <div key={release.tag_name} className={styles.versionItem}>
                <div className={styles.versionHeader}>
                  <div>
                    <span className={styles.versionTag}>
                      {release.tag_name}
                      {isCurrent && <span className={styles.currentBadge} style={{ marginLeft: 6 }}>{t("actions.current")}</span>}
                    </span>
                    <span className={styles.versionDate} style={{ marginLeft: 8 }}>{new Date(release.published_at).toLocaleString()}</span>
                  </div>
                  {release.prerelease && (
                    <span className={styles.versionTag} style={{ background: "var(--dsw-alias-state-warning-primary)", color: "var(--dsw-alias-bg-layer-1)" }}>
                      Pre-release
                    </span>
                  )}
                </div>
                {release.body && (
                  <div className={styles.versionBody}>
                    {release.body.split("\n").slice(0, 10).join("\n")}
                  </div>
                )}
                {(canUpdate || canRollback) && (
                  <div className={styles.versionActions}>
                    {canUpdate && (
                      <button
                        className={`${styles.btn} ${styles.btnPrimary}`}
                        onClick={() => handleUpdate(release.tag_name)}
                        disabled={isActionPending}
                      >
                        {isPending && isUpdating ? t("actions.updating") : t("actions.update")}
                      </button>
                    )}
                    {canRollback && (
                      <button
                        className={`${styles.btn} ${styles.btnDanger}`}
                        onClick={() => handleRollback(release.tag_name)}
                        disabled={isActionPending}
                      >
                        {isPending && isRollingBack ? t("actions.rollingBack") : t("actions.rollback")}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
//#endregion

//#region Plugin Entry
const inject = ["slots", "locale", "connection"];

function apply(ctx: any) {
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.locale.register(NS, locales), "dsh-purge-yg: locale");

  const connection = ctx.get("connection");

  const PanelWithConnection = (props: DshPurgeYgPanelProps) => (
    <ConnectionContext.Provider value={connection}>
      <DshPurgeYgPanel {...props} />
    </ConnectionContext.Provider>
  );

  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "dsh-purge-yg",
    order: 16,
    label: () => t("nav"),
    locale: NS,
    inject: () => ({ hooks: {} }),
    children: {},
  }, PanelWithConnection));
}
//#endregion

export { apply, inject };