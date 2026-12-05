// 频率表 app 的图标 bundle 入口：apps/ 下的静态页面不经过 Astro 构建，浏览器无法
// 直接 import 裸说明符（lit / tslib），故用 esbuild 把图标与依赖打成单文件。
// 生成：
//   node_modules/.bin/esbuild .icons-entry-radio.mjs --bundle --format=esm --minify \
//     --outfile=public/apps/radio/icons.bundle.js
// 只登记页面真正用到的两个图标；加之前先查重（AGENT.md §3.7）：
//   grep -o 'mdui-icon-[a-z0-9-]*' public/vendor/mdui/mdui.global.js | sort -u
// mdui 内置名单里没有 podcasts / info，可以安全注册。
import '@mdui/icons/podcasts.js';
import '@mdui/icons/info.js';