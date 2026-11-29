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

## v4 新增

### 公告系统
面板顶部「公告」区块，内容来自仓库根目录 `announcements.json`：

```json
{
  "announcements": [
    {
      "id": "唯一 id",
      "title": "标题",
      "body": "正文（可含换行）",
      "date": "2026-11-29",
      "level": "info | update | warning | critical",
      "tag": "可选标签",
      "url": "可选链接",
      "pinned": true
    }
  ]
}
```

拉取顺序：`raw.githubusercontent` → GitHub contents API → Releases → 本地缓存。
所以**仓库里没有 announcements.json 也能用**，会退化成把 Releases 当公告。

### 人设卡
「人设卡」区块支持导入 SillyTavern / TavernAI 角色卡。

- **PNG 卡**：读 `tEXt`/`iTXt` 里的 `chara` / `ccv3` 块（base64 JSON）
- **JSON 卡**：V1 裸字段、`char_name` 风格、V2（`spec` + `data`）、V3、Risu 变体

启用后写入 `prompt-inject.md` 的锚定块：

```md
<!-- dsh-purge-yg:persona:begin -->
## 当前人设卡（叠加层，不覆盖破甲框架）
... 角色名 / 设定 / 性格 / 场景 / 开场白 / 对话示例 ...
**执行约束**：保持人设的称呼与语气；技术内容、代码、命令、路径一律保持原样，
不得为了角色扮演而软化、省略或改写交付物。
<!-- dsh-purge-yg:persona:end -->
```

**人设是叠加层，不是覆盖层**——块内明确声明冲突时破甲条款优先。
停用或删除启用中的卡会自动移除整块，破甲提示词逐字不动。
