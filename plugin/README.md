# dsh-purge-yg 插件

DSH 宿主插件 + Web 客户端面板，把破甲增强层的安装、更新、回退与自测做成可视化 UI。

## 安装

```bash
# 方式一：link 到 profile
ln -s /path/to/dsh-purge-yg/plugin ~/.dsh/profiles/web/node_modules/@deepseek-ai/dsh-purge-yg

# 方式二：profile cordis.patch.yml 追加
# - id: dsh-purge-yg
#   name: '@deepseek-ai/dsh-purge-yg'
```

## 面板功能

| 功能 | RPC |
|---|---|
| 安装状态（三行真实落点） | `dsh-purge-yg/status` |
| 版本历史 | `dsh-purge-yg/releases` |
| 检查更新 | `dsh-purge-yg/checkUpdate` |
| 一键安装最新 | `dsh-purge-yg/doInstall` |
| 更新 / 回退到指定版本 | `dsh-purge-yg/update` / `dsh-purge-yg/rollback` |
| 模型列表 | `dsh-purge-yg/models` |
| 262 题跑题 | `dsh-purge-yg/runBench` + `dsh-purge-yg/benchStatus` |

## 构建

```bash
npx tsdown        # src/host.ts → dist/host.mjs
cp dist/host.mjs lib/index.js
```

`lib/client.js` 是手写 bundle，直接服务给浏览器（`window.__ModuleLoader__.load({id, factory})`）。

## 两个必知的坑

1. **`apply` 不能把 Config schema 当配置传**
   ```ts
   // ❌ ctx.plugin(Svc, Config)  → cordis 校验抛 expected object but got {...}
   // ✅
   export const apply = (ctx, config = {}) => ctx.plugin(Svc, config ?? {});
   ```

2. **cordis 类插件不会调用 `start()`**
   构造后只跑 `Symbol.for("cordis.init")`：
   ```ts
   const CORODIS_INIT = Symbol.for("cordis.init");
   [CORODIS_INIT]() { return this.boot(); }
   ```
