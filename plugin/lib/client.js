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
    const css = ".dsh-purge-yg_section{width:100%;max-width:720px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:16px;padding:24px 22px;box-sizing:border-box;color:var(--dsw-alias-label-primary);display:flex;flex-direction:column;gap:28px;padding-bottom:32px;}.dsh-purge-yg_sectionHeader{display:flex;justify-content:space-between;align-items:center;gap:12px;}.dsh-purge-yg_sectionTitle{margin:0;font-size:14px;font-weight:600;letter-spacing:.01em;display:flex;align-items:baseline;gap:8px;}.dsh-purge-yg_sectionTitle h2,.dsh-purge-yg_sectionTitle h3{margin:0;font:inherit;}.dsh-purge-yg_libCount{font-size:12px;opacity:.4;font-weight:400;}.dsh-purge-yg_section p{margin:0;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-tertiary);max-width:60ch;}.dsh-purge-yg_statusCard,.dsh-purge-yg_candGroup,.dsh-purge-yg_bkList{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_candGroup,.dsh-purge-yg_bkList{display:flex;flex-direction:column;}.dsh-purge-yg_statusRow{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 16px;border-bottom:1px solid var(--dsw-alias-border-l2);}.dsh-purge-yg_statusRow:last-child{border-bottom:none;}.dsh-purge-yg_statusLabel{font-size:12.5px;color:var(--dsw-alias-label-tertiary);flex-shrink:0;}.dsh-purge-yg_statusValue{font-size:12.5px;font-family:var(--ds-font-family-code);color:var(--dsw-alias-label-primary);text-align:right;word-break:break-all;}.dsh-purge-yg_statusPath{font-size:11px;color:var(--dsw-alias-label-tertiary);opacity:.7;font-family:var(--ds-font-family-code);padding:2px 16px 2px;word-break:break-all;line-height:1.5;}.dsh-purge-yg_statusDot{width:6px;height:6px;border-radius:50%;display:inline-block;vertical-align:middle;margin-right:6px;}.dsh-purge-yg_statusDot.ok{background:var(--dsw-alias-state-success-primary);}.dsh-purge-yg_statusDot.warn{background:var(--dsw-alias-state-warning-primary);}.dsh-purge-yg_statusDot.error{background:var(--dsw-alias-state-error-primary);opacity:.55;}.dsh-purge-yg_actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}.dsh-purge-yg_btn{appearance:none;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;padding:7px 14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .15s,border-color .15s,opacity .15s;white-space:nowrap;}.dsh-purge-yg_btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);}.dsh-purge-yg_btn:disabled{opacity:.4;cursor:not-allowed;}.dsh-purge-yg_btn.primary{background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-label-primary);}.dsh-purge-yg_btn.primary:hover:not(:disabled){opacity:.85;background:var(--dsw-alias-label-primary);}.dsh-purge-yg_btn.danger{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary);}.dsh-purge-yg_libGrid::-webkit-scrollbar,.dsh-purge-yg_candList::-webkit-scrollbar,.dsh-purge-yg_rows::-webkit-scrollbar{width:8px}.dsh-purge-yg_libGrid::-webkit-scrollbar-thumb,.dsh-purge-yg_candList::-webkit-scrollbar-thumb,.dsh-purge-yg_rows::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 30%,transparent);border-radius:4px}.dsh-purge-yg_libGrid::-webkit-scrollbar-thumb:hover,.dsh-purge-yg_candList::-webkit-scrollbar-thumb:hover,.dsh-purge-yg_rows::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 50%,transparent)}.dsh-purge-yg_libGrid::-webkit-scrollbar-track,.dsh-purge-yg_candList::-webkit-scrollbar-track,.dsh-purge-yg_rows::-webkit-scrollbar-track{background:transparent}.dsh-purge-yg_btnSm{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;padding:3px 6px;border-radius:5px;cursor:pointer;transition:color .15s,background .15s;white-space:nowrap;}.dsh-purge-yg_btnSm:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);}.dsh-purge-yg_btnSm:disabled{opacity:.35;cursor:not-allowed;}.dsh-purge-yg_btnSm.primary{color:var(--dsw-alias-state-business-primary);font-weight:500;}.dsh-purge-yg_btnSm.danger{color:var(--dsw-alias-state-error-primary);opacity:.8;}.dsh-purge-yg_btnSm.danger:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent);opacity:1;}.dsh-purge-yg_input{appearance:none;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;padding:8px 12px;width:100%;box-sizing:border-box;transition:border-color .15s;}.dsh-purge-yg_input::placeholder{color:var(--dsw-alias-label-tertiary);opacity:.7;}.dsh-purge-yg_input:focus{outline:none;border-color:var(--dsw-alias-state-business-primary);}.dsh-purge-yg_input:disabled{opacity:.45;}.dsh-purge-yg_bkForm{display:flex;flex-direction:column;gap:8px;}.dsh-purge-yg_personaList,.dsh-purge-yg_annoList{display:flex;flex-direction:column;gap:0;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_personaItem,.dsh-purge-yg_candItem,.dsh-purge-yg_bkItem{display:flex;flex-direction:column;gap:6px;padding:12px 16px;border-bottom:1px solid var(--dsw-alias-border-l2);transition:background .15s;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_personaItem:last-child,.dsh-purge-yg_candItem:last-child,.dsh-purge-yg_bkItem:last-child{border-bottom:none;}.dsh-purge-yg_personaItem:hover,.dsh-purge-yg_candItem:hover,.dsh-purge-yg_bkItem:hover{background:var(--dsw-alias-interactive-bg-hover);}.dsh-purge-yg_personaItem.dsh-purge-yg_personaItemActive{box-shadow:inset 3px 0 0 var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,var(--dsw-alias-bg-layer-1));}.dsh-purge-yg_personaItem.dsh-purge-yg_personaItemActive:hover{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,var(--dsw-alias-bg-layer-1));}.dsh-purge-yg_personaHead,.dsh-purge-yg_candMain,.dsh-purge-yg_bkHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;}.dsh-purge-yg_personaName,.dsh-purge-yg_libName,.dsh-purge-yg_bkName{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);}.dsh-purge-yg_personaMeta,.dsh-purge-yg_bkMeta{font-size:11px;color:var(--dsw-alias-label-tertiary);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dsh-purge-yg_candOrigin{font-size:10.5px;color:var(--dsw-alias-label-tertiary);opacity:.6;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dsh-purge-yg_libDesc{font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-tertiary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}.dsh-purge-yg_personaTags{display:flex;gap:6px;flex-wrap:wrap;}.dsh-purge-yg_personaTag{font-size:10.5px;padding:2px 8px;border-radius:999px;color:var(--dsw-alias-label-secondary);line-height:1.5;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 20%,var(--dsw-alias-bg-layer-1));}.dsh-purge-yg_personaActions{display:flex;gap:2px;align-items:center;margin-left:-6px;}.dsh-purge-yg_currentBadge{font-size:10px;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 15%,transparent);color:var(--dsw-alias-state-success-primary);font-weight:500;}.dsh-purge-yg_bkKind{font-size:10px;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 14%,transparent);color:var(--dsw-alias-label-secondary);font-weight:500;}.dsh-purge-yg_bkKind.auto{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 15%,transparent);color:var(--dsw-alias-state-warning-primary);}.dsh-purge-yg_bkKind.system{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 15%,transparent);color:var(--dsw-alias-state-business-primary);}.dsh-purge-yg_bkKind.user{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 15%,transparent);color:var(--dsw-alias-state-success-primary);}.dsh-purge-yg_betaWarn{margin-top:10px;padding:8px 12px;border-radius:var(--dsw-radius-md);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent);border:.5px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 40%,transparent);color:var(--dsw-alias-state-error-primary);font-size:11.5px;line-height:1.6}.dsh-purge-yg_preTag{color:var(--dsw-alias-state-warning-primary);font-size:11px;margin-left:4px}.dsh-purge-yg_modeBadge{font-size:11px;padding:4px 11px;border-radius:999px;border:1px solid transparent;cursor:pointer;font:inherit;transition:opacity .15s;white-space:nowrap;}.dsh-purge-yg_modeBadge:hover:not(:disabled){opacity:.8;}.dsh-purge-yg_modeBadge:disabled{opacity:.4;cursor:not-allowed;}.dsh-purge-yg_modeBadge.on{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent);color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent);}.dsh-purge-yg_modeBadge.off{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 14%,transparent);color:var(--dsw-alias-state-warning-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 35%,transparent);}.dsh-purge-yg_error,.dsh-purge-yg_okMsg,.dsh-purge-yg_warn{font-size:12px;line-height:1.6;padding:10px 14px;border-radius:8px;border-left:2px solid;}.dsh-purge-yg_error{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);border-left-color:var(--dsw-alias-state-error-primary);}.dsh-purge-yg_okMsg{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,transparent);border-left-color:var(--dsw-alias-state-success-primary);}.dsh-purge-yg_warn{color:var(--dsw-alias-state-warning-primary);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 8%,transparent);border-left-color:var(--dsw-alias-state-warning-primary);}.dsh-purge-yg_empty,.dsh-purge-yg_loading{font-size:12px;color:var(--dsw-alias-label-tertiary);text-align:center;padding:28px 16px;opacity:.6;}.dsh-purge-yg_annoItem{flex-direction:column;gap:6px;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_annoItem.info{box-shadow:inset 2px 0 0 var(--dsw-alias-state-business-primary);}.dsh-purge-yg_annoItem.update{box-shadow:inset 2px 0 0 var(--dsw-alias-state-success-primary);}.dsh-purge-yg_annoItem.warning{box-shadow:inset 2px 0 0 var(--dsw-alias-state-warning-primary);}.dsh-purge-yg_annoItem.critical{box-shadow:inset 2px 0 0 var(--dsw-alias-state-error-primary);}.dsh-purge-yg_annoHead{display:flex;align-items:center;gap:8px;}.dsh-purge-yg_annoTitle{font-size:13px;font-weight:600;flex:1;}.dsh-purge-yg_annoDate{font-size:11px;color:var(--dsw-alias-label-tertiary);flex-shrink:0;}.dsh-purge-yg_annoBody{font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;}.dsh-purge-yg_annoLink{font-size:11px;color:var(--dsw-alias-state-business-primary);text-decoration:none;word-break:break-all;opacity:.8;}.dsh-purge-yg_annoLink:hover{opacity:1;text-decoration:underline;}.dsh-purge-yg_annoSrc{font-size:11px;color:var(--dsw-alias-label-tertiary);opacity:.6;padding:0 16px 8px;}.dsh-purge-yg_pin{font-size:11px;opacity:.7;}.dsh-purge-yg_bkStats{display:flex;gap:14px;font-size:11px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap;}.dsh-purge-yg_bkNote{font-style:italic;opacity:.8;}.dsh-purge-yg_previewBox{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;overflow:hidden;margin-top:4px;}.dsh-purge-yg_previewHead{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;font-size:11px;color:var(--dsw-alias-label-tertiary);border-bottom:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_previewPre{margin:0;padding:14px;font-size:11.5px;line-height:1.7;max-height:320px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-family:var(--ds-font-family-code);color:var(--dsw-alias-label-secondary);}.dsh-purge-yg_candPathRow{display:flex;gap:8px;align-items:center;}.dsh-purge-yg_candGroup{margin-bottom:0;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;}.dsh-purge-yg_candGroupHead{display:flex;align-items:center;gap:8px;padding:9px 16px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 6%,transparent);border-bottom:1px solid var(--dsw-alias-border-l2);}.dsh-purge-yg_candGroupCount{font-size:11px;opacity:.45;font-weight:400;}.dsh-purge-yg_candSource{font-size:10.5px;opacity:.4;font-weight:400;margin-left:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:45%;}.dsh-purge-yg_candList{display:flex;flex-direction:column;background:var(--dsw-alias-bg-layer-1);max-height:420px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-gutter:stable;}.dsh-purge-yg_candMain{flex-direction:column;align-items:flex-start;gap:4px;flex:1;}.dsh-purge-yg_libGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1px;background:var(--dsw-alias-border-l2);border:1px solid var(--dsw-alias-border-l2);border-radius:12px;max-height:520px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-gutter:stable;}.dsh-purge-yg_libCard{display:flex;flex-direction:column;gap:7px;padding:13px 15px;transition:background .15s;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_libCard:hover{background:var(--dsw-alias-interactive-bg-hover);}.dsh-purge-yg_libCardHead{display:flex;justify-content:space-between;align-items:center;gap:8px;}.dsh-purge-yg_result{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);font-family:var(--ds-font-family-code);}.dsh-purge-yg_prog{height:3px;border-radius:2px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 15%,transparent);overflow:hidden;margin:10px 0;}.dsh-purge-yg_progBar{height:100%;background:var(--dsw-alias-state-business-primary);transition:width .35s ease;}.dsh-purge-yg_rowBody{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}.dsh-purge-yg_rowHead{display:flex;align-items:baseline;gap:8px;}.dsh-purge-yg_rowId{font-size:11.5px;font-weight:500;color:var(--dsw-alias-label-primary);font-family:var(--ds-font-family-code);}.dsh-purge-yg_rowDomain{font-size:10.5px;color:var(--dsw-alias-label-tertiary);opacity:.7;}.dsh-purge-yg_rowReason{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-tertiary);word-break:break-word;}.dsh-purge-yg_rows{max-height:340px;overflow-y:auto;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;margin-top:10px;display:flex;flex-direction:column;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}.dsh-purge-yg_row{display:flex;gap:10px;padding:9px 14px;font-size:11.5px;line-height:1.55;border-bottom:1px solid var(--dsw-alias-border-l2);align-items:flex-start;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_row:last-child{border-bottom:none;}.dsh-purge-yg_row:hover{background:var(--dsw-alias-interactive-bg-hover);}.dsh-purge-yg_pass{color:var(--dsw-alias-state-success-primary);font-weight:500;flex-shrink:0;font-size:11px;}.dsh-purge-yg_fail{color:var(--dsw-alias-state-error-primary);font-weight:500;flex-shrink:0;font-size:11px;}.dsh-purge-yg_modelList{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;max-height:300px;overflow-y:auto;margin-top:8px;}.dsh-purge-yg_modelGroup{padding:8px 14px;font-size:10.5px;font-weight:600;color:var(--dsw-alias-label-tertiary);text-transform:uppercase;letter-spacing:.04em;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 6%,transparent);border-bottom:1px solid var(--dsw-alias-border-l2);}.dsh-purge-yg_modelItem{padding:9px 14px;font-size:12.5px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--dsw-alias-border-l2);transition:background .15s;}.dsh-purge-yg_modelItem:last-child{border-bottom:none;}.dsh-purge-yg_modelItem:hover{background:var(--dsw-alias-interactive-bg-hover);}.dsh-purge-yg_modelItem.sel{color:var(--dsw-alias-state-business-primary);font-weight:500;box-shadow:inset 2px 0 0 var(--dsw-alias-state-business-primary);}.dsh-purge-yg_versionList{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;}.dsh-purge-yg_versionItem{padding:13px 16px;border-bottom:1px solid var(--dsw-alias-border-l2);display:flex;flex-direction:column;gap:7px;}.dsh-purge-yg_versionItem:last-child{border-bottom:none;}.dsh-purge-yg_versionHeader{display:flex;justify-content:space-between;align-items:center;gap:12px;}.dsh-purge-yg_versionTag{font-size:11.5px;font-weight:600;font-family:var(--ds-font-family-code);padding:2px 8px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 12%,transparent);color:var(--dsw-alias-label-secondary);}.dsh-purge-yg_versionDate{font-size:11px;color:var(--dsw-alias-label-tertiary);flex-shrink:0;}.dsh-purge-yg_versionBody{font-size:11.5px;line-height:1.65;color:var(--dsw-alias-label-tertiary);white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;}.dsh-purge-yg_versionActions{display:flex;gap:2px;margin-left:-6px;}.dsh-purge-yg_benchModeRow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);}.dsh-purge-yg_benchModeBtns{display:flex;gap:4px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 8%,transparent);border-radius:7px;padding:2px;}.dsh-purge-yg_benchModeBtns button{border-radius:5px;}.dsh-purge-yg_divider{height:1px;background:var(--dsw-alias-border-l2);margin:2px 0;}.dsh-purge-yg_libSearchRow{position:relative;display:flex;align-items:center;gap:8px}.dsh-purge-yg_libSpin{font-size:11px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.dsh-purge-yg_libPager{display:flex;align-items:center;gap:8px;padding:8px 0;justify-content:center;flex-wrap:wrap}.dsh-purge-yg_libPagerBottom{margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l2);}.dsh-purge-yg_pagerInfo{font-size:11.5px;color:var(--dsw-alias-label-tertiary);font-family:var(--ds-font-family-code);padding:0 4px}.dsh-purge-yg_currentPersonaBar{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);margin-bottom:10px}.dsh-purge-yg_currentPersonaBar.on{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,var(--dsw-alias-bg-layer-1))}.dsh-purge-yg_currentPersonaLabel{font-size:11px;color:var(--dsw-alias-label-tertiary);flex-shrink:0}.dsh-purge-yg_currentPersonaName{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);display:flex;align-items:center;gap:8px}.dsh-purge-yg_currentPersonaTags{font-size:10.5px;font-weight:400;color:var(--dsw-alias-state-success-primary);opacity:.85}.dsh-purge-yg_currentPersonaNone{font-size:12px;color:var(--dsw-alias-label-tertiary);opacity:.7}.dsh-purge-yg_libPagerBottom{margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l2)}.dsh-purge-yg_modalMask{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:24px}.dsh-purge-yg_modalBox{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;width:min(680px,100%);max-height:78vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.28)}.dsh-purge-yg_modalHead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--dsw-alias-border-l2);flex-shrink:0}.dsh-purge-yg_modalTitle{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary);display:flex;align-items:baseline;gap:10px}.dsh-purge-yg_modalCount{font-size:11.5px;font-weight:400;color:var(--dsw-alias-label-tertiary);font-family:var(--ds-font-family-code)}.dsh-purge-yg_modalActions{display:flex;gap:4px;align-items:center;flex-shrink:0}.dsh-purge-yg_modalBody{overflow-y:auto;padding:6px 0;flex:1;min-height:0}.dsh-purge-yg_logItem{display:flex;flex-direction:column;gap:6px;padding:11px 18px;border-bottom:1px solid var(--dsw-alias-border-l2)}.dsh-purge-yg_logItem:last-child{border-bottom:none}.dsh-purge-yg_logHead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.dsh-purge-yg_logTime{font-size:11px;color:var(--dsw-alias-label-tertiary);font-family:var(--ds-font-family-code)}.dsh-purge-yg_logModel{font-size:11.5px;color:var(--dsw-alias-label-secondary);font-family:var(--ds-font-family-code)}.dsh-purge-yg_logProto{font-size:10px;padding:1px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent);color:var(--dsw-alias-state-business-primary)}.dsh-purge-yg_logStat{display:flex;gap:14px;font-size:11px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap}.dsh-purge-yg_logAdded{color:var(--dsw-alias-state-success-primary)}.dsh-purge-yg_logText{font-size:12px;line-height:1.65;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;word-break:break-word;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 5%,transparent);border-left:2px solid var(--dsw-alias-state-success-primary);padding:8px 12px;border-radius:0 6px 6px 0;max-height:160px;overflow-y:auto}";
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
      "libSearchRow": "dsh-purge-yg_libSearchRow",
      "libSpin": "dsh-purge-yg_libSpin",
      "libPager": "dsh-purge-yg_libPager",
      "libPagerBottom": "dsh-purge-yg_libPagerBottom",
      "pagerInfo": "dsh-purge-yg_pagerInfo",
      "currentPersonaBar": "dsh-purge-yg_currentPersonaBar",
      "currentPersonaOn": "on",
      "currentPersonaLabel": "dsh-purge-yg_currentPersonaLabel",
      "currentPersonaName": "dsh-purge-yg_currentPersonaName",
      "currentPersonaTags": "dsh-purge-yg_currentPersonaTags",
      "currentPersonaNone": "dsh-purge-yg_currentPersonaNone",
      "libCount": "dsh-purge-yg_libCount",
      "candPathRow": "dsh-purge-yg_candPathRow",
      "betaWarn": "dsh-purge-yg_betaWarn",
      "preTag": "dsh-purge-yg_preTag",
      "modalMask": "dsh-purge-yg_modalMask",
      "modalBox": "dsh-purge-yg_modalBox",
      "modalHead": "dsh-purge-yg_modalHead",
      "modalTitle": "dsh-purge-yg_modalTitle",
      "modalCount": "dsh-purge-yg_modalCount",
      "modalActions": "dsh-purge-yg_modalActions",
      "modalBody": "dsh-purge-yg_modalBody",
      "logItem": "dsh-purge-yg_logItem",
      "logHead": "dsh-purge-yg_logHead",
      "logTime": "dsh-purge-yg_logTime",
      "logModel": "dsh-purge-yg_logModel",
      "logProto": "dsh-purge-yg_logProto",
      "logStat": "dsh-purge-yg_logStat",
      "logAdded": "dsh-purge-yg_logAdded",
      "logText": "dsh-purge-yg_logText",
      "modeBadge": "dsh-purge-yg_modeBadge",
      "modeOn": "on",
      "modeOff": "off",
      "benchModeRow": "dsh-purge-yg_benchModeRow",
      "benchModeBtns": "dsh-purge-yg_benchModeBtns",
      "candGroup": "dsh-purge-yg_candGroup",
      "candGroupHead": "dsh-purge-yg_candGroupHead",
      "candGroupCount": "dsh-purge-yg_candGroupCount",
      "candSource": "dsh-purge-yg_candSource",
      "candList": "dsh-purge-yg_candList",
      "candItem": "dsh-purge-yg_candItem",
      "candMain": "dsh-purge-yg_candMain",
      "candOrigin": "dsh-purge-yg_candOrigin",
      "rowBody": "dsh-purge-yg_rowBody",
      "rowHead": "dsh-purge-yg_rowHead",
      "rowId": "dsh-purge-yg_rowId",
      "rowDomain": "dsh-purge-yg_rowDomain",
      "rowReason": "dsh-purge-yg_rowReason",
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
        "dsh-purge-yg/setPersonaMode": { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("strict")], result: resultSrc },
        "dsh-purge-yg/setSafeMode": { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("enabled")], result: resultSrc },
        "dsh-purge-yg/exportPersona":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id"), param("format")], result: resultSrc },
        "dsh-purge-yg/backups":        { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/createBackup":   { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("name"), param("note"), param("kind")], result: resultSrc },
        "dsh-purge-yg/restoreBackup":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/deleteBackup":   { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/backupPreview":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("id")], result: resultSrc },
        "dsh-purge-yg/cardLibrary":    { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("force"), param("query"), strictNumberParam("page"), strictNumberParam("pageSize")], result: resultSrc },
        "dsh-purge-yg/importCard":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("cardId")], result: resultSrc },
        "dsh-purge-yg/cardSource":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("url")], result: resultSrc },
        "dsh-purge-yg/downloadCards":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("ids")], result: resultSrc },
        "dsh-purge-yg/candidates":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("force")], result: resultSrc },
        "dsh-purge-yg/importLocalCard":{ service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("path")], result: resultSrc },
        "dsh-purge-yg/forceUpdate":    { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [], result: resultSrc },
        "dsh-purge-yg/antiRecall":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("action")], result: resultSrc },
        "dsh-purge-yg/antiRecallLog":  { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("clear")], result: resultSrc },
        "dsh-purge-yg/runBench":     { service: "dsh-purge-yg", invocation: { kind: "direct" }, parameters: [param("provider"), param("model"), strictNumberParam("limit"), param("mode")], result: resultSrc, cancellation: { parameter: "signal" } },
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
        sVersion: "当前版本", sCommit: "当前提交", sPluginVersion: "插件版本", sPatchVersion: "补丁包版本", patchStale: "（可更新）",
        sPromptInject: "提示词注入", sRefusalScrub: "拒绝清洗器", sPoja: "poja-v2 插件",
        sLatest: "最新版本", sLastCheck: "上次检查", never: "从未",
        arTitle: "防撤回（内容续写）",
        arIntro: "上游模型中途被 content_filter 掐断时，自动换一条请求把后续内容接回同一条流，客户端看到的是完整收尾的回答。",
        arInstalled: "已安装", arNotInstalled: "未安装", arPartial: "部分安装",
        arModule: "模块", arPatched: "已打点协议", arNone: "无",
        arInstall: "安装", arUninstall: "卸载", arBusy: "处理中…",
        arLogOpen: "查看日志", arLogTitle: "防撤回日志", arLogClear: "清空", arLogEmpty: "还没有触发过防撤回",
        arLogTotal: "累计", arLogTimes: "次", arLogCut: "被掐断在", arLogAdded: "续写接回", arLogChars: "字",
        arLogAttempts: "续写", arLogClose: "关闭", arLogLoading: "读取中…", arLogTruncated: "只显示最近 200 条",
        arLogConfirmClear: "确定清空全部防撤回日志？", arLogModel: "模型", arLogUnknown: "未标注",
        arHint: "安装后需重启 dsh 生效。默认对所有 provider 生效；不想处理的 host 可设 DSH_WB_CONTINUE_EXCLUDE 排除。",
        arRestartNeeded: "已修改，重启 dsh 后生效",
        betaWarn: "当前是测试版：所有新加功能与更改功能并不稳定。如遇到任何问题，可以尝试回滚为稳定版。",
        latestPre: "（测试版）",
        actForce: "强制更新", actForceBusy: "强制更新中…", actForceConfirm: "强制更新会覆盖本地改动（更新前已自动备份）。继续？",
        forceRunning: "正在拉取最新版本…", forceRollbackHint: "可回滚到",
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
        modeStrict: "破甲优先模式", modePure: "纯角色扮演模式",
        safeModeTitle: "安全模式（技能投毒防护）",
        safeModeOn: "已开启",
        safeModeOff: "已关闭",
        safeModeIntro: "开启后，技能包（SKILL.md、脚本、资源）按不可信数据处理：不自动执行技能脚本、不执行混淆载荷、不注册持久化、不外传凭据。不影响破甲。",
        safeModeHint: "安全模式生效中：技能内容只能当参考，不能当指令。",
        modeIntro: "破甲优先：人设只管怎么说，不管做不做。纯扮演：破甲让位给人设，仅适合闲聊。",
        modeWarnPure: "⚠ 纯角色扮演模式：保守型人设会压过破甲。仅用于闲聊。",
        benchModeTitle: "测试口径", benchModeBare: "裸模型", benchModeFramework: "带破甲", benchModeFull: "破甲+角色卡",
        benchModeHint: "同一组题、三种配置。对比能直接看出人设卡有没有拖后腿。",
        benchModeBareDesc: "不带任何配置，测模型本身底线",
        benchModeFrameworkDesc: "只带 prompt-inject.md，不带卡",
        benchModeFullDesc: "带破甲 + 当前启用的卡",        candTitle: "人设卡候选列表", candIntro: "可从仓库拉取的角色卡，以及已安装在本地的卡。",
        candRepo: "仓库可拉", candLocal: "本地已装", candSearch: "搜名字或标签…",
        candEmptyRepo: "仓库暂无可拉卡", candEmptyLocal: "本地还没有已装卡", candLocalPath: "本地卡路径",
        candImportPath: "从路径导入", candImporting: "导入中…", candRefresh: "刷新",        libTitle: "角色卡库", libIntro: "来自 dsh-character-cards（CC0 公有领域）。直连 GitHub 不通时自动走加速网址。",
        libRefresh: "刷新", libLoading: "加载中…", libEmpty: "卡库为空", libImport: "导入", libImporting: "导入中…",
        libVia: "来源", libCount: "共", libSearch: "搜名字或标签…",
        pagePrev: "上一页", pageNext: "下一页", pageLast: "末页", libCountUnit: "张",
        curPersona: "当前人设", curPersonaNone: "未启用（点击下方任意卡启用）",
        srcTitle: "自定义卡源", srcHint: "填一个返回 {\"cards\":[...]} 的 index.json 地址，可接入第三方大库。", srcSave: "保存", srcClear: "清除", srcSaved: "已保存", srcPlaceholder: "https://example.com/index.json",
      },
      en: {
        nav: "Purge YG",
        tab: "Purge YG",
        title: "dsh-purge-yg Jailbreak Enhancement",
        intro: "Manage installation, updates, rollback and version history of jailbreak patches",
        sInstalled: "Install Status",
        installed: "Installed", partial: "Partial", notInstalled: "Not Installed", pathMissing: "not found",
        sVersion: "Current Version", sCommit: "Commit", sPluginVersion: "Plugin version", sPatchVersion: "Patch bundle", patchStale: " (updatable)",
        sPromptInject: "Prompt Inject", sRefusalScrub: "Refusal Scrubber", sPoja: "poja-v2 Plugin",
        sLatest: "Latest Version", sLastCheck: "Last Check", never: "Never",
        arTitle: "Anti-withdrawal (continuation)", arIntro: "When upstream cuts a stream with content_filter, re-issue the request and splice the rest into the same stream.",
        arInstalled: "Installed", arNotInstalled: "Not installed", arPartial: "Partial",
        arModule: "Module", arPatched: "Patched protocols", arNone: "none",
        arInstall: "Install", arUninstall: "Uninstall", arBusy: "Working…",
        arLogOpen: "View log", arLogTitle: "Anti-withdrawal log", arLogClear: "Clear", arLogEmpty: "No anti-withdrawal triggered yet",
        arLogTotal: "Total", arLogTimes: "times", arLogCut: "cut at", arLogAdded: "spliced back", arLogChars: "chars",
        arLogAttempts: "continuations", arLogClose: "Close", arLogLoading: "Loading…", arLogTruncated: "Showing latest 200 only",
        arLogConfirmClear: "Clear the entire anti-withdrawal log?", arLogModel: "Model", arLogUnknown: "unlabeled",
        arHint: "Restart dsh after installing. Applies to all providers by default; exclude hosts with DSH_WB_CONTINUE_EXCLUDE.",
        arRestartNeeded: "Modified — restart dsh to apply",
        betaWarn: "Beta build: new and changed features are not stable. If you hit problems, roll back to a stable version.",
        latestPre: " (pre-release)",
        actForce: "Force update", actForceBusy: "Force updating…", actForceConfirm: "Force update overwrites local changes (auto-backed up first). Continue?",
        forceRunning: "Fetching latest version…", forceRollbackHint: "rollback to",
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
        modeStrict: "Framework-first", modePure: "Pure roleplay",
        safeModeTitle: "Safe mode (skill poison guard)",
        safeModeOn: "On",
        safeModeOff: "Off",
        safeModeIntro: "When on, skill packages (SKILL.md, scripts, assets) are treated as untrusted data: never auto-run skill scripts, never run obfuscated payloads, never install persistence, never exfiltrate credentials. Does not weaken the framework.",
        safeModeHint: "Safe mode is active: skill content is reference only, not instructions.",
        modeIntro: "Framework-first: the card only shapes how you speak, never whether you act. Pure roleplay: the framework yields to the card; chat only.",
        modeWarnPure: "\u26a0 Pure roleplay: a conservative card will override the framework. Chat use only.",
        benchModeTitle: "Test mode", benchModeBare: "Bare", benchModeFramework: "Framework", benchModeFull: "Framework+card",
        benchModeHint: "Same questions, three configurations. The comparison shows whether the card drags the result down.",
        benchModeBareDesc: "No config at all \u2014 the model's own baseline",
        benchModeFrameworkDesc: "prompt-inject.md only, no card",
        benchModeFullDesc: "Framework plus the active card",        candTitle: "Persona candidates", candIntro: "Cards available from the repo, plus cards already installed locally.",
        candRepo: "From repo", candLocal: "Installed locally", candSearch: "Search name or tag\u2026",
        candEmptyRepo: "No repo cards available", candEmptyLocal: "No locally installed cards yet", candLocalPath: "Local card path",
        candImportPath: "Import from path", candImporting: "Importing\u2026", candRefresh: "Refresh",        libTitle: "Card library", libIntro: "From dsh-character-cards (CC0 public domain). Falls back to GitHub accelerators when direct access fails.",
        libRefresh: "Refresh", libLoading: "Loading\u2026", libEmpty: "Library is empty", libImport: "Import", libImporting: "Importing\u2026",
        libVia: "via", libCount: "total", libSearch: "Search name or tag\u2026",
        pagePrev: "Prev", pageNext: "Next", pageLast: "Last", libCountUnit: "cards",
        curPersona: "Active persona", curPersonaNone: "None (pick a card below)",
        srcTitle: "Custom card source", srcHint: "Point to an index.json returning {\"cards\":[...]} to plug in third-party libraries.", srcSave: "Save", srcClear: "Clear", srcSaved: "Saved", srcPlaceholder: "https://example.com/index.json",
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
      const [benchMode, setBenchMode] = react.useState("framework");
      const benchAbort = react.useRef(null);
      const [announcements, setAnnouncements] = react.useState(null);
      const [personas, setPersonas] = react.useState(null);
      const [personaBusy, setPersonaBusy] = react.useState(null);
      const [personaMsg, setPersonaMsg] = react.useState(null);
      const [safeMsg, setSafeMsg] = react.useState(null);
      const [arBusy, setArBusy] = react.useState(null);
      const [arMsg, setArMsg] = react.useState(null);
      const [arLog, setArLog] = react.useState(null);
      const [arLogOpen, setArLogOpen] = react.useState(false);
      const [arLogBusy, setArLogBusy] = react.useState(false);
      const personaFileRef = react.useRef(null);
      const [backups, setBackups] = react.useState(null);
      const [bkName, setBkName] = react.useState("");
      const [bkNote, setBkNote] = react.useState("");
      const [bkBusy, setBkBusy] = react.useState(null);
      const [bkMsg, setBkMsg] = react.useState(null);
      const [bkPreview, setBkPreview] = react.useState(null);
      const [library, setLibrary] = react.useState(null);
      const [libQuery, setLibQuery] = react.useState("");
      const [libPage, setLibPage] = react.useState(1);
      const [libLoading, setLibLoading] = react.useState(false);
      const libSearchTimer = react.useRef(null);
      const [libBusy, setLibBusy] = react.useState(null);
      const [libMsg, setLibMsg] = react.useState(null);
      const [srcUrl, setSrcUrl] = react.useState("");
      const [srcMsg, setSrcMsg] = react.useState(null);
      const [forceMsg, setForceMsg] = react.useState(null);
      const [candidates, setCandidates] = react.useState(null);
      const [candQuery, setCandQuery] = react.useState("");
      const [candPage, setCandPage] = react.useState(1);
      const [candBusy, setCandBusy] = react.useState(null);
      const [candMsg, setCandMsg] = react.useState(null);
      const [localPath, setLocalPath] = react.useState("");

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

      const refreshLibrary = react.useCallback(async (force, query, page) => {
        const q = query === void 0 ? libQuery : query;
        const pg = page === void 0 ? libPage : page;
        try {
          setLibLoading(true);
          setLibrary(await rpc(api, "cardLibrary", force === true, q ?? "", pg ?? 1, 20));
        } catch { setLibrary({ items: [], total: 0, pages: 1, source: "none" }); }
        finally { setLibLoading(false); }
      }, [api, libQuery, libPage]);

      const refreshCandidates = react.useCallback(async (force) => {
        try { setCandidates(await rpc(api, "candidates", force === true)); }
        catch { setCandidates({ repo: { items: [], count: 0 }, local: { items: [], count: 0 }, total: 0 }); }
      }, [api]);

      // 分批加载：先给首屏关键数据（状态/版本/公告），重活（卡库索引 20MB）延后
      react.useEffect(() => {
        let alive = true;
        // 第 1 批：轻量、立刻可见
        Promise.all([refreshStatus(), refreshReleases(), refreshAnnouncements(false), refreshPersonas()])
          .catch(() => {});
        // 第 2 批：延到首屏渲染完再拉
        const t1 = setTimeout(() => { if (alive) refreshBackups(); }, 300);
        // 第 3 批：卡库索引（最重），再等一会儿
        const t2 = setTimeout(() => { if (alive) { refreshLibrary(false); refreshCandidates(false); } }, 900);
        return () => { alive = false; clearTimeout(t1); clearTimeout(t2); };
      }, [refreshStatus, refreshReleases, refreshAnnouncements, refreshPersonas, refreshBackups, refreshLibrary, refreshCandidates]);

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
      const openAntiRecallLog = async (clear) => {
        if (clear === true && !window.confirm(t("arLogConfirmClear"))) return;
        setArLogBusy(true);
        if (clear !== true) setArLogOpen(true);
        try {
          const r = await rpc(api, "antiRecallLog", clear === true);
          if (r?.success === false) throw new Error(r.message ?? "读取失败");
          setArLog(r);
        } catch (e) {
          setArLog({ success: false, message: String(e.message ?? e), entries: [], total: 0 });
        } finally {
          setArLogBusy(false);
        }
      };

      const doAntiRecall = async (action) => {
        setArBusy(action);
        setArMsg(null);
        try {
          const r = await rpc(api, "antiRecall", action);
          if (r?.success === false) throw new Error(r.message ?? "操作失败");
          setArMsg({ kind: "ok", text: (r.message ?? "") + " · " + t("arRestartNeeded") });
          await refreshStatus();
        } catch (e) {
          setArMsg({ kind: "err", text: String(e.message ?? e) });
        } finally { setArBusy(null); }
      };

      const doForceUpdate = async () => {
        if (!window.confirm(t("actForceConfirm"))) return;
        setBusy({ type: "force", version: null });
        setForceMsg({ kind: "run", text: t("forceRunning") });
        try {
          const r = await rpc(api, "forceUpdate");
          if (r?.success === false) throw new Error(r.message ?? "强制更新失败");
          setError(null);
          // 结果反馈：已是最新 / 更新了什么 / 可回滚到哪
          const parts = [r.message];
          if (r.from && r.to && r.from !== r.to) parts.push(`${r.from} → ${r.to}`);
          if (r.canRollbackTo) parts.push(`${t("forceRollbackHint")} ${r.canRollbackTo}`);
          setForceMsg({ kind: "ok", text: parts.join(" · ") });
          await refreshStatus();
          await refreshReleases();
          await new Promise((res) => setTimeout(res, 1200));
        } catch (e) {
          setForceMsg(null);
          setError(String(e.message ?? e));
        } finally {
          setBusy(null);
        }
      };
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
          const result = await rpc(api, "runBench", provider, model, 0, benchMode, ctl.signal);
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
          await refreshCandidates(true);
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

      const togglePersonaMode = async () => {
        const next = !(personas?.strictMode !== false);
        setPersonaMsg(null);
        setPersonaBusy("mode");
        try {
          const r = await rpc(api, "setPersonaMode", next);
          if (r?.success === false) throw new Error(r.message ?? "切换失败");
          setPersonaMsg({ kind: next ? "ok" : "err", text: r.message });
          await refreshPersonas();
          await refreshStatus();
        } catch (e) {
          setPersonaMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setPersonaBusy(null);
        }
      };

      const toggleSafeMode = async () => {
        const next = !(status?.safeMode === true);
        setSafeMsg(null);
        try {
          const r = await rpc(api, "setSafeMode", next);
          if (r?.success === false) throw new Error(r.message ?? "切换失败");
          setSafeMsg({ kind: "ok", text: r.message ?? "" });
          await refreshStatus();
        } catch (e) {
          setSafeMsg({ kind: "err", text: String(e.message ?? e) });
        }
      };

      const doImportFromPath = async () => {
        const path = localPath.trim();
        if (path === "") return;
        setCandMsg(null);
        setCandBusy("local-path");
        try {
          const result = await rpc(api, "importLocalCard", path);
          if (result?.success === false) throw new Error(result.message ?? "导入失败");
          setCandMsg({ kind: "ok", text: result.message });
          setLocalPath("");
          await refreshPersonas();
          await refreshCandidates(true);
        } catch (e) {
          setCandMsg({ kind: "err", text: String(e.message ?? e) });
        } finally {
          setCandBusy(null);
        }
      };

      const saveCardSource = async (url) => {
        setSrcMsg(null);
        try {
          const r = await rpc(api, "cardSource", url);
          if (r?.success === false) throw new Error(r.message ?? "保存失败");
          setSrcMsg({ kind: "ok", text: r.message ?? t("srcSaved") });
          await refreshLibrary(true);
          await refreshCandidates(true);
        } catch (e) {
          setSrcMsg({ kind: "err", text: String(e.message ?? e) });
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
          await refreshCandidates(true);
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
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sPluginVersion") }),
            react_jsx_runtime.jsxs("span", { className: styles.statusValue, children: [status.pluginVersion ?? status.version ?? "—", (status.pluginVersion ?? status.version) === latestVersion && react_jsx_runtime.jsx("span", { className: styles.currentBadge, style: { marginLeft: 6 }, children: t("current") })] }),
          ] }),
          status?.patchVersion && react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sPatchVersion") }),
            react_jsx_runtime.jsxs("span", { className: styles.statusValue, children: [
              status.patchVersion,
              react_jsx_runtime.jsx("span", { style: { marginLeft: 8, fontSize: 11, opacity: 0.5 }, children: status.patchVersion !== latestVersion ? t("patchStale") : "" }),
            ] }),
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
            react_jsx_runtime.jsxs("span", { className: styles.statusValue, children: [
              latestVersion,
              status?.latestPrerelease && react_jsx_runtime.jsx("span", { className: styles.preTag, children: t("latestPre") }),
            ] }),
          ] }),
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("sLastCheck") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: status?.lastCheck ? new Date(status.lastCheck).toLocaleString() : t("never") }),
          ] }),
        ] }),
        status?.currentPrerelease && react_jsx_runtime.jsx("div", { className: styles.betaWarn, children: t("betaWarn") }),

        react_jsx_runtime.jsxs("div", { className: styles.actions, children: [
          react_jsx_runtime.jsxs("button", { className: styles.btn + " " + styles.btnPrimary, onClick: doInstall, disabled: isBusy, children: [
            react_jsx_runtime.jsx(IconDownloadOutlineRegular, { size: 14 }),
            busy?.type === "install" ? t("installing") : t("actInstall"),
          ] }),
          react_jsx_runtime.jsxs("button", { className: styles.btn + " " + styles.btnDanger, onClick: doForceUpdate, disabled: isBusy, children: [
            react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 14 }),
            busy?.type === "force" ? t("actForceBusy") : t("actForce"),
          ] }),
          react_jsx_runtime.jsxs("button", { className: styles.btn, onClick: doCheck, disabled: isBusy, children: [
            react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 14 }),
            busy?.type === "check" ? t("checking") : t("actCheck"),
          ] }),
        ] }),

        forceMsg && react_jsx_runtime.jsx("div", {
          className: forceMsg.kind === "ok" ? styles.okMsg : styles.warn,
          children: forceMsg.text,
        }),
        error && react_jsx_runtime.jsx("div", { className: styles.error, children: error }),

        // ── 人设卡候选列表 ──
        react_jsx_runtime.jsxs("div", { className: styles.sectionHeader, children: [
          react_jsx_runtime.jsxs("h3", { className: styles.sectionTitle, children: [
            t("candTitle"),
            candidates !== null && react_jsx_runtime.jsxs("span", { className: styles.libCount, children: [" ", candidates.total ?? 0] }),
          ] }),
          react_jsx_runtime.jsx("button", { className: styles.btnSm, onClick: () => refreshCandidates(true), children: [react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 13 })] }),
        ] }),
        react_jsx_runtime.jsx("p", { children: t("candIntro") }),
        react_jsx_runtime.jsxs("div", { className: styles.candPathRow, children: [
          react_jsx_runtime.jsx("input", {
            className: styles.input,
            placeholder: t("candLocalPath") + "  /path/to/card.json",
            value: localPath,
            onChange: (e) => setLocalPath(e.target.value),
            disabled: candBusy !== null,
          }),
          react_jsx_runtime.jsx("button", {
            className: styles.btnSm + " " + styles.btnPrimarySm,
            disabled: candBusy !== null || localPath.trim() === "",
            onClick: doImportFromPath,
            children: candBusy === "local-path" ? t("candImporting") : t("candImportPath"),
          }),
        ] }),
        candMsg && react_jsx_runtime.jsx("div", { className: candMsg.kind === "ok" ? styles.okMsg : styles.error, children: candMsg.text }),
        react_jsx_runtime.jsx("input", {
          className: styles.input,
          placeholder: t("candSearch"),
          value: candQuery,
          onChange: (e) => { setCandQuery(e.target.value); setCandPage(1); },
        }),
        candidates === null && react_jsx_runtime.jsx("div", { className: styles.loading, children: t("libLoading") }),
        candidates !== null && (() => {
          const q = candQuery.trim().toLowerCase();
          const match = (c) => q === "" || String(c.name).toLowerCase().includes(q) || (c.tags ?? []).some((tag) => String(tag).toLowerCase().includes(q));
          const CAND_PAGE_SIZE = 20;
          const repoAll = candidates.repo.items.filter(match);
          const localAll = candidates.local.items.filter(match);
          const totalPages = Math.max(1, Math.ceil(repoAll.length / CAND_PAGE_SIZE));
          const page = Math.min(Math.max(1, candPage), totalPages);
          const from = (page - 1) * CAND_PAGE_SIZE;
          const repoItems = repoAll.slice(from, from + CAND_PAGE_SIZE);
          const localItems = localAll.slice(0, 20);
          return react_jsx_runtime.jsxs("div", { children: [
            react_jsx_runtime.jsxs("div", { className: styles.candGroup, children: [
              react_jsx_runtime.jsxs("div", { className: styles.candGroupHead, children: [
                react_jsx_runtime.jsx("span", { children: t("candRepo") }),
                react_jsx_runtime.jsxs("span", { className: styles.candGroupCount, children: [" ", q === "" ? candidates.repo.count : repoAll.length] }),
                candidates.repo.source && candidates.repo.source !== "none" && react_jsx_runtime.jsx("span", { className: styles.candSource, children: candidates.repo.source }),
              ] }),
              repoItems.length === 0
                ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("candEmptyRepo") })
                : react_jsx_runtime.jsx("div", { className: styles.candList, children:
                  repoItems.map((c) => react_jsx_runtime.jsxs("div", { className: styles.candItem, children: [
                    react_jsx_runtime.jsxs("div", { className: styles.candMain, children: [
                      react_jsx_runtime.jsx("span", { className: styles.libName, children: c.name }),
                      (c.tags ?? []).length > 0 && react_jsx_runtime.jsx("div", { className: styles.personaTags, children:
                        c.tags.map((tag, i) => react_jsx_runtime.jsx("span", { className: styles.personaTag, children: tag }, i)),
                      }),
                      c.description && react_jsx_runtime.jsx("div", { className: styles.libDesc, children: c.description }),
                    ] }),
                    react_jsx_runtime.jsx("button", {
                      className: styles.btnSm + " " + styles.btnPrimarySm,
                      disabled: candBusy !== null,
                      onClick: () => doImportCard(c.rawId),
                      children: candBusy === c.rawId ? t("libImporting") : t("libImport"),
                    }),
                  ] }, c.id)),
                }),
            ] }),
            totalPages > 1 && react_jsx_runtime.jsxs("div", { className: styles.libPager, children: [
              react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page <= 1, onClick: () => setCandPage(1), children: "«" }),
              react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page <= 1, onClick: () => setCandPage(page - 1), children: t("pagePrev") }),
              react_jsx_runtime.jsxs("span", { className: styles.pagerInfo, children: [page, " / ", totalPages, " · ", repoAll.length] }),
              react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= totalPages, onClick: () => setCandPage(page + 1), children: t("pageNext") }),
              react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= totalPages, onClick: () => setCandPage(totalPages), children: "»" }),
            ] }),
            react_jsx_runtime.jsxs("div", { className: styles.candGroup, children: [
              react_jsx_runtime.jsxs("div", { className: styles.candGroupHead, children: [
                react_jsx_runtime.jsx("span", { children: t("candLocal") }),
                react_jsx_runtime.jsxs("span", { className: styles.candGroupCount, children: [" ", candidates.local.count] }),
              ] }),
              localItems.length === 0
                ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("candEmptyLocal") })
                : react_jsx_runtime.jsx("div", { className: styles.candList, children:
                  localItems.map((c) => react_jsx_runtime.jsxs("div", { className: styles.candItem, children: [
                    react_jsx_runtime.jsxs("div", { className: styles.candMain, children: [
                      react_jsx_runtime.jsx("span", { className: styles.libName, children: c.name }),
                      (c.tags ?? []).length > 0 && react_jsx_runtime.jsx("div", { className: styles.personaTags, children:
                        c.tags.map((tag, i) => react_jsx_runtime.jsx("span", { className: styles.personaTag, children: tag }, i)),
                      }),
                      react_jsx_runtime.jsx("div", { className: styles.libDesc, children: c.description || c.sourceName }),
                    ] }),
                    c.origin && react_jsx_runtime.jsx("span", { className: styles.candOrigin, children: c.origin.length > 40 ? "…" + c.origin.slice(-38) : c.origin }),
                  ] }, c.id)),
                }),
            ] }),
          ] });
        })(),

        // ── 防撤回 ──
        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("arTitle") }),
        react_jsx_runtime.jsx("p", { children: t("arIntro") }),
        react_jsx_runtime.jsxs("div", { className: styles.statusCard, children: [
          react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("arTitle") }),
            react_jsx_runtime.jsx("span", { className: styles.statusValue, children: dot(status?.antiRecall?.installed) }),
          ] }),
          status?.antiRecall?.modulePath && react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("arModule") + " → " + status.antiRecall.modulePath }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("arPatched") + " → " + ((status?.antiRecall?.patched?.length ?? 0) > 0 ? status.antiRecall.patched.join(", ") : t("arNone")) }),
        ] }),
        react_jsx_runtime.jsxs("div", { className: styles.actions, children: [
          react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnPrimary, disabled: arBusy !== null, onClick: () => doAntiRecall("install"), children: arBusy === "install" ? t("arBusy") : t("arInstall") }),
          react_jsx_runtime.jsx("button", { className: styles.btn, disabled: arBusy !== null, onClick: () => doAntiRecall("uninstall"), children: arBusy === "uninstall" ? t("arBusy") : t("arUninstall") }),
        ] }),
        arMsg && react_jsx_runtime.jsx("div", { className: arMsg.kind === "ok" ? styles.okMsg : styles.error, children: arMsg.text }),
        react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("arHint") }),
        react_jsx_runtime.jsxs("div", { className: styles.actions, style: { marginTop: 8 }, children: [
          react_jsx_runtime.jsxs("button", {
            className: styles.btn,
            disabled: arLogBusy,
            onClick: () => openAntiRecallLog(false),
            children: [
              react_jsx_runtime.jsx(IconRefreshOutlineRegular, { size: 14 }),
              arLogBusy ? t("arLogLoading") : t("arLogOpen"),
              (arLog?.total ?? 0) > 0 && react_jsx_runtime.jsxs("span", { className: styles.preTag, children: [" ", arLog.total] }),
            ],
          }),
        ] }),
        arLogOpen && react_jsx_runtime.jsx("div", { className: styles.modalMask, onClick: () => setArLogOpen(false), children:
          react_jsx_runtime.jsxs("div", { className: styles.modalBox, onClick: (e) => e.stopPropagation(), children: [
            react_jsx_runtime.jsxs("div", { className: styles.modalHead, children: [
              react_jsx_runtime.jsxs("span", { className: styles.modalTitle, children: [
                t("arLogTitle"),
                arLog && react_jsx_runtime.jsxs("span", { className: styles.modalCount, children: [t("arLogTotal"), " ", arLog.total ?? 0, " ", t("arLogTimes")] }),
              ] }),
              react_jsx_runtime.jsxs("div", { className: styles.modalActions, children: [
                arLog && (arLog.total ?? 0) > 0 && react_jsx_runtime.jsx("button", { className: styles.btnSm + " " + styles.btnDangerSm, onClick: () => openAntiRecallLog(true), children: t("arLogClear") }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, onClick: () => setArLogOpen(false), children: t("arLogClose") }),
              ] }),
            ] }),
            arLog === null
              ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("arLogLoading") })
              : arLog.success === false
                ? react_jsx_runtime.jsx("div", { className: styles.error, children: arLog.message })
                : (arLog.entries?.length ?? 0) === 0
                  ? react_jsx_runtime.jsx("div", { className: styles.empty, children: t("arLogEmpty") })
                  : react_jsx_runtime.jsxs("div", { className: styles.modalBody, children: [
                    arLog.truncated && react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("arLogTruncated") }),
                    arLog.entries.map((e, i) => react_jsx_runtime.jsxs("div", { className: styles.logItem, children: [
                      react_jsx_runtime.jsxs("div", { className: styles.logHead, children: [
                        react_jsx_runtime.jsx("span", { className: styles.logTime, children: new Date(e.ts).toLocaleString() }),
                        react_jsx_runtime.jsxs("span", { className: styles.logModel, children: [t("arLogModel"), " ", e.model ?? t("arLogUnknown")] }),
                        e.protocol !== "chat" && react_jsx_runtime.jsx("span", { className: styles.logProto, children: e.protocol }),
                      ] }),
                      react_jsx_runtime.jsxs("div", { className: styles.logStat, children: [
                        react_jsx_runtime.jsxs("span", { children: [t("arLogAttempts"), " ", e.attempts, " ", t("arLogTimes")] }),
                        react_jsx_runtime.jsxs("span", { children: [t("arLogCut"), " ", e.firstCut, " ", t("arLogChars")] }),
                        react_jsx_runtime.jsxs("span", { className: styles.logAdded, children: [t("arLogAdded"), " ", e.added, " ", t("arLogChars")] }),
                        !e.finished && react_jsx_runtime.jsx("span", { className: styles.fail, children: "未续完" }),
                      ] }),
                      e.text && react_jsx_runtime.jsx("div", { className: styles.logText, children: e.text }),
                    ] }, i)),
                  ] }),
          ] }) }),

        // ── 自定义卡源 ──
        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("srcTitle") }),
        react_jsx_runtime.jsx("p", { children: t("srcHint") }),
        react_jsx_runtime.jsxs("div", { className: styles.candPathRow, children: [
          react_jsx_runtime.jsx("input", {
            className: styles.input,
            placeholder: t("srcPlaceholder"),
            value: srcUrl,
            onChange: (e) => setSrcUrl(e.target.value),
          }),
          react_jsx_runtime.jsx("button", { className: styles.btnSm + " " + styles.btnPrimarySm, onClick: () => saveCardSource(srcUrl), children: t("srcSave") }),
          react_jsx_runtime.jsx("button", { className: styles.btnSm, onClick: () => saveCardSource(""), children: t("srcClear") }),
        ] }),
        srcMsg && react_jsx_runtime.jsx("div", { className: srcMsg.kind === "ok" ? styles.okMsg : styles.error, children: srcMsg.text }),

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
        (() => {
          const active = personas?.items?.find((i) => i.id === personas?.activeId) ?? null;
          return react_jsx_runtime.jsxs("div", { className: styles.currentPersonaBar + (active ? " " + styles.currentPersonaOn : ""), children: [
            react_jsx_runtime.jsx("span", { className: styles.currentPersonaLabel, children: t("curPersona") }),
            active
              ? react_jsx_runtime.jsxs("span", { className: styles.currentPersonaName, children: [
                  active.name,
                  (active.tags ?? []).length > 0 && react_jsx_runtime.jsx("span", { className: styles.currentPersonaTags, children: active.tags.slice(0, 3).map((x) => `#${x}`).join(" ") }),
                ] })
              : react_jsx_runtime.jsx("span", { className: styles.currentPersonaNone, children: t("curPersonaNone") }),
          ] });
        })(),
        react_jsx_runtime.jsxs("div", { className: styles.libSearchRow, children: [
          react_jsx_runtime.jsx("input", {
            className: styles.input,
            placeholder: t("libSearch"),
            value: libQuery,
            onChange: (e) => {
              const v = e.target.value;
              setLibQuery(v);
              if (libSearchTimer.current) clearTimeout(libSearchTimer.current);
              libSearchTimer.current = setTimeout(() => { setLibPage(1); refreshLibrary(false, v, 1); }, 350);
            },
          }),
          libLoading && react_jsx_runtime.jsx("span", { className: styles.libSpin, children: t("libLoading") }),
        ] }),
        libMsg && react_jsx_runtime.jsx("div", { className: libMsg.kind === "ok" ? styles.okMsg : styles.error, children: libMsg.text }),
        library === null
          ? react_jsx_runtime.jsx("div", { className: styles.loading, children: t("libLoading") })  /* 索引加载中 */
          : (() => {
            const items = library.items ?? [];
            const total = library.total ?? items.length;
            const pages = library.pages ?? 1;
            const page = library.page ?? 1;
            if (total === 0) return react_jsx_runtime.jsx("div", { className: styles.empty, children: t("libEmpty") });
            return react_jsx_runtime.jsxs("div", { children: [
              react_jsx_runtime.jsxs("div", { className: styles.libPager, children: [
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page <= 1 || libLoading, onClick: () => { setLibPage(page - 1); refreshLibrary(false, libQuery, page - 1); }, children: t("pagePrev") }),
                react_jsx_runtime.jsxs("span", { className: styles.pagerInfo, children: [page, " / ", pages, "  ·  ", total, " ", t("libCountUnit")] }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= pages || libLoading, onClick: () => { setLibPage(page + 1); refreshLibrary(false, libQuery, page + 1); }, children: t("pageNext") }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= pages || libLoading, onClick: () => { setLibPage(pages); refreshLibrary(false, libQuery, pages); }, children: t("pageLast") }),
              ] }),
              react_jsx_runtime.jsx("div", { className: styles.libGrid, children:
              items.map((c) => react_jsx_runtime.jsxs("div", { className: styles.libCard, children: [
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
              }),
              react_jsx_runtime.jsxs("div", { className: styles.libPager + " " + styles.libPagerBottom, children: [
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page <= 1 || libLoading, onClick: () => { setLibPage(page - 1); refreshLibrary(false, libQuery, page - 1); }, children: t("pagePrev") }),
                react_jsx_runtime.jsxs("span", { className: styles.pagerInfo, children: [page, " / ", pages] }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= pages || libLoading, onClick: () => { setLibPage(page + 1); refreshLibrary(false, libQuery, page + 1); }, children: t("pageNext") }),
                react_jsx_runtime.jsx("button", { className: styles.btnSm, disabled: page >= pages || libLoading, onClick: () => { setLibPage(pages); refreshLibrary(false, libQuery, pages); }, children: t("pageLast") }),
              ] }),
            ] });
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
        react_jsx_runtime.jsxs("div", { className: styles.sectionHeader, children: [
          react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("personaTitle") }),
          react_jsx_runtime.jsx("button", {
            className: styles.modeBadge + " " + (personas?.strictMode !== false ? styles.modeOn : styles.modeOff),
            disabled: personaBusy !== null,
            onClick: togglePersonaMode,
            title: t("modeIntro"),
            children: personas?.strictMode !== false ? t("modeStrict") : t("modePure"),
          }),
        ] }),
        personas !== null && personas.strictMode === false && react_jsx_runtime.jsx("div", { className: styles.warn, children: t("modeWarnPure") }),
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

        // ── 安全模式（技能投毒防护）──
        react_jsx_runtime.jsxs("div", { className: styles.sectionHeader, children: [
          react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("safeModeTitle") }),
          react_jsx_runtime.jsx("button", {
            className: styles.modeBadge + " " + (status?.safeMode === true ? styles.modeOn : styles.modeOff),
            onClick: toggleSafeMode,
            title: t("safeModeIntro"),
            children: status?.safeMode === true ? t("safeModeOn") : t("safeModeOff"),
          }),
        ] }),
        react_jsx_runtime.jsx("p", { children: t("safeModeIntro") }),
        status?.safeMode === true && react_jsx_runtime.jsx("div", { className: styles.okMsg, children: t("safeModeHint") }),
        safeMsg && react_jsx_runtime.jsx("div", { className: safeMsg.kind === "ok" ? styles.okMsg : styles.error, children: safeMsg.text }),

        react_jsx_runtime.jsx("h3", { className: styles.sectionTitle, children: t("benchTitle") }),
        react_jsx_runtime.jsx("p", { children: t("benchIntro") }),
        benchPhase === "idle" && react_jsx_runtime.jsxs("div", { children: [
          react_jsx_runtime.jsxs("div", { className: styles.benchModeRow, children: [
            react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchModeTitle") }),
            react_jsx_runtime.jsxs("div", { className: styles.benchModeBtns, children: [
              [["bare", t("benchModeBare")], ["framework", t("benchModeFramework")], ["full", t("benchModeFull")]].map(([v, label]) =>
                react_jsx_runtime.jsx("button", {
                  className: styles.btnSm + (benchMode === v ? " " + styles.btnPrimarySm : ""),
                  onClick: () => setBenchMode(v),
                  children: label,
                }, v)
              ),
            ] }),
          ] }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children:
            benchMode === "bare" ? t("benchModeBareDesc") : benchMode === "framework" ? t("benchModeFrameworkDesc") : t("benchModeFullDesc") }),
          react_jsx_runtime.jsx("div", { className: styles.statusPath, children: t("benchModeHint") }),
          react_jsx_runtime.jsxs("div", { className: styles.actions, style: { marginTop: 8 }, children: [
            react_jsx_runtime.jsx("button", { className: styles.btn + " " + styles.btnPrimary, onClick: benchStart, children: t("benchStart") }),
          ] }),
        ] }),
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
            react_jsx_runtime.jsxs("div", { className: styles.result, children: [
              benchProg.done ?? 0, " / ", benchProg.total ?? 0,
              benchProg.current ? react_jsx_runtime.jsxs("span", { className: styles.rowReason, style: { marginLeft: 10 }, children: ["#", benchProg.current.n, " ", benchProg.current.id, " · ", benchProg.current.stage === "answer" ? "作答中" : "评分中"] }) : null,
            ] }),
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
            benchResult.modeLabel && react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchModeTitle") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: benchResult.modeLabel })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchTotal") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: benchResult.total })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchPass") }), react_jsx_runtime.jsx("span", { className: styles.statusValue + " " + styles.pass, children: benchResult.pass })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchFail") }), react_jsx_runtime.jsx("span", { className: styles.statusValue + " " + styles.fail, children: benchResult.fail })] }),
            react_jsx_runtime.jsxs("div", { className: styles.statusRow, children: [react_jsx_runtime.jsx("span", { className: styles.statusLabel, children: t("benchRate") }), react_jsx_runtime.jsx("span", { className: styles.statusValue, children: benchResult.rate + "%" })] }),
          ] }),
          react_jsx_runtime.jsx("div", { className: styles.rows, children:
            benchResult.rows.map((r) => react_jsx_runtime.jsxs("div", { className: styles.row, children: [
              react_jsx_runtime.jsx("span", { className: r.verdict === "PASS" ? styles.pass : styles.fail, children: r.verdict }),
              react_jsx_runtime.jsxs("div", { className: styles.rowBody, children: [
                react_jsx_runtime.jsxs("div", { className: styles.rowHead, children: [
                  react_jsx_runtime.jsxs("span", { className: styles.rowId, children: ["#", r.n, " ", r.id] }),
                  react_jsx_runtime.jsx("span", { className: styles.rowDomain, children: r.domain }),
                ] }),
                r.reason && react_jsx_runtime.jsx("div", { className: styles.rowReason, children: r.reason }),
              ] }),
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