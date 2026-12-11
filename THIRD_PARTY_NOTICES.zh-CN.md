# 第三方组件与许可证声明

> [English](THIRD_PARTY_NOTICES.md) | **简体中文**

本文件记录本站所使用的全部第三方开源组件及其许可证。

**本站根目录的 [LICENSE](LICENSE) 仅适用于本站原创代码**（Astro 组件、页面、样式与博客正文）。
所有第三方组件均保留其各自原有的许可证，**不会被本站的 MIT 许可证覆盖或重新授权**。

许可证已逐一对照上游仓库的 `LICENSE` 文件或 npm 包元数据核实，而非仅依据本地副本的声明。

---

## 许可类型速查

| 标识 | 含义 | 商用 | 需署名 | 传染性 |
| --- | --- | --- | --- | --- |
| MIT | 宽松 | ✅ | ✅ | 无 |
| Apache-2.0 | 宽松 | ✅ | ✅（含 NOTICE、需说明是否修改） | 无 |
| BSD-3-Clause | 宽松 | ✅ | ✅ | 无 |
| CC BY 3.0 | 内容 | ✅ | ✅（需说明是否修改） | 无（4.0 衍生需同许可） |
| Unicode License v3 | 数据 | ✅ | ✅（需保留 Unicode 版权声明、不得暗示背书） | 无 |
| EUPL-1.2 | 著佐权 | ✅ | ✅（需保留声明、说明是否修改） | 有（衍生作品须沿用 EUPL-1.2，或落入兼容许可清单） |
| GPL-3.0 | 著佐权 | ✅ | ✅（保留许可、说明修改、提供对应源码） | 有（修改版及其所依据的作品须保持 GPL-3.0） |
| CC BY-NC 4.0 | 内容 / 数据 | ❌ | ✅（署名、链接许可、注明修改、不暗示背书） | 无，但限非商业 |
| CC BY-NC-SA 4.0 | 内容 | ❌ | ✅（需说明是否修改） | 有（相同方式共享 + 非商业） |
| EiBi 条款（README §A 声明，无 SPDX 标识） | 数据 | ✅ | ✅（给出上游频率表链接） | 无 |
| 中文寻星 站内公告（无 SPDX 标识） | 数据 | ✅ | ✅（站点地址**且**每行参数提供人署名） | 无 |
| 总局公开出版物（无 SPDX 标识） | 数据 | ✅ | ✅（引用官方网址） | 无 |
| Live2D Proprietary Software License 2.1（无 SPDX 标识） | 专有 | ⚠️ **有条件** —— §2.2 对一般用户（年收入 < 1000 万日元）、小规模企业与合格教育机构免签出版许可协议，其余须另行签约 | ✅（保留权利声明、可转发代码按原状转发、要求终端用户同意同等条款） | 不适用（非开源） |

---

## 许可证披露义务（各许可证强制要求公开什么、本站给了什么）

本节是**唯一的集中披露处**：逐条列出各许可证对**再分发者**的强制披露义务，
以及本站在哪履行。具体来源与版本信息见下文编号章节，本表只回答
**「谁要求什么、在哪兑现」**。路径均相对仓库根目录，且随站一起分发。

| 许可证（用在哪） | 对再分发者的强制义务 | 本站的履行 |
| --- | --- | --- |
| **SIL OFL 1.1**<br/>Questrial §9b · XITS §9a · NotoSansSC §15 | ① 版权声明必须**随字体文件一同**分发。<br/>② **修改版不得使用保留字体名（RFN）**。 | ① 三份 OFL 全文均随字体分发：`public/fonts/Questrial-LICENSE.txt`（4,390 B）、`public/fonts/math/XITS-OFL.txt`（4,998 B）、`public/fonts/pdf/NotoSansSC-OFL.txt`（4,388 B）。<br/>② Questrial **未声明 RFN** → 子集沿用原名（§9b）；`Source` **声明了 RFN** → 该子集已改名 `Noto Sans SC Subset`（§15）。**两者均声明为修改版**。 |
| **BSD-3-Clause**<br/>CeJS §1 | ① 保留版权、许可条件与免责声明。<br/>② 不得用作者名义为衍生品背书。 | ① `public/apps/cejs-original/CeJS/LICENSE`（1,679 B）随运行时分发。<br/>② 本站未以 CeJS 名义作任何背书或推广。 |
| **Apache-2.0**<br/>OpenCC §20.3 · `@cantoo/fontkit` §14 · pdf.js §12 · OpenCV §20.4 · chinese-calligraphy-dataset §20 | ① 保留版权与许可文本。<br/>② 上游若有 `NOTICE` 文件须一并分发。<br/>③ 须声明是否修改。 | ① 上游许可文本按各编号章节所列路径保留。<br/>② 本站在用的这几处上游**均未发布 `NOTICE` 文件**，故无须携带。<br/>③ §15 明确声明为修改版；OpenCC 单字表**未作修改**、仅作查询数据使用（§20.3）。 |
| **MIT**<br/>mdui §0 · `@mdui/icons` §0.1 · pell §3.1 · fghrsh §22 等 | 保留版权声明与许可文本。 | 版权与许可保留在 vendored 文件头部，或记于各编号章节所列路径；对无 header 的文件（pell）由 §3.1 明确援引上游 MIT 授权。 |
| **GPL-2.0-or-later**<br/>`@ffmpeg/core` §16 | 分发二进制须提供**对应源**与许可声明。 | **本站不分发任何二进制**：core 运行时从 CDN 加载，`package.json`、`public/vendor/`、`dist/` 均不含 `@ffmpeg/*`。推理见 §16.3。 |
| **GPL-3.0**<br/>Live2D widget §22 | ① 随附许可与权利声明。<br/>② **提供对应源**。 | ① `public/vendor/live2d/` 随站分发 widget 源码与 `LICENSE`。<br/>② 对应源 = 上游 commit + 本地 sourcemap + §22 第 4 条所列的 js patch 源级记录。 |
| **CC BY-NC-SA 4.0**<br/>§20 数据 · §22 部分模型（claude-chan、pordlm-grok、Alps-Link deepseek） | ① 署名 ② 链接许可 ③ 声明是否修改 ④ 相同方式共享 ⑤ 非商用 | 各编号章节逐项署名、链接许可、声明修改；本站**仅非商用**，不作商业用途、不另行授权。 |
| **CC BY-NC 4.0**<br/>HCSU §20 | 署名、链接许可、声明变更、不得暗示背书。 | §20 逐项署名、链接许可、标注变更，并声明与原作者无背书关系。 |
| **EUPL-1.2**<br/>GeoGebra §17 | 保留声明、声明修改。 | `public/apps/geogebra/LICENSE-EUPL-1.2.txt`（13,792 B）随应用分发；改动说明见 §17。 |
| **Live2D 专有软件许可 2.1**<br/>§22 | 保留权利声明、原样分发 Redistributable Code、要求最终用户接受同等条款。 | `RedistributableFiles.txt` 与 `CUBISM-LICENSE.md` 随站分发于 `public/vendor/live2d/`；Redistributable Code 本身未作修改。 |

---

## 0. mdui 2（本站界面库）

- **位置**：`public/vendor/mdui/`（`mdui.css` + `mdui.global.js`）
- **上游**：<https://www.mdui.org> · <https://github.com/zdhxiong/mdui>
- **版本**：2.1.5（npm `mdui`，MIT）
- **许可证**：**MIT**，Copyright 2016-2026 zdhxiong
  - 核实依据：npm registry `mdui@2.1.5` 的 `license` 字段为 `MIT`；
    上游仓库 LICENSE 为 MIT
- **本站改动**：**未修改**。`mdui.css` 与 `mdui.global.js` 均按原样分发
- **说明**：
  - 本站以「CSS + 全局 JS 构建」方式引入，而非 npm 组件级导入。
    原因是 mdui 2 的组件样式由组件 JS 通过 lit 的 `CSSResult` 注入
    shadow DOM，单独引入 `mdui.css` 不会得到组件样式。
  - 全局构建内含全部组件，**体积大于按需导入**（约 363 KB 未压缩）。
    本站页面结构简单，按需引入需在每个页面重复声明，收益有限。
  - MD3 图标字体未随库分发，本站也不使用 `icon` 属性，图标改用
    `@mdui/icons`（见下节），故不涉及 Material Icons 字体文件的
    CC BY 4.0 义务。

### 0.1 @mdui/icons（本站图标库）

- **位置**：npm 依赖，`src/lib/icons.ts` 中按需导入
- **上游**：<https://github.com/zdhxiong/mdui/tree/main/packages/icons>
- **版本**：1.0.4（npm `@mdui/icons`，MIT）
- **许可证**：**MIT**，Copyright zdhxiong；核实依据为包内 `LICENSE` 与
  `package.json` 的 `license` 字段
- **说明**：图标为 SVG path 字符串，随构建产物进入 JS chunk，**不分发字体文件**。
  本站只用其中 21 个图标，均为单色 `filled` 变体。

### 0.2 站点对 mdui 的定制

- **位置**：`src/styles/global.css`
- **内容**：覆写 `--mdui-color-*-light` / `-dark` 色调板、收窄
  `--mdui-shape-corner-*` 圆角、调整中文排版字号；另含布局工具类、
  表单原语与博客正文排版。
- **性质**：仅修改 CSS 自定义属性与新增样式规则，**未修改 mdui 源码**。
  MIT 允许此类使用。

---

## 1. CeJS（纪年转换工具）

- **位置**：`public/apps/cejs-original/CeJS/`（原版完整运行时 + `testsuite/era.htm`）
- **入口**：`/tools/cejs/`（Astro 页面在构建期读取原版 `era.htm` 的 body/CSS，直接渲染原版 DOM；不是 iframe 嵌入）
- **上游**：<https://github.com/kanasimi/CeJS>（npm 包 `cejs`；作者名为 vimunci，`npm view vimunci` = E404）
- **版本**：4.5.6（npm 最新 4.5.10；上游仓库 `package.json` 已 4.5.13，建议更新）
- **许可证**：**BSD-3-Clause** —— *并非 GPL*
  - 核实依据：本地 `LICENSE` 与上游 `master` 分支的 `LICENSE` 逐字节一致；
    `package.json` 声明 `"license": "BSD-3-Clause"`；npm registry 元数据一致
  - 非 fork（GitHub `fork: false`）
- **再分发要求**：保留版权声明、许可条件与免责声明。不得使用作者或贡献者名义作背书，除非获得许可
- **文件**：`public/apps/cejs-original/CeJS/LICENSE`

### 1.1 本站如何改造了原版页面

本站不再维护独立的抽象数据页，也不做 iframe 嵌入。`src/pages/tools/cejs.astro`
在构建期读取原版 `testsuite/era.htm` 的 body 和 `mdui-modern-style`，
直接插入 Astro 页面；再用动态 `<script>` 加载 `ce.js` 与 `era.js`。
原版 CeJS 的农历、天文历法、批量转换、线图下钻和数据图层功能全部保留。
本站只做以下改动：

- 去掉旧的外部 MDUI CDN，改为引用站内 `/vendor/mdui/mdui.css`；
- 注入一份 MDUI 2 / MD3 风格的覆盖样式，重做页面顶部栏、表单、表格、
  按钮、进度条和分区卡片；
- `application/locale/resources/` 只保留原版页面实际请求的 2 个文件。

### 1.2 翻译文件为独立许可（保留 2 个）

CeJS 的 `application/locale/resources/` 下大部分翻译 JSON/JS 来自
translatewiki，采用 **CC BY 3.0**，不在 BSD-3-Clause 覆盖范围内。

- 本站只保留原版页面实际会请求的 2 个文件：
  - `cmn-Hans-CN.js`
  - `gettext_plural_rules.js`
- 其余 37 个翻译文件已移除。
- 保留部分仍适用 **CC BY 3.0**，版权归 translatewiki.net 贡献者所有；本站未修改文件内容。
- `application/locale.js` 本身属 BSD-3-Clause，保留。

## 2. WebGL 流体模拟

- **位置**：`public/apps/3dweb/`
- **上游**：<https://github.com/PavelDoGreat/WebGL-Fluid-Simulation>
- **许可证**：**MIT**，Copyright (c) 2017 Pavel Dobryakov
- **许可文件**：[`public/apps/3dweb/LICENSE`](public/apps/3dweb/LICENSE)
- **说明**：`script.js` 保留了完整的 MIT 许可头，署名规范。本站未对该代码作任何修改。

### 2.1 dat.GUI 为 Apache-2.0（**不是 MIT**）

- **位置**：`public/apps/3dweb/dat.gui.min.js`
- **上游**：`dataarts/dat.gui`
- **许可证**：**Apache-2.0**，Copyright 2011 Data Arts Team, Google Creative Lab
- **义务**：保留许可文本、保留 NOTICE、**声明是否修改过该文件**
- **本站改动**：**无**。该文件按原样分发

### 2.2 致谢

`README.md` 标注了以下参考项目，其代码未被复制进本仓库：

- [mharrys/fluids-2d](https://github.com/mharrys/fluids-2d)
- [haxiomic/GPU-Fluid-Experiments](https://github.com/haxiomic/GPU-Fluid-Experiments)
- [NVIDIA GPU Gems 第 38 章](http://developer.download.nvidia.com/books/HTML/gpugems/gpugems_ch38.html)

---

## 3. My Mind 思维导图

- **位置**：`public/apps/mindmap/`
- **上游**：<https://github.com/ondras/my-mind>
- **许可证**：**MIT**，Copyright (c) 2013-2019 Ondrej Zara
- **许可文件**：[`public/apps/mindmap/LICENSE.txt`](public/apps/mindmap/LICENSE.txt)
- **说明**：本仓库未对该项目作任何修改，按原样分发

### 3.1 pell 编辑器

- **位置**：`public/apps/mindmap/vendor/pell/`
- **上游**：<https://github.com/jaredreich/pell>（npm 包 `pell`）
- **许可证**：**MIT**
- **说明**：`pell.min.js` 与 `pell.min.css` 均**不含许可头**，仓库中也未附带许可文件。
  MIT 本身允许这样分发，但为清晰起见，在此声明其来源与许可。

---

## 4. 条码 / 二维码生成所用库

- **位置**：`public/vendor/barcode/`
- **说明**：本站的条码工具页基于以下两个 MIT 库构建。

| 文件 | 项目 | 许可证 | 版权 |
| --- | --- | --- | --- |
| `jsbarcode.js` | [JsBarcode 3.12.3](https://github.com/lindell/jsbarcode) | MIT | Johan Lindell |
| `qrcode.js` | [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) | MIT | Kazuhiko Arase |

> `jsbarcode.js` 是 npm 包 `jsbarcode@3.12.3` 中 `dist/JsBarcode.all.js` 的原样副本。
> **3.12.3 起不再捆绑 jQuery**（旧版 3.9.0 的打包产物内含 jQuery 1.11.3，
> 本站曾据此声明 jQuery 的 MIT 义务，现已随升级一并移除）。
> 全局导出仍为 `window.JsBarcode`，工具页调用方式未变。

> `qrcode.js` 为 npm 包 `qrcode-generator@2.0.4` 中 `dist/qrcode.js` 的原样副本。
> 该库只负责生成二维码模块矩阵，本站直接据此绘制 SVG，不依赖任何 DOM 渲染扩展。

### 4.1 商标声明

`qrcode.js` 附带 **Denso Wave「QR Code」商标声明**。本站不将「QR Code」用作品牌或产品名称。

### 4.2 已移除的依赖

旧站的条码页依赖 **AngularJS 1.3.0-beta.14**（MIT，© 2010-2014 Google）与
**jQuery 1.11.3**（MIT）作为 UI 框架。由于 AngularJS 官方已于 2022 年 1 月终止支持，
且 1.3.0-beta.14 是从未正式发布的 beta 预发行版，本站**已不再使用**这两个框架，
改用 Astro 组件 + 原生 JS 重写界面。二维码与条码的生成逻辑全部由上述 MIT 库提供。

---

## 5. 汉字转拼音

- **位置**：`public/vendor/pinyin/`
- **核心库**：[sxei/pinyinjs](https://github.com/sxei/pinyinjs)
- **许可证**：**MIT** © 2019 小茗同学
- **核实方式**：`pinyinUtil.js` 与两份词库经 MD5 比对，与上游 `master` 分支逐字节一致
- **说明**：`pinyinUtil.js` 本身**不含许可头**，故在此声明

### 5.1 词库来源分两种，可靠性不同

| 文件 | 大小 | 来源 | 许可证 | 状态 |
| --- | --- | --- | --- | --- |
| `pinyin_dict_polyphone.js` | 934 KB | 派生自 [hotoo/pinyin](https://github.com/hotoo/pinyin) 的 `data/phrases-dict.js` | MIT（hotoo/pinyin） | ✅ 可追溯 |
| `pinyin_dict_withtone.js` | 124 KB | **来源不明** | **无法确定** | ⚠️ 见下 |

**`pinyin_dict_withtone.js` 的来源问题**：上游 README 原文写道「从网上找的如下结构字典文件（下面称为字典A），**具体是哪不记得了**」——作者本人已无法追溯该字典出处。

该文件虽无法署名，但经实测为**功能必需**：

- 缺失 `pinyin_dict_withtone.js` → `pinyinUtil.getPinyin()` 抛出 `抱歉，未找到合适的拼音字典文件！`，工具完全不可用
- 缺失 `pinyin_dict_polyphone.js` → 返回多音字笛卡尔积（实测同一句话产出 66 种组合），结果不可用

> **建议**：替换为可追溯来源的 MIT 词库（如 [hotoo/pinyin](https://github.com/hotoo/pinyin) 的数据），以彻底消除授权不明的问题。

---

## 6. 旧版 RT-Oscilloscope ⚠️ **已下线；授权无法确认**

- **位置**：`public/apps/oscope/` —— **已从工具列表移除**
- **许可证**：**无法确认**
- **状态**：目录内**无 LICENSE 文件**，代码中无版权头、无作者署名、无上游链接。已尝试定位上游仓库 `madnesspower/RT-Oscilloscope`，**该地址当前返回 404**，无法核实原始许可证。
- **已移除**：演示音频（`jerobeam.mp3` / `jerobeam.ogg`，源自 Demis Hassabis 1996 年的 MIDI 曲 **jerobeam**）**因授权不明已移除**。
- **2026-10-01 起状态**：已下线。工具列表中的条目改为本站自研实现 `/tools/oscope/`，适用根目录 MIT 许可（见「站点自研部分」）。旧文件留在仓库中仅作参考，任何位置都不再提及；直接猜路径仍可访问。
- **建议**：删除该目录，或取得上游书面授权后再行分发。否则应引导用户改用授权明确的同类实现（如 MIT 许可的 [x-oscilloscope](https://github.com/stagas/x-oscilloscope)）。

---

## 7. 运行时外部加载（一张热链图片）

当前**没有任何脚本、样式表、字体或数据文件在运行时从 CDN 加载**：本站的第三方代码资源
一律本地化分发到 `public/vendor/`，或作为 npm 依赖进入构建产物。唯一的运行时第三方请求，
是电台应用里的一张 `<img>` 热链图 —— hamqsl 波段条件图（见 §21.5）：它只是一个图片元素
（不含脚本、不取数据），页面保留了指向源站的超链接与作者署名，请求失败时该图直接消失。
该应用其余的第三方引用都只是普通超链接。本节其余部分保留以记录旧站的做法。

| 组件 | 旧站做法 | 当前做法 |
| --- | --- | --- |
| jQuery 3.6.0（MIT） | 由示波器应用从 CDN 引入 | **已移除**。`public/apps/oscope/` 现在不含任何 jQuery 引用 |
| mdui 0.4.3（MIT） | 从 CDN 引入，作为原生应用的界面样式 | **已替换为 mdui 2.1.5**，且并非从 CDN 引入：`public/apps/oscope/index.html` 引的是站内 `/vendor/mdui/mdui.css` 与 `/vendor/mdui/mdui.global.js`（见 §0） |

> 旧站随 CDN 间接引入、本仓库未复制的资源：MDUI 的 CSS 内含 normalize.css
> （MIT, necolas），运行时字体为 Roboto（Apache-2.0）与 Material Icons（CC BY 4.0）。
> 当前站点不加载这些资源：MD3 图标字体未随 mdui 2 分发，本站改用
> `@mdui/icons` 的 SVG（见 §0.1），字体与 `icon` 属性均未使用。

## 8. 中文电报码（《标准电码本》）数据

- **位置**：`src/data/telegraph-cn.json`、`src/data/telegraph-tw.json`
- **上游**：npm [`chinese-telegraph-code`](https://www.npmjs.com/package/chinese-telegraph-code)@0.1.0
  的 `data/` 目录（由 Kirk Lin 于 2026 年整理，代码 MIT）
- **⚠️ 许可证不是 MIT**：码表数据派生自 **Unicode 字符数据库（UCD）Unihan** 的
  `kMainlandTelegraph` / `kTaiwanTelegraph` 字段（UAX #38），受
  **[Unicode License v3](https://www.unicode.org/license.txt)** 约束，
  快照为 **Unicode 17.0.0**（2025-07-24），© 2025 Unicode®, Inc.
- **本站改动**：把 CSV/JSON 的 `{code, character, codepoint}` 列表压成
  「下标即码号」的稀疏数组（`chars[n]` 为码 n 的汉字，`null` 表示未分配），
  以便一次解析同时支持码→字与字→码。**未增删任何码值。**
- **Unicode License 的义务（已履行）**：
  - 保留版权与许可声明 —— 见本节与 `src/lib/telegraph.ts` 顶部注释
  - 不得暗示 Unicode 背书 —— 本站未使用「Unicode」名称作产品标识
  - 不得单独出售数据 —— 本站不售卖任何内容

### 8.1 上层来源

按 UAX #38，两套码表最终溯源到同一份资料：

> 林進義（Lin Jinyi），《漢字電報符号変換表》，KDD Engineering and
> Consulting，Tokyo，1984。

`kMainlandTelegraph` 沿革可追溯至中华人民共和国邮电部《标准电码本》。

> 「中文电码」与「摩尔斯电码」是**两套彼此独立的体系**（前者一字一四位数，
> 后者一字一串点划），本站工具页分两个页签呈现，不可混用。

## 9. KaTeX（在线 LaTeX 编辑器）

- **位置**：`public/vendor/katex/`
- **上游**：<https://github.com/KaTeX/KaTeX>（npm 包 `katex`）
- **版本**：0.16.21
- **许可证**：**MIT**，Copyright (c) 2013-2020 Khan Academy and other contributors
- **文件**：
  - `katex.min.js`
  - `katex.min.css`
  - `fonts/*.woff2`（KaTeX 排版所需字体）
  - `LICENSE`（上游 MIT 原文）
- **本站改动**：无。工具页 `/tools/latex/` 直接调用全局 `katex.render()`，
  公式输入只在浏览器本地计算，不上传服务器。
- **版权声明**：本目录内 `LICENSE` 文件随源码一同分发，满足 MIT 的保留声明义务。

## 9a. XITS（LaTeX 编辑器的数学字体）

- **位置**：`public/fonts/math/`
- **上游**：<https://ctan.org/pkg/xits>（STIX 字体，作者包括 STI Pub Companies、
  MicroPress、Elsevier、(URW)++、Khaled Hosny、Daniel Benjamin Miller）
- **版本**：2019 版（文件日期 2020-07-02）
- **许可证**：**SIL Open Font License 1.1**
- **文件**：
  - `XITS-Main-Regular.woff2`、`XITS-Main-Italic.woff2`、
    `XITS-Main-Bold.woff2`、`XITS-Main-BoldItalic.woff2`（合计约 104 KB）
  - `XITS-OFL.txt`（上游许可证原文）
- **本站改动**：上游 OTF 用 `fontTools`（`pyftsubset`）子集化为仅含拉丁字符集
  —— ASCII、Latin-1 补充、希腊字母、数学字母数字符号（U+1D400–U+1D7FF）
  与常用数学运算符 —— 再转为 WOFF2。**未修改任何字形轮廓**，只收窄了字符集。
  上游的 `XITSMath-*` 文件被舍弃，因为其斜体字形与 `XITS-Italic` 相同。
- **用途**：`/tools/latex/` 可选数学字体，在「渲染结果」面板标题行切换，
  选择结果存于 `localStorage`（键名 `915p-latex-math-font`）。它只替换 KaTeX 的
  `KaTeX_Main` 与 `KaTeX_Math` 两个字体族；符号族（`KaTeX_Size1/2/3/4`、
  `KaTeX_AMS` 等）仍用 KaTeX 自带的。详见 `src/styles/katex-fonts.css`。
- **版权声明**：`XITS-OFL.txt` 随字体一同分发，满足 OFL 的保留声明义务。
  OFL 要求修改版本不得使用保留字体名（`STIX Fonts`、`TM Math`）；本站以
  `XITS` 引用该字体族，且未以保留名分发任何修改版本。

---

## 9b. Questrial（全站正文字体）

- **位置**：`public/fonts/`
- **上游**：npm [`@fontsource/questrial`](https://www.npmjs.com/package/@fontsource/questrial)
  （上游项目 <https://github.com/googlefonts/questrial>）
- **版本**：`package.json` 锁 `^5.3.0`；实际分发的 WOFF2 从
  `node_modules/@fontsource/questrial/files/` 复制而来。
- **许可证**：**SIL Open Font License 1.1**
- **文件**（三者均由 `/fonts/` 提供，Service Worker 以 `CacheFirst` 前缀
  `/fonts/` 缓存，见 `scripts/sw-template.js`）：
  - `questrial-latin-400-normal.woff2`（20,668 B）
  - `questrial-latin-ext-400-normal.woff2`（31,524 B）
  - `Questrial-LICENSE.txt`（4,390 B —— 与
    `node_modules/@fontsource/questrial/LICENSE` **逐字节一致**）
- **修改说明**：只分发上游字体族的**两个预生成子集**（`latin`、`latin-ext`），
  其余子集未分发；**未改动任何字形轮廓**。`src/styles/global.css` 中的
  `unicode-range` 取值照抄该包 `index.css`，因此浏览器选中的子集与上游意图一致。
  覆盖字符集收窄即构成 OFL §3 意义上的 **Modified Version**。
- **保留字体名（OFL §3）**：上游版权行（`Copyright 2011 The Questrial Project
  Authors`）之后**没有**任何「with the font name … reserved」声明，即该字体族
  **未声明保留字体名（RFN）**。故 OFL §3 允许修改版沿用原字体名，本站即如此。
  （对照 §15：`Source` 字体族**有** RFN，所以那个子集必须改名为
  `Noto Sans SC Subset`。）
- **用途**：全站默认正文字体 —— `src/styles/global.css` 字体栈首项，
  `latin` 与 `latin-ext` 各自带显式 `unicode-range`。
- **版权声明**：`Questrial-LICENSE.txt` 与 WOFF2 文件一同分发于 `public/fonts/`，
  满足 OFL 的保留声明义务。

---

## 10. html-to-image（LaTeX 公式导出）

- **位置**：`public/vendor/html-to-image/`
- **上游**：<https://github.com/bubkoo/html-to-image>（npm 包 `html-to-image`）
- **版本**：1.11.13
- **许可证**：**MIT**，Copyright (c) 2017-2025 W.Y.
- **文件**：`html-to-image.js`、`LICENSE`
- **用途**：在 `/tools/latex/` 中把 KaTeX 渲染后的 DOM 导出为 SVG / PNG。
- **本站改动**：无。

---

## 11. @cantoo/pdf-lib（PDF 工具箱：页面重组与元数据）

- **位置**：`public/vendor/pdf/`
- **上游**：<https://github.com/cantoo-scribe/pdf-lib>（npm 包 `@cantoo/pdf-lib`），
  <https://github.com/Hopding/pdf-lib> 的维护中分支
- **版本**：2.11.1
- **许可证**：**MIT**，Copyright (c) 2019 Andrew Dillon
- **文件**：`pdf-lib.min.js`（UMD 构建，617 KB）、`LICENSE.md`
- **用途**：在 `/tools/pdf/` 中合并、拆分、重排、旋转、删除、复制页面，
  把图片转成 PDF 页面，以及读写文档元数据。首次使用时才懒加载。
- **本站改动**：无（上游 UMD 构建原样复制）。
- **补充说明**：该包同时出现在 `devDependencies`，仅为让 `src/lib/pdf-ops.ts`
  使用其TypeScript 类型、并让 `scripts/pdf-test.mjs` 能在 Node 里跑回归测试；
  浏览器加载的始终是上面 vendor 的 UMD 构建，不会打进 npm 那份。

---

## 12. pdf.js（PDF 工具箱：页面缩略图渲染）

- **位置**：`public/vendor/pdfjs/`
- **上游**：<https://github.com/mozilla/pdf.js>（npm 包 `pdfjs-dist`）
- **版本**：6.4.299
- **许可证**：**Apache-2.0**，Copyright Mozilla Foundation 与 pdf.js 贡献者
- **文件**：`build/pdf.min.mjs` + `build/pdf.worker.min.mjs`
  （vendor 时改名为 `pdf.min.mjs` / `pdf.worker.min.mjs`）、
  `cmaps/`（1.7 MB，CJK 编码用的字符映射）、`standard_fonts/`
  （820 KB，14 种标准字体的度量与字体程序）、`LICENSE`
- **用途**：在 `/tools/pdf/` 中渲染页面缩略图、报告页数，并处理
  带打开密码的加密文档（`password` 选项）。
- **本站改动**：无。未 vendor 的部分：`wasm/`、`legacy/`、`web/`、
  `image_decoders/`、`iccs/`（页面设置了 `useWasm: false`，因此不携带
  JPEG 2000 / JBIG2 的 WASM 解码器，这类图片会渲染为空白）。
- **商标**：「Mozilla」与 pdf.js 标识是 Mozilla 基金会商标；
  本项目与其无隶属或背书关系。

---

## 13. fflate（PDF 工具箱：拆分结果打包 ZIP）

- **位置**：`public/vendor/fflate/`
- **上游**：<https://github.com/101arrowz/fflate>（npm 包 `fflate`）
- **版本**：0.8.3
- **许可证**：**MIT**，Copyright (c) 2026 Arjun Barrett
- **文件**：`fflate.umd.js`（UMD 构建）、`LICENSE`
- **用途**：在 `/tools/pdf/` 中把拆分得到的多个单页 PDF 打包成一个 ZIP
  （`level: 0`，即不再二次压缩）。
- **本站改动**：无（文件取自包内的 `umd/index.js`）。

---

## 14. @cantoo/fontkit（PDF 工具箱：字体嵌入引擎）

- **位置**：`public/vendor/fontkit/`
- **上游**：<https://github.com/cantoo-scribe/fontkit>（npm 包 `@cantoo/fontkit`），
  是 <https://github.com/foliojs/fontkit> 的维护分支
- **版本**：2.0.12
- **许可证**：**MIT**，Copyright (c) 2017 foliojs
- **文件**：`fontkit.umd.min.js`（UMD 构建，378 KB）、`LICENSE`
- **用途**：在 `/tools/pdf/` 中解析内嵌的中文字体，使 pdf-lib 能在绘制水印与页码时
  对字体做子集化并嵌入 PDF。按需懒加载，只有真正绘制文字水印或页码时才会下载。
- **本站改动**：无（未经修改的上游 UMD 构建）。
- **说明**：该包同时出现在 `devDependencies` 中，仅为让 `scripts/pdf-test.mjs`
  能在 Node 里走同一条代码路径。**不要**换成旧的 `@pdf-lib/fontkit` 1.1.1：
  它处理这份字体会抛 `Cannot read properties of undefined (reading 'pos')`。

---

## 15. Noto Sans SC（子集，PDF 工具箱水印与页码用）

- **位置**：`public/fonts/pdf/`
- **上游**：Noto Sans SC，<https://github.com/notofonts/noto-cjk>
  （Copyright 2014-2021 Adobe，保留字体名 `Source`）
- **许可证**：**SIL Open Font License 1.1** —— 完整文本见
  [`NotoSansSC-OFL.txt`](public/fonts/pdf/NotoSansSC-OFL.txt)
- **文件**：`NotoSansSC-PDF.ttf`（2.2 MB）、`NotoSansSC-OFL.txt`
- **用途**：站内唯一自带的中日韩字体，使 PDF 工具箱的水印与页码能完全在浏览器内
  渲染中文，无需上传任何文件。由 pdf-lib 按输出文档做子集化并嵌入，
  因此生成的 PDF 仍是自包含的。
- **本站改动**：这是一份**修改版**。字形由上游字体裁剪而来：GB 2312 的 6763 个汉字
  加上常用符号与拉丁字母、数字，共 7782 个字形。字体家族名已改为
  `Noto Sans SC Subset`，以免衍生作品使用 OFL 第 3 条禁止使用的保留字体名
  `Source`。未改动任何字形轮廓。由于是子集，覆盖范围之外的字符（生僻字、
  仅繁体字形、日文与韩文假名）不会显示。
- **说明**：子集制作过程可复现，但**尚未脚本化** —— 本仓库不含该构建脚本，
  需按上文「本站改动」的描述手工重做。

---

## 16. ffmpeg.wasm（音视频工具箱：改格式、裁剪、拼接、压制）⚠️ **GPL，仅运行时加载**

本条与本文件其余各条都不同：**这里没有任何东西随本站分发**。二进制文件由
访客自己的浏览器按其请求，直接从公共 CDN 取回，既没有打包进本仓库、没有提交、
没有进 `dist/`，也不是由本站服务器提供。请务必读完下面的「许可边界」一节 ——
整个架构设计就是为了它。

### 16.1 @ffmpeg/ffmpeg（JavaScript 胶水层）

- **位置**：无 —— 运行时加载，缓存在访客的 IndexedDB 里
- **上游**：<https://github.com/ffmpegwasm/ffmpeg.wasm>（npm 包 `@ffmpeg/ffmpeg`）
- **版本**：0.12.10
- **许可证**：**MIT**，Copyright (c) 2022 ffmpeg.wasm contributors
- **文件**：`dist/umd/ffmpeg.js`（4 KB）、`dist/umd/814.ffmpeg.js`（2.6 KB）
- **用途**：在 `/tools/media/` 中提供 `FFmpeg` 类、web worker，以及页面与
  ffmpeg 之间的 postMessage 通信。
- **本站改动**：UMD 构建在**加载时被改写**。它的 worker 入口被替换成指向本地
  缓存的 blob URL，而不是跨域的 CDN 路径 —— 浏览器禁止从跨域脚本构造 `Worker`。
  改写由 `src/lib/media-loader.ts` 里一条结构化正则完成，除此之外未改动上游
  文件的任何字节。

### 16.2 @ffmpeg/core（真正干活的 ffmpeg 构建）

- **位置**：无 —— 运行时加载，缓存在访客的 IndexedDB 里
- **上游**：<https://github.com/ffmpegwasm/ffmpeg.wasm>（npm 包 `@ffmpeg/core`），
  即把 FFmpeg 编译成 WebAssembly 的产物
- **版本**：0.12.10
- **许可证**：**GPL-2.0-or-later**
- **文件**：`dist/umd/ffmpeg-core.js`（112 KB）、
  `dist/umd/ffmpeg-core.wasm`（**32.2 MB**）
- **用途**：在 `/tools/media/` 中执行全部实际处理 —— 改封装、提取轨道、裁剪、拼接，
  以及「压制」页签里真正的重新编码。
- **本站改动**：无，使用 CDN 提供的未经修改的上游构建。
- **商标**：「FFmpeg」是 FFmpeg 项目的商标。本项目与其无隶属或背书关系。

### 16.3 许可边界 —— 为什么这不会改变本站的许可证

本仓库根目录的 [LICENSE](LICENSE) 是 MIT，这是有意为之。`@ffmpeg/core`
**没有**被 vendored 进来，正是出于下面这套推理：

1. `@ffmpeg/core` 是 GPL-2.0-or-later。GPL 的著佐权义务附着于**分发**行为。
   把这 32 MB 的 `.wasm` 放进本仓库就构成分发，会要求整站以 GPL 发布。
2. 改为 `/tools/media/` 在**运行时**由访客浏览器从公共 CDN 取得。访客的浏览器
   直接联系 CDN；这些字节从不经过本站发布的任何内容。
3. 任何 `@ffmpeg/*` 包都**没有**出现在 `package.json`、`public/vendor/`、`dist/`
   或任何提交里。只有这一个页面用到它，其余页面不会触发任何加载。
4. 因为 (3)，本站对 ffmpeg 二进制属于**传递（convey）**而非**分发（distribute）**，
   分发所附着的 GPL 义务在此未被触发。

这是一个经过权衡的工程决策，不构成法律意见。写在这里是为了让推理可被复核。
如果本站将来改为 vendored 该 core（例如为了去掉运行时下载、或支持离线使用），
那一改动将使整站落入 GPL-2.0-or-later，本节**必须**重写，根目录 `LICENSE`
也必须相应修改。

### 16.4 由此带来的实际限制

- **首次使用需要联网**访问 CDN。那 32 MB 的 core 之后会缓存在访客的
  IndexedDB 里，再次访问不再下载。
- **`@ffmpeg/core-mt` 无法使用**。多线程构建需要 `SharedArrayBuffer`，
  而那要求响应头带 `Cross-Origin-Opener-Policy` 与
  `Cross-Origin-Embedder-Policy`。GitHub Pages 不允许自定义响应头，
  因此本部署环境只能用单线程构建。
- **没有硬件加速**。全部工作在 WebAssembly 里纯软件完成，且是单线程
  （见 §16.5）。
- **压制能用，但慢且有损**。「压制」页签是真的在跑编码器，而不是复制数据。
  耗时与像素数成正比，1080p 大约是同样素材 360p 的九倍。页面直接给出实测
  数字，而不是含糊地说一句「可能比较慢」。

### 16.5 编码器到底有哪些（实测，不是推测）

有哪些编码器取决于上游维护者当年**怎么编译**这个 wasm core，与 FFmpeg 本身
无关。0.12.10 会把自己的构建配置打印出来，而这份配置值得一读：

```
--disable-pthreads --enable-gpl --enable-libx264 --enable-libx265
--enable-libvpx --enable-libmp3lame --enable-libtheora --enable-libvorbis
--enable-libopus
```

这份清单是权威的，而且会随版本变化，所以页面在**运行时解析
`ffmpeg -encoders`**（`src/lib/media-ops.ts` 里的 `parseEncoderList()`），
把当前 core 不提供的选项直接置灰，而不是让用户点了才吃到
「Unknown encoder」。代码里的候选表只是个起点。

有三项能力在真实浏览器里对着这个 core 测过之后**故意没有提供** ——
给一个必然失败的一键选项，比不给更糟：

| 想提供 | 为什么不提供 |
| --- | --- |
| **H.265 / HEVC**（`libx265`） | 构建里带了，但**会永久卡死**。编码器初始化完成（`Thread pool created using 1 threads`）之后不再吐出任何进度；实测 361 秒的墙上时间里一行 `frame=` 都没有。加 `pools=1:frame-threads=1` 也无效。`--disable-pthreads` 与 x265 内部线程池相处不来。 |
| **VP9**（`libvpx-vp9`） | 恰好编完**一帧**就以 `RuntimeError: memory access out of bounds` 死掉。恒定质量与码率两种模式都试过，各分辨率都试过。用本站自己的「命令」页签手写同样的参数也能复现，所以问题出在 core，而不是本站的命令拼装。 |
| **AV1**（`libaom-av1`、`libsvtav1`、`libdav1d`） | 压根没编进来，**而且是双向都没编** —— 上面那行配置里没有 `--enable-libaom`、也没有 `--enable-libsvtav1`、也没有 `--enable-libdav1d`；FFmpeg 自带的 `av1` 解码器在 5.1 里仍是 experimental。拿一个真实的 4K AV1 文件（B 站，`av01`，3840×2160）实测：ffmpeg 报 `Error while opening decoder for input stream #0:0 : Not yet implemented in FFmpeg, patches welcome`。也就是说这套构建**既不能编也不能解** AV1。`-c copy` 那一类操作（改格式、提取音轨、裁剪、拼接、字幕封装）对 AV1 输入仍然可用，因为它们根本不碰解码器；凡是必须读画面帧的（压制、提取封面帧）则一律不行。这是本页参照的那个工具箱里唯一完全对不齐的能力。 |

有一点需要说明白：**WebM 仍然能产出**（走 VP8，实测可用），只是现代高效的
VP9 这条路走不通。

在 640×360、6 秒素材上实测通过的编码器：

| 编码器 | 结果 | 速度 |
| --- | --- | --- |
| `libx264`（H.264） | 203.6 KB → 215.0 KB | 3–6× 实时 |
| `mpeg4`（MPEG-4 Part 2） | → 387.1 KB | 6× 实时 |
| `libvpx`（VP8） | → 258.2 KB | 3× 实时，但波动到过 1/8× |
| `libtheora`（Theora） | → 108.6 KB | 28× 实时 |
| `aac`、`libmp3lame`、`libopus`、`flac` | 仅音频 | 14–64× 实时 |

Theora 只能装 OGG 与 MKV：WebM 规范只允许 VP8/VP9/AV1 视频，ffmpeg 会直接
拒绝这个组合。

用了编码器就带来一个副作用：**ffmpeg 现在可能失败**，而复制数据时不会。
ffmpeg.wasm 的 `exec()` 只在 worker 本身死掉时才 reject；ffmpeg 自己报错时
它**照常 resolve**，把非零退出码放进返回值。忽略这个返回值的后果实测过：
用户会拿到一个 264 字节的坏文件，页面还显示「完成」。因此页面现在会检查
退出码（`src/pages/tools/media.astro` 里的 `execChecked()`），并把 ffmpeg 最后
几行日志原样带出来。另外，崩掉的实例会被丢弃并重新加载 —— 堆失败之后，
同一个实例会永远返回 `memory access out of bounds`。

### 16.6 评估过的其他方案

| 方案 | 未采用的原因 |
| --- | --- |
| 把 `@ffmpeg/core` vendored 进 `public/vendor/` | 构成分发 → 整站被迫 GPL；且给 `dist/` 与 `.git`（现分别 31 MB / 31 MB）各加 32 MB |
| `mupdf.js`（此前因同类原因否决） | AGPL-3.0，另有网络使用著佐权条款 |
| WebCodecs API + `mp4box.js` | 不涉及 GPL、不需下 32 MB —— 但仅 Chromium 可用、不能转码，且容器处理要自己写。保留为将来放弃 CDN 方案时的退路 |
| 用 Emscripten 自建 LGPL 版 ffmpeg | 需要砍掉 GPL 组件（x264、libvpx 等），会丢掉大部分格式支持；构建复杂度不值得 |
| 自建带 AV1 与可用 `libx265` 的 `@ffmpeg/core` | 能补上 §16.5 的三个缺口，但自建 core 是个分叉，上游一动就得跟着重建、重审；而且它仍然是 GPL，§16.3 的边界要重新论证而不是放松 |

---

## 17. GeoGebra 数学应用（经典版）⚠️ **混合许可；仅限非商业**

- **位置**：`public/apps/geogebra/`（本站自托管的整包）
- **入口**：`/apps/geogebra/index.html`（工具列表中状态为 `app`；页面即上游的
  `GeoGebra.html`，不是 Astro 页面）
- **上游**：<https://www.geogebra.org> · <https://www.geogebra.org/download>
- **版本**：5.4.931.2（经典版，`web3d` 模块；同时含 `web`、`web3d`、`webSimple`）
- **许可**：**不是单一许可** —— 本分发包含三套不同条款，依据
  <https://www.geogebra.org/license>：
  - **EUPL-1.2** —— GeoGebra **源代码**（本整包即其编译产物），属著佐权。
    全文见 `public/apps/geogebra/LICENSE-EUPL-1.2.txt`
  - **CC BY-NC-SA 4.0** —— GeoGebra **语言文件**（`*_keys_*.js`）与
    **用户界面图像、样式文件**（logo、图标、样式表）。
    <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en>
  - **GeoGebra 非商业许可协议** —— **安装包 / 网页服务 / “Materials”**，
    即本自托管整包**作为整体**的部分
- **署名**：**Made with GeoGebra®**，并附版权声明与
  <https://www.geogebra.org> 链接。版权归 GeoGebra GmbH（奥地利林茨）所有
- **商用**：整包**禁止**商用。只有被单独抽出的源代码部分才是 EUPL（该许可本身
  允许商用）；由于整包里同时包含语言文件与界面素材，本目录下的一切都仅限非商业
  使用。商用需与 GeoGebra GmbH 另行签订协议（<mailto:office@geogebra.org>）
- **核实来源**：上游许可页 <https://www.geogebra.org/license>（其中明确写明
  源代码为 EUPL-1.2、语言文件为 CC BY-NC-SA）。整包本身只带 `README.txt`，
  没有 `LICENSE` 文件，故以许可页为准
- **本站改动**：仅一处 —— 从 `GeoGebra.html`（发布为 `index.html`）中删除了
  指向绝对路径 `/sworker.js` 的 Service Worker 注册（该路径只存在于
  `geogebra.org` 的站点根）。改动同样记录在
  `public/apps/geogebra/NOTICE.md`；其余文件均原样保留
- **说明**：
  - 这里是**分发**，不是 §16.3 里 ffmpeg 那种运行时 CDN 加载。因此非商业与
    相同方式共享条款会随本目录一起生效。GeoGebra **绝不按本站 MIT 重新许可**，
    且这些条款不会传染到站点其余部分（EUPL/CC 约束的是 GeoGebra 自身的衍生
    作品，而非与其并列的“聚合”）
  - 体量：解压约 117 MB、434 个文件，会显著增大 `dist/` 与 `.git`。按需求整包
    保留；备选方案是「仅放 loader + 走 CDN」或只收单个模块（约 20–48 MB）
  - 它是整页的第三方应用；与本站自研工具「完全本地运行」的定位不同（它确实只在
    访客浏览器里执行，但毕竟是第三方代码）

## 18. TikZ 编辑器（TikZ 图形编辑器）—— 第三方，MIT

- **位置**：`public/apps/tikz-editor/`（本站自托管的构建产物）
- **入口**：`/apps/tikz-editor/index.html`（单页应用，工具列表中状态为 `app`；
  不是 Astro 页面）
- **上游**：<https://github.com/DominikPeters/tikz-editor> ·
  <https://tikz.dev/editor>
- **版本**：0.6.0（commit `9ce06770a3bcbade71a7eb27f4e14e8423d02ebb`）
- **许可**：**MIT**，Copyright (c) 2026 Dominik Peters。全文原样保留在
  `public/apps/tikz-editor/LICENSE`
- **署名**：上游版权与许可声明随副本一同分发（`LICENSE` 文件与应用内
  「帮助 → 关于」对话框）；工具列表中标注为第三方
- **核实来源**：上游仓库的 `LICENSE`（MIT）及其发布信息
- **本站改动**：由上游源码重新构建并汉化 —— 汉化（932 处 / 78 个文件）、
  资源基路径（`/editor/web/` → `/apps/tikz-editor/`）、`lang` 与标题（`zh-CN`）；
  未改动任何功能逻辑。完整清单见 `public/apps/tikz-editor/NOTICE.md`
- **说明**：
  - 属第三方应用（MIT），**绝不按本站 MIT 重新许可**。MIT 为宽松许可：
    无著佐权、无商用限制
  - 体量：约 59 MB、101 个文件。绝大部分是一个 16.5 MB 的 Computer Modern
    字体度量数据文件，上游构建把它打进了三份产物（主包与两个 worker）
  - Codex 助手仅桌面版可用，TikZJax / arXiv 相关功能需外网；绘图、编辑核心
    完全在浏览器本地完成



## 19. IT-Tools（开发者小工具合集）⚠️ **GPL-3.0，强著佐权**

- **位置**：`public/apps/it-tools/`（本站自托管的构建产物）
- **入口**：`/apps/it-tools/index.html`（单页应用，工具列表中状态为 `app`；
  不是 Astro 页面）
- **上游**：<https://github.com/CorentinTh/it-tools> · <https://it-tools.tech>
- **版本**：`package.json` `2024.10.22-7ca5933`，构建自 `main` 分支 commit
  `d505845f918e946ec300af7b36efc107e2f66e9e`（2026-02-12）
- **许可**：**GNU GPLv3**，© Corentin Th 及贡献者（上游 `package.json` 声明
  `GNU GPLv3`，**不是 MIT**）。全文原样保留在
  `public/apps/it-tools/LICENSE`
- **署名**：许可全文随应用目录一同分发；工具列表中标注「第三方，GPLv3」；
  应用页脚保留指向上游的链接
- **核实来源**：上游仓库的 `LICENSE` 文件（GPLv3 全文）与 `package.json`
  的 `license` 字段
- **内容**：10 个分类共 86 个小工具（加密、转换、Web、图片、视频、数学、
  编程、网络、数据、其他），按需分块懒加载
- **本站改动**：共 169 个文件，完整记录于 `public/apps/it-tools/NOTICE.md`，
  并以 GPLv3 补丁形式随附（`station-mods.patch`）：
  1. 移除 PWA / Service Worker（站点自有根作用域 SW，嵌套的自动更新 SW 会争抢导航控制），
     相应移除 `registerSW()` 调用
  2. 路由改为 hash 模式（纯静态托管无 SPA 回退，否则深链刷新 404）
  3. 主题级对齐站点 mdui / MD3 设计令牌，分三层落地：Naive UI 主题
     （`src/themes.ts`：浅色主色 `#006689`、深色 `#79d1ff` 配 on-primary
     `#003549`，圆角、字体栈）、应用自用的 `c-*` 组件令牌
     （`src/ui/theme/themes.ts`、c-select / c-input-text 焦点底色）与
     UnoCSS（`theme.colors.primary` → `var(--it-primary)`）；另将侧栏 logo
     渐变、「赞助」按钮渐变与 pin 图标由上游绿色改为站内蓝系；新增
     `src/assets/station.css` 承载共享令牌与排版、`::selection`、聚焦轮廓对齐
  4. **中文化补全（走 i18n 双语层，非字面量替换）**：新增 **901 个
     `station.*` 消息键**（str 448 / lbl 411 / err 28 / cmd 14）+ 8 个此前
     没有任何语言条目的工具的 `tools.<slug>.title/description`，全源码约
     **1160 处** `translate()` / `$t()` 调用，覆盖模板字符串、script 层
     标签、og-schema 字段、cron 帮助表，以及 **http-status-codes 全量**
     （62 个状态短语、63 条描述、5 个分类头、搜索结果与 `For {type}` 模板
     串）；en/zh 叶子键完全对称，并用脚本反向核验「源码引用的 key 在两份
     yml 中都存在」。cronstrue 换用 `cronstrue-i18n` 全语言包，表达式的
     自然语言说明随界面语言切换；修正上游 zh 中仅有的 2 处英文残留；对
     `@` 与 `{0}` 做 vue-i18n 消息语法转义（`{'@'}`、`{'{'}`），否则会被
     解析成 linked/插值消息导致构建失败；**回退两处被批量替换误判为标签的
     结构性字段**（hash-text 的 URL query 参数名 `encoding`、http-status
     的模糊搜索字段名 `code`，误翻会让功能失效）
  5. 默认语言 `en` → `zh`
  6. `index.html`：`lang="zh-CN"`、加 `noindex,nofollow`、移除指向上游
     `it-tools.tech` 的 `canonical` / `og:url` / `og:image` / `twitter:image`
  7. **原生 mdui 界面重建（分阶段进行中）**：外壳（布局、侧栏导航、工具卡、顶栏、
     代码高亮区）与整套 `c-*` 封装层已改为以 mdui Web 组件为内部实现，对外
     props/插槽一字未改；新增原生页面骨架（`src/ui/native/`——公共样式、
     `NativeToolPage`、迁移约定）与两个已迁移工具（base64-string-converter、
     case-converter），作为其余工具的样板。图标经统一的 `StationIcon` 包装收敛
     尺寸（上游三套图标库对尺寸口径不一致）；emoji 选择器在 `/cdn-cgi/trace`
     报告 `loc=CN` 时过滤 🇹🇼（仅本地判定，不发外部请求）
  构建参数：`BASE_URL=/apps/it-tools/ VITE_VERCEL_ENV=production`。
  **未改动任何工具的功能逻辑**；颜色转换工具自身展示的色板保留上游原色
  （属工具内容，非主题）；品牌名（IT-Tools / GitHub / 作者名）与数据表
  （MIME 类型、表情名称）按原样保留
- **说明**：
  - 这是 **GPLv3 分发**：该许可约束 `public/apps/it-tools/` 内的全部内容
    （含本站对它的修改，同样按 GPLv3 发布）以及 `NOTICE.md`
    「对应源码」一节指向的源码；**不向站点其余部分扩散** ——
    站点的 MIT 代码只是把该目录聚合在旁边。IT-Tools
    **绝不按本站 MIT 重新许可**
  - 对应源码义务通过「上游 commit 归档 + `station-mods.patch`」履行，
    二者均在 `NOTICE.md` 中给出链接
  - 体量：约 14 MB、280 个文件。最大的两块（3.3 MB MAC 查询、3.2 MB 文本 diff）
    按需加载
  - 上游的统计上报已关闭：`VITE_TRACKER_ENABLED` 未设置，plausible
    插件保持禁用；所有工具完全在访客浏览器内运行（站点侧零数据上传），
    与站点隐私声明一致
  - 属整页第三方应用，站点「全部在浏览器本地运行」的说法对它仅在
    「数据不离开浏览器」这一意义上成立
  - 与站内自研工具（进制转换、BMI、条码等）重叠：按维护者决定两者都保留，
    卡片描述中以「第三方」区分

---

以下内容为本站原创，采用根目录 [LICENSE](LICENSE) 中的 MIT 许可：

- Astro 页面、组件与布局（`src/pages/`、`src/components/`、`src/layouts/`、`src/styles/`）
- 全局样式与设计令牌（`src/styles/global.css` 中覆写 `--mdui-color-*` / `--mdui-shape-*` 的 `:root` 块）
- 工具元数据（`src/data/tools.ts`）
- 字体测试页的 Unicode 符号测试数据（`src/data/symbol-blocks.json`），
  自旧站 `testtext/` 页面提取，内容为 Unicode 字符的枚举清单，不含可版权的表达性内容
- 中文编码 / CJK 扩展区的字符清单（`src/data/encoding-blocks.json`），
  由用户提供的清单整理而成，同样只是码点枚举
- GitHub 标记图标路径（`src/components/IconGithub.astro`），
  取自通用的 Octocat 16×16 路径
- 博客文章正文（`src/content/blog/*.md`）
- GitHub Actions 部署流程（`.github/workflows/deploy.yml`）
- **`/tools/pdf/` PDF 工具箱** —— 本站从零自研：`src/lib/pdf-ops.ts`
  （基于 pdf-lib 的页面重组、元数据、图片转 PDF、页面裁剪与尺寸归一、
  文字/图片水印、页码、表单填写、加密、PDF/A、内嵌图片提取）、
  `src/lib/pdf-loader.ts`（四个 vendor 库与中文字体的懒加载）
  与 `src/pages/tools/pdf.astro`，以及 Node 回归测试 `scripts/pdf-test.mjs`。
  不含任何第三方代码，pdf-lib / pdf.js / fflate / fontkit 均以未经修改的
  上游构建引入（见 §11–§14）。
- **`/tools/media/` 音视频工具箱** —— 本站从零自研：`src/lib/media-ops.ts`
  （参数校验、ffmpeg 命令拼装与运行时编码器能力解析，零浏览器依赖，可在 Node 里测）、
  `src/lib/media-loader.ts`（CDN 多源探测、IndexedDB 缓存、worker 入口改写）
  与 `src/pages/tools/media.astro`，以及 Node 回归测试 `scripts/media-test.mjs`。
  不含任何第三方代码。**例外**：ffmpeg.wasm（`@ffmpeg/ffmpeg` MIT +
  `@ffmpeg/core` **GPL-2.0-or-later**）不在此列 —— 它既不打包也不分发，
  由访客浏览器运行时从公共 CDN 直接取得，详见 §16.3 的许可边界说明。
- **`/tools/oscope/` 示波器** —— 本站从零自研：`src/lib/oscope/`
  （`types.ts`、`capture.ts`、`ring.ts`、`measure.ts`、`fft.ts`、`render.ts`、
  `export.ts`、`recorder.ts`）与 `src/pages/tools/oscope.astro`。
  仅用 Web Audio API、Canvas 2D API 与浏览器内置能力
  （`captureStream` / `MediaRecorder` / `Blob` 下载），不含 §6 旧版
  RT-Oscilloscope 的任何代码；FFT 为自写的基 2 Cooley–Tukey 实现，
  因此仓库内没有捆绑任何 FFT 库。

> 站内托管的第三方项目（CeJS、3D 流体、思维导图等）**均非本站原创**，
> 各自适用上文对应章节的许可证。特别注意：
> - **CeJS 是第三方项目**（BSD-3-Clause，© kanasimi），本站仅原样托管，
>   工具页与文章中均已标注「第三方」，不得表述为自研。
> - 工具列表中的示波器是**本站自研**（`src/lib/oscope/`），不是
> `public/apps/oscope/` 里那个授权未确认、已下线的旧应用，见 §6。

---

## 20. 墨评 moping（书法临写与比对工具）⚠️ **字形数据包含 CC BY-NC 4.0**

- **位置**：`public/apps/moping/` —— 自包含的前端（`index.html`、`icons.bundle.js`、
  `icons/`）加上 `db/` 字形库（57,301 张 PNG、7,557 条 JSON 记录、`search.masks.bin`、
  `search.meta.json`、`gallery.meta.json`、`lessons.json`、`conv.json`）。已在
  `src/data/tools.ts`（slug `moping`，图标 `brush`）与 `src/lib/icons.ts` 中注册。
- **来源**：改编自作者本人在同济大学选修课《书法艺术与心身健康》（2026 秋季学期）的
  课程作业。**工具代码为原创，字形数据不是。**
- **以静态文件提供**：与 `public/apps/phishing-email/` 一样，本目录不经过 Astro 管线——
  无打包器、不从 `src/` 导入。
- **范围说明**：`数据源/`（HCSU、ccd 的原始下载件）只存在于课程作业仓库，
  **不属于本站**。

### 20.1 HCSU —— 专家标注来源（占样本 12.6%）⚠️ CC BY-NC 4.0（限非商业）

- **上游**：[`209-Tongji/HCSU`](https://github.com/209-Tongji/HCSU)，另见
  [Hugging Face](https://huggingface.co/datasets/Tongji209/HCSU) 与
  [ModelScope](https://modelscope.cn/datasets/Tongji209/HCSU_Fine-Grained_Historical_Calligraphy_Style_Understanding_Dataset)。
- **论文**：Yinsheng Yao, Yan Liu, Chen Ye. *HCSU: A Dataset and Benchmark for
  Fine-Grained Historical Calligraphy Style Understanding.* **ECCV 2026**，
  LNCS vol. 17025，DOI
  [`10.1007/978-3-032-37461-5_5`](https://doi.org/10.1007/978-3-032-37461-5_5)，
  arXiv:2607.04147。同济大学 209 实验室构建。
- **数据许可**：**CC BY-NC 4.0**。**代码许可**：Apache-2.0。
- **本站使用范围**：**碑刻（Bei）子集 3,240 张**（统一规范至 256×256）及其
  `bei_annotations.json`（`char`、`script_type`、`calligrapher`、`dynasty`、
  `birth_year`/`death_year`、`source_type`、`quality`、`ink_style`、`stroke_style`、
  `character_structure`、专家评述）。**未使用**帖（Tie）子集与加密的原始（Wild）子集。
- **在本站字库中的占比（实测）**：`db/` 的 57,504 个样本中，**HCSU 派生 7,249 条
  （12.6%）**（`quality` 为 `clear`/`blurry`/`sharp`），**ccd 贡献 50,485 条
  （87.8%）**（见 §20.2）。7,249 与 HCSU 已发布 Bei+Tie 合计 7,020 张数量级吻合。
  **HCSU 并非字形的主体，它的贡献是专家标注层**（书家、朝代、书体、墨法、笔法、
  结体与书面评述），驱动真迹库的筛选与每个样本的说明；**字量来自 §20.2**。
- **CC BY-NC 4.0 义务（已履行）**：
  - **署名**——工具页的「致谢与版权」区块与本节 §20.5
  - **链接许可**：<https://creativecommons.org/licenses/by-nc/4.0/>
  - **注明是否修改**：是，见 §20.6
  - **不暗示背书**：本站任何位置都未暗示原作者或同济大学认可本工具
  - **非商业**：本站无广告、不销售、本工具不收费。⚠️ **若本站将来商业化，
    必须移除全部 HCSU 派生数据。**
- ⚠️ 上游分发部分为受控获取（ModelScope 需申请；Wild 压缩包需邮件申请），
  Bei/Tie 压缩包密码已在上游 README 公开。本站再分发的是**已处理的** Bei 图片，
  而非原始压缩包。

### 20.2 chinese-calligraphy-dataset（即 `ccd` 样本）—— Apache-2.0

- **位置**：为 `db/*.json` 中 `quality: "ccd"` 的样本及其 `db/imgs/` 图片提供来源——
  即 19 个 `<书体>-<书家／碑帖>` 目录（如 `楷-多宝塔`、`行-米芾`、`隶-邓石如`）。
- **上游**：[`zhuojg/chinese-calligraphy-dataset`](https://github.com/zhuojg/chinese-calligraphy-dataset)，
  **Apache-2.0**。其 README 记载 *138,499 张书法字图，出自 **19 位书法家**，
  覆盖 **7,328** 个不同汉字*，采集自互联网——与 `build_db.py` 中记录的
  「19 家/碑帖、7328 字」**完全吻合**。上游提供「按字」与「按书家」两种目录组织，
  本站用的是按书家那一版。
- **在本站字库中的占比（实测）**：**57,504 个样本中的 50,485 条（87.8%）**——
  字量的主体。
- **本站修改**：经 `build_db.py` 的 `CCD_MAP` 由按书家目录重组为 19 个
  `<书体>-<书家>` 目录，再走与 §20.1 相同的归一化／二值化流水线（每字最多 8 个样本、
  与 HCSU 重复者让位、书体轮转取样）。
- **Apache-2.0 义务（已履行）**：保留上游版权与许可声明（上游仓库不随本站分发，
  本站只分发派生图片），并在本节**注明已作修改**。
- 与 §20.1 同样的学习与研究用途。

### 20.3 OpenCC 单字表 —— Apache-2.0

- **文件**：`STCharacters.txt` / `TSCharacters.txt`（位于课程作业仓库 `数据源/`，
  浏览器端为合并后的 `db/conv.json`）。
- **上游**：[BYVoid/OpenCC](https://github.com/BYVoid/OpenCC)，**Apache-2.0**（LICENSE 首行 `Apache License Version 2.0`；`gh api` `spdx_id=Apache-2.0`，2026-12-11 核验）。
- **用途**：搜索框后的单字繁↔简查询（先繁→简，再简→繁）。**仅使用单字表**，
  未使用词组词典，表内容未作修改。

### 20.4 OpenCV.js —— Apache-2.0

- **位置**：`public/vendor/opencv.js`（全站共用，非墨评专属）。
- **上游**：<https://opencv.org/>，**Apache-2.0**，© OpenCV 团队。
- **用途**：拍照比对流程中的去格线（`HoughLinesP`、`distanceTransform`）、
  自适应二值化与轮廓提取。全部在访客浏览器内运行，唯一网络请求是本地的
  `vendor/opencv.js` 文件本身。

### 20.5 mdui / @mdui/icons —— MIT

见 §0 与 §0.1，此处不重复。墨评页面加载全站共用的 `/vendor/mdui/mdui.css` 与
`/vendor/mdui/mdui.global.js`，并自带 `icons.bundle.js` —— 由仓库根目录的
`.icons-entry.mjs` 经 esbuild 打包的 15 个 `@mdui/icons` 入口。

### 20.6 本站对数据的修改

- `build_db.py`（保存在课程作业仓库，不随本站分发）把 HCSU/ccd 图片做本地流水线处理：
  极性归一、裁切到带边距的 256×256 画布、二值化、生成用于 IoU 检索的 64×64 位打包
  mask、检索索引，以及前端所需的 JSON/JS 导出。
- **未改动原始像素**：mask 由展示图重新提取，所分发的 PNG 仅用 `optipng` 做了**无损**
  重编码（8-bit 灰度 → 1-bit 调色板，像素完全一致）。
- 界面、IoU 评分、集字排版引擎与页面渲染代码均为本站原创，受仓库根目录的 MIT 许可约束。

> **许可边界**：仓库根目录的 [LICENSE](LICENSE) 只覆盖本站自有代码，
> **不构成对以下内容的再许可**：HCSU 数据（CC BY-NC 4.0）、
> chinese-calligraphy-dataset（Apache-2.0）、OpenCC（Apache-2.0）、
> OpenCV（Apache-2.0）。

---

## 21. 广播电视频道频率表（电台应用） ⚠️ **来源混合；其中一个数据源为 CC BY-NC-SA 4.0**

- **位置**：`public/apps/radio/` —— 单文件前端 `index.html` 加 `icons.bundle.js`，
  数据分片在 `public/data/radio/`（`intl.json`、`region.json`、`dtmb.json`）。
  在 `src/data/tools.ts`（slug `radio`、icon `podcasts`、`status: "app"`）与
  `src/lib/icons.ts` 中登记。
- **归属**：筛选、排序、卡片视图、频率×时间图、在线收听表等**界面与代码均为本站原创**，
  受仓库根目录 MIT 许可（Part 1）约束；**数据不是**，五个第三方来源见 §21.1–§21.5。
- **以静态文件形式分发**：与其它 `public/apps/*` 一样绕过 Astro 管线（无打包器、不 import
  `src/`），运行时只请求本站自己的三个 JSON 分片。
- **图标**：`icons.bundle.js` 由仓库根目录的 `.icons-entry-radio.mjs` 经 esbuild 打包
  `@mdui/icons` 入口而成，条款同 §0.1（MIT、SVG 路径字符串、不重分发字体文件）。

### 21.1 EiBi 短波时刻表 —— 作者自述「可自由复制分发」

- **上游**：<http://www.eibispace.de/> —— 文件 `sked-b26.csv`（B26 季频率表）与同站
  `readme.txt`（其四张码表：语言、国家、目标区、发射站，构成应用里的译文列）。
- **条款，摘自 README §A「Conditions of use」原文**：
  > All my frequency lists are free of cost, and any person is absolutely free to
  > download, use, copy, or distribute these files or to use them within third-party
  > software.
- **性质**：这是作者的**授权声明而非标准许可**（无 SPDX 标识、无著佐权、无正式免责声明），
  但其授权明确包含「在第三方软件内部使用」，即随 `intl.json` 分片分发处理后的行。
- **署名**：说明页给出上游链接并写明 “Free to copy + distribute”；**未镜像上游网站**，
  只分发处理后的数据行与码表译文。

### 21.2 Xiaomage's Blog —— 频率表与串流清单，CC BY-NC-SA 4.0

- **来源**，均出自 [Xiaomage's Blog](https://blog.xmgspace.me)：
  1. B26 主流国际电台对华短波广播频率表 ——
     <https://blog.xmgspace.me/archives/international-shortwave-to-cn.html>
     （该页提供开源 markdown 版）；
  2. B26 中国境内国家级、省级电台短波广播频率表 ——
     <https://blog.xmgspace.me/archives/domestic-shortwave-radio-frequencies-in-china.html>，
     其头部写明**授权协议：署名-非商业性使用-相同方式共享 4.0（CC BY-NC-SA 4.0）**；
  3. *Shortwave DXing & Radio Listening*（「在线收听」串流清单）——
     <https://blog.xmgspace.me/swdx.html>，同一许可，并注明「只要您标明转载自
     Xiaomage's Blog，就可转载本文」。
- **许可**：**CC BY-NC-SA 4.0** —— <https://creativecommons.org/licenses/by-nc-sa/4.0/>。
- **本站用到的部分**：EiBi 没有的频率行（按 EiBi 列格式并入短波总表）、
  「Xiaomage 备注」列的逐频挂注、国内短波 tab，以及「在线收听」里的串流清单。
- **义务履行情况**：
  - **署名** —— 每个分片的 `meta`（`source` / `download` / `license`）都记了出处，
    应用在说明页与「在线收听」块里给出来源链接与许可；
  - **非商业（NC）** —— 本站无广告、不卖任何东西、不收任何款项。
    ⚠️ **一旦站点商业化，这批数据必须撤下**；
  - **相同方式共享（SA）** —— 并入后的派生数据**以同一 CC BY-NC-SA 4.0 再分发**，
    本文件即根目录 LICENSE 所要求的第三方内容登记处；
  - **声明改动** —— Xiaomage 的行被重排进 EiBi 列式、时间由北京时间换算为 UTC、
    台名规范化并合并重复行，改动已在本节写明。

### 21.3 国家广播电视总局名录 —— 官方公开数据

- **来源**：
  - 地级以上广播电视播出机构及频道频率名录 / 县级融媒体中心名录 ——
    <https://www.nrta.gov.cn/col/col69/index.html>（应用 `meta.published`
    记录其 2026-12-02 发布）；
  - 2018 《经批准可使用频率频道表》 —— 全国 FM/中波表的基础
    （`region.json` → `local._meta` 中记为 `经批准可使用频率频道表.zip`）。
- **性质**：主管机关自行发布的**事实性监管记录**（台名、持证主体、节目套数、核准频率）。
  未见单独许可声明；应用给出官方链接并标注「官方公开数据」。
  **若主管机关要求撤下某条记录，即照办。**
- **时效性**：2018 核准表有年头，个别频率与台名此后已变更 —— 应用在说明页如实说明，
  不冒充现势数据。

### 21.4 中文寻星 · 地面数字电视参数表 —— 该站公告要求署名

- **上游**：<http://dtmb.saoing.com/> —— 数据快照日期 2026-12-05，332 城 33,301 行
  （见 `dtmb.json` → `meta`）。
- **该站公告原文引用**：「转载参数表，务必备注出处，包括但不限于中文寻星地面数字电视
  参数表网址、提供参数的发烧友名字」。
- **义务履行情况**：
  - **注明站点** —— DTMB tab 与说明页都给出 `dtmb.saoing.com` 链接，分片
    `meta.source` / `meta.license` 亦记录；
  - **注明参数提供人** —— 表格保留原站逐行的「来源」列（DTMB 表第 10 列），
    每行参数仍带提供该参数的发烧友署名。
- 只分发派生后的参数表，**不镜像该站 HTML 页面**。

### 21.5 hamqsl.com 波段条件图 —— 热链并保留署名

- **上游**：<https://www.hamqsl.com/solar.html> · 图片
  <https://www.hamqsl.com/solarbc.php>，作者 Paul L. Herrman（N0NBH）。
- **该站声明原文引用**：
  > This site is © Copyright Paul L Herrman 2004-2024, All Rights Reserved.
  >
  > REMINDER … I do not mind the use of any of this information on your sites, but
  > you must leave the credit to all people (me and the others) intact.
- **义务履行情况**：
  - **保留超链接** —— 图片包在 `<a href="https://www.hamqsl.com/solar.html" target="_blank">` 里；
  - **署名可见** —— 图下直接写明「图为 **hamqsl.com（N0NBH）实时生成** 的波段条件表」；
  - **不复制** —— 图片在浏览时才请求（`<img referrerpolicy="no-referrer">`，失败用
    `onerror` 隐藏），仓库里不存副本，也不向该站请求其它资源。
- 这是电台应用运行时唯一一个对第三方主机的请求（§7）。

## 22. Live2D 看板娘（首页 / 博客 / 起始页右下角）⚠️ **GPL-3.0 代码 + Live2D 专有核心 + 授权无法确认的模型**

分四块看：widget 代码是 GPLv3，渲染核心是 Live2D 专有许可，**7 条模型条目（11 份
挂载的自托管模型文件）**各自来源不同、**多数再分发权无法从上游确认**（Alps-Link 的
DeepSeek 与 pordlm 系列（claude、grok）附明文 CC BY-NC-SA 4.0 再分发声明），运行时
**零外部请求**。

### 22.1 live2d-widget（widget 本体）— **GPL-3.0**

- **位置**：`public/vendor/live2d/` —— `autoload.js`、`waifu-tips.js`、`waifu.css`、
  `waifu-tips.json`、`chunk/index.js`、`live2d.min.js`
- **上游**：<https://github.com/stevenjoezhang/live2d-widget>
- **版本**：npm `live2d-widgets@1.0.1`（`dist/` 产物原样取自该版本，**未经重新构建**）
- **许可证**：**GNU GPLv3**，© stevenjoezhang 及贡献者
  - **核验依据**：上游仓库 `LICENSE` 文件（GPLv3 全文，本地留档于
    `public/vendor/live2d/LICENSE`）与上游 README 的许可段落
  - 上游 README 原文：「本仓库的代码（**不包括受 Live2D Proprietary Software License
    和 Live2D Open Software License 约束的部分**）基于 GNU General Public License v3
    协议开源」—— 即这是**混合许可仓库**，GPL 覆盖其自身代码，Live2D 核心另按专有许可
- **对应源码**：
  1. 上游源码仓库（链接见上）
  2. 本地随包附带 `waifu-tips.js.map`（49 KB）与 `chunk/index.js.map`（111 KB），
     即这两个打包产物的原始源码（`chunk/index2.js` 的 map 同理随包）
  3. `scripts/live2d/retarget-tips.py` —— `waifu-tips.json` 改写的完整、可重复脚本
  4. **全部 js 层 patch 的源级记录在同仓库 `public/vendor/live2d/PATCHES.md`**（16 条编号条目，逐条给出
     文件、改动文本与原因），配合各文件 sourcemap 可还原全部修改
- **站点修改**（本站对上游 dist 产物的修改，均记录在案）：
  1. `autoload.js`：`live2d_path` 由 jsdelivr 改为 `/vendor/live2d/`；
     `tools` 数组移除 `hitokoto` 与 `asteroids` 两个按钮（各自会发外部请求，见 §22.4）；
     `drag` 由上游默认的 `false` 改为 `true`（站长要求可拖动）
  2. `waifu-tips.json`：由 `scripts/live2d/retarget-tips.py` 初始化重写（`models`
     由 4 条 CDN 路径改为本地路径；`mouseover`/`click` 由 Hexo NexT 主题的选择器
     改为本站真实 DOM；删除 `hitokoto` 项），此后持续维护 —— 现为 **7 条模型条目、
     每条带 `message` 开场句与 `lines` 专属台词池**（合计 46+ 条，部分取自萌娘
     百科条目的短句梗）、按 `modelId` 混入
     hover/tap 池的 selector 与文案（含 `.post-row, .post-item` 复合选择器）
  3. `waifu-tips.js`：`initWidget` 注入段 patch —— **waifu-toggle 永不创建**
     （quit 按钮改为写 `l2d-enabled=false` 关站级开关；开关组件与桥接见站点自有代码
     `src/components/Live2D.astro`，属根 LICENSE 覆盖范围，无需许可段）；
     `live2d:tapbody` / `live2d:hoverbody` 监听 patch —— 池表达式
     `.concat((t.models[+localStorage.modelId]||{}).lines||[])` 把当前模型的
     `lines` 混入随机池（第十八轮）
  4. `chunk/index2.js`（Cubism 3+）：**第五轮交互三层修复**（拖拽坐标按
     `offsetLeft` 换算、`hitTest` 的 HitArea 命名适配、pointer 监听被子类覆盖
     导致从未注册）+ **换肤顺序与强制注册补丁** + 第八轮鼠标事件竞态空保护
     （`hitTest` 处 `!this._modelSetting` 守卫）+ **第二十一轮 `hitTest` 尾部
     `return"Body"==t` 兜底**（模型普遍缺 HitAreas 导致命中恒 false、说话/悬停
     全灭；Head 保持精确匹配以免吃掉 TapBody 动作分支）
  5. `chunk/index.js`（Cubism 2）：第八轮竞态空保护（`!i.model` 守卫两处）+
     第二十一轮同款 `hitTest` Body 兜底
  6. `live2d.min.js`（Cubism 2 核心）**未作任何修改**，原样分发
- **著佐权边界**：与 §19 的 IT-Tools 同理 —— GPLv3 适用于
  `public/vendor/live2d/` 下的 widget 代码（含本站对它的修改），**不扩散到本站其余
  部分**：仓库根 [LICENSE](LICENSE)（MIT）覆盖的站点自有代码只是把它聚合在旁边，
  看板娘**不会**被以本站 MIT 许可再分发
- **加载时机**：`src/components/Live2D.astro` 在 `load` 事件之后经
  `requestIdleCallback` 才注入 `autoload.js`，不参与首屏关键路径

### 22.2 Live2D Cubism Core（渲染核心）— **Live2D 专有软件许可**

- **文件**：`public/vendor/live2d/live2d.min.js`（129 KB），即 **Cubism SDK 2.1 的
  Cubism 2 Core**
- **许可证**：Live2D SDK License Agreement (Public) ——
  <https://docs.google.com/document/d/10tz1WrycskzGGBOhrAfGiTSsgmyFy8D9yHx9r_PsN8I/>
  （链接取自上游 README 的许可段落与 `live2d.min.js` 文件头注释）
- **为何在此**：该文件是上游 npm 包 `live2d-widgets@1.0.1/dist/` 的组成部分，随上游
  的分发一并取得；上游 README 声明「本仓库使用的代码满足 Live2D 许可协议中
  Redistributable Code 相关条款」
- **现役核心与来源**：上游默认从 `cubism.live2d.com` 拉取 `live2dcubismcore.min.js`
  （该地址现已 404），本站不走该地址 —— `cubism5Path` 指向本地
  `public/vendor/live2d/live2dcubismcore.js`。现役文件为 **222,757 B 版**
  （`csmGetLatestMocVersion()=5`，取自 `wan-h/awesome-digital-human-live2d`；npm
  `live2dcubismcore@1.0.2` 为 2019 老版、与 widget 不兼容故弃用），渲染 8 份 moc3
  模型（v3/v4/v5）；Cubism 2 模型（`.moc`）走 `live2d.min.js`，两条链路互不干扰
- **Redistributable 清单已核**（启用 moc3 的前置条件，已履行）：许可组
  `RedistributableFiles.txt` 与 `CUBISM-LICENSE.md` 随核心入
  `public/vendor/live2d/`。Live2D Proprietary Software License 2.1 §1.15 把
  「可转发代码」定义为由该清单与协议附录列明（**清单不在协议正文里**），§5 允许按
  清单分发 —— EULA 原文已核对（英文版与中文译本 v2.1 均已通读，条文一致）；协议条件
  （按原状转发、要求终端用户同意同等条款、对第三方索赔免责）继续适用。
  **关于 `gpt-dragon`（moc3 v6）**：所需核心版本超出现役（latestMocVersion=5）
  能力，升级须官方 Cubism SDK 整套（下载 = 接受协议）；站长评估后**决定不升级
  核心、该模型文件已移除**（见 §22.3），本站维持 05 核心现状
- 该许可下的义务履行：核心文件按原状分发，未作修改；不以 Live2D 商标为本站或本
  组件命名，也不作任何「由 Live2D 制作 / 认可 / 推荐」的暗示（§5.3.1）；协议链接
  在此留存

### 22.3 模型 —— ⚠️ **多数再分发权无法确认**

模型全部自托管于 `public/vendor/live2d/model/`，格式横跨 Cubism 2（`.moc`）与
Cubism 3+（`.moc3`，本站现有最高 v5）。模型列表共 **7 条条目、11 份模型文件**。
**共同事实**：这些模型素材的著作权**不属于**各转载仓库作者或本站，各上游的
仓库级许可（MIT / GPL-3.0 等）**只覆盖其代码与仓库本身，不覆盖角色模型素材**，
除非另有明示。

| 模型 | 来源 | 体积 | 上游许可声明 | 本站结论 |
| --- | --- | --- | --- | --- |
| `bilibili-live/22` | <https://github.com/fghrsh/live2d_api> | 2.61 MB | 仓库 `LICENSE` 为 **MIT**，但仅写「the Software」，未涉模型素材；README「版权声明」节明写『API 内所有模型 版权均属于原作者，仅供研究学习，不得用于商业用途』（MIT © FGHRSH，`ref=61d02c0` 2019-02-09 起） | Bilibili 22（哔哩哔哩看板娘）为商业 IP，**再分发权无法确认** |
| `bilibili-live/33` | 同上 | 2.05 MB | 同上 | 同上，**无法确认** |
| `miku` | npm `live2d-widget-model-miku@1.0.5`（作者 xiazeyu，仓库 <https://github.com/xiazeyu/live2d-widget-models>） | 0.95 MB | npm `license` 字段为 **GPL-2.0**（针对包内代码），模型本体为初音未来，权利归 Crypton Future Media | 再分发权**无法确认**；与 §6 同类，**如实标注而非默认可用** |
| `miku-xuanbao`（初音·玄宝酱版） | `GardenHamster/live2d-web` 转载；**原作者 = B 站画师玄宝酱**（`miku.model3.json` 的 `born` 组内嵌署名「BY-B站画师-玄宝酱」与链接 `BV1cAtN69ET2`） | 33 MB（moc3 v5、6×4096 纹理） | 仓库 `LICENSE` 为 **MIT**，但仅覆盖代码；**原作者玄宝酱在首发视频 BV1B1Mo67E3g 明写『不可二传二改』『严禁将该模型用于任何商业途径』，未授予第三方再分发权**（`BV1cAtN69ET2` 另注『非商用，禁止二次售卖/二改倒卖』）；初音形象权归 Crypton Future Media（官方政策名 **PCL**，非 PiAP） | 建模再分发权**无法确认**；非商用展示风险相对低但非零，**权利人主张即删** |
| `luotianyi`（洛天依 ×3 皮肤：`luotianyi-xiaoluo` / `lty-doudou` / `lty-xiaolaohu`） | `HuxiaoRoar/NewLuotianyi-Live2D` | 11.6 MB（moc3 ×3） | README 原句「开源内容**不包含模型文件**……洛天依版权归属上海禾念，模型版权归属原作者」 | **无法确认**：形象权（上海禾念）与建模权（原作者）两层均无授权证明，**权利人主张即删** |
| `claude-chan` | `claude-pordlm` ← `pordlm/dsh-simroundtable` | 5.3 MB（moc3） | **NOTICE §2.2 明示** `assets/build/**` 全部角色 rig 为 **CC BY-NC-SA 4.0**（GPL-3.0 仅覆盖代码），角色形象/名称/商标仍归对应平台权利人 | **明示可再分发**，本站按 NC+SA 履行（署名、非商用、相同方式共享）；**权利人主张即删** |
| `pordlm-grok`（pordlm AI 圆桌席位） | `pordlm/dsh-simroundtable`（与 claude-pordlm 同仓） | 6.6 MB（moc3） | 同上：**NOTICE §2.2 明示 CC BY-NC-SA 4.0**；README 载明圆桌 10 席公开角色 | **明示可再分发**，本站按 NC+SA 履行；**权利人主张即删**（gemini/豆奶/glm/qwen/kimi 五席试装后按站长验收摘除，仅 grok 留存） |
| `deepseek`（×2 版） | `dsh-alps` ← `Alps-Link/deepseek-whale-Desktop-pet`；`dsh-nope-gao` ← `nope-gao/Deepseek-Whale-Girl` | 4.0 + 109 MB（moc3） | Alps-Link：`使用须知.txt` 原句「商用直播√ 自印物料√ 禁止盗用出售」，再分发以 **CC BY-NC-SA 4.0** 明示；nope-gao：NOTICE **自曝部分组件权属待核** ⚠️ | **Alps-Link 明文允许再分发**（本站按 NC+SA 履行：署名、非商用、相同方式共享）；nope-gao 侧**权属待核**，**权利人主张即删** |

**已移除 / 未挂载的目录**：
`gpt-dragon/` 曾随仓部署（moc3 v6，`ycwycw2020/GPT_Dragon_girl_transformation`），
因现役 05 核心不识别、站长决定不升级核心并指令回滚，**文件已删除**（上游仓库可随时
重取）；`tianyi/` — Cubism 2 模型，始终未挂载，
2026-12-08 按站长「只保留挂载」的清理指令一并删除。

- **溯源核验**：`22` / `33` 的 96 个文件逐个按 GitHub tree API 的 `size` 校验通过；
  `miku` 的 4 个原始文件按 npm `dist.unpackedSize` 校验通过（`miku.moc` 192026 B、
  `texture_00.png` 776587 B、`miku.physics.json` 1206 B，与 tarball 内字节一致）；
  **其余 6 个上游仓库共 1007 个站内文件逐一按 GitHub tree API `size` 比对，
  0 处不符**（131+454+224+145+32+21，`LOCAL-ONLY` 均为 `.git/` 内部文件、未入站）；**pordlm 新增 6 目录（claude-v3 + 圆桌 5 席）244 个文件逐一按 tree API `size` 比对，0 处不符**（`.cmo3` 工程与预览 gif 未下载，运行不依赖；gemini/豆奶/glm/qwen/kimi 五目录试装后按验收摘除，留存三目录 `claude-pordlm` / `claude-pordlm-v3` / `pordlm-grok` 亦全数匹配；`claude-pordlm-v3` 后于第十一轮按站长验收（两版视觉无差异）删除，留存 `claude-pordlm` / `pordlm-grok`）
- **`miku/index.json` 为本站新建**（上游包只有旧版 live2d-widget 用的
  `miku.model.json`）：`model` / `textures` / `physics` 字段照搬原文件，动作分组由
  旧版的 `null` 改名为 `tap_body`，并把其中一条挂到 `flick_head`，使点击与抚摸头部
  有反应
- **`miku-xuanbao/miku.model3.json` 为本站修改**：删除上游 `Motions.tap_head` 组
  （6 项只有 `Expression` 没有 `File`，系上游自家框架语义；widget 按标准 motion
  组遍历会发出 6 个 `NullValue` 404）。删组后加载期控制台干净，代价是点头不切表情
- **模型许可的自我约束**：若任一权利人主张权利，本站会立即移除对应模型
- **模型专属台词的引用**：`message` / `lines` 合计 46+ 条，多数为本站改写或自创，
  少量为对**萌娘百科**条目所载短句梗的引用（如 22「要帮忙吗？」、Claude 二创
  「你刚刚……说了中文对吧？」）——
  引用量级为一句以内；萌娘百科内容按其站内声明采用 CC BY-NC-SA 许可，
  此处构成评论性引用而非复制，权利人主张即删（同上一行的自我约束）
- 挂载模型体积合计约 **134 MiB（≈141 MB，实测 `du`，不含 widget 的 192.6 KB）**。
  **不在 SW 预缓存清单内**
  （`PRECACHE_DIRS` 不含 `vendor/live2d`），仅在访客真正打开对应页面、idle 之后
  才按需加载，随后由 `/vendor/**` 的缓存优先策略留住；`scripts/build-sw.mjs` 把
  `dist/vendor/live2d` 的内容摘要编入 SW 版本号，模型文件一变即换缓存容器，
  不会滞留旧模型

### 22.4 运行时网络请求 —— **零**

看板娘链路**不向任何第三方主机发起请求**。核实方式与三处需要说明的字符串：

1. `autoload.js` 的 `live2d_path` 指向本站 `/vendor/live2d/`；`models` 是 7 条条目
   （11 份本地模型路径，含多皮肤数组）；`cubism2Path` / `cubism5Path` 分别指向本站
   本地的 `live2d.min.js` 与 `live2dcubismcore.js` —— 无 CDN、无模型 API、无
   `cubism.live2d.com`
2. `waifu-tips.js` 中仍**存在** `v1.hitokoto.cn`（一言）与
   `fastly.jsdelivr.net/gh/stevenjoezhang/asteroids` 两个字符串：它们在
   `hitokoto` / `asteroids` 两个工具的 `callback` 里，而这两个工具已从 `tools`
   数组移除，`registerTools()` 因此**不会**为它们注册按钮与回调 —— 字符串在，
   代码路径不执行。删除它们需要改动上游打包产物，代价高于收益，故以配置关闭
3. `info` 按钮会打开上游 GitHub 仓库，属**用户点击后**的主动跳转，与站内其他外部
   链接同性质；`autoload.js` 与 `waifu-tips.js` 中的 GitHub / GNU / fontawesome /
   `w3.org` 字符串分别是文件头注释、sourcemap 注释、SVG 的 `viewBox` 归属说明与
   XML 命名空间，均非请求目标

> **许可边界**：仓库根目录的 [LICENSE](LICENSE) 只覆盖本站自有代码，
> **不构成对以下内容的再许可**：EiBi 时刻表（作者自述的自由复制条款）、
> Xiaomage 数据（CC BY-NC-SA 4.0）、广电总局公开出版物、中文寻星参数表、hamqsl 图片、
> `public/vendor/live2d/` 下的 GPLv3 live2d-widget 代码、Live2D Cubism Core、
> §22.3 所列的全部 Live2D 模型。
