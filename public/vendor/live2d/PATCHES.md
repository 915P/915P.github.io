# PATCHES — Live2D widget 的本地改动清单

**这是 GPL-3.0 所要求的 Corresponding Source（对应源）的一部分。**

本站分发的 `live2d-widget` 运行时相对上游做的**全部本地改动**，逐条列出文件与改动内容。
本文件与本目录下的运行时文件、sourcemap、`LICENSE` 一同构成对应源，随站分发。

| 项 | 值 |
|---|---|
| 上游 | npm [`live2d-widgets`](https://www.npmjs.com/package/live2d-widgets) **`@1.0.1`** 的 `dist/`（非 clone 仓库） |
| 上游项目 | <https://github.com/stevenjoezhang/live2d-widget> |
| 许可 | **GPL-3.0**（全文见本目录 `LICENSE`） |
| sourcemap | 本目录 `*.map`（159.5 KB）—— **未删除**，用于还原压缩后的 `chunk/*.js` 与 `waifu-tips.js` |
| 改动清单 | 下表 **16 条**（原按改动列的 14 项，其中两条跨 `index.js`/`index2.js` 的成对改动按文件各展开为一条） |
| 许可与来源总表 | `THIRD_PARTY_NOTICES.md` §22（中英两版） |

> 改动这些文件时，**必须同步更新本文件的对应条目** —— 否则对应源与实际分发的二进制不符。

## 改动清单

按文件分组。所有改动均位于 `public/vendor/live2d/` 内（构建后复制到 `dist/vendor/live2d/`）。

### `chunk/index2.js`

1. **`onPointBegan` 坐标换算**：`pageX - canvas.offsetLeft` → `getBoundingClientRect().left + window.scrollX`（**4 处**）。
   原因：本站给 `#waifu` 加了定位覆盖后 `offsetLeft=0`，坐标会飞出画布。
2. **`onTap` 的 `hitTest("Body")` 兜底**：非 Head 即播 TapBody。
   原因：三个模型的 drawable 分别叫 `body_full` / `face_m2` / `Tap*`，命名不统一。
3. **补注册 pointer 监听**：上游 1.0.1 的缺陷 —— **pointer 监听从未注册**（子类的 mouseMove 版覆盖了 `initializeEventListener`），在 `AppInit` 里强制补注册（带 `typeof` 防护）。
4. **竞态守卫**：`hitTest(t,e,i){if(this._opacity<1)return!1;` 尾部追加 `if(!this._modelSetting)return!1;`（**1 处**）。
5. **hitTest Body 兜底**：`return!1` → `return"Body"==t`（本文件）。
   **只给 Body，Head 保持精确 false** —— 否则 `hitTest("Head")||hitTest("head")` 恒真，会永远切表情、TapBody 分支永不执行。
6. **hover/tap 单句化 v2 锚点**（本文件 2 处）：hover dispatch 点改调 `window.__l2dHoverTick(hit)`（静默占位）；tap dispatch 点改 `hitTest && (window.__l2dNoteTap(), dispatch tapbody)`。

### `chunk/index.js`

7. **换肤随机抽卡改顺序轮换**：`t(len,cur)`（`Math.random`）→ `(cur+1)%len`（与 `chunk/index2.js` 成对）。
8. **竞态守卫**：`...i.model.hitTest(N,n,a)` → `...||!i.model?void 0:i.model.hitTest(N,n,a)`（**2 处**：`onMouseDown` 的 tapbody 与 `followPointer` 的 hoverbody；同串 grep 出 2 位，整体替换）。
9. **hitTest Body 兜底**：`return!1` → `return"body"==t`（注意本文件是小写 `"body"`，`index2.js` 是大写 `"Body"`）。
10. **hover/tap 单句化 v2 锚点**（本文件 2 处）：同第 6 条。

> 第 6、10 条合计 **4 个锚点**，分布在 `chunk/index.js` ×2 + `chunk/index2.js` ×2 ——
> 改 hover/tap 行为时**四处必须一起改**，漏一处就是「点没反应」。

### `waifu-tips.js`

11. **`initWidget` 删 toggle 注入**：删除 1,462 字符的 toggle 注入与 24h `waifu-display` 唤回分支
    （代码内以 `__l2d-patch:toggle-removed` 标记），改为 `a.setLevel(e.logLevel),r(e)` 直接加载。
12. **`registerTools` 改用 MDUI 图标按钮**：`createElement("span")` → `createElement("mdui-button-icon")`；
    icon 字段从 Font Awesome svg 换成 mdui 图标标签
    （`switch-model→swap-horiz`、`switch-texture→checkroom`、`photo→photo-camera`、`info→info`、`quit→close`）。
    **注意**：tools 里**带连字符的键才带引号**（`"switch-model":`），`photo` / `info` / `quit` 是无引号标识符。
13. **hover/tap 话术池 concat 当前模型台词**：
    `live2d:hoverbody`/`tapbody` 监听里 concat `t.message.hoverBody.concat((t.models[+(localStorage.getItem('modelId')||0)]||{}).lines||[])`
    （闭包 `t` = tips json，与 `fetch(t.waifuPath)` 处的 config `t` **不是同一个闭包**）。
14. **顶部注入 helper v2**：
    - `enter`/`leave` 由 `#waifu-canvas` 的原生 `mouseenter`/`mouseleave` 接管 —— **不能用 `hitTest` 判进入**，因为第 5、9 条让 `hitTest("Body")` 恒真，`leave` 永远不会来；
    - `enter` 停 800ms 才说话、`leave` 复位；`tap` 记时间戳并清掉已排队的 hover；
    - **3s 冷却只拦 hover，不拦重复点击**；
    - **绑 `#waifu-canvas` 而非 `#live2d`** —— `resetCanvas()` 会用 `innerHTML` 重建 canvas，绑在 canvas 上 `bound=1` 才不会因跨版本换模而失效。

### 数据与模型

15. **`model/miku/`（玄宝酱版）**：删除上游 `Motions.tap_head` 组。
    原因：该组 6 项只有 `Expression` 没有 `File`，SDK 的 JSON 解析器把缺失字段表示成 `_stringBuffer='NullValue'`，
    拼出的 URL 会打 **6 个 404**。**代价 = 点头不再切换表情**。
16. **`scripts/build-sw.mjs`**（构建脚本，不在本目录但影响本目录缓存）：
    `buildId()` 改 async 并追加 `live2dDigest()` —— 对 `dist/vendor/live2d` 全文件取 sha256 的前 8 位并入 `BUILD_ID`。
    原因：`/vendor/` 走 CacheFirst 且缓存名只在构建时计算，不这么做改了模型永远拿到旧缓存。

---

## 核对方式

要确认实际分发的代码与本清单一致：

```bash
# 1. 找出所有被改过的锚点
grep -n '__l2d-patch\|__l2dHoverTick\|__l2dNoteTap' public/vendor/live2d/*.js public/vendor/live2d/chunk/*.js
grep -n 'body_full\|face_m2\|getBoundingClientRect().left' public/vendor/live2d/chunk/*.js

# 2. 确认 sourcemap 仍在（GPL 对应源的一部分，不要删）
ls -la public/vendor/live2d/*.map public/vendor/live2d/chunk/*.map 2>/dev/null

# 3. 确认许可全文仍在
ls -la public/vendor/live2d/LICENSE
```