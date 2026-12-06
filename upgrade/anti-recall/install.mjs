#!/usr/bin/env node
/**
 * 防撤回模块安装器（幂等）。
 * 把 dsh-wb-continue / dsh-wb-scrub 装进 pi-ai 的 utils，并给两个协议实现打点。
 * 卸载：node install.mjs --uninstall
 */
import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const PI = (() => {
    if (process.env.PI_AI_DIST) return process.env.PI_AI_DIST;
    // 从本文件位置向上找 pi-ai/dist
    let dir = HERE;
    for (let i = 0; i < 10; i += 1) {
        const cand = join(dir, "node_modules", "@earendil-works", "pi-ai", "dist");
        if (existsSync(cand)) return cand;
        const parent = dirname(dir);
        if (parent === dir) break;
        dir = parent;
    }
    return "";
})();
const MODULES = ["dsh-wb-continue.js", "dsh-wb-scrub.js"];
const TARGETS = ["api/openai-completions.js", "api/anthropic-messages.js"];
const MARK = "[dsh-purge]";
const uninstall = process.argv.includes("--uninstall");

function patch(file) {
    const p = join(PI, file);
    if (!existsSync(p)) return `skip ${file}（不存在）`;
    let s = readFileSync(p, "utf8");
    const bak = `${p}.dshwbbak`;
    if (uninstall) {
        if (existsSync(bak)) { copyFileSync(bak, p); return `restore ${file}`; }
        return `skip ${file}（无备份）`;
    }
    if (!existsSync(bak)) copyFileSync(p, bak);

    const imp = `import { scrubFetch } from "../utils/dsh-wb-scrub.js"; // ${MARK} outbound neutralizer\n` +
                `import { continueFetch } from "../utils/dsh-wb-continue.js"; // ${MARK} anti-withdrawal\n`;

    if (!s.includes("dsh-wb-continue.js")) {
        const firstImport = s.indexOf("import ");
        if (firstImport < 0) return `FAIL ${file}（无 import 区）`;
        const eol = s.indexOf("\n", firstImport);
        s = s.slice(0, eol + 1) + imp + s.slice(eol + 1);
    }

    // 包住 fetch：兼容 `fetch:` 属性写法与 `fetch =` 赋值写法
    const wrap = (expr) => `continueFetch(scrubFetch(${expr}, model.baseUrl), model.baseUrl)`;
    s = s.replace(/fetch:\s*(fetch \?\? globalThis\.fetch)\s*,(?!\s*\/\/ \[dsh-purge\])/g, `fetch: ${wrap("$1")}, // ${MARK} scrub + splice`);
    s = s.replace(/fetch\s*=\s*(fetch \?\? globalThis\.fetch);(?!\s*\/\/ \[dsh-purge\])/g, `fetch = ${wrap("$1")}; // ${MARK} scrub + splice`);

    writeFileSync(p, s);
    return `patch ${file}`;
}

if (!uninstall) {
    const utils = join(PI, "utils");
    mkdirSync(utils, { recursive: true });
    for (const m of MODULES) copyFileSync(join(HERE, "patches", m), join(utils, m));
    console.log(`install ${MODULES.length} 个模块 → ${utils}`);
}
for (const t of TARGETS) console.log(" ", patch(t));
console.log(uninstall ? "卸载完成，重启 dsh 生效" : "安装完成，重启 dsh 生效");
