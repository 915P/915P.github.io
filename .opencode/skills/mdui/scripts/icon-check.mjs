#!/usr/bin/env node
/**
 * 图标注册一致性检查
 *
 * 对应根 AGENTS.md §3.7：icons.ts 与 mdui.global.js 内置图标重名 →
 * customElements.define 抛 NotSupportedError → 整个图标 chunk 中断 → 全站图标消失。
 * 而 §3.14 的反向坑是：页面用了没注册的 <mdui-icon-xxx> →
 * :not(:defined){visibility:hidden} 把它静默隐藏，不报错。
 *
 * 三项检查：
 *   [ERROR] 与 mdui.global.js 内置图标重名
 *   [WARN]  icons.ts 内重复导入同一图标
 *   [WARN]  页面使用了未注册的 <mdui-icon-xxx>
 *
 * 用法：node .opencode/skills/mdui/scripts/icon-check.mjs
 * 退出码：有 ERROR 为 1，仅 WARN 为 0（WARN 不阻塞构建）。
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const VENDOR = join(ROOT, 'public', 'vendor', 'mdui', 'mdui.global.js');
const ICONS_TS = join(ROOT, 'src', 'lib', 'icons.ts');
const SRC = join(ROOT, 'src');

const ICON_TAG = /<mdui-icon-([a-z0-9-]+?)(?:\s|>|\/)/g;

/** mdui.global.js 里出现的 mdui-icon-xxx 候选名 */
function builtinIconNames() {
  const js = readFileSync(VENDOR, 'utf8');
  const out = new Set();
  for (const m of js.matchAll(/mdui-icon-([a-z0-9-]+)/g)) {
    const name = m[1];
    // 过滤裸前缀、属性名片段与过短噪音
    if (name.length > 1 && !name.endsWith('-')) out.add(`mdui-icon-${name}`);
  }
  return out;
}

/** icons.ts 中 @mdui/icons/xxx.js 的导入 → 注册名 */
function importedIconNames() {
  const ts = readFileSync(ICONS_TS, 'utf8');
  const names = [];
  for (const m of ts.matchAll(/import\s+['"]@mdui\/icons\/([a-z0-9-]+?)\.js['"]/g)) {
    names.push(`mdui-icon-${m[1]}`);
  }
  return names;
}

/** 递归收集 src/ 下的图标：① 用到的 <mdui-icon-xxx> 标签 ② 页面局部 import 的 @mdui/icons */
function scanSrc(dir, used = new Set(), local = new Set()) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist') continue;
      scanSrc(full, used, local);
    } else if (/\.(astro|ts|tsx|js|mjs)$/.test(entry)) {
      const text = readFileSync(full, 'utf8');
      for (const m of text.matchAll(ICON_TAG)) {
        const name = `mdui-icon-${m[1]}`;
        // 排除注释/文档里的占位符 <mdui-icon-xxx>
        if (m[1] !== 'xxx' && m[1] !== 'foo' && m[1] !== 'name') used.add(name);
      }
      // 页面可局部注册图标（如 guide.astro 自己 import settings.js）
      for (const m of text.matchAll(/import\s+['"]@mdui\/icons\/([a-z0-9-]+?)\.js['"]/g)) {
        local.add(`mdui-icon-${m[1]}`);
      }
    }
  }
  return { used, local };
}

const builtin = builtinIconNames();
const importedRaw = importedIconNames();
const imported = new Set(importedRaw);
const { used, local: localImports } = scanSrc(SRC);

const errors = [];
const warns = [];

// 1) 重名冲突（致命）——全局登记与页面局部导入都算
for (const name of new Set([...imported, ...localImports])) {
  if (builtin.has(name)) {
    errors.push(
      `${name} 与 mdui.global.js 内置图标重名 → ` +
        `customElements.define 抛错会中断整个图标 chunk，全站图标消失`,
    );
  }
}

// 2) icons.ts 内重复导入
const seen = new Map();
for (const name of importedRaw) {
  seen.set(name, (seen.get(name) ?? 0) + 1);
}
for (const [name, n] of seen) {
  if (n > 1) warns.push(`${name} 在 icons.ts 中被导入 ${n} 次（多余的一次可删）`);
}

// 3) 页面用了但没注册的图标
const registered = new Set([...builtin, ...imported, ...localImports]);
const missing = [...used].filter((n) => !registered.has(n)).sort();
for (const name of missing) {
  warns.push(
    `${name} 在 src/ 中被使用，但既未导入、也不在 mdui.global.js 内置 → ` +
      `:not(:defined) 会把它静默隐藏（确认它是否由别的入口注册）`,
  );
}

// 报告
console.log(`mdui 图标一致性检查  (${ROOT})`);
console.log(`  内置（mdui.global.js）: ${builtin.size}`);
console.log(`  全局登记（icons.ts）   : ${imported.size}`);
console.log(`  页面局部导入          : ${localImports.size}`);
console.log(`  页面实际使用          : ${used.size}`);
console.log('');

if (errors.length === 0 && warns.length === 0) {
  console.log('  OK — 无冲突、无重复、无未注册图标');
} else {
  for (const e of errors) console.log(`  [ERROR] ${e}`);
  for (const w of warns) console.log(`  [WARN ] ${w}`);
  console.log('');
  console.log(`  ${errors.length} error(s), ${warns.length} warning(s)`);
}

if (errors.length) {
  console.log('');
  console.log('  内置名单（这些名字直接用 <mdui-icon-xxx> 即可，不要导入）：');
  console.log('    ' + [...builtin].sort().join(' / '));
  process.exit(1);
}