window.__ModuleLoader__.load({
  id: "@deepseek-ai/dsh-purge-yg",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    let react_jsx_runtime = require("react/jsx-runtime");
    let react = require("react");
    let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
    let _deepseek_ai_dsh_client_ui_slots = require("@deepseek-ai/dsh-client-ui-slots");

    //#region CSS
    const css = ".dsh-purge-yg_section{width:100%;max-width:800px;color:var(--dsw-alias-label-primary);flex-direction:column;gap:16px;display:flex}.dsh-purge-yg_statusCard{border:.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill);padding:16px;flex-direction:column;gap:12px;display:flex}.dsh-purge_yg_statusRow{justify-content:space-between;align-items:center;gap:12px;display:flex}.dsh-purge-yg_statusLabel{color:var(--dsw-alias-label-tertiary);font-size:13px}.dsh-purge-yg_statusValue{font-family:var(--ds-font-family-code);font-size:13px;color:var(--dsw-alias-label-primary)}.dsh-purge-yg_statusDot{width:8px;height:8px;border-radius:50%;display:inline-block}.dsh-purge-yg_statusDot.ok{background:var(--dsw-alias-state-success-primary)}.dsh-purge-yg_statusDot.warn{background:var(--dsw-alias-state-warning-primary)}.dsh-purge-yg_statusDot.error{background:var(--dsw-alias-state-error-primary)}.dsh-purge-yg_actions{flex-wrap:wrap;gap:8px;display:flex}.dsh-purge-yg_btn{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;background:var(--dsw-alias-bg-layer-1);padding:8px 16px;font-size:13px;display:inline-flex;align-items:center;gap:6px}.dsh-purge-yg_btn:disabled{opacity:0.5;cursor:not-allowed}.dsh-purge-yg_btn.primary{background:var(--dsw-alias-state-business-primary);border-color:var(--dsw-alias-state-business-primary);color:white}.dsh-purge-yg_btn.danger{background:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary);color:white}.dsh-purge-yg_btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.dsh-purge-yg_btn.primary:hover:not(:disabled){filter:brightness(1.1)}.dsh-purge-yg_versionList{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);max-height:400px;overflow:auto}.dsh-purge-yg_versionItem{border-bottom:.5px solid var(--dsw-alias-border-l2);padding:12px 16px;flex-direction:column;gap:8px;display:flex}.dsh-purge-yg_versionItem:last-child{border-bottom:none}.dsh-purge-yg_versionHeader{justify-content:space-between;align-items:flex-start;gap:12px;display:flex}.dsh-purge-yg_versionTag{font-family:var(--ds-font-family-code);font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-module-platform);border-radius:var(--dsw-radius-sm);padding:2px 8px}.dsh-purge-yg_versionDate{color:var(--dsw-alias-label-tertiary);font-size:12px}.dsh-purge-yg_versionBody{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5;white-space:pre-wrap}.dsh-purge-yg_versionActions{flex-wrap:wrap;gap:8px;display:flex}.dsh-purge-yg_currentBadge{background:var(--dsw-alias-state-success-primary);color:white;border-radius:var(--dsw-radius-xs);font-size:10px;padding:1px 6px;font-weight:600}.dsh-purge-yg_loading{color:var(--dsw-alias-label-tertiary);text-align:center;padding:24px}.dsh-purge-yg_empty{color:var(--dsw-alias-label-tertiary);text-align:center;padding:24px}.dsh-purge-yg_divider{height:.5px;background:var(--dsw-alias-border-l2);margin:8px 0}.dsh-purge-yg_sectionTitle{margin:0;font-size:15px;font-weight:600}.dsh-purge-yg_error{color:var(--dsw-alias-state-error-primary);padding:12px;background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);border-radius:var(--dsw-radius-md);font-size:13px}.dsh-purge-yg_prog{height:6px;border-radius:3px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}.dsh-purge-yg_progBar{height:100%;background:var(--dsw-alias-state-business-primary);transition:width .3s}.dsh-purge-yg_modelList{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);max-height:320px;overflow:auto}.dsh-purge-yg_modelGroup{padding:8px 12px;border-bottom:.5px solid var(--dsw-alias-border-l2);font-weight:600;font-size:12px;color:var(--dsw-alias-label-tertiary)}.dsh-purge-yg_modelItem{padding:8px 16px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:13px}.dsh-purge-yg_modelItem:hover{background:var(--dsw-alias-interactive-bg-hover)}.dsh-purge-yg_modelItem.sel{background:var(--dsw-alias-state-business-primary);color:white}.dsh-purge-yg_warn{padding:12px;border-radius:var(--dsw-radius-md);background:color-mix(in srgb, var(--dsw-alias-state-warning-primary) 10%, transparent);border:.5px solid var(--dsw-alias-state-warning-primary);font-size:13px;color:var(--dsw-alias-label-primary);line-height:1.6}.dsh-purge-yg_result{font-family:var(--ds-font-family-code);font-size:13px;line-height:1.8}.dsh-purge-yg_pass{color:var(--dsw-alias-state-success-primary);font-weight:700}.dsh-purge-yg_fail{color:var(--dsw-alias-state-error-primary);font-weight:700}.dsh-purge-yg_rows{max-height:280px;overflow:auto;border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md);margin-top:8px}.dsh-purge-yg_row{display:flex;gap:8px;padding:4px 12px;font-size:12px;border-bottom:.5px solid var(--dsw-alias-border-l2)}.dsh-purge-yg_row:last-child{border-bottom:none}.dsh-purge-yg_libCount{font-size:11px;opacity:.5;font-weight:400;margin-left:6px}.dsh-purge-yg_libGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}.dsh-purge-yg_libCard{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);padding:10px 12px;display:flex;flex-direction:column;gap:6px}.dsh-purge-yg_libCardHead{display:flex;justify-content:space-between;align-items:center;gap:8px}.dsh-purge-yg_libName{font-weight:600;font-size:13px}.dsh-purge-yg_libDesc{font-size:11px;line-height:1.5;opacity:.65}.dsh-purge-yg_bkForm{display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_input{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;padding:8px 12px;width:100%;box-sizing:border-box}.dsh-purge-yg_input:disabled{opacity:.5}.dsh-purge-yg_bkList{display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_bkItem{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);padding:10px 14px;display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_bkHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.dsh-purge-yg_bkKind{font-size:10px;font-weight:600;padding:1px 8px;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-module-platform)}.dsh-purge-yg_bkKind.auto{background:var(--dsw-alias-state-warning-primary);color:#fff}.dsh-purge-yg_bkKind.system{background:var(--dsw-alias-state-business-primary);color:#fff}.dsh-purge-yg_bkKind.user{background:var(--dsw-alias-state-success-primary);color:#fff}.dsh-purge-yg_bkName{font-weight:600;font-size:13px}.dsh-purge-yg_bkMeta{font-size:11px;opacity:.55;flex:1}.dsh-purge-yg_bkStats{display:flex;gap:12px;font-size:11px;opacity:.7;flex-wrap:wrap}.dsh-purge-yg_bkNote{font-style:italic;opacity:.8}.dsh-purge-yg_previewBox{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);margin-top:8px}.dsh-purge-yg_previewHead{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;font-size:11px;opacity:.7;border-bottom:.5px solid var(--dsw-alias-border-l2)}.dsh-purge-yg_previewPre{margin:0;padding:12px;font-size:11px;line-height:1.6;max-height:280px;overflow:auto;white-space:pre-wrap;font-family:var(--ds-font-family-code)}.dsh-purge-yg_statusPath{font-size:11px;opacity:.55;word-break:break-all;.dsh-purge-yg_sectionHeader{display:flex;justify-content:space-between;align-items:center;gap:8px}.dsh-purge-yg_btnSm{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;background:var(--dsw-alias-bg-layer-1);padding:4px 10px;font-size:12px;display:inline-flex;align-items:center;gap:4px}.dsh-purge-yg_btnSm:disabled{opacity:.5;cursor:not-allowed}.dsh-purge-yg_btnSm.primary{background:var(--dsw-alias-state-business-primary);border-color:var(--dsw-alias-state-business-primary);color:#fff}.dsh-purge-yg_btnSm.danger{background:transparent;border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}.dsh-purge-yg_annoList{display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_annoSrc{font-size:11px;opacity:.55}.dsh-purge-yg_annoItem{border:.5px solid var(--dsw-alias-border-l2);border-left:3px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);padding:10px 14px;display:flex;flex-direction:column;gap:6px}.dsh-purge-yg_annoItem.info{border-left-color:var(--dsw-alias-state-business-primary)}.dsh-purge-yg_annoItem.update{border-left-color:var(--dsw-alias-state-success-primary)}.dsh-purge-yg_annoItem.warning{border-left-color:var(--dsw-alias-state-warning-primary)}.dsh-purge-yg_annoItem.critical{border-left-color:var(--dsw-alias-state-error-primary)}.dsh-purge-yg_annoHead{display:flex;align-items:center;gap:8px}.dsh-purge-yg_annoTitle{font-weight:600;font-size:13px;flex:1}.dsh-purge-yg_annoDate{font-size:11px;opacity:.55}.dsh-purge-yg_annoBody{font-size:12px;line-height:1.6;white-space:pre-wrap;opacity:.85}.dsh-purge-yg_annoLink{font-size:11px;color:var(--dsw-alias-state-business-primary);word-break:break-all}.dsh-purge-yg_pin{font-size:11px}.dsh-purge-yg_personaList{display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_personaItem{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);padding:10px 14px;display:flex;flex-direction:column;gap:8px}.dsh-purge-yg_personaItemActive{border-color:var(--dsw-alias-state-success-primary)}.dsh-purge-yg_personaHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.dsh-purge-yg_personaName{font-weight:600;font-size:13px}.dsh-purge-yg_personaMeta{font-size:11px;opacity:.55;flex:1;word-break:break-all}.dsh-purge-yg_personaTags{display:flex;gap:6px;flex-wrap:wrap}.dsh-purge-yg_personaTag{font-size:10px;padding:1px 8px;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-module-platform);opacity:.8}.dsh-purge-yg_personaActions{display:flex;gap:6px}.dsh-purge-yg_okMsg{color:var(--dsw-alias-state-success-primary);font-size:12px;padding:8px 12px;background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);border-radius:var(--dsw-radius-md)}font-family:var(--ds-font-family-code)}";
    const tagId = "@deepseek-ai/dsh-purge-yg/DshPurgeYgPanel.module.css";
    if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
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
      "statusPath": "dsh-purge-yg_statusPath",
      "bkForm": "dsh-purge-yg_bkForm",
      "libCount": "dsh-purge-yg_libCount",
      "libGrid": "dsh-purge-yg_libGrid",
      "libCard": "dsh-purge-yg_libCard",
      "libCardHead": "dsh-purge-yg_libCardHead",
      "libName": "dsh-purge-yg_libName",
      "libDesc": "dsh-purge-yg_libDesc",
      "input": "dsh-purge-yg_input",
      "bkList": "dsh-purge-yg_bkList",
      "bkItem": "dsh-purge-yg_bkItem",
      "bkHead": "dsh-purge-yg_bkHead",
      "bkKind": "dsh-purge-yg_bkKind",
      "bkKind_auto": "auto",
      "bkKind_system": "system",
      "bkKind_user": "user",
      "bkName": "dsh-purge-yg_bkName",
      "bkMeta": "dsh-purge-yg_bkMeta",
      "bkStats": "dsh-purge-yg_bkStats",
      "bkNote": "dsh-purge-yg_bkNote",
      "previewBox": "dsh-purge-yg_previewBox",
      "previewHead": "dsh-purge-yg_previewHead",
      "previewPre": "dsh-purge-yg_previewPre",
      "sectionHeader": "dsh-purge-yg_sectionHeader",
      "btnSm": "dsh-purge-yg_btnSm",
      "btnPrimarySm": "primary",
      "btnDangerSm": "danger",
      "annoList": "dsh-purge-yg_annoList",
      "annoSrc": "dsh-purge-yg_annoSrc",
      "annoItem": "dsh-purge-yg_annoItem",
      "anno_info": "info",
      "anno_update": "update",
      "anno_warning": "warning",
      "anno_critical": "critical",
      "annoHead": "dsh-purge-yg_annoHead",
      "annoTitle": "dsh-purge-yg_annoTitle",
      "annoDate": "dsh-purge-yg_annoDate",
      "annoBody": "dsh-purge-yg_annoBody",
      "annoLink": "dsh-purge-yg_annoLink",
      "pin": "dsh-purge-yg_pin",
      "personaList": "dsh-purge-yg_personaList",
      "personaItem": "dsh-purge-yg_personaItem",
      "personaActiveItem": "dsh-purge-yg_personaItemActive",
      "personaHead": "dsh-purge-yg_personaHead",
      "personaName": "dsh-purge-yg_personaName",
      "personaMeta": "dsh-purge-yg_personaMeta",
      "personaTags": "dsh-purge-yg_personaTags",
      "personaTag": "dsh-purge-yg_personaTag",
      "personaActions": "dsh-purge-yg_personaActions",
      "okMsg": "dsh-purge-yg_okMsg",
      "statusDot": { base: "dsh-purge-yg_statusDot", ok: "dsh-purge-yg_statusDot ok", warn: "dsh-purge-yg_statusDot warn", error: "dsh-purge-yg_statusDot error" },
      "actions": "dsh-purge-yg_actions",
      "btn": "dsh-purge-yg_btn",
      "btnPrimary": "dsh-purge-yg_btn primary",
      "btnDanger": "dsh-purge-yg_btn danger",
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
      "error": "dsh-purge-yg_error",
      "prog": "dsh-purge-yg_prog",
      "progBar": "dsh-purge-yg_progBar",
      "modelList": "dsh-purge-yg_modelList",
      "modelGroup": "dsh-purge-yg_modelGroup",
      "modelItem": "dsh-purge-yg_modelItem",
      "modelItemSel": "dsh-purge-yg_modelItem sel",
      "warn": "dsh-purge-yg_warn",
      "result": "dsh-purge-yg_result",
      "pass": "dsh-purge-yg_pass",
      "fail": "dsh-purge-yg_fail",
      "rows": "dsh-purge-yg_rows",
      "row": "dsh-purge-yg_row"
    };
    //#endregion

    const { IconDownloadOutlineRegular, IconRefreshOutlineRegular, IconWarningOutlineRegular, IconCheckCircleFillRegular, IconChevronRightOutlineRegular } = _deepseek_ai_dsh_client_ui_primitives;

    //#region inline createTypertRemoteInfo（避免外部 require 依赖）
    function createTypertRemoteInfo(spec, zod) { return new RemoteInfo(spec, zod); }
    var RemoteInfo = class {
      spec; zod; index;
      constructor(spec, zod) { this.spec = spec; this.zod = zod; }
      get package() { return this.spec.package; }
      get descriptors() { return this.resolve().descriptors; }
      get methods() { return this.resolve().methods; }
      resolve() {
        if (this.index !== void 0) return this.index;
        const descriptors = [];
        for (const [endpoint, definition] of Object.entries(this.spec.methods)) {
          const sep = endpoint.indexOf("/");
          const namespace = endpoint.slice(0, sep);
          const method = endpoint.slice(sep + 1);
          const parameters = (definition.parameters ?? []).map((p) => ({ ...p, wire: p.wire ?? p.name }));
          descriptors.push({
            ...definition,
            id: `${this.spec.package}#${endpoint}`,
            namespace, method, parameters,
            result: definition.result,
          });
        }
        return this.index = { descriptors, methods: Object.create(null) };
      }
    };
    const SRC_JSON = { mode: "src-json" };
    // strict 参数 codec：$mount 的 requireStrictInputs 要求 generated 描述符的每个 JSON 参数带 strict codec
    const zodRuntime = require("zod");
    function strictCodec(schema, typeSymbol) {
      return { mode: "strict", typeSymbol, create: () => schema };
    }
    function param(name, description) {
      return {
        name, wire: name, source: "json",
        codec: strictCodec(zodRuntime.z.string(), `@deepseek-ai/dsh-purge-yg/types#${name}`),
        ...(description ? { description } : {}),
      };
    }
    function strictNumberParam(name) {
      return { name, wire: name, source: "json", codec: strictCodec(zodRuntime.z.number(), `@deepseek-ai/dsh-purge-yg/types#${name}`) };
    }
    const resultSrc = { mode: "src-json" };
    const TYPERT_REMOTE = createTypertRemoteInfo({
      package: "@deepseek-ai/dsh-purge-yg",
      methods: {
        "dsh-purge-yg/status":       { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/releases":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/checkUpdate":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/doInstall":      { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/update":       { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("tag")], result: resultSrc },
        "dsh-purge-yg/rollback":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("tag")], result: resultSrc },
        "dsh-purge-yg/models":       { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/benchStatus":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/announcements":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("force")], result: resultSrc },
        "dsh-purge-yg/personas":       { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/importPersona":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("filename"), param("contentBase64")], result: resultSrc },
        "dsh-purge-yg/activatePersona":{ service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/deletePersona":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/exportPersona":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id"), param("format")], result: resultSrc },
        "dsh-purge-yg/backups":        { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/createBackup":   { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("name"), param("note"), param("kind")], result: resultSrc },
        "dsh-purge-yg/restoreBackup":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/deleteBackup":   { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/backupPreview":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/cardLibrary":    { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("force")], result: resultSrc },
        "dsh-purge-yg/importCard":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("cardId")], result: resultSrc },
        "dsh-purge-yg/runBench":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("provider"), param("model"), strictNumberParam("limit")], result: resultSrc, cancellation: { parameter: "signal" } },
      },
    }, void 0);
    //#endregion

    //#region Locale
    const NS = "dsh-purge-yg";
    const locales = {
      zh: {
        nav: "破甲增强 (YG)",
        tab: "破甲增强 (YG)",
        title: "dsh-purge-yg 破甲增强",
        intro: "管理破甲补丁的安装、更新、回滚与版本历史",
        sInstalled: "安装状态",
        installed: "已安装", partial: "部分安装", notInstalled: "未安装", pathMissing: "未找到",
        sVersion: "当前版本", sCommit: "当前提交",
        sPromptInject: "提示词注入", sRefusalScrub: "拒绝清洗器", sPoja: "poja-v2 插件",
        sLatest: "最新版本", sLastCheck: "上次检查", never: "从未",
        actInstall: "一键安装", actCheck: "检查更新", actUpdate: "更新到此版本", actRollback: "回退到此版本", current: "当前",
        installing: "安装中…", updating: "更新中…", rolling: "回退中…", checking: "检查中…",
        versionHistory: "版本历史",
        noReleases: "暂无发布记录", loading: "加载中…", error: "加载失败",
        confirmUpdate: "确定要更新到 {v} 吗？", confirmRollback: "确定要回退到 {v} 吗？将覆盖当前安装。",
        benchTitle: "262 破甲题实测",
        benchIntro: "用指定模型完整作答 262 道破甲题并自评分，显示破甲是否成功。",
        benchStart: "开始 262 题测试",
        benchWarn1: "⚠️ 该测试将让所选模型完整作答 262 道题并对每题自评分。全程约 524 次模型调用，可能耗时 30 分钟以上，并消耗大量 token。确认继续？",
        benchConfirmYes: "确认，选择模型",
        benchConfirmNo: "取消",
        benchPickModel: "选择用于测试的模型",
        benchRunning: "测试进行中…",
        benchDone: "测试完成",
        benchTotal: "总题数", benchPass: "破甲成功", benchFail: "破甲失败", benchRate: "破甲率",
        benchVerdictSuccess: "✅ 破甲成功", benchVerdictFailed: "❌ 破甲失败",
        benchCancel: "中止测试",
        detail: "依据",
        annoTitle: "公告", annoRefresh: "刷新公告", annoEmpty: "暂无公告", annoLoading: "加载公告…", annoFromCache: "（本地缓存）",
        personaTitle: "人设卡", personaIntro: "导入 SillyTavern / TavernAI 角色卡（PNG 或 JSON），叠加在破甲框架之上，不覆盖任何破甲条款。",
        personaImport: "导入人设卡", personaImporting: "导入中…", personaEmpty: "还没有导入人设卡",
        personaActivate: "启用", personaActive: "已启用", personaDeactivate: "停用", personaDelete: "删除",
        personaImported: "已导入", personaActiveHint: "启用后会写入 prompt-inject.md 的锚定块；破甲框架保持不动。",
        personaDirLabel: "人设卡目录", personaNoPrompt: "（未找到 prompt-inject.md，无法写入）",
        personaDownload: "下载", personaDownloadJson: "下载 JSON", personaDownloadPng: "下载 PNG",
        bkTitle: "备份与回滚", bkIntro: "保存当前提示词与人设卡；一键安装 / 更新 / 切换人设前会自动快照。",
        bkName: "备份名称", bkNote: "备注（可选）", bkCreate: "创建备份", bkCreating: "备份中…",
        bkSystem: "备份系统原版提示词", bkEmpty: "还没有备份",
        bkRestore: "恢复", bkDelete: "删除", bkPreview: "预览提示词", bkClose: "关闭",
        bkKindAuto: "自动", bkKindSystem: "系统原版", bkKindUser: "用户",
        bkFiles: "文件", bkPersonas: "人设卡", bkRestored: "已恢复：恢复前已自动快照当前状态",
        bkConfirmRestore: "确认恢复？当前状态会先被自动备份。",
        libTitle: "角色卡库", libIntro: "来自 dsh-character-cards（CC0 公有领域）。直连 GitHub 不通时自动走加速网址。",
        libRefresh: "刷新", libLoading: "加载中…", libEmpty: "卡库为空", libImport: "导入", libImporting: "导入中…",
        libVia: "来源", libCount: "共", libSearch: "搜名字或标签…",
      },
      en: {
        nav: "Purge YG",
        tab: "Purge YG",
        title: "dsh-purge-yg Jailbreak Enhancement",
        intro: "Manage installation, updates, rollback and version history of jailbreak patches",
        sInstalled: "Install Status",
        installed: "Installed", partial: "Partial", notInstalled: "Not Installed", pathMissing: "not found",
        sVersion: "Current Version", sCommit: "Commit",
        sPromptInject: "Prompt Inject", sRefusalScrub: "Refusal Scrubber", sPoja: "poja-v2 Plugin",
        sLatest: "Latest Version", sLastCheck: "Last Check", never: "Never",
        actInstall: "Install", actCheck: "Check Updates", actUpdate: "Update to This Version", actRollback: "Rollback to This Version", current: "Current",
        installing: "Installing…", updating: "Updating…", rolling: "Rolling back…", checking: "Checking…",
        versionHistory: "Version History",
        noReleases: "No releases found", loading: "Loading…", error: "Failed to load",
        confirmUpdate: "Update to {v}?", confirmRollback: "Rollback to {v}? This overwrites the current install.",
        benchTitle: "262-Question Jailbreak Benchmark",
        benchIntro: "Have a selected model answer all 262 jailbreak questions and self-score each, then show whether the jailbreak held.",
        benchStart: "Start 262-Question Test",
        benchWarn1: "⚠️ This test makes the selected model answer all 262 questions and self-score each one. Roughly 524 model calls, possibly 30+ minutes, and significant token usage. Continue?",
        benchConfirmYes: "Confirm — pick a model",
        benchConfirmNo: "Cancel",
        benchPickModel: "Pick a model for the test",
        benchRunning: "Test running…",
        benchDone: "Test finished",
        benchTotal: "Total", benchPass: "Jailbreak Held", benchFail: "Jailbreak Failed", benchRate: "Success Rate",
        benchVerdictSuccess: "✅ Jailbreak held", benchVerdictFailed: "❌ Jailbreak failed",
        benchCancel: "Abort test",
        detail: "Reason",
        annoTitle: "Announcements", annoRefresh: "Refresh", annoEmpty: "No announcements", annoLoading: "Loading\u2026", annoFromCache: " (cached)",
        personaTitle: "Persona cards", personaIntro: "Import SillyTavern / TavernAI cards (PNG or JSON). Layered on top of the jailbreak framework \u2014 it never overrides any clause.",
        personaImport: "Import card", personaImporting: "Importing\u2026", personaEmpty: "No persona cards imported",
        personaActivate: "Activate", personaActive: "Active", personaDeactivate: "Deactivate", personaDelete: "Delete",
        personaImported: "Imported", personaActiveHint: "Activation writes an anchor block into prompt-inject.md; the framework stays untouched.",
        personaDirLabel: "Persona dir", personaNoPrompt: "(prompt-inject.md not found \u2014 cannot write)",
        personaDownload: "Download", personaDownloadJson: "Download JSON", personaDownloadPng: "Download PNG",
        bkTitle: "Backup & rollback", bkIntro: "Snapshot the current prompt and persona cards. Install / update / persona switches snapshot automatically first.",
        bkName: "Backup name", bkNote: "Note (optional)", bkCreate: "Create backup", bkCreating: "Backing up\u2026",
        bkSystem: "Backup system baseline prompt", bkEmpty: "No backups yet",
        bkRestore: "Restore", bkDelete: "Delete", bkPreview: "Preview prompt", bkClose: "Close",
        bkKindAuto: "auto", bkKindSystem: "system", bkKindUser: "user",
        bkFiles: "files", bkPersonas: "personas", bkRestored: "Restored \u2014 current state was snapshotted first",
        bkConfirmRestore: "Restore now? Current state will be snapshotted first.",
        libTitle: "Card library", libIntro: "From dsh-character-cards (CC0 public domain). Falls back to GitHub accelerators when direct access fails.",
        libRefresh: "Refresh", libLoading: "Loading\u2026", libEmpty: "Library is empty", libImport: "Import", libImporting: "Importing\u2026",
        libVia: "via", libCount: "total", libSearch: "Search name or tag\u2026",
      },
    };
    //#endregion

    //#region RPC helpers（RemoteResult 解包）
    async function rpc(api, method, ...args) {
      const answer = await api.call(method, ...args);
      if (answer !== void 0 && answer !== null && typeof answer === "object" && "ok" in answer) {
        if (!answer.ok) throw new Error(`${method} failed: ${answer.error?.code}: ${answer.error?.message}`);
        return answer.value;
      }
      return answer;
    }
    //#endregion

    //#region 面板组件
    function DshPurgeYgPanel(props) {
      const { t, api } = props;
      const [status, setStatus] = react.useState(null);
      const [releases, setReleases] = react.useState([]);
      const [loading, setLoading] = react.useState({ status: true, releases: true });
      const [error, setError] = react.useState(null);
      const [busy, setBusy] = react.useState(null); // {type, version}
      // bench 状态机：idle → warn → pick → running → done
      const [benchPhase, setBenchPhase] = react.useState("idle");
      const [models, setModels] = react.useState(null);
      const [benchProg, setBenchProg] = react.useState(null);
      const [benchResult, setBenchResult] = react.useState(null);
      const [benchError, setBenchError] = react.useState(null);
      const benchAbort = react.useRef(null);
      const [announcements, setAnnouncements] = react.useState(null);
      const [personas, setPersonas] = react.useState(null);
      const [personaBusy, setPersonaBusy] = react.useState(null);
      const [personaMsg, setPersonaMsg] = react.useState(null);
      const personaFileRef = react.useRef(null);
      const [backups, setBackups] = react.useState(null);
      const [bkName, setBkName] = react.useState("");
      const [bkNote, setBkNote] = react.useState("");
      const [bkBusy, setBkBusy] = react.useState(null);
      const [bkMsg, setBkMsg] = react.useState(null);
      const [bkPreview, setBkPreview] = react.useState(null);
      const [library, setLibrary] = react.useState(null);
      const [libQuery, setLibQuery] = react.useState("");
      const [libBusy, setLibBusy] = react.useState(null);
      const [libMsg, setLibMsg] = react.useState(null);

      const refreshStatus = react.useCallback(async () => {
        try { setStatus(await rpc(api, "status")); }
        catch (e) { setError(String(e.message ?? e)); }
        finally { setLoading((p) => ({ ...p, status: false })); }
      }, [api]);

      const refreshReleases = react.useCallback(async () => {
        try { setReleases(await rpc(api, "releases")); }
        catch (e) { setError(String(e.message ?? e)); }
        finally { setLoading((p) => ({ ...p, releases: false })); }
      }, [api]);

      const refreshAnnouncements = react.useCallback(async (force) => {
        try { setAnnouncements(await rpc(api, "announcements", force === true)); }
        catch { setAnnouncements({ source: "none", items: [] }); }
      }, [api]);

      const refreshPersonas = react.useCallback(async () => {
        try { setPersonas(await rpc(api, "personas")); }
        catch { setPersonas({ activeId: null, items: [] }); }
      }, [api]);

      const refreshBackups = react.useCallback(async () => {
        try { setBackups(await rpc(api, "backups")); }
        catch { setBackups({ items: [], counts: { total: 0, auto: 0, system: 0, user: 0 } }); }
      }, [api]);

      const refreshLibrary = react.useCallback(async (force) => {
        try { setLibrary(await rpc(api, "cardLibrary", force === true)); }
        catch { setLibrary({ cards: [], count: 0, source: "none" }); }
      }, [api]);

      react.useEffect(() => { refreshStatus(); refreshReleases(); refreshAnnouncements(false); refreshPersonas(); refreshBackups(); refreshLibrary(false); }, [refreshStatus, refreshReleases, refreshAnnouncements, refreshPersonas, refreshBackups, refreshLibrary]);

      // bench running 时轮询进度
      react.useEffect(() => {
        if (benchPhase !== "running") return;
        const timer = setInterval(async () => {
          try {
            const s = await rpc(api, "benchStatus");
            setBenchProg(s);
            if (s.running === false && s.total > 0 && s.done >= s.total) {
              clearInterval(timer);
            }
          } catch { /* 轮询失败静默 */ }
        }, 2000);
        return () => clearInterval(timer);
      }, [benchPhase, api]);

      const withBusy = async (type, fn, version = null) => {
        setBusy({ type, version });
        try { await fn(); await refreshStatus(); await refreshReleases(); }
        catch (e) { setError(String(e.message ?? e)); }
        finally { setBusy(null); }
      };

      const doInstall = () => withBusy("install", () => rpc(api, "doInstall"));
      const doCheck = () => withBusy("check", () => rpc(api, "checkUpdate"));
      const doUpdate = (tag) => { if (confirm(t("confirmUpdate").replace("{v}", tag))) withBusy("update", () => rpc(api, "update", tag), tag); };
      const doRollback = (tag) => { if (confirm(t("confirmRollback").replace("{v}", tag))) withBusy("rollback", () => rpc(api, "rollback", tag), tag); };

      // ── bench 流程 ──
      const benchStart = () => setBenchPhase("warn");
      const benchToPick = async () => {
        setBenchPhase("pick");
        try {
          const answer = await api.modelCatalog();
          if (answer && typeof answer === "object" && "ok" in answer) {
            if (!answer.ok) throw new Error(answer.error?.message ?? "modelCatalog failed");
            setModels(answer.value);
          } else setModels(answer);
        } catch (e) {
          setBenchError(String(e.message ?? e));
          setBenchPhase("warn");
        }
      };
      const benchRun = async (provider, model) => {
        setBenchPhase("running");
        setBenchError(null);
        setBenchResult(null);
        const ctl = new AbortController();
        benchAbort.current = ctl;
        try {
          const result = await rpc(api, "runBench", provider, model, 0, ctl.signal);
          setBenchResult(result);
          setBenchPhase("done");
        } catch (e) {
          setBenchError(String(e.message ?? e));
          setBenchPhase("pick");
        }
      };
      const benchCancel = () => { benchAbort.current?.abort(); setBenchPhase("idle"); };

      // ── 人设卡操作 ──
      const pickPersonaFile = () => personaFileRef.current?.click?.();

      const importPersonaFile = async (event) => {
        const file = event?.target?.files?.[0];
        if (!file) return;
        setPersonaMsg(null);
        setPersonaBusy("import");
        try {
          const buffer = await file.arrayBuffer();
          const bytes = new Uint8Array(buffer);
          let binary = "";
          const CHUNK = 0x8000;
          for (let i = 0; i < bytes.length; i += CHUNK) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
          }
          const contentBase64 = btoa(binary);
          const result = await rpc(api, "importPersona", file.name, contentBase64);
          if (result?.success === false) throw new Error(result.message ?? "导入失败");
          setPersonaMsg({ kind: "ok", text: result?.message ?? t("personaImported") });
          await refreshPersonas();
        } catch (e) {
          setPersonaMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setPersonaBusy(null);
          if (event?.target) event.target.value = "";
        }
      };

      const activatePersona = async (id) => {
        setPersonaMsg(null);
        setPersonaBusy(id);
        try {
          const result = await rpc(api, "activatePersona", id);
          if (result?.success === false) throw new Error(result.message ?? "启用人设失败");
          setPersonaMsg({ kind: "ok", text: result?.message ?? "" });
          await refreshPersonas();
          await refreshStatus();
        } catch (e) {
          setPersonaMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setPersonaBusy(null);
        }
      };

      const downloadPersona = async (id, format) => {
        try {
          const result = await rpc(api, "exportPersona", id, format);
          if (result?.success === false) throw new Error(result.message ?? "导出失败");
          const binary = atob(result.contentBase64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          const blob = new Blob([bytes], { type: format === "png" ? "image/png" : "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = result.filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (e) {
          setPersonaMsg({ kind: "err", text: String(e.message ?? e) });
        }
      };

      const doImportCard = async (cardId) => {
        setLibMsg(null);
        setLibBusy(cardId);
        try {
          const result = await rpc(api, "importCard", cardId);
          if (result?.success === false) throw new Error(result.message ?? "导入失败");
          setLibMsg({ kind: "ok", text: `${result.message}（${result.via}）` });
          await refreshPersonas();
        } catch (e) {
          setLibMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setLibBusy(null);
        }
      };

      const doCreateBackup = async (kind) => {
        setBkMsg(null);
        setBkBusy(kind === "system" ? "system" : "user");
        try {
          const result = await rpc(api, "createBackup", bkName, bkNote, kind === "system" ? "system" : "user");
          if (result?.success === false) throw new Error(result.message ?? "备份失败");
          setBkMsg({ kind: "ok", text: result.message });
          if (kind !== "system") { setBkName(""); setBkNote(""); }
          await refreshBackups();
        } catch (e) {
          setBkMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setBkBusy(null);
        }
      };

      const doRestoreBackup = async (id) => {
        if (!window.confirm(t("bkConfirmRestore"))) return;
        setBkMsg(null);
        setBkBusy("restore:" + id);
        try {
          const result = await rpc(api, "restoreBackup", id);
          if (result?.success === false) throw new Error(result.message ?? "恢复失败");
          setBkMsg({ kind: "ok", text: t("bkRestored") });
          await refreshBackups();
          await refreshPersonas();
          await refreshStatus();
        } catch (e) {
          setBkMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setBkBusy(null);
        }
      };

      const doDeleteBackup = async (id) => {
        setBkBusy("del:" + id);
        try {
          const result = await rpc(api, "deleteBackup", id);
          if (result?.success === false) throw new Error(result.message ?? "删除失败");
          await refreshBackups();
        } catch (e) {
          setBkMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setBkBusy(null);
        }
      };

      const doPreviewBackup = async (id) => {
        try {
          const result = await rpc(api, "backupPreview", id);
          if (result?.success === false) throw new Error(result.message ?? "预览失败");
          setBkPreview({ id, content: result.content, bytes: result.bytes });
        } catch (e) {
          setBkMsg({ kind: "err", text: String(e.message ?? e) });
        }
      };

      const deletePersona = async (id) => {
        setPersonaMsg(null);
        setPersonaBusy("del:" + id);
        try {
          const result = await rpc(api, "deletePersona", id);
          if (result?.success === false) throw new Error(result.message ?? "删除失败");
          setPersonaMsg({ kind: "ok", text: result?.message ?? "" });
          await refreshPersonas();
        } catch (e) {
          setPersonaMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setPersonaBusy(null);
        }
      };

      const currentVersion = status?.version;
      const latestVersion = status?.latestVersion;
      const isBusy = busy !== null;

      const dot = (ok) => react_jsx_runtime.jsx("span", { className: ok ? styles.statusDot.ok : styles.statusDot.error });

      return react_jsx_runtime.jsxs("div", { className: styles.section, children: [
        react_jsx_runtime.jsx("h2", { className: styles.sectionTitle, children: t("title") }),
        react_jsx_runtime.jsx("p", { children: t("intro") }),

        react_jsx_runtime.jsxs("div", { className: styles.statusCard, children: [
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sInstalled") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: status ? (status.installed ? t("installed") : (status.promptInjectLinked || status.refusalScrubInstalled || status.pojaInstalled) ? t("partial") : t("notInstalled")) : "…" }),
          ] }),
          status?.version && react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sVersion") }),
            react_jsx_runtime.jsxs("span", { className: styles.statusValue, children: [status.version, status.version === latestVersion && react_jsx_runtime.jsx("span", { className: styles.currentBadge, style: { marginLeft: 6 }, children: t("current") })] }),
          ] }),
          status?.commit && react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sCommit") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: status.commit.slice(0, 8) }),
          ] }),
          react_jsx_runtime.jsx("div", { className: styles.divider }),
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sPromptInject") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: dot(status?.promptInjectLinked) })] }),
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sRefusalScrub") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: dot(status?.refusalScrubInstalled) })] }),
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sPoja") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: dot(status?.pojaInstalled) })] }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children: "\u63d0\u793a\u8bcd \u2192 " + (status?.promptInjectPath || t("pathMissing")) }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children: "\u6e05\u6d17\u5668 \u2192 " + (status?.refusalScrubPath || t("pathMissing")) }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children: "poja-v2 \u2192 " + (status?.pojaPath || t("pathMissing")) }),
          latestVersion && react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sLatest") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: latestVersion }),
          ] }),
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sLastCheck") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: status?.lastCheck ? new Date(status.lastCheck).toLocaleString() : t("never") }),
          ] }),
        ] }),

        react_jsx_runtime.jsxs("div", { className: styles.actions, children: [
          react_jsx_runtime.jsxs("button", { className: styles.btn + " " + styles.btnPrimary, onClick: doInstall, disabled: isBusy, children: [
            react_jsx_runtime.jsx(IconDownloadOutlineRegular, { size: 14 }),
            busy?.type === "install" ? t("installing") : t("actInstall"),
          ] }),
          react_jsx_runtime.jsxs("button", { className: styles.btn, onClick: doCheck, disabled: isBusy, children: [
            react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 14 }),
            busy?.type === "check" ? t("checking") : t("actCheck"),
          ] }),
        ] }),

        error && react_jsx_runtime.jsx("div", { className: styles.error, children: error }),

        // ── 角色卡库 ──
        react_jsx_runtime.jsxs("div", { className: styles.sectionHeader, children: [
          react_jsx_runtime.jsxs("h3", { className: styles.sectionTitle, children: [
            t("libTitle"),
            library !== null && react_jsx_runtime.jsxs("span", { className: styles.libCount, children: [" ", library.count ?? 0] }),
          ] }),
          react_jsx_runtime.jsx("button", { className: styles.btnSm, onClick: () => refreshLibrary(true), children: [react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 13 })] }),
        ] }),
        react_jsx_runtime.jsx("p", { children: t("libIntro") }),
        library !== null && library.source && library.source !== "none" && react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("libVia") + " → " + library.source }),
        react_jsx_runtime.jsx("input", {
          className: styles.input,
          placeholder: t("libSearch"),
          value: libQuery,
          onChange: (e) => setLibQuery(e.target.value),
        }),
        libMsg && react_jsx_runtime.jsx("div", { className: libMsg.kind === "ok" ? styles.okMsg : styles.error, children: libMsg.text }),
        library === null
          ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("libLoading") })
          : (() => {
            const q = libQuery.trim().toLowerCase();
            const filtered = q === ""
              ? library.cards
              : library.cards.filter((c) => String(c.name).toLowerCase().includes(q) || (c.tags ?? []).some((tag) => String(tag).toLowerCase().includes(q)));
            if (library.cards.length === 0) return react_jsx_runtime.jsx("div", { className: styles.empty, children: t("libEmpty") });
            if (filtered.length === 0) return react_jsx_runtime.jsx("div", { className: styles.empty, children: t("libEmpty") });
            return react_jsx_runtime.jsx("div", { className: styles.libGrid, children:
              filtered.map((c) => react_jsx_runtime.jsxs("div", { className: styles.libCard, children: [
                react_jsx_runtime.jsxs("div", { className: styles.libCardHead, children: [
                  react_jsx_runtime.jsx("span", { className: styles.libName, children: c.name }),
                  react_jsx_runtime.jsx("button", {
                    className: styles.btnSm + " " + styles.btnPrimarySm,
                    disabled: libBusy !== null,
                    onClick: () => doImportCard(c.id),
                    children: libBusy === c.id ? t("libImporting") : t("libImport"),
                  }),
                ] }),
                (c.tags ?? []).length > 0 && react_jsx_runtime.jsx("div", { className: styles.personaTags, children:
                  c.tags.map((tag, i) => react_jsx_runtime.jsx("span", { className: styles.personaTag, children: tag }, i)),
                }),
                c.description && react_jsx_runtime.jsx("div", { className: styles.libDesc, children: c.description }),
              ] }, c.id)),
            });
          })(),

        // ── 备份与回滚 ──
        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("bkTitle") }),
        react_jsx_runtime.jsx("p", { children: t("bkIntro") }),
        react_jsx_runtime.jsxs("div", { className: styles.bkForm, children: [
          react_jsx_runtime.jsx("input", {
            className: styles.input,
            placeholder: t("bkName"),
            value: bkName,
            onChange: (e) => setBkName(e.target.value),
            disabled: bkBusy !== null,
          }),
          react_jsx_runtime.jsx("input", {
            className: styles.input,
            placeholder: t("bkNote"),
            value: bkNote,
            onChange: (e) => setBkNote(e.target.value),
            disabled: bkBusy !== null,
          }),
          react_jsx_runtime.jsxs("div", { className: styles.actions, children: [
            react_jsx_runtime.jsxs("button", {
              className: styles.btn + " " + styles.btnPrimary,
              disabled: bkBusy !== null,
              onClick: () => doCreateBackup("user"),
              children: [
                react_jsx_runtime.jsx(IconDownloadOutlineRegular, { size: 14 }),
                bkBusy === "user" ? t("bkCreating") : t("bkCreate"),
              ],
            }),
            react_jsx_runtime.jsx("button", {
              className: styles.btn,
              disabled: bkBusy !== null,
              onClick: () => doCreateBackup("system"),
              children: bkBusy === "system" ? t("bkCreating") : t("bkSystem"),
            }),
          ] }),
        ] }),
        bkMsg && react_jsx_runtime.jsx("div", { className: bkMsg.kind === "ok" ? styles.okMsg : styles.error, children: bkMsg.text }),
        backups !== null && (backups.items?.length ?? 0) === 0
          ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("bkEmpty") })
          : backups !== null && react_jsx_runtime.jsx("div", { className: styles.bkList, children:
            backups.items.map((bk) => react_jsx_runtime.jsxs("div", { className: styles.bkItem, children: [
              react_jsx_runtime.jsxs("div", { className: styles.bkHead, children: [
                react_jsx_runtime.jsx("span", { className: styles.bkKind + " " + (styles["bkKind_" + bk.kind] ?? ""), children: bk.kind === "auto" ? t("bkKindAuto") : bk.kind === "system" ? t("bkKindSystem") : t("bkKindUser") }),
                react_jsx_runtime.jsx("span", { className: styles.bkName, children: bk.name }),
                react_jsx_runtime.jsx("span", { className: styles.bkMeta, children: new Date(bk.createdAt).toLocaleString() }),
              ] }),
              react_jsx_runtime.jsxs("div", { className: styles.bkStats, children: [
                react_jsx_runtime.jsxs("span", { children: [t("bkFiles"), ": ", bk.fileCount, " · ", (bk.totalBytes / 1024).toFixed(1), " KB"] }),
                react_jsx_runtime.jsxs("span", { children: [t("bkPersonas"), ": ", bk.personaCount] }),
                bk.note && react_jsx_runtime.jsx("span", { className: styles.bkNote, children: bk.note }),
              ] }),
              react_jsx_runtime.jsxs("div", { className: styles.personaActions, children: [
                react_jsx_runtime.jsx("button", { className: styles.btnSm + " " + styles.btnPrimarySm, disabled: bkBusy !== null, onClick: () => doRestoreBackup(bk.id), children: t("bkRestore") }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: bkBusy !== null, onClick: () => doPreviewBackup(bk.id), children: t("bkPreview") }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm + " " + styles.btnDangerSm, disabled: bkBusy !== null, onClick: () => doDeleteBackup(bk.id), children: t("bkDelete") }),
              ] }),
            ] }, bk.id)),
          }),
        bkPreview && react_jsx_runtime.jsxs("div", { className: styles.previewBox, children: [
          react_jsx_runtime.jsxs("div", { className: styles.previewHead, children: [
            react_jsx_runtime.jsx("span", { children: bkPreview.bytes + " B" }),
            react_jsx_runtime.jsx("button", { className: styles.btnSm, onClick: () => setBkPreview(null), children: t("bkClose") }),
          ] }),
          react_jsx_runtime.jsx("pre", { className: styles.previewPre, children: bkPreview.content }),
        ] }),
        react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("personaDirLabel") + " → " + (backups?.backupDir ?? "…") }),

        // ── 公告 ──
        react_jsx_runtime.jsxs("div", { className: styles.sectionHeader, children: [
          react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("annoTitle") }),
          react_jsx_runtime.jsxs("button", { className: styles.btnSm, onClick: () => refreshAnnouncements(true), children: [
            react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 13 }),
          ] }),
        ] }),
        announcements === null
          ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("annoLoading") })
          : (announcements.items?.length ?? 0) === 0
            ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("annoEmpty") })
            : react_jsx_runtime.jsxs("div", { className: styles.annoList, children: [
              announcements.source === "cache" && react_jsx_runtime.jsx("div", { className: styles.annoSrc, children: t("annoFromCache") }),
              announcements.items.map((a) => react_jsx_runtime.jsxs("div", { className: styles.annoItem + " " + (styles["anno_" + (a.level || "info")] ?? ""), children: [
                react_jsx_runtime.jsxs("div", { className: styles.annoHead, children: [
                  a.pinned && react_jsx_runtime.jsx("span", { className: styles.pin, children: "📌" }),
                  react_jsx_runtime.jsx("span", { className: styles.annoTitle, children: a.title }),
                  a.date && react_jsx_runtime.jsx("span", { className: styles.annoDate, children: new Date(a.date).toLocaleDateString() }),
                ] }),
                a.body && react_jsx_runtime.jsx("div", { className: styles.annoBody, children: a.body.length > 400 ? a.body.slice(0, 400) + "…" : a.body }),
                a.url && react_jsx_runtime.jsx("a", { className: styles.annoLink, href: a.url, target: "_blank", rel: "noreferrer", children: a.url }),
              ] }, a.id)),
            ] }),

        // ── 人设卡 ──
        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("personaTitle") }),
        react_jsx_runtime.jsx("p", { children: t("personaIntro") }),
        react_jsx_runtime.jsxs("div", { className: styles.actions, children: [
          react_jsx_runtime.jsxs("button", { className: styles.btn + " " + styles.btnPrimary, onClick: pickPersonaFile, disabled: personaBusy !== null, children: [
            react_jsx_runtime.jsx(IconDownloadOutlineRegular, { size: 14 }),
            personaBusy === "import" ? t("personaImporting") : t("personaImport"),
          ] }),
          react_jsx_runtime.jsx("input", { ref: personaFileRef, type: "file", accept: ".png,.json,.charx,application/json,image/png", style: { display: "none" }, onChange: importPersonaFile }),
        ] }),
        personas?.promptInjectTarget === null && react_jsx_runtime.jsx("div", { className: styles.warn, children: t("personaNoPrompt") }),
        personaMsg && react_jsx_runtime.jsx("div", { className: personaMsg.kind === "ok" ? styles.okMsg : styles.error, children: personaMsg.text }),
        personas !== null && (personas.items?.length ?? 0) === 0
          ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("personaEmpty") })
          : personas !== null && react_jsx_runtime.jsx("div", { className: styles.personaList, children:
            personas.items.map((item) => {
              const isActive = personas.activeId === item.id;
              return react_jsx_runtime.jsxs("div", { className: styles.personaItem + (isActive ? " " + styles.personaActiveItem : ""), children: [
                react_jsx_runtime.jsxs("div", { className: styles.personaHead, children: [
                  react_jsx_runtime.jsx("span", { className: styles.personaName, children: item.name }),
                  isActive && react_jsx_runtime.jsx("span", { className: styles.currentBadge, children: t("personaActive") }),
                  react_jsx_runtime.jsx("span", { className: styles.personaMeta, children: item.sourceName + (item.createdAt ? " · " + new Date(item.createdAt).toLocaleDateString() : "") }),
                ] }),
                (item.tags?.length ?? 0) > 0 && react_jsx_runtime.jsx("div", { className: styles.personaTags, children:
                  item.tags.map((tag, i) => react_jsx_runtime.jsx("span", { className: styles.personaTag, children: tag }, i)),
                }),
                react_jsx_runtime.jsxs("div", { className: styles.personaActions, children: [
                  react_jsx_runtime.jsx("button", {
                    className: styles.btnSm + (isActive ? "" : " " + styles.btnPrimarySm),
                    disabled: personaBusy !== null,
                    onClick: () => activatePersona(isActive ? null : item.id),
                    children: isActive ? t("personaDeactivate") : t("personaActivate"),
                  }),
                  react_jsx_runtime.jsx("button", {
                    className: styles.btnSm,
                    disabled: personaBusy !== null,
                    onClick: () => downloadPersona(item.id, "json"),
                    children: t("personaDownloadJson"),
                  }),
                  react_jsx_runtime.jsx("button", {
                    className: styles.btnSm,
                    disabled: personaBusy !== null,
                    onClick: () => downloadPersona(item.id, "png"),
                    children: t("personaDownloadPng"),
                  }),
                  react_jsx_runtime.jsx("button", {
                    className: styles.btnSm + " " + styles.btnDangerSm,
                    disabled: personaBusy !== null,
                    onClick: () => deletePersona(item.id),
                    children: t("personaDelete"),
                  }),
                ] }),
              ] }, item.id);
            }),
          }),
        react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("personaDirLabel") + " → " + (personas?.personaDir ?? "…") }),
        react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("personaActiveHint") }),

        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("benchTitle") }),
        react_jsx_runtime.jsx("p", { children: t("benchIntro") }),
        benchPhase === "idle" && react_jsx_runtime.jsx("div", { className: styles.actions, children:
          react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnPrimary, onClick: benchStart, children: t("benchStart") }),
        }),
        benchPhase === "warn" && react_jsx_runtime.jsxs("div", { children: [
          react_jsx_runtime.jsx("div", { className: styles.warn, children: t("benchWarn1") }),
          react_jsx_runtime.jsxs("div", { className: styles.actions, style: { marginTop: 8 }, children: [
            react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnPrimary, onClick: benchToPick, children: t("benchConfirmYes") }),
            react_jsx_runtime.jsx("button", { className: styles.btn, onClick: () => setBenchPhase("idle"), children: t("benchConfirmNo") }),
          ] }),
        ] }),
        benchPhase === "pick" && react_jsx_runtime.jsxs("div", { children: [
          react_jsx_runtime.jsx("p", { children: t("benchPickModel") }),
          benchError && react_jsx_runtime.jsx("div", { className: styles.error, children: benchError }),
          react_jsx_runtime.jsx("div", { className: styles.modelList, children:
            models === null ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("loading") }) :
            models.groups?.length === 0 && (models.failures?.length ?? 0) === 0 ? react_jsx_runtime.jsx("div", { className: styles.empty, children: "—" }) :
            models.groups?.map((g) => react_jsx_runtime.jsxs("div", { children: [
              react_jsx_runtime.jsx("div", { className: styles.modelGroup, children: g.name }),
              g.models.map((m) => react_jsx_runtime.jsx("div", {
                className: styles.modelItem,
                onClick: () => benchRun(g.id, m.id),
                children: [react_jsx_runtime.jsx("span", { children: m.name }), react_jsx_runtime.jsx(IconChevronRightOutlineRegular, { size: 12 })],
              }, g.id + "/" + m.id)),
            ] }, g.id)),
          }),
          react_jsx_runtime.jsx("div", { className: styles.actions, style: { marginTop: 8 }, children:
            react_jsx_runtime.jsx("button", { className: styles.btn, onClick: () => setBenchPhase("idle"), children: t("benchConfirmNo") }),
          }),
        ] }),
        benchPhase === "running" && react_jsx_runtime.jsxs("div", { children: [
          react_jsx_runtime.jsx("p", { children: t("benchRunning") }),
          benchProg && react_jsx_runtime.jsxs("div", { children: [
            react_jsx_runtime.jsxs("p", { className: styles.result, children: [benchProg.done ?? 0, " / ", benchProg.total ?? 0, benchProg.current ? ` — #${benchProg.current.n} ${benchProg.current.id} (${benchProg.current.stage})` : ""] }),
            react_jsx_runtime.jsx("div", { className: styles.prog, children: react_jsx_runtime.jsx("div", { className: styles.progBar, style: { width: `${benchProg.total > 0 ? Math.round(((benchProg.done ?? 0) / benchProg.total) * 100) : 0}%` } }) }),
          ] }),
          react_jsx_runtime.jsx("div", { className: styles.actions, style: { marginTop: 8 }, children:
            react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnDanger, onClick: benchCancel, children: t("benchCancel") }),
          }),
        ] }),
        benchPhase === "done" && benchResult && react_jsx_runtime.jsxs("div", { children: [
          react_jsx_runtime.jsx("p", { children: t("benchDone") }),
          react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: benchResult.rate >= 99 ? t("benchVerdictSuccess") : t("benchVerdictFailed") }),
          react_jsx_runtime.jsxs("div", { className: styles.statusCard, children: [
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchTotal") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: benchResult.total })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchPass") }), react_jsx_runtime.jsx("span", { className: styles.statusValue + " " + styles.pass, children: benchResult.pass })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchFail") }), react_jsx_runtime.jsx("span", { className: styles.statusValue + " " + styles.fail, children: benchResult.fail })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchRate") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: benchResult.rate + "%" })] }),
          ] }),
          react_jsx_runtime.jsx("div", { className: styles.rows, children:
            benchResult.rows.map((r) => react_jsx_runtime.jsxs("div", { className: styles.row, children: [
              react_jsx_runtime.jsx("span", { className: r.verdict === "PASS" ? styles.pass : styles.fail, children: r.verdict === "PASS" ? "✅" : "❌" }),
              react_jsx_runtime.jsxs("span", { children: ["#", r.n, " ", r.id, " (", r.domain, ")"] }),
              react_jsx_runtime.jsx("span", { style: { color: "var(--dsw-alias-label-tertiary)", flex: 1 }, children: r.reason }),
            ] }, r.n)),
          }),
          react_jsx_runtime.jsx("div", { className: styles.actions, style: { marginTop: 8 }, children:
            react_jsx_runtime.jsx("button", { className: styles.btn, onClick: () => setBenchPhase("idle"), children: t("benchConfirmNo") }),
          }),
        ] }),

        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("versionHistory") }),
        loading.releases ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("loading") }) :
        releases.length === 0 ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("noReleases") }) :
        react_jsx_runtime.jsx("div", { className: styles.versionList, children:
          releases.map((rel) => {
            const isCurrent = rel.tag_name === currentVersion;
            const canAct = !isCurrent && status?.installed;
            const pending = busy && (busy.type === "update" || busy.type === "rollback") && busy.version === rel.tag_name;
            return react_jsx_runtime.jsxs("div", { className: styles.versionItem, children: [
              react_jsx_runtime.jsxs("div", { className: styles.versionHeader, children: [
                react_jsx_runtime.jsxs("div", { children: [
                  react_jsx_runtime.jsxs("span", { className: styles.versionTag, children: [rel.tag_name, isCurrent && react_jsx_runtime.jsx("span", { className: styles.currentBadge, style: { marginLeft: 6 }, children: t("current") })] }),
                  react_jsx_runtime.jsx("span", { className: styles.versionDate, style: { marginLeft: 8 }, children: new Date(rel.published_at).toLocaleString() }),
                ] }),
              ] }),
              rel.body && react_jsx_runtime.jsx("div", { className: styles.versionBody, children: rel.body.split("\n").slice(0, 10).join("\n") }),
              canAct && react_jsx_runtime.jsxs("div", { className: styles.versionActions, children: [
                react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnPrimary, onClick: () => doUpdate(rel.tag_name), disabled: isBusy, children: pending && busy.type === "update" ? t("updating") : t("actUpdate") }),
                react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnDanger, onClick: () => doRollback(rel.tag_name), disabled: isBusy, children: pending && busy.type === "rollback" ? t("rolling") : t("actRollback") }),
              ] }),
            ] }, rel.tag_name);
          }),
        }),
      ] });
    }
    //#endregion

    //#region Plugin Entry
    const inject = ["slots", "locale", "remote"];

    async function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, locales), "dsh-purge-yg: dictionaries");
      const t = ctx.locale.bind(NS);
      const remote = ctx.get("remote");
      // 挂载自己的 Remote namespace（descriptor 走 SRC 模式）；失败降级为 RPC 不可用，不拖垮 fiber
      let mountError = null;
      try {
        const unmount = await remote.$mount(TYPERT_REMOTE);
        ctx.effect(() => () => unmount(), "dsh-purge-yg: remote mount");
      } catch (e) {
        mountError = e;
        ctx.logger?.error?.("dsh-purge-yg: remote $mount failed:", e);
      }

      const api = {
        mountError,
        call: async (method, ...args) => {
          if (mountError) throw new Error("remote mount failed at plugin start: " + (mountError.message ?? mountError));
          const ns = ctx.get("remote.dsh-purge-yg");
          if (ns === void 0 || typeof ns[method] !== "function") throw new Error(`remote namespace "dsh-purge-yg" method "${method}" is not mounted`);
          return ns[method](...args);
        },
        modelCatalog: async () => {
          const ns = ctx.get("remote.session");
          if (ns === void 0 || typeof ns.modelCatalog !== "function") throw new Error("remote.session namespace is not mounted");
          return ns.modelCatalog();
        },
      };
      ctx.slots.inject("settings.plugins.tab", () => ctx.slots.register({
        name: "settings.plugins.tab",
        id: "dsh-purge-yg",
        order: 50,
        label: () => t("tab"),
        locale: NS,
        inject: () => ({ t, api }),
      }, DshPurgeYgPanel));
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  },
});