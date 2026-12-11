#!/usr/bin/env node
/**
 * mdui / 样式一致性检查
 *
 * 为什么需要它：本轮实测证明「记录在注释里挡不住复发」—— Live2D.astro:216 早就
 * 写着「rgb(var(--x) / .95) 会让逗号语法与斜杠 alpha 混用，整条声明失效」，
 * 但 media.astro:750 与 ThemeControl.astro:290 仍然犯了，且**不报错、check/build 全绿**，
 * 只是那条声明被浏览器静默丢弃。
 *
 * 检查项与依据：
 *   [ERROR] 逗号令牌混用斜杠 alpha      → 非法 CSS，声明整条失效（mdui 颜色令牌是逗号格式）
 *   [ERROR] 白名单外的原生表单控件      → 根 AGENTS.md §3.14
 *   [ERROR] 首屏整体隐藏（opacity:0 等） → §3.12 NO_FCP，Lighthouse 整轮失败
 *   [ERROR] chip 的 variant 取值非法     → 纯属性选择器无 fallback，组件整体丢样式
 *   [WARN ] 字体字形名用作图标           → 本站不引 Google Fonts，会当文字渲染
 *   [WARN ] 写死 font-weight 600/700     → 应读 --mdui-typescale-* 令牌（语义强调除外）
 *
 * 用法：node .opencode/skills/mdui/scripts/mdui-check.mjs
 * 退出码：有 ERROR 为 1；仅 WARN 为 0。
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const SRC = join(ROOT, 'src');

/** 收集 src/ 下所有源文件（排除内容目录里的 md 示例代码不算组件，但 md 里也扫 —— 内容会渲染） */
function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist') continue;
      walk(full, acc);
    } else if (/\.(astro|ts|tsx|js|mjs|md|css)$/.test(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

/** mdui 组件 variant 合法取值 —— 依据官方文档站组件页 API 表 */
const VARIANT_RULES = {
  'mdui-chip': ['assist', 'filter', 'input', 'suggestion'],
  'mdui-button': ['elevated', 'filled', 'tonal', 'outlined', 'text'],
  'mdui-card': ['elevated', 'filled', 'outlined'],
  'mdui-fab': ['primary', 'surface', 'secondary', 'tertiary'],
  'mdui-top-app-bar': ['center-aligned', 'small', 'medium', 'large'],
};

/** 根 AGENTS.md §3.14 白名单：这些原生控件是刻意保留的 */
const NATIVE_ALLOW = [
  /type=["']color["']/, // ThemeControl / barcode 取色器
  /type=["']file["']/, // 游离触发器（隐藏，由 mdui-button 调 .click()）
  /#era_input/, // cejs 第三方脚本注入
];

const errors = [];
const warns = [];
const files = walk(SRC);

const rel = (f) => f.replace(ROOT + '/', '');

/**
 * 剥离注释后再检查 —— 否则注释里「讲解某个坑」的文字会被当成坑本身报出来。
 * 实测教训：Live2D.astro:216 的注释写着 rgb(var(--x) / .95) 会失效，
 * media.astro:1598 的注释提到 <select> —— 两条都被初版当成了 ERROR。
 * 需要跨行状态机：CSS/Astro 的块注释内容常独占一整行且不含 /* 开头。
 */
function stripComments(lines) {
  const out = [];
  let inBlock = false;
  for (let raw of lines) {
    let line = raw;
    if (inBlock) {
      const end = line.indexOf('*/');
      if (end === -1) {
        out.push('');
        continue;
      }
      inBlock = false;
      line = line.slice(end + 2);
    }
    // 处理本行内的块注释（可能多个）
    let idx;
    while ((idx = line.indexOf('/*')) !== -1) {
      const end = line.indexOf('*/', idx + 2);
      if (end === -1) {
        line = line.slice(0, idx);
        inBlock = true;
        break;
      }
      line = line.slice(0, idx) + line.slice(end + 2);
    }
    // 行注释（仅 //，CSS 没有但 Astro/TS 模板有）
    const lc = line.indexOf('//');
    if (lc !== -1) line = line.slice(0, lc);
    out.push(line);
  }
  return out;
}

for (const file of files) {
  // KaTeX 的 @font-face 必须声明 400/700 对应的字重，否则粗体字形丢失 —— 不是排版字重
  if (file.includes('katex-fonts')) continue;

  const lines = stripComments(readFileSync(file, 'utf8').split('\n'));

  lines.forEach((line, i) => {
    const at = `${rel(file)}:${i + 1}`;

    // ── 1. 逗号令牌 + 斜杠 alpha = 非法 CSS ──────────────────────────
    // mdui 颜色令牌是逗号格式（--mdui-color-outline-light: 121,116,126），
    // 代入后 rgb(121,116,126 / 0.25) 非法 → 整条声明被丢弃且不报错。
    if (/rgb\(\s*var\(--[a-z0-9-]+\)\s*\/\s*[\d.]+%?\s*\)/.test(line)) {
      errors.push(
        `${at} 逗号令牌混用斜杠 alpha → 非法 CSS，整条声明静默失效\n` +
          `      ${line.trim()}\n` +
          `      改：rgba(var(--令牌), ${line.match(/\/\s*([\d.]+%?)/)?.[1] ?? '0.5'})`,
      );
    }

    // ── 2. 白名单外的原生表单控件 ────────────────────────────────
    if (NATIVE_ALLOW.some((re) => re.test(line))) {
      // 白名单内，跳过该行后续检查
    } else {
      if (/<select[\s>]/.test(line)) {
        errors.push(`${at} <select> → §3.14 白名单外，应改 <mdui-select>（注意四条铁律）`);
      }
      if (/<textarea[\s>]/.test(line)) {
        errors.push(`${at} <textarea> → §3.14 白名单外，应改 <mdui-text-field rows>（默认值用 value=）`);
      }
      if (/<input[^>]*type=["'](text|number|url|range|radio|checkbox|password|email)["']/.test(line)) {
        const t = line.match(/type=["'](\w+)["']/)?.[1];
        const map = {
          text: '<mdui-text-field>',
          number: '<mdui-text-field>',
          url: '<mdui-text-field>',
          password: '<mdui-text-field type=password>',
          email: '<mdui-text-field type=email>',
          range: '<mdui-slider>',
          radio: '<mdui-radio-group> + <mdui-radio>',
          checkbox: '<mdui-checkbox>',
        };
        errors.push(`${at} <input type="${t}"> → §3.14 白名单外，应改 ${map[t]}`);
      }

      // ── 3. 首屏整体隐藏（§3.12 NO_FCP） ────────────────────────
      if (/body\s*\{[^}]*opacity\s*:\s*0/.test(line) || /html\s*\{[^}]*visibility\s*:\s*hidden/.test(line)) {
        errors.push(`${at} 首屏整体隐藏 → Lighthouse NO_FCP 整轮失败，且 JS 失败即白屏（§3.12）`);
      }
    }

    // ── 4. variant 取值校验 ──────────────────────────────────────
    for (const [tag, allowed] of Object.entries(VARIANT_RULES)) {
      const re = new RegExp(`<${tag}[^>]*?\\bvariant=["']([a-z-]+)["']`, 'g');
      let m;
      while ((m = re.exec(line)) !== null) {
        if (!allowed.includes(m[1])) {
          errors.push(
            `${at} <${tag} variant="${m[1]}"> 非法 → 纯属性选择器无 fallback，组件整体丢样式\n` +
              `      合法取值：${allowed.join(' / ')}`,
          );
        }
      }
    }

    // ── 5. 字体字形名当图标（本站不引 Google Fonts） ────────────────
    if (/(end-icon|icon|name)=["'](arrow-right|arrow-drop-down|expand-more|menu|search|edit)["']/.test(line)) {
      if (!line.includes('--outlined') && !line.includes('--rounded')) {
        warns.push(
          `${at} "${line.match(/(end-icon|icon|name)=["']([\w-]+)["']/)?.[2]}" 是 Material Icons 字形名 → ` +
            `本站不引 Google Fonts，会当文字渲染出来；应改 <mdui-icon-xxx> 自定义元素`,
        );
      }
    }

    // ── 6. 写死字重 ──────────────────────────────────────────────
    if (/font-weight:\s*(600|700|800|900)\s*;/.test(line)) {
      // 语义强调类合法（.strong/th/<b>/数据展示），只提示人工确认
      warns.push(`${at} 写死 font-weight: ${line.match(/font-weight:\s*(\d+)/)?.[1]} → 标题类应读 --mdui-typescale-* 令牌（语义强调/数据类可保留）`);
    }
  });

  // ── 7. action 区包一层 div → mdui 的 ::slotted 间距静默归零 ──────────
  // mdui 只用 `.action::slotted(:not(:first-child)){margin-left:.5rem}` 给按钮间距，
  // ::slotted **只匹配直接投送到 slot 的元素**；包 <div slot="action"> 后按钮成了
  // div 的子元素 → 匹配不到 → 两按钮贴死。而 .action 的 flex 自身 gap:normal，
  // 没有第二间距来源，所以不会有任何兜底、也不会报错。
  // 实测：包 div 间距 0、裸放 8px；本站在 traceDialog/warnDialog/ioDialog 同时踩了 3 处。
  // 注释里出现 <div slot="action"> 不会误报 —— stripComments 已把块注释整行清空。
  lines.forEach((line, i) => {
    const m = line.match(/<div[^>]*\bslot=["']action["']/);
    if (!m) return;
    // 同行已闭合（`<div slot="action" class="flex-grow"></div>` 这种空占位 div，
    // tileDialog 用它把按钮推到右侧）—— 它内部没有按钮，不是本规则的目标，
    // 且从 i+1 起扫会因永远等不到 </div> 而一路数到文件尾、把后面裸放的按钮全算进来。
    if (line.slice(m.index).includes('</div>')) return;
    let depth = 1;
    let buttons = 0;
    for (let j = i + 1; j < lines.length && j < i + 60; j++) {
      const l = lines[j];
      if (/<div[\s>]/.test(l)) depth += 1;
      if (/<\/div>/.test(l)) {
        depth -= 1;
        if (depth === 0) break;
      }
      const bm = l.match(/<mdui-button[\s>]/g);
      if (bm) buttons += bm.length;
    }
    if (buttons >= 2) {
      errors.push(
        `${rel(file)}:${i + 1} <div slot="action"> 里有 ${buttons} 个 mdui-button → ` +
          `包 div 会让 .action::slotted(:not(:first-child)) 匹配不到，间距静默归零（两按钮贴死）\n` +
          `      改：按钮裸放 <mdui-button slot="action">（见 references/组件陷阱.md §6、pdf.astro 范例）`,
      );
    }
  });
}

// ── 报告 ────────────────────────────────────────────────────────
console.log(`mdui / 样式一致性检查  (${rel(SRC)}/  ${files.length} files)`);
console.log('');

if (errors.length === 0 && warns.length === 0) {
  console.log('  OK — 无非法 CSS、无白名单外原生控件、无非法 variant');
} else {
  for (const e of errors) console.log(`  [ERROR] ${e}`);
  if (errors.length && warns.length) console.log('');
  for (const w of warns) console.log(`  [WARN ] ${w}`);
  console.log('');
  console.log(`  ${errors.length} error(s), ${warns.length} warning(s)`);
}

process.exit(errors.length ? 1 : 0);