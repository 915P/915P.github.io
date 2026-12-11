---
name: MDUI 组件与样式
description: 只要在 915P.github.io 项目里**新增或修改任何 mdui 组件、mdui 控件、页面样式、主题、图标、导航栏**，就先加载本 skill。适用于 mdui-select / mdui-button / mdui-chip / mdui-text-field / mdui-dialog / mdui-slider / mdui-segmented-button-group / mdui-fab / mdui-tabs / mdui-linear-progress / mdui-button-icon 等任何 `mdui-*` 标签，以及 `::part()` 覆盖、`--mdui-*` 令牌、`mdui-theme-auto`、`<mdui-icon-*>`、`icons.ts`、`global.css` 第一行的 `@import`。
  ⚠️ 本项目历史上已踩过 12+ 个 mdui 坑，多数**不报错、check/build 全绿、只是静默丢样式或整块组件消失**（图标 chunk 中断、`:not(:defined)` 隐藏、内联样式压过选择器、mdui-select 异步清空 value、多行文本框默认值丢失）。**凭记忆写 mdui = 大概率静默出错**，必须先读 `references/组件陷阱.md`；动图标先跑 `scripts/icon-check.mjs`。本地已有完整官方文档 `docs/zh-cn/`（33 篇组件 + 函数，与 v2.1.5 同步）。
metadata:
  version: "1.0.0"
---

# MDUI 组件与样式（915P.github.io）

本站 UI 全部基于 **mdui 2.1.5**（MD3 Web Components）。本 skill 是写 mdui 代码前的强制前置，
因为本项目的 mdui 坑有共同特征：**静默失败** —— 不抛错、`npm run check` 绿、`npm run build` 绿，
只有肉眼看页面才发现少了东西。

## 工作流

1. **先读 `references/组件陷阱.md`** —— 组件属性、插槽、`value` 行为、`::part()`、测试陷阱。
   这是"狗啃"的直接病灶，跳过它等于重蹈覆辙。
2. **动图标 → `scripts/icon-check.mjs`；动样式/组件标签 → `scripts/mdui-check.mjs`**：
   ```bash
   node .opencode/skills/mdui/scripts/icon-check.mjs   # 图标重名 / 未注册
   node .opencode/skills/mdui/scripts/mdui-check.mjs   # 非法 CSS / 白名单外原生控件 / 非法 variant / 首屏隐藏
   ```
   有 ERROR 即退出码 1。**这两个脚本存在的理由**：实测证明「记录在注释里挡不住复发」——
   `Live2D.astro:216` 早就写明逗号令牌不能配斜杠 alpha，`media.astro:750` 与
   `ThemeControl.astro:290` 仍然犯了，check/build 全绿而声明被浏览器静默丢弃。
3. **不确定的属性 / 想找等价组件 → 查本地官方文档**（不必联网）：
   ```bash
   ls docs/zh-cn/components/          # mdui 组件文档 33 篇
   ls docs/m3/components/             # M3 官方组件规范 40 篇（四标签合一）
   grep -n 'end-icon\|slot' docs/zh-cn/components/select.md
   ```
   `docs/zh-cn/` 每页等价于线上 `https://www.mdui.org/zh-cn/docs/2/components/<name>.md`；
   **`docs/m3/` 是 M3 规范本地副本**（91 md，含 spacing/color/shape/motion/typography
   令牌表与组件 Guidelines），**查"该怎么设计"去 m3、查"怎么用 mdui"去 zh-cn**。
   索引：`docs/m3/_INDEX.md`。
4. **改集成方式（引入、主题、导航、图标、CSS 令牌）→ 读 `references/集成约定.md`。**
5. **写任何 gap / padding / margin → 读 `references/间距与M3规范要点.md`**
   —— mdui **不提供** spacing 令牌（实测），间距基准照 M3 的 space scale，
   本站已立 `--space-*` **18 档**，gap/padding/margin 已全部 token 化
   （残余仅 5rem 导航让位与负值，有意保留）。**选档，不要写数字。**
   排版（字号/圆角/表格照官方）与标题字重 475 同一文件 §3/§8。
6. **要"组合多个组件"（做侧栏、文章页、目录页、上一章下一章）→ 读 `references/文档站UI参照.md`**
   —— 单组件文档只教怎么用一个组件，**组合层次官方没写文档**，那份是从 mdui.org
   完整 SSR DOM 反推的，含哪些**不可照抄**（字体依赖）。
7. 改完照常 `npm run check`，**但 check 绿不等于对** —— 见 `references/组件陷阱.md` §8。

## 决策速查

| 我要做的事 | 去哪 |
|---|---|
| 写一个 `mdui-*` 标签 | `references/组件陷阱.md` → 本地 `docs/zh-cn/components/<name>.md` |
| 用 `<select>`/`<input>`/`<button>` 的等价物 | `references/组件陷阱.md` §2 原生控件白名单 |
| **组合多个组件做布局/页面** | **`references/文档站UI参照.md`** |
| 加/换图标 | `references/组件陷阱.md` §「图标两条路」+ `scripts/icon-check.mjs` |
| **改任何样式/组件标签后自检** | **`scripts/mdui-check.mjs`**（非法 CSS、白名单外原生控件、非法 variant、首屏隐藏） |
| 改主题、暗色、配色 | `references/集成约定.md` |
| 改导航栏定位/滚动隐藏 | `references/集成约定.md` §导航栏 |
| 改 `global.css` 令牌或第一行 | `references/集成约定.md` §CSS |
| **写 gap / padding / margin** | **`references/间距与M3规范要点.md`**（M3 space scale 18 档 + 取值规则；mdui 不提供 spacing 令牌） |
| 标题字重该多少 / 改 variant 怕变亮 | `references/间距与M3规范要点.md` §8（475 的由来与安全边界、card variant 教训） |
| **弹窗按钮贴一起没间距 / 写了 `slot` 却没生效** | `references/组件陷阱.md` §6 —— `::slotted` 只匹配**直接**投送 slot 的元素，包一层 `<div slot="action">` 间距就归零 |
| 查某组件全部属性/事件/slot | `docs/zh-cn/components/<name>.md`（本地）|
| 某个属性在线上最新文档确认 | `<页面URL>.md`（如 `.../components/select.md`）|
| 找实现机制（为何异步、为何被内联压过）| `gh repo clone zdhxiong/mdui` → `packages/mdui/src/` |
| 拿不准该查哪个入口 | `references/查证入口.md`（含 `@mdui/mcp` 装不装的决策记录）|

## 明确不要做的

- **不要凭记忆写 mdui 属性名、`variant` 取值、slot 名** —— 本项目踩过的每个坑都源于此。
- **不要读 `zdhxiong/mdclub-theme-material` 当范例** —— 它依赖 `mdui ^1.0.2`（V1，jQuery 风格 class），
  与本站 V2（Web Components）**是两套 API**，照抄会写错。同理 `zdhxiong/mdui-docs-builds` 与本地 `docs/` 重复。
- **不要把 mdui 组件样式塞进 `global.css`** —— 页面私有样式写页面 `<style is:global>`。
- **不要用 `body{opacity:0}` / 全屏遮罩做首屏淡入** —— Lighthouse `NO_FCP`（根 AGENTS.md §3.12）。
- **不要装 `@mdui/mcp` 之前先假设它有用** —— 决策依据见 `references/查证入口.md`。