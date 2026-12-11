# Third-Party Components and License Notices

> **English** | [简体中文](THIRD_PARTY_NOTICES.zh-CN.md)

This file records every third-party component the site uses, together with its
license.

**The repository-root [LICENSE](LICENSE) covers only the site's own original
code** (Astro pages, components, styles and blog posts). Third-party components
keep their own licenses and are **never relicensed under this site's MIT
license**.

Licenses were verified against each upstream repository's `LICENSE` file or npm
package metadata, not merely against claims in the local copies.

---

## License quick reference

| Identifier | Kind | Commercial use | Attribution required | Copyleft |
| --- | --- | --- | --- | --- |
| MIT | Permissive | Yes | Yes | No |
| Apache-2.0 | Permissive | Yes | Yes (incl. NOTICE, state whether modified) | No |
| BSD-3-Clause | Permissive | Yes | Yes | No |
| CC BY 3.0 | Content | Yes | Yes (state whether modified) | No (4.0 derivatives must use the same license) |
| Unicode License v3 | Data | Yes | Yes (keep Unicode copyright, do not imply endorsement) | No |
| EUPL-1.2 | Copyleft | Yes | Yes (keep notices; state modifications) | Yes (derivative Works stay EUPL-1.2; covered by a compatibility list) |
| GPL-3.0 | Copyleft | Yes | Yes (keep license, state modifications, provide corresponding source) | Yes (modified versions and the work they are based on must stay GPL-3.0) |
| CC BY-NC 4.0 | Content / data | **No** | Yes (credit, link license, state changes, no endorsement) | No, but NonCommercial |
| CC BY-NC-SA 4.0 | Content | **No** | Yes (state whether modified) | Yes (ShareAlike + NonCommercial) |
| EiBi terms (README §A statement, no SPDX id) | Data | Yes | Yes (link to the upstream list) | No |
| 中文寻星 site notice (no SPDX id) | Data | Yes | Yes (site URL **and** the per-row contributor name) | No |
| NRTA official publications (no SPDX id) | Data | Yes | Yes (cite the official URL) | No |
| Live2D Proprietary Software License 2.1 (no SPDX id) | Proprietary | **Conditional** — §2.2 waives the publication-license contract for general users (<¥10M revenue), small businesses and qualified educational institutions; otherwise a separate contract is required | Yes (keep the rights notice, redistribute Redistributable Code unmodified, require end users to accept equivalent terms) | Not applicable (not open source) |

---

## Licence disclosures (what each licence obliges us to publish, and what we publish)

This section is the **single place** where the mandatory disclosure duties of
each licence are collected. Itemised provenance lives in the numbered sections
below; this table only answers *"who requires what, and where is it fulfilled"*.
Paths are relative to the repository root and are shipped with the site.

| Licence (and where used) | Obligation on a redistributor | How this site discharges it |
| --- | --- | --- |
| **SIL OFL 1.1**<br/>Questrial §9b · XITS §9a · NotoSansSC §15 | ① Ship the copyright notice **together with** the font files.<br/>② A **Modified Version** must not use a Reserved Font Name. | ① Three OFL texts ship beside their fonts: `public/fonts/Questrial-LICENSE.txt` (4,390 B), `public/fonts/math/XITS-OFL.txt` (4,998 B), `public/fonts/pdf/NotoSansSC-OFL.txt` (4,388 B).<br/>② Questrial declares **no RFN** → the subset keeps the original name (§9b). `Source` **does** reserve its name → that subset was renamed `Noto Sans SC Subset` (§15). Both are declared as modified versions. |
| **BSD-3-Clause**<br/>CeJS §1 | ① Keep the copyright notice, the conditions and the disclaimer.<br/>② Do not use the authors' names to endorse derived products. | ① `public/apps/cejs-original/CeJS/LICENSE` (1,679 B) ships with the runtime.<br/>② This site makes no endorsement claim in CeJS's name. |
| **Apache-2.0**<br/>OpenCC §20.3 · `@cantoo/fontkit` §14 · pdf.js §12 · OpenCV §20.4 · chinese-calligraphy-dataset §20 | ① Keep copyright and licence text.<br/>② Ship the upstream `NOTICE` file if one exists.<br/>③ State whether the work was modified. | ① Upstream licence text is retained at the path each numbered section records.<br/>② The upstreams used here publish no `NOTICE` file, so none is required to be carried.<br/>③ §15 declares an explicit modification; the OpenCC character tables are used **unmodified** as lookup data (§20.3). |
| **MIT**<br/>mdui §0 · `@mdui/icons` §0.1 · pell §3.1 · fghrsh §22 · and others | Keep the copyright notice and the licence text. | Retained either in the vendored file header or at the path recorded in each numbered section; where a file ships without a header (pell), the upstream MIT grant is stated in §3.1. |
| **GPL-2.0-or-later**<br/>`@ffmpeg/core` §16 | Provide the **corresponding source** and the licence notice for any binary you distribute. | **No binary is distributed.** The core is fetched from a CDN at runtime; `package.json`, `public/vendor/` and `dist/` contain no `@ffmpeg/*` files. Reasoning recorded in §16.3. |
| **GPL-3.0**<br/>Live2D widget §22 | ① Carry the licence and rights notices.<br/>② Make the **corresponding source** available. | ① `public/vendor/live2d/` ships the widget source and `LICENSE`.<br/>② Corresponding source = the upstream commit + the local source maps + the js-patch source-level record listed in §22 item 4. |
| **CC BY-NC-SA 4.0**<br/>§20 data · §22 models (claude-chan, pordlm-grok, Alps-Link deepseek) | ① Attribution ② Link to the licence ③ State changes ④ ShareAlike ⑤ NonCommercial | Each numbered section names the author, links the licence and states modification. This site uses the works **non-commercially** only; no commercial use, no relicensing. |
| **CC BY-NC 4.0**<br/>HCSU §20 | Attribution, licence link, statement of changes, no implied endorsement. | §20 credits each contributor, links the licence, marks changes and states that the work is not endorsed by the original authors. |
| **EUPL-1.2**<br/>GeoGebra §17 | Keep notices; state modifications. | `public/apps/geogebra/LICENSE-EUPL-1.2.txt` (13,792 B) ships with the app; modifications are described in §17. |
| **Live2D Proprietary Software License 2.1**<br/>§22 | Keep the rights notice; redistribute the Redistributable Code unmodified; require end users to accept equivalent terms. | `RedistributableFiles.txt` and `CUBISM-LICENSE.md` ship in `public/vendor/live2d/`; the Redistributable Code itself is not modified. |

---

## 0. mdui 2 (site UI library)

- **Location**: `public/vendor/mdui/` (`mdui.css` + `mdui.global.js`)
- **Upstream**: <https://www.mdui.org> · <https://github.com/zdhxiong/mdui>
- **Version**: 2.1.5 (npm `mdui`, MIT)
- **License**: **MIT**, Copyright 2016-2026 zdhxiong
  - Verified via the `license` field of `mdui@2.1.5` in the npm registry and the
    upstream repository's LICENSE
- **Site modifications**: **None.** `mdui.css` and `mdui.global.js` are
  redistributed verbatim
- **Notes**:
  - The site loads the "CSS + global JS build" rather than importing individual
    npm components. mdui 2 injects component styles into shadow DOM from the
    component JS via lit's `CSSResult`, so `mdui.css` alone yields no component
    styles.
  - The global build bundles every component and is **larger than a selective
    import** (~363 KB uncompressed). The site's pages are simple enough that
    per-page declarations would not pay for the size difference.
  - The MD3 icon font is not distributed with the library, and the site uses no
    `icon` attribute; icons come from `@mdui/icons` (next section). No CC BY 4.0
    obligation applies to Material Icons font files.

### 0.1 @mdui/icons (site icon library)

- **Location**: npm dependency, imported selectively in `src/lib/icons.ts`
- **Upstream**: <https://github.com/zdhxiong/mdui/tree/main/packages/icons>
- **Version**: 1.0.4 (npm `@mdui/icons`, MIT)
- **License**: **MIT**, Copyright zdhxiong; verified from the bundled `LICENSE`
  and the `license` field in `package.json`
- **Notes**: Icons are SVG path strings that enter the build as JS chunks, so
  **no font file is redistributed**. The site uses 21 of them, all monochrome
  `filled` variants.

### 0.2 Site customizations of mdui

- **Location**: `src/styles/global.css`
- **Contents**: overrides the `--mdui-color-*-light` / `-dark` palettes, narrows
  the `--mdui-shape-corner-*` radii, and adjusts CJK typography sizes; also adds
  layout utility classes, form primitives and blog post typography.
- **Nature**: only CSS custom properties and new style rules are changed;
  **the mdui source is not modified**. MIT permits this kind of use.

---

## 1. CeJS (era conversion tool)

- **Location**: `public/apps/cejs-original/CeJS/` (full upstream runtime +
  `testsuite/era.htm`)
- **Entry point**: `/tools/cejs/` (the Astro page reads the upstream `era.htm`
  body/CSS at build time and renders the upstream DOM directly; not an iframe)
- **Upstream**: <https://github.com/kanasimi/CeJS> (npm package `cejs`; the package author's name is `vimunci`, `npm view vimunci` = E404)
- **Version**: 4.5.6 (npm latest 4.5.10; upstream repo `package.json` already 4.5.13; updating is recommended)
- **License**: **BSD-3-Clause** — *not GPL*
  - Verified by byte-for-byte comparison of the local `LICENSE` with the
    upstream `master` `LICENSE`, the `"license": "BSD-3-Clause"` field in
    `package.json`, and matching npm registry metadata
  - Not a fork (GitHub `fork: false`)
- **Redistribution requirements**: retain the copyright notice, license terms and
  disclaimer. Do not use the names of the authors or contributors for
  endorsement without permission
- **File**: `public/apps/cejs-original/CeJS/LICENSE`

### 1.1 How this site modified the upstream page

The site no longer maintains a separate abstract data page and does not embed an
iframe. `src/pages/tools/cejs.astro` reads the body and `mdui-modern-style` of
the upstream `testsuite/era.htm` at build time and inserts them into the Astro
page, then loads `ce.js` and `era.js` via dynamic `<script>` tags. All upstream
features — lunisolar calendar, astronomical calendars, batch conversion, line
chart drill-down and data layer toggles — are preserved. The site makes only
these changes:

- the old external MDUI CDN reference is replaced with the local
  `/vendor/mdui/mdui.css`;
- an MDUI 2 / MD3 stylesheet is injected, reworking the top bar, forms, tables,
  buttons, progress bars and section cards;
- `application/locale/resources/` keeps only the 2 files the upstream page
  actually requests.

### 1.2 Translation files carry a separate license (2 retained)

Most translation JSON/JS files under CeJS's `application/locale/resources/`
come from translatewiki and are **CC BY 3.0**, outside the BSD-3-Clause grant.

- The site keeps only the 2 files the upstream page actually requests:
  - `cmn-Hans-CN.js`
  - `gettext_plural_rules.js`
- The remaining 37 translation files were removed.
- The retained files remain under **CC BY 3.0**, © translatewiki.net
  contributors; the site did not modify their contents.
- `application/locale.js` itself is BSD-3-Clause and is retained.

## 2. WebGL Fluid Simulation

- **Location**: `public/apps/3dweb/`
- **Upstream**: <https://github.com/PavelDoGreat/WebGL-Fluid-Simulation>
- **License**: **MIT**, Copyright (c) 2017 Pavel Dobryakov
- **License file**: [`public/apps/3dweb/LICENSE`](public/apps/3dweb/LICENSE)
- **Notes**: `script.js` retains the complete MIT license header and
  attribution. The site made no modifications to this code.

### 2.1 dat.GUI is Apache-2.0 (**not MIT**)

- **Location**: `public/apps/3dweb/dat.gui.min.js`
- **Upstream**: `dataarts/dat.gui`
- **License**: **Apache-2.0**, Copyright 2011 Data Arts Team, Google Creative Lab
- **Obligations**: retain the license text, retain NOTICE, **state whether the
  file was modified**
- **Site modifications**: **None.** The file is redistributed verbatim

### 2.2 Credits

`README.md` names the following reference projects; none of their code was copied
into this repository:

- [mharrys/fluids-2d](https://github.com/mharrys/fluids-2d)
- [haxiomic/GPU-Fluid-Experiments](https://github.com/haxiomic/GPU-Fluid-Experiments)
- [NVIDIA GPU Gems, chapter 38](http://developer.download.nvidia.com/books/HTML/gpugems/gpugems_ch38.html)

---

## 3. My Mind mind mapping app

- **Location**: `public/apps/mindmap/`
- **Upstream**: <https://github.com/ondras/my-mind>
- **License**: **MIT**, Copyright (c) 2013-2019 Ondrej Zara
- **License file**: [`public/apps/mindmap/LICENSE.txt`](public/apps/mindmap/LICENSE.txt)
- **Notes**: the site made no modifications to this project; it is redistributed
  verbatim

### 3.1 pell editor

- **Location**: `public/apps/mindmap/vendor/pell/`
- **Upstream**: <https://github.com/jaredreich/pell> (npm package `pell`)
- **License**: **MIT**
- **Notes**: neither `pell.min.js` nor `pell.min.css` **contains a license
  header**, and the repository ships no license file for them. MIT permits such
  distribution, but its origin and license are declared here for clarity.

---

## 4. Barcode / QR code libraries

- **Location**: `public/vendor/barcode/`
- **Notes**: the site's barcode tool page is built on the two MIT libraries below.

| File | Project | License | Copyright |
| --- | --- | --- | --- |
| `jsbarcode.js` | [JsBarcode 3.12.3](https://github.com/lindell/jsbarcode) | MIT | Johan Lindell |
| `qrcode.js` | [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) | MIT | Kazuhiko Arase |

> `jsbarcode.js` is a verbatim copy of `dist/JsBarcode.all.js` from npm package
> `jsbarcode@3.12.3`.
> **Starting with 3.12.3 it no longer bundles jQuery** (the older 3.9.0 bundle
> contained jQuery 1.11.3, on whose MIT terms the site previously reported; that
> obligation disappeared together with the upgrade).
> The global export is still `window.JsBarcode`, so the tool page call site is
> unchanged.

> `qrcode.js` is a verbatim copy of `dist/qrcode.js` from npm package
> `qrcode-generator@2.0.4`.
> That library only generates the QR module matrix; the site draws the SVG
> itself and depends on no DOM rendering extension.

### 4.1 Trademark notice

`qrcode.js` carries the **Denso Wave "QR Code" trademark notice**. The site does
not use "QR Code" as a brand or product name.

### 4.2 Removed dependencies

The old site's barcode page relied on **AngularJS 1.3.0-beta.14** (MIT, © 2010-2014
Google) and **jQuery 1.11.3** (MIT) as its UI framework. Because AngularJS
reached end of life in January 2022, and 1.3.0-beta.14 was an unreleased beta,
the site **no longer uses** either framework and rebuilt the interface with Astro
components and vanilla JS. All barcode and QR generation logic comes from the MIT
libraries above.

---

## 5. Chinese to Pinyin

- **Location**: `public/vendor/pinyin/`
- **Core library**: [sxei/pinyinjs](https://github.com/sxei/pinyinjs)
- **License**: **MIT** © 2019 小茗同学
- **Verification**: `pinyinUtil.js` and both dictionaries were compared by MD5
  against the upstream `master` branch and match byte-for-byte
- **Notes**: `pinyinUtil.js` itself carries **no license header**, hence this
  declaration

### 5.1 The two dictionaries have different provenance and reliability

| File | Size | Origin | License | Status |
| --- | --- | --- | --- | --- |
| `pinyin_dict_polyphone.js` | 934 KB | Derived from `data/phrases-dict.js` in [hotoo/pinyin](https://github.com/hotoo/pinyin) | MIT (hotoo/pinyin) | Traceable |
| `pinyin_dict_withtone.js` | 124 KB | **Unknown origin** | **Undetermined** | See below |

**The provenance problem with `pinyin_dict_withtone.js`**: the upstream README
states, in its own words, that the dictionary file was "found on the internet"
and that the author "does not remember exactly which one" — the author himself
can no longer trace its origin.

The file cannot be attributed, but testing shows it is **functionally required**:

- without `pinyin_dict_withtone.js` → `pinyinUtil.getPinyin()` throws
  `抱歉，未找到合适的拼音字典文件！` and the tool is entirely unusable
- without `pinyin_dict_polyphone.js` → the polyphone cartesian product is
  returned (one test sentence produced 66 combinations), which is unusable

> **Recommendation**: replace it with a traceable MIT dictionary (such as the
> data in [hotoo/pinyin](https://github.com/hotoo/pinyin)) to eliminate the
> undetermined-licence problem.

---

## 6. Legacy RT-Oscilloscope ⚠️ **offline; license cannot be confirmed**

- **Location**: `public/apps/oscope/` — **no longer listed in the tool index**
- **License**: **Cannot be determined**
- **Status**: the directory has **no LICENSE file**, and the code carries no
  copyright header, no author credit and no upstream link. The upstream
  repository `madnesspower/RT-Oscilloscope` was sought but **that URL now returns
  404**, so the original license cannot be verified.
- **Removed**: the demo audio (`jerobeam.mp3` / `jerobeam.ogg`, from Demis
  Hassabis's 1996 MIDI piece **jerobeam**) was **removed because its licensing
  was undetermined**.
- **Status since 2026-10-01**: taken offline. Its tool index entry was replaced by
  this site's own implementation at `/tools/oscope/`, which is original work under
  the root MIT license (see "The site's own work" below). The legacy files remain
  in the repository for reference but are not advertised anywhere; the path is
  still reachable if guessed directly.
- **Recommendation**: delete the directory, or obtain written permission before
  redistributing. Otherwise point users at a clearly licensed equivalent such as
  [x-oscilloscope](https://github.com/stagas/x-oscilloscope) (MIT).

---

## 7. Runtime external loading (one hot-linked image)

**No script, stylesheet, font or data file is loaded from a CDN at runtime**:
third-party code assets are either vendored locally under `public/vendor/` or enter
the build as npm dependencies. The **single** runtime request to a third-party host
is an `<img>` hot-link in the radio app — the hamqsl band-conditions picture, §21.5.
It is an image element only (no script, no data), the app links back to the source
site and shows the author's credit under it, and the picture simply disappears if
the request fails. Every other third-party reference in that app is a plain
hyperlink. The rest of this section records what the old site did.

| Component | Old site | Current site |
| --- | --- | --- |
| jQuery 3.6.0 (MIT) | Loaded from a CDN by the oscilloscope app | **Removed.** `public/apps/oscope/` now contains no jQuery reference |
| mdui 0.4.3 (MIT) | Loaded from a CDN as the native apps' UI styling | **Replaced by mdui 2.1.5**, and not from a CDN either: `public/apps/oscope/index.html` loads the local `/vendor/mdui/mdui.css` and `/vendor/mdui/mdui.global.js` (see §0) |

> Assets the old site pulled in indirectly via CDN and which are not copied here:
> MDUI's CSS embeds normalize.css (MIT, necolas), and its runtime fonts are
> Roboto (Apache-2.0) and Material Icons (CC BY 4.0).
> The current site loads none of these: the MD3 icon font is not distributed with
> mdui 2, and the site uses `@mdui/icons` SVGs instead (see §0.1), with no font
> files and no `icon` attribute.

## 8. Chinese telegraph code data

- **Location**: `src/data/telegraph-cn.json`, `src/data/telegraph-tw.json`
- **Upstream**: the `data/` directory of npm
  [`chinese-telegraph-code`](https://www.npmjs.com/package/chinese-telegraph-code)@0.1.0
  (curated by Kirk Lin in 2026; code MIT)
- **⚠️ The data is not MIT**: the code tables derive from the
  `kMainlandTelegraph` / `kTaiwanTelegraph` fields of the **Unicode Character
  Database (UCD) Unihan** (UAX #38), governed by the
  **[Unicode License v3](https://www.unicode.org/license.txt)**. The snapshot is
  **Unicode 17.0.0** (2025-07-24), © 2025 Unicode®, Inc.
- **Site modifications**: the CSV/JSON `{code, character, codepoint}` lists are
  compressed into sparse arrays where "index equals code" (`chars[n]` is the
  character for code n, `null` means unassigned), so a single parse supports both
  code→character and character→code. **No code value was added or removed.**
- **Unicode License obligations (fulfilled)**:
  - Retain copyright and license notice — see this section and the header comment
    in `src/lib/telegraph.ts`
  - Do not imply Unicode endorsement — the site does not use "Unicode" as a
    product name
  - Do not sell the data standalone — the site sells nothing

### 8.1 Underlying source

Per UAX #38, both tables ultimately trace to the same reference:

> 林進義 (Lin Jinyi), 《漢字電報符号変換表》, KDD Engineering and Consulting,
> Tokyo, 1984.

The history of `kMainlandTelegraph` traces to the PRC Ministry of Posts and
Telecommunications' 《标准电码本》.

> The Chinese telegraph code and Morse code are **two entirely separate
> systems** (the former assigns one four-digit number per character, the latter
> one string of dots and dashes). The site's tool page presents them as separate
> tabs and they must not be mixed.

## 9. KaTeX (online LaTeX editor)

- **Location**: `public/vendor/katex/`
- **Upstream**: <https://github.com/KaTeX/KaTeX> (npm package `katex`)
- **Version**: 0.16.21
- **License**: **MIT**, Copyright (c) 2013-2020 Khan Academy and other
  contributors
- **Files**:
  - `katex.min.js`
  - `katex.min.css`
  - `fonts/*.woff2` (fonts required for KaTeX typesetting)
  - `LICENSE` (upstream MIT text)
- **Site modifications**: none. The `/tools/latex/` tool page calls the global
  `katex.render()` directly; formula input is computed in the browser only and
  never uploaded to a server.
- **Copyright notice**: the `LICENSE` file in this directory is distributed
  alongside the source, satisfying MIT's notice-retention requirement.

## 9a. XITS (math font for the LaTeX editor)

- **Location**: `public/fonts/math/`
- **Upstream**: <https://ctan.org/pkg/xits> (STIX fonts by STI Pub Companies,
  MicroPress, Elsevier, (URW)++, Khaled Hosny and Daniel Benjamin Miller)
- **Version**: 2019 release (files dated 2020-07-02)
- **License**: **SIL Open Font License 1.1**
- **Files**:
  - `XITS-Main-Regular.woff2`, `XITS-Main-Italic.woff2`,
    `XITS-Main-Bold.woff2`, `XITS-Main-BoldItalic.woff2` (~104 KB total)
  - `XITS-OFL.txt` (upstream license text)
- **Modifications**: the upstream OTF files were subsetted with `fontTools`
  (`pyftsubset`) to a Latin-only character set — ASCII, Latin-1 Supplement,
  Greek, Mathematical Alphanumeric Symbols (U+1D400–U+1D7FF) and common math
  operators — then converted to WOFF2. No glyph outlines were modified, only
  the character set was narrowed. The upstream `XITSMath-*` files were dropped
  because their italic variants are the same glyphs as `XITS-Italic`.
- **Usage**: optional math typeface for `/tools/latex/`, selectable in the page
  header of the “Rendered result” panel, and persisted in `localStorage` under
  `915p-latex-math-font`.
  It replaces KaTeX's `KaTeX_Main` and `KaTeX_Math` families only; the symbol
  families (`KaTeX_Size1/2/3/4`, `KaTeX_AMS`, …) remain KaTeX's own.
  See `src/styles/katex-fonts.css`.
- **Copyright notice**: `XITS-OFL.txt` is distributed alongside the fonts,
  satisfying OFL's notice-retention requirement. The OFL requires that the
  Reserved Font Names (`STIX Fonts`, `TM Math`) not be used for modified
  versions; the family is referenced as `XITS` and no modified build is
  redistributed under a reserved name.

---

## 9b. Questrial (site body font)

- **Location**: `public/fonts/`
- **Upstream**: npm [`@fontsource/questrial`](https://www.npmjs.com/package/@fontsource/questrial)
  (upstream project <https://github.com/googlefonts/questrial>)
- **Version**: `package.json` pins `^5.3.0`; the shipped WOFF2 files were copied
  from `node_modules/@fontsource/questrial/files/`.
- **License**: **SIL Open Font License 1.1**
- **Files** (all three are served from `/fonts/`, which the service worker
  caches under the `CacheFirst` prefix `/fonts/` — see `scripts/sw-template.js`):
  - `questrial-latin-400-normal.woff2` (20,668 B)
  - `questrial-latin-ext-400-normal.woff2` (31,524 B)
  - `Questrial-LICENSE.txt` (4,390 B — byte-identical to
    `node_modules/@fontsource/questrial/LICENSE`)
- **Modifications**: only two of the upstream family's **pre-generated
  `@fontsource` subsets** are shipped (`latin`, `latin-ext`); the remaining
  subsets are not. No glyph outlines were altered. The `unicode-range` values in
  `src/styles/global.css` are copied verbatim from the package's `index.css`,
  so the browser selects exactly the subset upstream intends. Narrowing the
  covered character set makes this a **Modified Version** under OFL §3.
- **Reserved Font Name (OFL §3)**: the upstream copyright line
  (`Copyright 2011 The Questrial Project Authors`) is **not** followed by any
  "with the font name … reserved" declaration, so the family declares **no
  Reserved Font Name**. OFL §3 therefore permits a Modified Version to keep the
  original family name, which this site does. (Contrast §15: the `Source`
  family does reserve its name, which is why that subset had to be renamed to
  `Noto Sans SC Subset`.)
- **Usage**: the default body and UI typeface of the whole site — first entry
  of the font stack in `src/styles/global.css`, where `latin` and `latin-ext`
  each carry an explicit `unicode-range`.
- **Copyright notice**: `Questrial-LICENSE.txt` ships alongside the WOFF2 files
  in `public/fonts/`, satisfying OFL's notice-retention requirement.

---

## 10. html-to-image (LaTeX formula export)

- **Location**: `public/vendor/html-to-image/`
- **Upstream**: <https://github.com/bubkoo/html-to-image> (npm package
  `html-to-image`)
- **Version**: 1.11.13
- **License**: **MIT**, Copyright (c) 2017-2025 W.Y.
- **Files**: `html-to-image.js`, `LICENSE`
- **Purpose**: in `/tools/latex/`, exports the DOM rendered by KaTeX as SVG or
  PNG.
- **Site modifications**: none.

---

## 11. @cantoo/pdf-lib (PDF toolbox: page assembly and metadata)

- **Location**: `public/vendor/pdf/`
- **Upstream**: <https://github.com/cantoo-scribe/pdf-lib> (npm package
  `@cantoo/pdf-lib`), a maintained fork of <https://github.com/Hopding/pdf-lib>
- **Version**: 2.11.1
- **License**: **MIT**, Copyright (c) 2019 Andrew Dillon
- **Files**: `pdf-lib.min.js` (UMD build, 617 KB), `LICENSE.md`
- **Purpose**: in `/tools/pdf/`, merges, splits, reorders, rotates, deletes and
  duplicates pages, converts images into PDF pages, and reads/writes document
  metadata. Loaded lazily on first use.
- **Site modifications**: none (unmodified upstream UMD build).
- **Note**: the package is also present in `devDependencies` purely so that
  `src/lib/pdf-ops.ts` can use its TypeScript types and so that
  `scripts/pdf-test.mjs` can run the regression tests in Node; the browser loads
  the vendored UMD build above, never the npm copy.

---

## 12. pdf.js (PDF toolbox: page preview rendering)

- **Location**: `public/vendor/pdfjs/`
- **Upstream**: <https://github.com/mozilla/pdf.js> (npm package `pdfjs-dist`)
- **Version**: 6.4.299
- **License**: **Apache-2.0**, Copyright Mozilla Foundation and pdf.js contributors
- **Files**: `build/pdf.min.mjs` + `build/pdf.worker.min.mjs` (vendored as
  `pdf.min.mjs` / `pdf.worker.min.mjs`), `cmaps/` (1.7 MB, character maps for
  CJK encodings), `standard_fonts/` (820 KB, metrics and program files for the
  14 standard fonts), `LICENSE`
- **Purpose**: in `/tools/pdf/`, renders page thumbnails and reports the page
  count; also handles password-protected documents (`password` option).
- **Site modifications**: none. Not vendored: `wasm/`, `legacy/`, `web/`,
  `image_decoders/`, `iccs/` (the page sets `useWasm: false`, so the WASM
  decoders for JPEG 2000 / JBIG2 are not shipped; such images render blank).
- **Trademarks**: "Mozilla" and the pdf.js logo are trademarks of the Mozilla
  Foundation. This project is not affiliated with or endorsed by them.

---

## 13. fflate (PDF toolbox: ZIP packaging for split output)

- **Location**: `public/vendor/fflate/`
- **Upstream**: <https://github.com/101arrowz/fflate> (npm package `fflate`)
- **Version**: 0.8.3
- **License**: **MIT**, Copyright (c) 2026 Arjun Barrett
- **Files**: `fflate.umd.js` (UMD build), `LICENSE`
- **Purpose**: in `/tools/pdf/`, packs the single-page PDFs produced by the split
  tool into one ZIP archive (`level: 0`, i.e. stored without re-compression).
- **Site modifications**: none (file copied from the package's `umd/index.js`).

---

## 14. @cantoo/fontkit (PDF toolbox: font embedding engine)

- **Location**: `public/vendor/fontkit/`
- **Upstream**: <https://github.com/cantoo-scribe/fontkit> (npm package
  `@cantoo/fontkit`), a maintained fork of <https://github.com/foliojs/fontkit>
- **Version**: 2.0.12
- **License**: **MIT**, Copyright (c) 2017 foliojs
- **Files**: `fontkit.umd.min.js` (UMD build, 378 KB), `LICENSE`
- **Purpose**: in `/tools/pdf/`, parses the embedded CJK font so that pdf-lib can
  subset and embed it when drawing watermarks and page numbers. Loaded lazily,
  only when a text watermark or a page number is actually drawn.
- **Site modifications**: none (unmodified upstream UMD build).
- **Note**: the package is also present in `devDependencies` so that
  `scripts/pdf-test.mjs` can exercise the same code path in Node. Do **not**
  substitute the older `@pdf-lib/fontkit` 1.1.1 here: it crashes on this font
  with `Cannot read properties of undefined (reading 'pos')`.

---

## 15. Noto Sans SC (subset, PDF toolbox watermark and page numbers)

- **Location**: `public/fonts/pdf/`
- **Upstream**: Noto Sans SC, <https://github.com/notofonts/noto-cjk>
  (Copyright 2014-2021 Adobe, with Reserved Font Name `Source`)
- **License**: **SIL Open Font License 1.1** — full text in
  [`NotoSansSC-OFL.txt`](public/fonts/pdf/NotoSansSC-OFL.txt)
- **Files**: `NotoSansSC-PDF.ttf` (2.2 MB), `NotoSansSC-OFL.txt`
- **Purpose**: the only CJK-capable font shipped with the site, so that the
  PDF toolbox can draw Chinese watermarks and page numbers entirely in the
  browser, without uploading anything. Embedded and subset per output document
  by pdf-lib, so produced PDFs stay self-contained.
- **Site modifications**: this is a **modified version**. Glyphs were subset
  from the upstream font: the 6763 hanzi of GB 2312 plus common symbols and
  Latin/digits, 7782 glyphs in total. The family name was changed to
  `Noto Sans SC Subset` so that the Reserved Font Name `Source` is not used by
  a derivative work, as OFL clause 3 requires. No glyph outlines were altered.
  Because it is a subset, characters outside that coverage (rare hanzi,
  traditional-only forms, Japanese and Korean kana) will not render.
- **Note**: the subsetting is reproducible but is not yet scripted — this
  repository ships no build script for it, so the subsetting must be redone by
  hand following the description in **Site modifications** above.

---

## 16. ffmpeg.wasm (media toolbox: format conversion, trimming, concatenation, transcoding) ⚠️ **GPL, runtime-loaded only**

This entry is different from every other one in this file: **nothing here is
redistributed with this site.** The binaries are fetched by the visitor's own
browser, at their request, directly from a public CDN. They are never bundled,
committed, built into `dist/`, or served from this repository. Read the
"Licensing boundary" section below carefully — it is the whole reason for the
design.

### 16.1 @ffmpeg/ffmpeg (the JavaScript wrapper)

- **Location**: none — loaded at runtime, cached in the visitor's IndexedDB
- **Upstream**: <https://github.com/ffmpegwasm/ffmpeg.wasm> (npm package
  `@ffmpeg/ffmpeg`)
- **Version**: 0.12.10
- **License**: **MIT**, Copyright (c) 2022 ffmpeg.wasm contributors
- **Files**: `dist/umd/ffmpeg.js` (4 KB), `dist/umd/814.ffmpeg.js` (2.6 KB)
- **Purpose**: in `/tools/media/`, provides the `FFmpeg` class, the web worker
  and the postMessage RPC between page and ffmpeg.
- **Site modifications**: the UMD build is **patched at load time**. Its worker
  entry point is rewritten so that it points at a locally cached blob URL
  instead of a cross-origin CDN path, because browsers forbid constructing a
  `Worker` from a cross-origin script. The patch is a single structural regex
  substitution in `src/lib/media-loader.ts`; no bytes of the upstream file are
  otherwise altered.

### 16.2 @ffmpeg/core (the actual ffmpeg build)

- **Location**: none — loaded at runtime, cached in the visitor's IndexedDB
- **Upstream**: <https://github.com/ffmpegwasm/ffmpeg.wasm> (npm package
  `@ffmpeg/core`), which compiles FFmpeg to WebAssembly
- **Version**: 0.12.10
- **License**: **GPL-2.0-or-later**
- **Files**: `dist/umd/ffmpeg-core.js` (112 KB),
  `dist/umd/ffmpeg-core.wasm` (**32.2 MB**)
- **Purpose**: in `/tools/media/`, performs all actual media work — remuxing,
  stream extraction, trimming, concatenation, and real re-encoding
  (transcoding) in the *压制* / "Compress" tab.
- **Site modifications**: none. The unmodified upstream build is used, served by
  the CDN.
- **Trademarks**: "FFmpeg" is a trademark of the FFmpeg project. This site is
  not affiliated with or endorsed by it.

### 16.3 Licensing boundary — why this does not change this site's license

The root [LICENSE](LICENSE) of this repository is MIT. That is deliberate, and
the following reasoning is the reason `@ffmpeg/core` is **not** vendored here:

1. `@ffmpeg/core` is GPL-2.0-or-later. GPL copyleft attaches to *distribution*.
   Including the 32 MB `.wasm` in this repository would be distribution, and
   would oblige the whole site to be distributed under GPL.
2. Instead, `/tools/media/` fetches both packages **at runtime** from a public
   CDN, in the visitor's browser. The visitor's browser contacts the CDN
   directly; the bytes never pass through, or become part of, anything this
   project publishes.
3. No `@ffmpeg/*` package appears in `package.json`, in `public/vendor/`, in
   `dist/`, or in any commit. The tool is the only page that uses it, and it
   degrades to a clear "you must download it first" prompt elsewhere.
4. Because of (3), this site **conveys** the ffmpeg binaries to the visitor
   rather than distributing them, so the GPL obligations attaching to
   distribution are not triggered here.

This is a considered engineering decision, not a claim of legal advice. It is
recorded here so the reasoning is auditable. If this project ever changes to
*vendoring* the core (for example to remove the runtime download, or to support
offline use), that change would place the site under GPL-2.0-or-later and this
entry **must** be rewritten and the root `LICENSE` changed accordingly.

### 16.4 Practical limitations that follow from the above

- **First use needs network access** to a CDN. The 32 MB core is cached in the
  visitor's IndexedDB afterwards, so subsequent visits do not re-download it.
- **`@ffmpeg/core-mt` cannot be used.** The multi-threaded build needs
  `SharedArrayBuffer`, which requires `Cross-Origin-Opener-Policy` and
  `Cross-Origin-Embedder-Policy` response headers. GitHub Pages does not allow
  custom headers, so only the single-threaded build is usable on this host.
- **No hardware acceleration.** Everything runs in software inside
  WebAssembly, on one thread (see §16.5).
- **Transcoding works, but is slow and lossy.** The *压制* tab really does run
  encoders rather than copying streams. Speed scales with pixel count, so a
  1080p video takes roughly nine times as long as the same video at 360p. The
  page states measured figures up front rather than a vague "it may be slow".

### 16.5 What the encoder set actually contains (measured, not assumed)

The available encoders are a property of how the upstream maintainers compiled
the wasm core, not of FFmpeg in general. The 0.12.10 core prints its own build
configuration, and it is worth reading rather than guessing:

```
--disable-pthreads --enable-gpl --enable-libx264 --enable-libx265
--enable-libvpx --enable-libmp3lame --enable-libtheora --enable-libvorbis
--enable-libopus
```

Because that list is authoritative and can change between releases, the page
**parses `ffmpeg -encoders` at runtime** (`parseEncoderList()` in
`src/lib/media-ops.ts`) and greys out any option the loaded core does not
provide, instead of letting the user discover it through an "Unknown encoder"
error. The list of candidates is only a starting point.

Three capabilities were tested in a real browser against this exact core and
deliberately left out, because offering a one-click option that reliably fails
is worse than not offering it:

| Wanted | Why it is not offered |
| --- | --- |
| **H.265 / HEVC** (`libx265`) | Included in the build, but **hangs forever**. The encoder initialises ("Thread pool created using 1 threads") and then emits no progress at all; 361 s of wall clock produced zero `frame=` lines. `pools=1:frame-threads=1` did not help. `--disable-pthreads` and x265's internal thread pool do not get along. |
| **VP9** (`libvpx-vp9`) | Encodes **exactly one frame** and then dies with `RuntimeError: memory access out of bounds`, in both constant-quality and bitrate mode, and at every resolution tried. Reproduced through the site's own custom-command tab with hand-written flags, so it is the core, not this site's argument building. |
| **AV1** (`libaom-av1`, `libsvtav1`, `libdav1d`) | Never compiled in, **in either direction**. The configuration line contains no `--enable-libaom`, `--enable-libsvtav1` *or* `--enable-libdav1d`, and FFmpeg's own `av1` decoder is still experimental in 5.1. Confirmed against a real 4K AV1 file (Bilibili, `av01`, 3840×2160): ffmpeg fails with `Error while opening decoder for input stream #0:0 : Not yet implemented in FFmpeg, patches welcome`. So this build can neither encode **nor decode** AV1. Stream-copying operations (remux, extract audio, trim, concat, subtitle mux) still work on AV1 input, because `-c copy` never touches a decoder; anything that must read picture frames (re-encoding, cover-frame extraction) cannot. This is the one capability of the reference tool this page was modelled on that cannot be matched at all. |

Consequences worth stating plainly: **WebM output is still possible** (via VP8,
which works), but the modern efficient choice of VP9 is not available.

Encoders that were measured working in a real browser, on a 640×360, 6-second
clip:

| Encoder | Result | Speed |
| --- | --- | --- |
| `libx264` (H.264) | 203.6 KB → 215.0 KB | 3–6× real time |
| `mpeg4` (MPEG-4 Part 2) | → 387.1 KB | 6× real time |
| `libvpx` (VP8) | → 258.2 KB | 3× real time, but varied to 1/8× |
| `libtheora` (Theora) | → 108.6 KB | 28× real time |
| `aac`, `libmp3lame`, `libopus`, `flac` | audio only | 14–64× real time |

Theora is restricted to OGG and MKV: WebM only permits VP8/VP9/AV1 video, and
ffmpeg refuses the combination outright.

One consequence of using encoders at all is that **ffmpeg can now fail** where
copying streams could not. ffmpeg.wasm's `exec()` only rejects when the worker
itself dies; when ffmpeg reports an error it *resolves* and returns a non-zero
exit code. Ignoring that return value was observed to hand a user a 264-byte
corrupt file and report "done", so the page now checks the exit code
(`execChecked()` in `src/pages/tools/media.astro`) and surfaces ffmpeg's own
last log lines. A crashed instance is also discarded and reloaded, because
after a heap failure the same instance returns `memory access out of bounds`
forever.

### 16.6 Alternatives considered

| Option | Why not |
| --- | --- |
| Vendor `@ffmpeg/core` into `public/vendor/` | Would be distribution → forces the whole site under GPL; also adds 32 MB to `dist/` and `.git` (currently 7.4 MB and 31 MB) |
| `mupdf.js` (rejected earlier for the same class of reason) | AGPL-3.0, which additionally has network-use copyleft |
| WebCodecs API + `mp4box.js` | No GPL, no 32 MB download — but Chromium-only, cannot transcode, and requires hand-writing container handling. Kept as the fallback if the CDN approach ever has to be abandoned |
| Building a LGPL-only ffmpeg with Emscripten | Would need the GPL components (x264, libvpx …) removed, which removes most of the format support; not worth the build complexity |
| Compiling a custom `@ffmpeg/core` with AV1 and working `libx265` | Would fix the three gaps in §16.5, but a self-built core is a fork that must be tracked, rebuilt and re-audited whenever upstream moves — and it would still be GPL, so the boundary in §16.3 would have to be re-examined rather than relaxed |

---

## 17. GeoGebra Math Apps (Classic) ⚠️ **mixed license; non-commercial only**

- **Location**: `public/apps/geogebra/` (self-hosted bundle)
- **Entry point**: `/apps/geogebra/index.html` (linked from the tool index with status
  `app`; the page is the upstream `GeoGebra.html`, not an Astro page)
- **Upstream**: <https://www.geogebra.org> · <https://www.geogebra.org/download>
- **Version**: 5.4.931.2 (Classic app, `web3d` module; bundles `web`, `web3d`
  and `webSimple`)
- **License**: **not a single license** — this distribution contains parts under
  three different terms, per <https://www.geogebra.org/license>:
  - **EUPL-1.2** — the GeoGebra **source code**, of which this bundle is a
    compiled build (copyleft). Full text kept at
    `public/apps/geogebra/LICENSE-EUPL-1.2.txt`
  - **CC BY-NC-SA 4.0** — the GeoGebra **language files** (`*_keys_*.js`) and the
    **user-interface image and style files** (logos, icons, stylesheets).
    <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en>
  - **GeoGebra Non-Commercial License Agreement** — the **installers / web
    services / "Materials"**, i.e. this redistributed bundle *as a whole*
- **Attribution**: **Made with GeoGebra®**, with an appropriate copyright notice
  and a link to <https://www.geogebra.org>. Copyright © GeoGebra GmbH, Linz,
  Austria
- **Commercial use**: **prohibited** for the bundle as a whole. Only the isolated
  source-code part is EUPL (which does allow commercial use); because language
  files and UI assets are included, everything in this directory is limited to
  non-commercial use. Commercial use requires a separate agreement with GeoGebra
  GmbH (<mailto:office@geogebra.org>)
- **Verified from**: the upstream license page <https://www.geogebra.org/license>
  (which also states that the source code is EUPL-1.2 and the language files are
  CC BY-NC-SA). The bundle itself ships only `README.txt`, no `LICENSE` file, so
  the license page is the authoritative source
- **Site modifications**: one only — the service-worker registration for the
  absolute path `/sworker.js` was removed from `GeoGebra.html` (shipped as
  `index.html`), since that path only exists at `geogebra.org`'s root. The change
  is also recorded in `public/apps/geogebra/NOTICE.md`; all other files are
  verbatim
- **Notes**:
  - This is a **distribution**, not runtime CDN loading (contrast §16.3's ffmpeg
    boundary). The NonCommercial and ShareAlike terms therefore travel with this
    directory. GeoGebra is **never relicensed under this site's MIT license**, and
    these terms do not spread to the rest of the site (EUPL/CC obligations bind
    derivative works of GeoGebra itself, not a mere aggregation beside it)
  - Footprint: ~117 MB uncompressed, 434 files, which materially enlarges `dist/`
    and `.git`. Kept as requested; the alternative was a loader-only + CDN setup
    or shipping a single module (~20–48 MB)
  - The app is a full-page third-party application; it is not covered by the
    site's "runs entirely locally" claim in the same way the first-party tools are
    (it executes only in the visitor's browser, but it is third-party code)

## 18. TikZ Editor (TikZ graphics editor) — third-party, MIT

- **Location**: `public/apps/tikz-editor/` (self-hosted build output)
- **Entry point**: `/apps/tikz-editor/index.html` (single-page app, linked from the
  tool index with status `app`; not an Astro page)
- **Upstream**: <https://github.com/DominikPeters/tikz-editor> ·
  <https://tikz.dev/editor>
- **Version**: 0.6.0 (commit `9ce06770a3bcbade71a7eb27f4e14e8423d02ebb`)
- **License**: **MIT**, Copyright (c) 2026 Dominik Peters. Full text kept verbatim
  at `public/apps/tikz-editor/LICENSE`
- **Attribution**: the upstream copyright and permission notice ship with the copy
  (`LICENSE`, and the in-app "Help → About" dialog); the tool index labels the
  entry as third-party
- **Verified from**: the upstream repository's `LICENSE` (MIT) and its release
  metadata
- **Site modifications**: rebuilt from upstream source and localized — the Chinese
  translation (932 strings across 78 files), the asset base path
  (`/editor/web/` → `/apps/tikz-editor/`) and `lang`/title (`zh-CN`). No functional
  logic was changed. Recorded in full in `public/apps/tikz-editor/NOTICE.md`
- **Notes**:
  - A third-party application (MIT), **never relicensed under this site's MIT
    license**. MIT is permissive: no copyleft and no non-commercial restriction
  - Footprint: ~59 MB, 101 files. Most of it is a 16.5 MB Computer Modern font
    metrics data file that the upstream build emits into three chunks (the main
    bundle and two workers)
  - The Codex assistant is desktop-only, and the TikZJax / arXiv features need the
    public internet; the drawing/editing core runs entirely in the browser



## 19. IT-Tools (developer tool collection) ⚠️ **GPL-3.0, strong copyleft**

- **Location**: `public/apps/it-tools/` (self-hosted build output)
- **Entry point**: `/apps/it-tools/index.html` (single-page app, linked from the
  tool index with status `app`; not an Astro page)
- **Upstream**: <https://github.com/CorentinTh/it-tools> · <https://it-tools.tech>
- **Version**: `package.json` `2024.10.22-7ca5933`, built from `main` commit
  `d505845f918e946ec300af7b36efc107e2f66e9e` (2026-02-12)
- **License**: **GNU GPLv3**, © Corentin Th and contributors (the upstream
  `package.json` declares `GNU GPLv3`; **not MIT**). Full text kept verbatim at
  `public/apps/it-tools/LICENSE`
- **Attribution**: the license text ships in the app directory; the tool index
  labels the entry "Third-party, GPLv3"; the app's own footer links back to upstream
- **Verified from**: the upstream repository's `LICENSE` file (GPLv3 full text)
  and `package.json` `license` field
- **Contents**: 86 tools in 10 categories (crypto, converter, web, images,
  video, maths, programming, network, data, misc), bundled as lazy-loaded chunks
- **Site modifications**: 169 files, all recorded in
  `public/apps/it-tools/NOTICE.md` and distributable as a patch
  (`station-mods.patch`, GPLv3):
  1. PWA/service worker removed (the site has its own root-scope service
     worker), `registerSW()` dropped accordingly
  2. router switched to hash history (static hosting has no SPA fallback)
  3. theme-level alignment with the site's mdui / MD3 design tokens, applied
     at three levels: the Naive UI theme (`src/themes.ts`: primary
     `#006689` light / `#79d1ff` dark with on-primary `#003549`, radii, font
     stack), the app's own `c-*` component tokens (`src/ui/theme/themes.ts`,
     c-select/c-input-text focus tints) and UnoCSS (`theme.colors.primary`
     → `var(--it-primary)`), plus the sidebar hero gradient, the sponsor
     button gradient and the pinned-tab favicon recolored from the upstream
     greens to station blues; new `src/assets/station.css` holds the shared
     tokens and the typography / `::selection` / focus-ring alignment
  4. **Chinese localization completed through the i18n layer (bilingual, not
     literals)**: **901 new `station.*` message keys** (str 448 / lbl 411 /
     err 28 / cmd 14) plus `tools.<slug>.title/description` for the 8 tools
     that had no locale entry at all — ~1,160 `translate()` / `$t()` call
     sites across templates, script-level labels, og-schema fields, the cron
     helper table and the entire http-status-codes dataset (62 status
     phrases, 44 descriptions, 5 category headings). En/zh leaf keys are
     identical and every referenced key is verified present by script.
     cronstrue switched to its `cronstrue-i18n` bundle so the human-readable
     cron description follows the UI language; two zh values that upstream
     left in English fixed; vue-i18n message-syntax escapes (`{'@'}`,
     `{'{'}`) for `@`/`{0}` characters; two structural fields reverted after
     batch replacement misidentified them as labels (hash-text's URL query
     param `encoding`, http-status's fuzzy-search field `code`)
  5. default locale `en` → `zh`
  6. `index.html`: `lang="zh-CN"`, `noindex,nofollow`, upstream
     `canonical`/`og:url`/`og:image`/`twitter:image` removed
  7. **Native-mdui UI rebuild (phased, in progress)**: the shell (layout, sidebar
     navigation, tool cards, navbar, code-highlight area) and the whole `c-*`
     wrapper layer now use mdui web components as their internal implementation
     while every public prop/slot stays unchanged; a native page skeleton
     (`src/ui/native/` — shell CSS, `NativeToolPage`, migration guide) plus two
     migrated tools (base64-string-converter, case-converter) define the pattern
     for the remaining tools. Icons are normalized through a single `StationIcon`
     wrapper (three upstream icon libraries disagree on sizing), and the emoji
     picker hides 🇹🇼 when `/cdn-cgi/trace` reports `loc=CN` (local-only
     detection, no external request)
  Build flags: `BASE_URL=/apps/it-tools/ VITE_VERCEL_ENV=production`.
  **No tool's functional logic was modified**; the color swatches shown by
  the color-converter tool itself keep upstream colors (tool content, not
  theme); brand strings (IT-Tools / GitHub / author name) and data tables
  (mime types, emoji names) remain in their original form by design
- **Notes**:
  - This is a **GPLv3 distribution**. The GPLv3 terms apply to everything in
    `public/apps/it-tools/` (including our modifications to it, which are also
    released under GPLv3) and to the corresponding source in
    `NOTICE.md` §"Corresponding Source"; they do **not** spread to the rest of
    the site: the station's own MIT code merely aggregates this directory
    beside it. IT-Tools is **never relicensed under this site's MIT license**
  - The corresponding-source obligation is met by upstream commit archive +
    `station-mods.patch`, both linked in `NOTICE.md`
  - Footprint: ~14 MB, 280 files. Largest chunks (3.3 MB MAC lookup,
    3.2 MB text diff) load only on demand
  - Analytics disabled upstream-side: `VITE_TRACKER_ENABLED` is unset, so the
    plausible-tracker plugin stays off; all tools run entirely in the visitor's
    browser (no station-side data upload), matching the site's privacy claim
  - This is a full-page third-party application, so the site's first-party
    "runs entirely locally" claim covers it only in the sense that no data
    leaves the browser
  - Overlap with first-party tools (base conversion, BMI, barcode, …): both are
    kept, per the maintainer's decision to prefer upstream implementations

---

The following is original to this site and is covered by the MIT license in the
root [LICENSE](LICENSE):

- Astro pages, components and layouts (`src/pages/`, `src/components/`,
  `src/layouts/`, `src/styles/`)
- Global styles and design tokens (the `:root` blocks overriding
  `--mdui-color-*` / `--mdui-shape-*` in `src/styles/global.css`)
- Tool metadata (`src/data/tools.ts`)
- Unicode symbol test data for the font test page (`src/data/symbol-blocks.json`),
  extracted from the old site's `testtext/` page; it is an enumeration of Unicode
  characters and contains no copyrightable expressive content
- Chinese encoding / CJK Extension character lists
  (`src/data/encoding-blocks.json`), compiled from a user-supplied list and
  likewise only a codepoint enumeration
- The GitHub mark icon path (`src/components/IconGithub.astro`), taken from the
  generic Octocat 16×16 path
- Blog post bodies (`src/content/blog/*.md`)
- The GitHub Actions deployment flow (`.github/workflows/deploy.yml`)
- **The PDF toolbox at `/tools/pdf/`** — written from scratch for this site:
  `src/lib/pdf-ops.ts` (page assembly, metadata, image conversion, cropping and
  size normalization, text/image watermarks, page numbers, form filling,
  encryption, PDF/A and embedded-image extraction on top of pdf-lib),
  `src/lib/pdf-loader.ts` (lazy loading of the four vendored libraries and the
  CJK font) and `src/pages/tools/pdf.astro`, plus the Node regression test
  `scripts/pdf-test.mjs`. It bundles no third-party code; pdf-lib, pdf.js,
  fflate and fontkit are used as unmodified upstream builds (§11–§14).
- **The media toolbox at `/tools/media/`** — written from scratch for this site:
  `src/lib/media-ops.ts` (validation, ffmpeg argument assembly and runtime
  encoder-capability parsing, free of any browser API so it runs in Node),
  `src/lib/media-loader.ts` (CDN source probing, IndexedDB caching, worker entry
  rewriting) and `src/pages/tools/media.astro`,
  plus the Node regression test `scripts/media-test.mjs`. It bundles no
  third-party code. **Exception**: ffmpeg.wasm (`@ffmpeg/ffmpeg` MIT +
  `@ffmpeg/core` **GPL-2.0-or-later**) is neither bundled nor redistributed — it
  is fetched at runtime from a public CDN by the visitor's own browser. See the
  licensing-boundary analysis in §16.3.
- **The oscilloscope at `/tools/oscope/`** — written from scratch for this site:
  `src/lib/oscope/` (`types.ts`, `capture.ts`, `ring.ts`, `measure.ts`, `fft.ts`,
  `render.ts`, `export.ts`, `recorder.ts`) and `src/pages/tools/oscope.astro`.
  It uses only the Web Audio API, the Canvas 2D API and built-in browser APIs
  (`captureStream` / `MediaRecorder` / `Blob` download); it contains no code from
  the legacy RT-Oscilloscope covered in §6. The FFT is a self-written radix-2
  Cooley–Tukey implementation, so no FFT library is bundled.

> The third-party projects hosted on this site (CeJS, the 3D fluid simulation, the
> mind mapping app) are **not original to this site** and are governed by the
> licenses in the sections above. In particular:
> - **CeJS is a third-party project** (BSD-3-Clause, © kanasimi), hosted verbatim;
>   the tool page and posts label it as third-party and it must not be presented
>   as original work.
> - The oscilloscope listed in the tool index is **this site's own work**
>   (`src/lib/oscope/`), not the legacy app in `public/apps/oscope/`, whose
>   licensing remains unconfirmed and which is offline; see §6.

## 20. 墨评 moping (calligraphy practice & comparison tool) ⚠️ **glyph data includes CC BY-NC 4.0**

- **Location**: `public/apps/moping/` — a self-contained front end (`index.html`,
  `icons.bundle.js`, `icons/`) plus the glyph database under `db/` (57,301 PNGs,
  7,557 JSON records, `search.masks.bin`, `search.meta.json`, `gallery.meta.json`,
  `lessons.json`, `conv.json`). Registered in `src/data/tools.ts` (slug `moping`,
  icon `brush`) and `src/lib/icons.ts`.
- **Origin**: adapted from the author's own coursework project for the Tongji University
  elective 《书法艺术与心身健康》 (autumn 2026 term). **The tool code is original work;
  the glyph data is not.**
- **Served as static files**: like `public/apps/phishing-email/`, this directory bypasses
  the Astro pipeline — no bundler, no imports from `src/`.
- **Scope note**: `数据源/` (the raw HCSU/ccd downloads) lives only in the coursework
  repository and is **not** part of this site.

### 20.1 HCSU — expert-annotation source (12.6% of samples) ⚠️ CC BY-NC 4.0 (non-commercial)

- **Upstream**: [`209-Tongji/HCSU`](https://github.com/209-Tongji/HCSU); also on
  [Hugging Face](https://huggingface.co/datasets/Tongji209/HCSU) and
  [ModelScope](https://modelscope.cn/datasets/Tongji209/HCSU_Fine-Grained_Historical_Calligraphy_Style_Understanding_Dataset).
- **Paper**: Yinsheng Yao, Yan Liu, Chen Ye. *HCSU: A Dataset and Benchmark for
  Fine-Grained Historical Calligraphy Style Understanding.* **ECCV 2026**, LNCS vol.
  17025, DOI [`10.1007/978-3-032-37461-5_5`](https://doi.org/10.1007/978-3-032-37461-5_5),
  arXiv:2607.04147. Built by the 209 lab, Tongji University.
- **Data license**: **CC BY-NC 4.0**. **Code license**: Apache-2.0.
- **What this site uses**: the **Bei (stone-rubbing) subset — 3,240 images** normalized
  to 256×256, plus `bei_annotations.json` (`char`, `script_type`, `calligrapher`,
  `dynasty`, `birth_year`/`death_year`, `source_type`, `quality`, `ink_style`,
  `stroke_style`, `character_structure`, expert description). The Tie subset and the
  encrypted Wild subset are **not** used.
- **Share of the shipped library (measured)**: of the 57,504 samples in `db/`, **7,249
  (12.6%) derive from HCSU** (the `quality` values `clear`/`blurry`/`sharp`), against
  **50,485 (87.8%) from `ccd`** (§20.2). 7,249 closely matches HCSU's released
  Bei+Tie total of 7,020. **HCSU is not the bulk of the glyph data — its contribution
  is the expert annotation layer** (calligrapher, dynasty, script, ink/stroke style,
  structure, and the written appraisal) that powers the authentic-work gallery filters and the
  per-sample descriptions. The volume comes from §20.2.
- **CC BY-NC 4.0 obligations (fulfilled)**:
  - **Credit the creators** — the in-page "Acknowledgements and copyright" section on the tool page and §20.5
  - **Link the license**: <https://creativecommons.org/licenses/by-nc/4.0/>
  - **State whether modified**: yes — see §20.6
  - **No endorsement**: nothing on this site implies the authors or Tongji University
    endorse this tool
  - **NonCommercial**: this site runs no ads, sells nothing and accepts no payment for
    this tool. ⚠️ **If the site ever becomes commercial, the HCSU-derived data must be
    removed.**
- ⚠️ Upstream distribution is partly gated (ModelScope requires an application; the Wild
  archives require an emailed request). The Bei/Tie archive passwords are published in
  the upstream README. This site redistributes the **processed** Bei images, not the
  original archives.

### 20.2 chinese-calligraphy-dataset (the `ccd` samples) — Apache-2.0

- **Location**: provides the `quality: "ccd"` samples in `db/*.json` and `db/imgs/` —
  the 19 directories named `<书体>-<书家／碑帖>` (e.g. `楷-多宝塔`, `行-米芾`,
  `隶-邓石如`).
- **Share of the shipped library (measured)**: **50,485 of 57,504 samples (87.8%)** —
  the bulk of the glyph volume.
- **Upstream**: [`zhuojg/chinese-calligraphy-dataset`](https://github.com/zhuojg/chinese-calligraphy-dataset),
  **Apache-2.0**. Its README records *138,499 images of Chinese calligraphy characters
  written by **19 calligraphers** … covering **7,328** different characters*, collected
  from the Internet — matching the `19 家/碑帖, 7328 字` recorded in `build_db.py`
  exactly. The upstream ships two layouts (per-character and per-calligrapher); the
  per-calligrapher one was used.
- **Site modifications**: reorganised from per-calligrapher folders into 19
  `<书体>-<书家>` folders via `CCD_MAP` in `build_db.py`, then run through the same
  normalization/binarization pipeline as §20.1 (≤8 samples per character, deduplicated
  against HCSU, one script per character rotating).
- **Apache-2.0 obligations (fulfilled)**: retain the upstream copyright notice and
  licence text (the upstream repository is not redistributed here — only derived images
  are), and **state that modifications were made** (this section).
- Used for the same study purposes as §20.1.

### 20.3 OpenCC character tables — Apache-2.0

- **Files**: `STCharacters.txt` / `TSCharacters.txt` (in the coursework repo under
  `数据源/`; the browser build is the merged `db/conv.json`).
- **Upstream**: [BYVoid/OpenCC](https://github.com/BYVoid/OpenCC), **Apache-2.0** (LICENSE first line `Apache License Version 2.0`; `gh api` `spdx_id=Apache-2.0`, verified 2026-12-11).
- **Use**: single-character simplified↔traditional lookup behind the search box
  (traditional→simplified tried first, then simplified→traditional). Only the per-character tables are used — **not** the
  phrase dictionaries — and the table content is unmodified.

### 20.4 OpenCV.js — Apache-2.0

- **Location**: `public/vendor/opencv.js` (shared site-wide, not moping-specific).
- **Upstream**: <https://opencv.org/>, **Apache-2.0**, © the OpenCV team.
- **Use**: grid-line removal (`HoughLinesP`, `distanceTransform`), adaptive thresholding
  and contour extraction in the photo-comparison pipeline. Runs entirely in the visitor's
  browser; the only fetch is the local `vendor/opencv.js` file itself.

### 20.5 mdui / @mdui/icons — MIT

Covered by §0 and §0.1, not repeated. The moping page loads the site-wide
`/vendor/mdui/mdui.css` and `/vendor/mdui/mdui.global.js`, and ships `icons.bundle.js` —
an esbuild bundle of fifteen `@mdui/icons` entry files generated by `.icons-entry.mjs`
at the repository root.

### 20.6 Site modifications to the data

- `build_db.py` (kept in the coursework repo, not shipped here) runs the HCSU/ccd images
  through a local pipeline: polarity normalization, crop to a 256×256 padded canvas,
  binarization, a 64×64 bit-packed mask for IoU search, a search index, and JSON/JS
  exports for the front end.
- **No original pixels are altered**: masks are re-derived from the display images, and
  the shipped PNGs were only losslessly re-encoded with `optipng` (8-bit grayscale →
  1-bit palette; identical pixels).
- The UI, the IoU scoring, the character-collection layout engine and the page rendering code are
  written from scratch for this site and are covered by the repository MIT license.

> **Licensing boundary**: the [LICENSE](LICENSE) at the repository root covers this
> site's own code only. It does **not** relicense the HCSU data (CC BY-NC 4.0),
> chinese-calligraphy-dataset (Apache-2.0), OpenCC (Apache-2.0) or OpenCV (Apache-2.0).

---

## 21. Radio / TV channel & frequency app（广播电视频道频率表） ⚠️ **mixed provenance; one source is CC BY-NC-SA 4.0**

- **Location**: `public/apps/radio/` — a self-contained single-file front end
  (`index.html`) plus `icons.bundle.js`, with the data shards under
  `public/data/radio/` (`intl.json`, `region.json`, `dtmb.json`). Registered in
  `src/data/tools.ts` (slug `radio`, icon `podcasts`, `status: "app"`) and
  `src/lib/icons.ts`.
- **Origin**: the tool code — filtering, sorting, card views, the frequency×time chart,
  the online-stream table — is original work written for this site and is covered by
  the repository MIT license (Part 1). **The data is not**: five third-party sources
  are registered in §21.1–§21.5 below.
- **Served as static files**: like the other `public/apps/*` tools, this directory
  bypasses the Astro pipeline (no bundler, no imports from `src/`); the app fetches
  only its own three JSON shards.
- **Icons**: `icons.bundle.js` is an esbuild bundle of `@mdui/icons` entry files
  produced by `.icons-entry-radio.mjs` at the repository root — same terms as §0.1
  (MIT, SVG path strings, no font file redistributed).

### 21.1 EiBi shortwave schedules — author's own free-to-copy terms

- **Upstream**: <http://www.eibispace.de/> — file `sked-b26.csv` (the B26 season
  schedule) and the site's `readme.txt`, whose four code tables (language, country,
  target area, transmitter site) build the app's translated columns.
- **Terms, quoted verbatim from README §A "Conditions of use"**:
  > All my frequency lists are free of cost, and any person is absolutely free to
  > download, use, copy, or distribute these files or to use them within third-party
  > software.
- **Nature**: an author's permission statement rather than a standard license — no
  SPDX identifier, no copyleft, no formal disclaimer. The permission explicitly
  covers redistribution *within third-party software*, which is what shipping the
  processed rows in `intl.json` is.
- **Attribution**: the app's instructions page links to the upstream and states
  “Free to copy + distribute”. The upstream site is **not mirrored** — only the
  processed rows and code look-ups are shipped.

### 21.2 Xiaomage's Blog — frequency tables and the stream list, CC BY-NC-SA 4.0

- **Sources**, all from [Xiaomage's Blog](https://blog.xmgspace.me):
  1. B26 shortwave broadcast frequency table of mainstream international stations targeting China —
     <https://blog.xmgspace.me/archives/international-shortwave-to-cn.html>
     (open-markdown release linked from that page),
  2. B26 shortwave broadcast frequency table of national- and province-level stations within China —
     <https://blog.xmgspace.me/archives/domestic-shortwave-radio-frequencies-in-china.html>,
     whose header states the license **Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)**,
  3. *Shortwave DXing & Radio Listening* (the online-stream list behind the "Online listening" tab) —
     <https://blog.xmgspace.me/swdx.html>, same license, carrying the site's note
     "You may reproduce this article as long as you mark it as reproduced from Xiaomage's Blog".
- **License**: **CC BY-NC-SA 4.0** — <https://creativecommons.org/licenses/by-nc-sa/4.0/>.
- **What this site uses**: rows EiBi does not carry (merged into the short-wave master
  table in EiBi's column format), per-frequency annotations shown in the "Xiaomage notes"
  column, the domestic short-wave tab, and the stream list shown under "Online listening".
- **Obligations (fulfilled)**:
  - **Attribution** — every shard records it in `meta` (`source` / `download` /
    `license`), and the app shows the source links plus the license on the instructions page and in
    the "Online listening" block.
  - **NonCommercial** — the site runs no ads, sells nothing, accepts no payment.
    ⚠️ **If the site ever becomes commercial, this data must be removed.**
  - **ShareAlike** — the merged/derived rows are redistributed **under the same
    CC BY-NC-SA 4.0**; this file is the registry the root LICENSE requires for
    third-party content.
  - **State changes** — Xiaomage rows are reformatted into EiBi's columns, times
    converted from Beijing to UTC, station names normalized and duplicate rows merged;
    those changes are stated here.

### 21.3 NRTA (National Radio and Television Administration) directories — official public data

- **Sources**:
  - Directory of broadcasting institutions and their channels/frequencies at prefectural level and above / Directory of county-level converged-media centers —
    <https://www.nrta.gov.cn/col/col69/index.html> (the app records `published`
    2026-12-02 from that page);
  - 2018 *Table of Approved Frequencies and Channels* — the basis of the national FM/MW table
    (recorded in `region.json` → `local._meta` as `经批准可使用频率频道表.zip`).
- **Nature**: publications of factual regulatory records (station names, licence
  holders, programme counts, assigned frequencies) issued by the regulator itself.
  No separate license is asserted by the authority; the app cites the official URL and
  labels them "official public data". **If the authority asks for a record to be dropped,
  drop it.**
- **Staleness**: the 2018 assignment table is dated — individual frequencies and names
  have changed since; the app says so on the instructions page instead of presenting it as current.

### 21.4 中文寻星 · ground digital television parameter table — attribution required by the source site

- **Upstream**: <http://dtmb.saoing.com/> — data snapshot dated 2026-12-05,
  33,301 parameter rows across 332 cities (see `dtmb.json` → `meta`).
- **The source site's own notice, quoted**: "When reproducing the parameter tables, please note the source, including but not limited to
  the URL of the 中文寻星 ground digital television parameter table and the names of the enthusiasts who provided the parameters".
- **Obligations (fulfilled)**:
  - **Credit the site** — `dtmb.saoing.com` is linked from the DTMB tab and from
    the instructions page, and recorded in `meta.source` / `meta.license` of the shard.
  - **Credit the individual contributors** — the app keeps the source table's
    per-row "source" column (the DTMB table's 10th column), so every parameter row still
    names the hobbyist who supplied it.
- Only the derived parameter table is shipped; the upstream HTML pages themselves are
  not mirrored in this repository.

### 21.5 hamqsl.com band-conditions image — hot-linked, credit retained

- **Upstream**: <https://www.hamqsl.com/solar.html> · image
  <https://www.hamqsl.com/solarbc.php>, by Paul L. Herrman (N0NBH).
- **The site's stated terms, quoted**:
  > This site is © Copyright Paul L Herrman 2004-2024, All Rights Reserved.
  >
  > REMINDER … I do not mind the use of any of this information on your sites, but
  > you must leave the credit to all people (me and the others) intact.
- **Obligations (fulfilled)**:
  - **Hyperlink kept** — the picture is wrapped in
    `<a href="https://www.hamqsl.com/solar.html" target="_blank">`.
  - **Credit visible** — directly under it: "Image: band-conditions table generated in real time by **hamqsl.com (N0NBH)**".
  - **Nothing is copied** — the picture is requested at view time (`<img>` with
    `referrerpolicy="no-referrer"`, hidden by `onerror` if unreachable); no copy is
    stored in this repository and no other resource is requested from that host.
- This is the only request the radio app makes to a third-party host at runtime (§7).

## 22. Live2D widget (the 看板娘 at the bottom-right of the home page / blog / start page) ⚠️ **GPL-3.0 code + Live2D proprietary core + models whose redistribution rights cannot be confirmed**

Viewed in four parts: the widget code is GPLv3, the rendering core is under the Live2D proprietary license, **the 7 model entries (11 mounted self-hosted model files)** each have different provenance and **most redistribution rights cannot be confirmed from upstream** (the Alps-Link DeepSeek and the pordlm series (claude, grok) come with an explicit CC BY-NC-SA 4.0 redistribution statement), and there are **zero external requests** at runtime.

### 22.1 live2d-widget (the widget itself) — **GPL-3.0**

- **Location**: `public/vendor/live2d/` — `autoload.js`, `waifu-tips.js`, `waifu.css`,
  `waifu-tips.json`, `chunk/index.js`, `live2d.min.js`
- **Upstream**: <https://github.com/stevenjoezhang/live2d-widget>
- **Version**: npm `live2d-widgets@1.0.1` (the `dist/` artifacts are taken verbatim from that version, not rebuilt)
- **License**: **GNU GPLv3**, © stevenjoezhang and contributors
  - **Verified from**: the upstream repository's `LICENSE` file (GPLv3 full text, archived locally at
    `public/vendor/live2d/LICENSE`) and the license paragraph of the upstream README
  - Upstream README, original text: "The code in this repository (**excluding the parts governed by the Live2D Proprietary Software License
    and the Live2D Open Software License**) is open-sourced under the GNU General Public License v3"
    — i.e. this is a **mixed-license repository**: the GPL covers its own code, and the Live2D core is separately under a proprietary license
- **Corresponding source**:
  1. The upstream source repository (link above)
  2. Bundled locally with the package: `waifu-tips.js.map` (49 KB) and `chunk/index.js.map` (111 KB) —
     i.e. the original sources of these two bundle artifacts (the map for `chunk/index2.js` is likewise bundled)
  3. `scripts/live2d/retarget-tips.py` — the complete, reproducible script that rewrites `waifu-tips.json`
  4. **The source-level record of every js-layer patch is in the same repository's `public/vendor/live2d/PATCHES.md`** (16 numbered entries, each giving the
     file, the changed text and the reason); together with each file's sourcemap, all modifications can be reconstructed
- **Site modifications** (this site's modifications to the upstream dist artifacts, all recorded):
  1. `autoload.js`: `live2d_path` changed from jsdelivr to `/vendor/live2d/`;
     the `tools` array has the `hitokoto` and `asteroids` buttons removed (each would issue an external request, see §22.4);
     `drag` changed from the upstream default `false` to `true` (the site owner requires it to be draggable)
  2. `waifu-tips.json`: initialized and rewritten by `scripts/live2d/retarget-tips.py` (`models`
     changed from 4 CDN paths to local paths; `mouseover`/`click` changed from Hexo NexT theme selectors
     to this site's real DOM; the `hitokoto` entry removed), continuously maintained since — now **7 model entries,
     each with a `message` opening line and a dedicated `lines` dialogue pool** (46+ entries in total, some taken from short-quote gags in 萌娘百科
     entries), with selectors and copy mixed by `modelId`
     into the hover/tap pool (including the `.post-row, .post-item` compound selector)
  3. `waifu-tips.js`: patch to the `initWidget` injection section — **waifu-toggle is never created**
     (the quit button is changed to write `l2d-enabled=false` to toggle the site-level switch; the switch component and bridge are in the site's own code
     `src/components/Live2D.astro`, within the scope of the root LICENSE, no license paragraph needed);
     patch to the `live2d:tapbody` / `live2d:hoverbody` listeners — the pool expression
     `.concat((t.models[+localStorage.modelId]||{}).lines||[])` mixes the current model's
     `lines` into the random pool (round 18)
  4. `chunk/index2.js` (Cubism 3+): **round-5 three-layer interaction fix** (drag coordinates converted via
     `offsetLeft`, `hitTest` adapted to the HitArea naming, pointer listeners overridden by the subclass
     and thus never registered) + **texture-variant switching order and forced-registration patch** + round-8 mouse-event race null guard
     (`!this._modelSetting` guard at `hitTest`) + **round-21 `hitTest` tail
     `return"Body"==t` fallback** (models generally lack HitAreas, so hits are always false and both speech and hover die;
     Head keeps exact matching so as not to swallow the TapBody action branch)
  5. `chunk/index.js` (Cubism 2): round-8 race null guards (two `!i.model` guards) +
     the same round-21 `hitTest` Body fallback
  6. `live2d.min.js` (Cubism 2 core) **has not been modified in any way**, distributed as-is
- **Copyleft boundary**: same reasoning as IT-Tools in §19 — GPLv3 applies to
  the widget code under `public/vendor/live2d/` (including this site's modifications to it), and **does not spread to the rest of this site**:
  the site's own code covered by the repository root [LICENSE](LICENSE) (MIT) merely aggregates it alongside;
  the 看板娘 **will not** be redistributed under this site's MIT license
- **Load timing**: `src/components/Live2D.astro` injects `autoload.js` via
  `requestIdleCallback` only after the `load` event; it does not participate in the first-screen critical path

### 22.2 Live2D Cubism Core (the rendering core) — **Live2D proprietary software license**

- **File**: `public/vendor/live2d/live2d.min.js` (129 KB), i.e. **Cubism 2 Core of the
  Cubism SDK 2.1**
- **License**: Live2D SDK License Agreement (Public) —
  <https://docs.google.com/document/d/10tz1WrycskzGGBOhrAfGiTSsgmyFy8D9yHx9r_PsN8I/>
  (the link is taken from the license paragraph of the upstream README and the header comment of `live2d.min.js`)
- **Why it is here**: this file is part of the upstream npm package `live2d-widgets@1.0.1/dist/`,
  obtained together with the upstream distribution; the upstream README states that "the code used in this repository satisfies the
  Redistributable Code provisions of the Live2D license agreement"
- **Active core and provenance**: upstream fetches `live2dcubismcore.min.js` from `cubism.live2d.com` by default
  (that address now 404s); this site does not use that address — `cubism5Path` points to the local
  `public/vendor/live2d/live2dcubismcore.js`. The active file is the **222,757 B version**
  (`csmGetLatestMocVersion()=5`, taken from `wan-h/awesome-digital-human-live2d`; npm
  `live2dcubismcore@1.0.2` is a 2019 old version, incompatible with the widget, hence abandoned), rendering 8 moc3
  models (v3/v4/v5); Cubism 2 models (`.moc`) go through `live2d.min.js` — the two paths do not interfere with each other
- **Redistributable list verified** (prerequisite for enabling moc3, fulfilled): the license group's
  `RedistributableFiles.txt` and `CUBISM-LICENSE.md` ship with the core into
  `public/vendor/live2d/`. Live2D Proprietary Software License 2.1 §1.15 defines
  "Redistributable Code" as that which is listed by this list and the agreement's appendix (**the list is not in the agreement body**); §5 permits distribution per
  the list — the EULA original text has been checked (both the English version and the Chinese translation v2.1 read through, clauses identical); the agreement's conditions
  (redistribute unmodified, require end users to accept equivalent terms, hold harmless against third-party claims) continue to apply.
  **About `gpt-dragon` (moc3 v6)**: the required core version exceeds the active (latestMocVersion=5)
  capability; upgrading requires the full official Cubism SDK (download = accepting the agreement); after evaluation the site owner **decided not to upgrade the
  core, and the model file has been removed** (see §22.3); this site keeps the 05 core as-is
- Fulfillment of obligations under this license: the core file is distributed unmodified, without alteration; the Live2D trademark is not used to name this site or this
  component, and no implication of "made / endorsed / recommended by Live2D" is made (§5.3.1); the agreement link
  is kept here

### 22.3 Models — ⚠️ **most redistribution rights cannot be confirmed**

All models are self-hosted under `public/vendor/live2d/model/`, in formats spanning Cubism 2 (`.moc`) and
Cubism 3+ (`.moc3`, this site's current highest is v5). The model list totals **7 entries, 11 model files**.
**Shared fact**: the copyright of these model assets **does not belong** to the authors of the reproducing repositories or to this site; each upstream's
repository-level license (MIT / GPL-3.0 etc.) **covers only its code and the repository itself, not the character-model assets**,
unless explicitly stated otherwise.

| Model | Source | Size | Upstream license statement | This site's conclusion |
| --- | --- | --- | --- | --- |
| `bilibili-live/22` | <https://github.com/fghrsh/live2d_api> | 2.61 MB | the repository `LICENSE` is **MIT**, but it only says "the Software" and does not touch model assets; the README's "Copyright notice" section explicitly states "All models in the API — copyright belongs to the original authors, for research and study only, may not be used for commercial purposes" (MIT © FGHRSH, from `ref=61d02c0` 2019-02-09) | Bilibili 22 (the 哔哩哔哩 看板娘) is a commercial IP, **redistribution rights cannot be confirmed** |
| `bilibili-live/33` | Same as above | 2.05 MB | Same as above | Same as above, **cannot be confirmed** |
| `miku` | npm `live2d-widget-model-miku@1.0.5` (author xiazeyu, repository <https://github.com/xiazeyu/live2d-widget-models>) | 0.95 MB | the npm `license` field is **GPL-2.0** (for the code in the package); the model itself is 初音未来, rights belong to Crypton Future Media | redistribution rights **cannot be confirmed**; same class as §6, **marked truthfully rather than assumed usable** |
| `miku-xuanbao` (初音 · 玄宝酱 version) | reproduced from `GardenHamster/live2d-web`; **original author = B站 画师 玄宝酱** (the `born` group in `miku.model3.json` embeds the attribution "BY-B站画师-玄宝酱" and the link `BV1cAtN69ET2`) | 33 MB (moc3 v5, 6×4096 textures) | the repository `LICENSE` is **MIT**, but covers only code; **the original author 玄宝酱 explicitly wrote in the debut video BV1B1Mo67E3g "no re-uploads or modifications" and "commercial use of this model in any form strictly prohibited", granting no third-party redistribution rights** (`BV1cAtN69ET2` additionally notes "non-commercial, resale and modified-resale prohibited"); the 初音 character-design rights belong to Crypton Future Media (official policy name **PCL**, not PiAP) | modelling redistribution rights **cannot be confirmed**; non-commercial display risk is relatively low but not zero, **removed immediately upon a claim by the rights holder** |
| `luotianyi` (洛天依 ×3 texture variants: `luotianyi-xiaoluo` / `lty-doudou` / `lty-xiaolaohu`) | `HuxiaoRoar/NewLuotianyi-Live2D` | 11.6 MB (moc3 ×3) | README original text: "the open-source content **does not include the model files** … the copyright of 洛天依 belongs to 上海禾念, and the copyright of the model belongs to the original author" | **cannot be confirmed**: neither the character-design rights (上海禾念) nor the modelling rights (original author) layer has any proof of authorization, **removed immediately upon a claim by the rights holder** |
| `claude-chan` | `claude-pordlm` ← `pordlm/dsh-simroundtable` | 5.3 MB (moc3) | **NOTICE §2.2 explicitly states** that all character rigs under `assets/build/**` are **CC BY-NC-SA 4.0** (GPL-3.0 covers only code); the character's design/name/trademarks still belong to the respective platform rights holders | **explicitly permits redistribution**; this site fulfills it under NC+SA (attribution, non-commercial, ShareAlike); **removed immediately upon a claim by the rights holder** |
| `pordlm-grok` (pordlm AI round-table seat) | `pordlm/dsh-simroundtable` (same repository as claude-pordlm) | 6.6 MB (moc3) | Same as above: **NOTICE §2.2 explicitly states CC BY-NC-SA 4.0**; the README records the round table's 10 public seats | **explicitly permits redistribution**; this site fulfills it under NC+SA; **removed immediately upon a claim by the rights holder** (the gemini/豆奶/glm/qwen/kimi five seats were trial-installed then removed per the site owner's acceptance; only grok is kept) |
| `deepseek` (×2 versions) | `dsh-alps` ← `Alps-Link/deepseek-whale-Desktop-pet`; `dsh-nope-gao` ← `nope-gao/Deepseek-Whale-Girl` | 4.0 + 109 MB (moc3) | Alps-Link: `使用须知.txt` original text "commercial livestreaming √ self-printed merchandise √ theft and resale prohibited", redistribution explicitly under **CC BY-NC-SA 4.0**; nope-gao: NOTICE **states in its own NOTICE that some components' ownership is unverified** ⚠️ | **Alps-Link explicitly permits redistribution** (this site fulfills under NC+SA: attribution, non-commercial, ShareAlike); the nope-gao side is **ownership unverified**, **removed immediately upon a claim by the rights holder** |

**Removed / not mounted directories**:
`gpt-dragon/` was once deployed with the repository (moc3 v6, `ycwycw2020/GPT_Dragon_girl_transformation`);
because the active 05 core does not recognize it and the site owner decided not to upgrade the core and ordered a rollback, **the files have been deleted** (the upstream repository can be
re-fetched at any time); `tianyi/` — a Cubism 2 model, never mounted,
deleted on 2026-12-08 together with the site owner's "keep only mounted" cleanup order.

- **Provenance trail**: the 96 files of `22` / `33` were each verified against the GitHub tree API's `size`
  and passed; `miku`'s 4 original files were verified against npm `dist.unpackedSize` and passed
  (`miku.moc` 192026 B, `texture_00.png` 776587 B, `miku.physics.json` 1206 B,
  byte-identical to those inside the tarball); **the remaining 6 upstream repositories, 1007 in-site files in total, were each compared against the GitHub
  tree API `size`, with 0 mismatches** (131+454+224+145+32+21; `LOCAL-ONLY` are all
  `.git/` internal files, not entered into the site); **pordlm's 6 new directories (claude-v3 +
  the round table's 5 seats), 244 files, were each compared against the tree API `size`, with 0 mismatches** (the `.cmo3` projects and preview gifs
  were not downloaded, and runtime does not depend on them; the gemini/豆奶/glm/qwen/kimi five directories were trial-installed then removed per acceptance, and the three retained directories `claude-pordlm` /
  `claude-pordlm-v3` / `pordlm-grok` also all matched; `claude-pordlm-v3` was later deleted in round 11 per the site owner's
  acceptance (no visual difference between the two versions), retaining `claude-pordlm` / `pordlm-grok`)
- **`miku/index.json` is newly created by this site** (the upstream package only has the
  `miku.model.json` used by the old-version live2d-widget): the `model` / `textures` / `physics` fields are copied verbatim from the original file; the motion groups
  were renamed from the old version's `null` to `tap_body`, and one of them was hooked to `flick_head`,
  so that clicking and head-petting produce a reaction
- **`miku-xuanbao/miku.model3.json` modified by this site**: removed the upstream `Motions.tap_head` group
  (its 6 entries have only `Expression` and no `File` — the semantics of the upstream's own framework; the widget traversing by standard motion
  groups would emit 6 `NullValue` 404s). After removing the group the load-time console is clean; the cost is that the head-nod no longer switches expressions
- **Self-imposed constraint on model licensing**: if any rights holder asserts a claim, this site will immediately remove the corresponding model
- **Quotation of model-specific lines**: `message` / `lines` total 46+ entries, most rewritten or self-created by this site;
  a few are quotations of short-line gags carried in **萌娘百科** entries (e.g. 22's "Want a hand?", the Claude derivative work's
  "You just … spoke Chinese, didn't you?") —
  the quotation magnitude is within one sentence; 萌娘百科 content is under a CC BY-NC-SA license per its in-site statement;
  here it constitutes commentative quotation rather than reproduction, removed immediately upon a claim by the rights holder (the same self-imposed constraint as the line above)
- The mounted models total about **134 MiB (≈141 MB, measured with `du`, excluding the widget's 192.6 KB)**.
  **Not in the SW precache list**
  (`PRECACHE_DIRS` does not include `vendor/live2d`); they are loaded on demand only after the visitor actually opens the corresponding page and goes idle,
  then retained by the `/vendor/**` cache-first policy; `scripts/build-sw.mjs` weaves
  the content digest of `dist/vendor/live2d` into the SW version number, so when the model files change the cache container changes as well,
  and stale models do not linger

### 22.4 Runtime network requests — **zero**

The 看板娘 path **makes no requests to any third-party host**. Verification method and the three strings that need explaining:

1. `live2d_path` in `autoload.js` points to this site's `/vendor/live2d/`; `models` is 7 entries
   (11 local model paths, including the multi-texture-variant array); `cubism2Path` / `cubism5Path` point to this site's
   local `live2d.min.js` and `live2dcubismcore.js` respectively — no CDN, no model API, no
   `cubism.live2d.com`
2. Two strings still **exist** in `waifu-tips.js`: `v1.hitokoto.cn` (Hitokoto) and
   `fastly.jsdelivr.net/gh/stevenjoezhang/asteroids`: they sit inside the `callback` of the two tools
   `hitokoto` / `asteroids`, and these two tools have been removed from the `tools`
   array, so `registerTools()` **will not** register buttons and callbacks for them — the strings are there,
   but the code path does not execute. Removing them would require modifying the upstream bundle artifacts, whose cost exceeds the benefit, so they are disabled via configuration
3. The `info` button opens the upstream GitHub repository — an active navigation **after the user clicks**, of the same nature as the site's other
   external links; the GitHub / GNU / fontawesome / `w3.org` strings in `autoload.js` and `waifu-tips.js` are respectively the file-header comment, the sourcemap comment, the SVG's
   `viewBox` attribution note and the XML namespace — none of them is a request target

> **Licensing boundary**: the [LICENSE](LICENSE) at the repository root covers this
> site's own code only. It does **not** relicense the EiBi schedules (the author's own
> free-to-copy terms), the Xiaomage data (CC BY-NC-SA 4.0), the NRTA publications,
> the 中文寻星 parameter table, the hamqsl image, the GPLv3 live2d-widget code in
> `public/vendor/live2d/`, the Live2D Cubism Core, or the Live2D models listed in §22.3.
