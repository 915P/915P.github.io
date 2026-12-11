# mdui.org 文档站 UI 参照

> 来源：`curl https://www.mdui.org/zh-cn/docs/2/` 拿到的**完整 SSR DOM**（服务端渲染的成品结构）。
> 回答的问题是「**官方自己怎么组合这些组件**」—— 这是 `docs/zh-cn/` 单组件文档**不会教**的层次。

## 0. 它是什么（先定位，别找错源码）

| 项 | 值 |
|---|---|
| 框架 | **Vue 3** SFC（DOM 里满是 `data-v-xxxxxx` scoped 标记、`router-link-active`）|
| 构建 | Vite / **Rolldown**（`rolldown-runtime-*.js`）+ SSR |
| 初始数据 | `window.__INITIAL_DATA__`（theme / docs / drawer 状态）|
| 资源 | `https://cdn.w3cbus.com/mdui/docs-2/assets/*` |
| 扩展组件 | `pr-` 前缀（`pr-floating-panel` / `pr-ai-chat` / `pr-lang-select` / `pr-theme-select`）—— **不是 mdui 的**，官方自己另外写的一套 |
| 附属 | AdSense + GTM；顶栏/侧栏挂 `data-nosnippet` |

**源码不公开**：`zdhxiong` 名下没有 V2 文档站仓库（只有 `mdui-docs-builds`，2020-07-08 停更，
是 **V1 时代**的 HTML 存档）。**本站是 Astro，跟它框架不同，本来就不该抄源码** ——
抄的应该是 DOM 结构与组件组合。

再读一次的命令：
```bash
curl -s https://www.mdui.org/zh-cn/docs/2/ | grep -o '<mdui-[a-z-]*' | sort | uniq -c | sort -rn
```

## 1. 骨架对照（本站 ≈ 文档站，差异有明确原因）

| 层 | 文档站 | 本站 |
|---|---|---|
| `<html>` | `class="mdui-theme-auto"` | **同**（根 AGENTS.md §3.2）|
| 容器 | `<mdui-layout>` + `order="1/2"` | **同**（`Nav.astro:30`）|
| 顶栏 | `<mdui-top-app-bar scroll-behavior="elevate" order="1">` | `<mdui-top-app-bar variant="small" scroll-behavior="elevate">` |
| 侧导航 | `<mdui-navigation-drawer order="2">`，**内联** `position:absolute;top:64px;bottom:0;left:0` | `<mdui-navigation-rail>`（桌面常驻）|
| 底导航 | **无** | `<mdui-navigation-bar>`（<840px）|
| 正文 | `<main class="container mdui-prose">` | `<div class="prose">`（自绘，`global.css:426` 起，23 处）|
| 页内目录 | `.contents` + `<div class="title">本页目录</div>` + `<mdui-list>` | 无 |
| 章节导航 | `<mdui-card variant="filled" href>` 上一章/下一章，内含 `.overline` 小标签 | 无 |
| 侧栏分组 | `<mdui-collapse accordion>` + `<mdui-list-item slot="header" rounded>` + 子项 `rounded active="true/false"` | 用 `mdui-collapse` 做表单分组，**没用在导航** |

> **为什么文档站没有本站 §3.5 那场 `!important` 大战**：它只有侧边 drawer（贴左、
> 不占 bottom），从来没让 `mdui-navigation-bar` 进过 `<mdui-layout>`。
> 本站要移动端底部 bar → 被 mdui 内联切成 `absolute` → 才必须 `!important` 改回 `fixed`。
> **这不是本站写错了，是形态不同带来的必然代价。**

## 2. 可以借鉴的（按价值排序）

1. **`mdui-prose` / `mdui-table`** —— 官方的文章排版类，全文才 767 字节
   （`docs/zh-cn/styles/prose.md`），一个类搞定 h1~h6/段落/链接/列表/表格。
   本站**自绘的 `.prose` 已调好且更贴本站风格，不必换**；但若发现文章**表格没样式**，
   官方的 `mdui-table` 可以直接补上（还支持「父元素横向滚动」的用法）。
2. **多级目录侧栏**：`mdui-collapse accordion` + `list-item slot="header"` + 子项 `active`。
   本站做文档页 / 工具目录页时可直接抄这套（比自绘 `.site-rail` 省事）。
3. **上一章/下一章卡片**：`<mdui-card variant="filled" href>` + `.overline`（"下一章"）+ `.title`
   + `<mdui-icon name="east--rounded" class="arrow">`。**博客相邻文章导航可直接套**。
4. **页内目录**：`.contents` 固定右栏 + `<mdui-list>`，长文必备。本站长工具页（media/pdf）
   可考虑。
5. **`data-nosnippet`** 挂在 appbar / drawer 上 —— 阻止搜索引擎和 AI 摘要抓导航文字。
   本站没用，属可选优化。
6. **配色下拉的形态**：`mdui-dropdown` → `<mdui-card>` 内含「预设色块 `div.red/.purple/...`」
   + `<input type="color" class="color-custom">` + 「从壁纸提取颜色」`<input type="file">`
   （对应 `getColorFromImage`）。**这印证了本站 ThemeControl 的做法**——
   `.swatch`×12 + `input[type=color]` 正是同款模式，**白名单例外站得住**。

## 3. 明确不可照抄的

1. **`icon="smart_toy--outlined"` 属性形式** —— 文档站顶栏/按钮全用它，值是
   **Material Icons 字体字形名**（含 `--rounded` / `--outlined` 变体后缀），**依赖字体**。
   本站刻意不引 Google Fonts（国内访问 + CDN 挂掉 = 全站图标消失）→ **必须走
   default slot + `<mdui-icon-xxx>`**。详见 `组件陷阱.md` §「图标两条路」。
   同源坑：`mdui-select` 的 `end-icon="arrow-right"`。
2. **`<mdui-navigation-drawer>`** —— 本站是 rail（桌面）+ bar（移动）双形态的 MD3 标准布局。
   换成 drawer 会丢掉移动端底部导航，且要重做 `Nav.astro` 与 `global.css` §5。
   **除非专门做文档型站点，否则别动。**
3. **它的 CSS 产物**（`vendor-mdui-*.css` / `index-*.css`）—— 站点私有样式，
   跟本站的 MD3 令牌体系没有复用价值。

## 4. 这次读下来「印证本站本来就对」的四条

| 本站做法 | 文档站佐证 |
|---|---|
| `<html>` 上挂 `mdui-theme-auto`（§3.2）| 完全一致 |
| CSS + 全局 JS 同时引入（§3.1）| 一致（它 `vendor-mdui.css` + `vendor-mdui.js`）|
| 用 `!important` 压内联样式（§3.5）| **它自己也给 drawer 写内联 `style="position:absolute..."`** —— 内联优先是 mdui 的常态，`!important` 不是黑魔法 |
| 不引 Google Fonts、图标走 Web Components | 它引了字体所以能用 `icon=` 属性；**两边选择都对，前提不同** |

> 结论：**文档站的 UI 值得读，但读的是"组件怎么组合"，不是"代码怎么写"。**
> 单组件怎么用看 `docs/zh-cn/`，组合层次看这里，本站实现约束看根 `AGENTS.md`。