#!/usr/bin/env python3
"""把 waifu-tips.json 从 NexT 主题专用改造成本站专用。

保留（原样，无需改动）：
  seasons  12 条节气/节日问候
  time      8 条时段问候
重写：
  models    4 条 CDN 模型路径 → 3 条本地模型（自托管，零外部请求）
  mouseover 51 条 NexT DOM 选择器 → 本站真实 DOM；保留 #waifu-tool-* 按钮提示
  click      2 条 NexT 评论框 → 本站磁贴/卡片
  message   去掉 hitokoto（工具已移除），welcome/referrer 保留，
            default/tapBody/goodbye 改写为贴站风且适合公开站点的文案
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parents[2] / 'public' / 'vendor' / 'live2d'
p = HERE / 'waifu-tips.json'
d = json.loads(p.read_text(encoding='utf-8'))

d['models'] = [
    {
        'name': 'bilibili-live/22',
        'paths': ['/vendor/live2d/model/bilibili-live/22/index.json'],
        'message': '来自 Bilibili Live 的 22 哦 ~',
    },
    {
        'name': 'bilibili-live/33',
        'paths': ['/vendor/live2d/model/bilibili-live/33/index.json'],
        'message': '来自 Bilibili Live 的 33 的说 ~',
    },
    {
        'name': 'miku',
        'paths': ['/vendor/live2d/model/miku/index.json'],
        'message': '是初音未来哦 ~',
    },
]

# 保留按钮自身的悬停提示（去掉已停用的 hitokoto / asteroids 两个按钮）
TOOL_TIPS = {
    '#waifu-tool-switch-model': [
        '换一个模型？本站一共就三个，看完就没了～',
        '点我换人！',
        '下一个，登场！',
        '三个模型都挺可爱的，你更喜欢谁？',
    ],
    '#waifu-tool-switch-texture': [
        '想看我换衣服？',
        '这件衣服好看吗？',
        '我还没有其他衣服呢！',
        '换个配色看看～',
    ],
    '#waifu-tool-photo': [
        '要拍照吗？记得开美颜哦～',
        '茄子！',
        '拍好了记得冲印出来贴墙上。',
        '咔嚓！',
    ],
    '#waifu-tool-info': [
        '想知道我是谁做的？',
        '点我去看我的出处。',
        '我的源码是公开的哦。',
    ],
    '#waifu-tool-quit': [
        '要把我藏起来吗？',
        '关掉我也可以，右下角还能再叫我出来。',
        '再见啦，随时欢迎回来～',
        '确认要关？我会在角落里等你。',
    ],
}

d['mouseover'] = [{'selector': k, 'text': v} for k, v in TOOL_TIPS.items()] + [
    # 首页
    {'selector': '.hero', 'text': [
        '欢迎来到 915P 的小站，随便看看吧～',
        '这里主要是折腾笔记和一些小工具。',
        '喜欢这里的话，记得常回来看看。',
    ]},
    {'selector': '.tool-grid', 'text': [
        '这些是常用工具，点开就能用。',
        '工具都是纯前端跑的，数据不出你的浏览器。',
        '哪一个是你会用到的？',
    ]},
    {'selector': '.tool-card', 'text': [
        '要点开这个吗？',
        '「{text}」——听起来就很有用。',
        '我猜你会用到它。',
        '点进去看看，反正不花钱。',
    ]},
    {'selector': '.post-row', 'text': [
        '这篇文章写了挺久的。',
        '「{text}」，要读读看吗？',
        '最近更新的都在这里了。',
    ]},
    # 博客
    {'selector': '.article .page-title', 'text': [
        '认真读文章的人最帅了。',
        '「{text}」——写得还不错吧？',
        '慢慢看，不着急。',
    ]},
    {'selector': '.prose', 'text': [
        '正文在这里，别只看我呀。',
        '遇到有用的段落就复制走吧，注明出处就行。',
        '读累了就起来活动一下，别久坐。',
    ]},
    {'selector': '.toc-list', 'text': [
        '目录在左边，跳着看也行。',
        '文章太长的话，先看目录。',
    ]},
    {'selector': '.back-link', 'text': ['回列表？', '我跟你一起回去。']},
    # 起始页 /guide/
    {'selector': '.guide-search', 'text': [
        '输网址直接跳，输词就是搜索。',
        '搜索引擎可以在左边那个按钮里换。',
        '这是个没有广告的起始页。',
    ]},
    {'selector': '.guide-tile', 'text': [
        '「{text}」——要出发了吗？',
        '点磁贴就走，不用等我。',
        '这些是常去的地方。',
    ]},
    {'selector': '.guide-tabbar', 'text': ['分类在上面，可以自己加。']},
    # 全站
    {'selector': '.brand', 'text': [
        '915P的小站，我是站娘。',
        '点这里回首页。',
    ]},
    {'selector': 'mdui-navigation-rail-item, mdui-navigation-bar-item', 'text': [
        '导航在这里，首页、博客、工具。',
        '想去哪儿？我给你带路。',
    ]},
    {'selector': '.section-title', 'text': ['这一栏叫「{text}」。']},
    {'selector': '.more-link', 'text': ['要看全部吗？', '点这里展开更多。']},
    {'selector': 'mdui-button', 'text': ['按下去就对了。', '这个按钮挺好看的。']},
]

d['click'] = [
    {'selector': '.tool-card', 'text': [
        '冲！',
        '工欲善其事，点开就知道了。',
        '打开工具中……',
    ]},
    {'selector': '.guide-tile', 'text': [
        '出发～',
        '到了那儿记得回来看看我。',
    ]},
    {'selector': '.prose', 'text': ['读文章也要戳我吗？']},
]

d['message'].pop('hitokoto', None)
d['message']['welcome'] = '欢迎阅读<span>「$1」</span>'
d['message']['default'] = [
    '好久不见，最近又折腾了什么？',
    '页面就在这儿，我哪儿也不去。',
    '记得把小站加进收藏夹哦。',
    '屏幕用久了记得休息一下眼睛。',
    '有空可以去工具页逛逛，小玩意不少。',
]
d['message']['tapBody'] = [
    '是…是不小心碰到了吧…',
    '别戳啦，会痒的。',
    '干嘛动我呀！',
    '我可要还手了哦。',
    '再摸我就要生气了！',
    '找我有事吗，直接说就好。',
]
d['message']['hoverBody'] = [
    '是我在动哦，不是动画卡了。',
    '摸我可以，别摸屏幕。',
    '痒～',
]
d['message']['goodbye'] = '右下角那个小图标，随时可以再叫我出来。'

p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

print(f'写回 {p.name}：')
print(f'  models   {len(d["models"])} 条（全部本地路径）')
print(f'  mouseover {len(d["mouseover"])} 条')
print(f'  click     {len(d["click"])} 条')
print(f'  message   {len(d["message"])} 项')
print(f'  seasons {len(d["seasons"])} 条 / time {len(d["time"])} 条（保留原样）')