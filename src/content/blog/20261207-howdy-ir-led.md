---
title: Linux 下点亮 howdy 的 IR 补光灯
description: 昨天那篇的结论是"有 IR 也防不了照片"，前提是 IR 能用——而 Linux 下摄像头那个红点从来没亮过。记这一夜的实测：从 Windows 驱动包里挖出补光灯由 UVC 扩展单元控制（unit 5 selector 2），开流瞬间固件会把灯值清零、让官方 setup-howdy 必然失效，于是做了 inotify 哨兵加 systemd 常驻；切到 IR 后旧模型全废（开灯录 0.16 vs 无灯录 0.45），dark_threshold 得从 60 提到 90，夜间白光灯下 IR 环境亮度只有 7.2 而灯一亮检出 0/15 变 15/15；姿态能把距离从 0.158 推到 0.42；主动照明下手机屏过曝成星芒、1188 帧 0 检出；最后解剖 nod 点头判定的噪声，并撞上 rubberstamp 异常 fail-open 这个安全发现。
pubDate: 2026-12-07
tags: ['技术', 'Linux', '安全']
---

昨天写到[留在 RGB](/blog/20261206-howdy-face-login/)，理由里有一条是"IR 的优势在开关灯、色温变化这类场景，真撞上了再切"。当晚就撞上了：夜里十点多，IR 画面暗度 85%、检出 0/15，而 Windows 下解锁时会亮的那个红点，在 Linux 下从头到尾没亮过——**Linux 从来没有控制过这颗补光灯**。

今天先把灯点亮，再把 howdy 整体切到 IR。过程中推翻了昨天的两个结论，还捡到一个 rubberstamp 异常 fail-open 的安全发现。

## 灯是谁在管

Windows 驱动包（`SunplusIT`，USB `5986:2174`）里翻 `SpITIRDevMft64.dll`，导出表有 `SetFwLed()` 和 `GetXuNodeID()`，配 `IKsControl` 导入——**补光灯挂在厂商 UVC 扩展单元（XU）上**，不是标准控制项，这就是 `v4l2-ctl --list-ctrls` 里只有 `privacy` 的原因，也是为什么常规工具够不着。

Linux 侧现成轮子是 [EmixamPP/linux-enable-ir-emitter](https://github.com/EmixamPP/linux-enable-ir-emitter)（374 star，Rust 重写的 v7）。装前审计按老规矩过了一遍：tar.gz 的 SHA256 与 GitHub release digest 逐字节一致（`b5ea03b8…`，github-actions CI 构建）、ELF 无网络符号、strace 实跑零网络零子进程、40 个 crate 全是主流库。审计通过才落地。

它的 `configure` 在这台机器上帮不了忙：搜索模式默认 `inc_step=1`、`limit=5`，每个控件只试约 6 个值，三轮跑下来只覆盖了 unit 5 和 unit 7 的可写控件（48 个 No、3 个 Maybe），unit 4 一次都没试到，最后 `failed to find`。更要命的是排查过程中 `/dev/video2` 的 unit 4 查询从 `EIO` 变成了 `ENOENT`——USB 断电重启之后彻底消失，双 UVC 拓扑里 IR 那半边现在只剩 unit 5（1 字节）和 unit 7。没定位到是哪个步骤搞挂的，也没敢继续深挖。

## 亮度扫描实锤灯控件

换手工路线：把 unit 5 的 10 个 selector 逐个扫一遍 0~100，写完读回、同时让人眼盯着红点。`unit=5 selector=2` 现形：

| 写入值 | 固件读回 | 画面亮度均值 |
|---|---|---|
| 0（灯灭） | 0 | 70.5 |
| 10 / 20 | 10 / 20 | 77.7 |
| 30 以上 | 25（非线性映射） | 104（饱和） |

亮度随值单调上升、30 档饱和，用户逐档确认红点由暗变亮——**控件定位完成**。手写配置 `~/.config/linux-enable-ir-emitter.toml`：

```toml
["usb-5986:2174-01.00.00-if02-index0"]
savelist = [{ unit = 5, selector = 2, control = [100] }]
```

官方 `linux-enable-ir-emitter run` 端到端验证通过（`Applying control` 日志 + 灯亮）。

## 固件的坏习惯：开流瞬间清零

然后撞上这一夜最关键的固件行为：

```text
阶段 A：写入 25，灯亮，固件读回 25
阶段 B：开流 → 立即读回 0，灯不亮        ← 开流把值清零
阶段 C：流中再次写入 → 灯亮
阶段 D：关闭视频流 → 读回仍是 25           ← 关流不清零
```

**补光灯的值在视频流打开的瞬间被固件清掉。** 这让官方 `setup-howdy` 的时序（先 `run` 存值 → howdy 再开流）在这台硬件上必然失效——灯永远在认证开始前熄灭。

解法是**开流之后补写**，延迟实测只要 0.3 秒：后台循环在开流后重写，第一批帧亮度就是 97.6（亮着）。但连续循环本身是灾难——每 0.3 秒开一次设备，把 howdy 的检出率从 97% 打到 17%。视频流经不起这么敲。

最终方案是**哨兵**：`inotify` 监听 `/dev/video2` 的 `IN_OPEN`，谁开流就在 0.3 秒和 1.0 秒各补写一次，然后彻底收手；自己补写产生的 OPEN 事件用 1.6 秒的屏蔽窗过滤。脚本 40 行，直发一个 `VIDIOC_S_EXT_CTRLS`（XU 请求码在本机是 32 位对齐的结构，`0xC0107521`）：

```python
# /usr/local/bin/howdy-led-sentinel.py（节选）
time.sleep(0.3)
ok1 = poke()          # 开流后 0.3s：抢在 add.py 采帧之前点亮
guard_until = time.time() + 1.6
time.sleep(0.7)
ok2 = poke()          # 1.0s 再补一次，防 STREAMON 时序抖动
```

开机常驻交给 systemd（`howdy-led-sentinel.service`，`Restart=always`），登录界面、锁屏、sudo、polkit 全场景覆盖。补灯脚本的 SHA256 是 `a559fb3a…`，出问题随时 `systemctl disable --now howdy-led-sentinel` 撤销。

顺带把 `linux-enable-ir-emitter` 的安装审计结论留在这里：它只做“往已知控件写值”，写什么由你的配置文件决定，运行期零网络。当系统服务跑的换成我们自己的 40 行脚本，行为完全透明。

## 切 IR 的连锁账单

灯亮了，切换的代价立刻显形——**录入条件必须等于使用条件**，否则模型全是废的：

| 模型 | 录制条件 | 开灯状态下的 min 距离 |
|---|---|---|
| t2 / gaze1（正确姿势、灯亮） | 开灯 + 坐正 | **0.161 / 0.158** |
| ir1 | 开灯但录制时被后台循环敲设备抖坏 | 0.284 → 后续 0.51 |
| ir2 / ir3 / t1 | 没开灯录（环境光） | 0.45 ~ 0.55，永远匹配不上 |

三条无灯模型和一条抖坏的模型全部作废删除，备份留在 `~/Documents/xing.dat.ir-bad3.bak`（RGB 的在 `xing.dat.rgb7.bak`）。重录之后正对姿态 0.16，跟 RGB 时代一个量级。

第二张账单是 `dark_threshold`。`add.py` 数的是画面里接近全黑的像素占比，LED 把脸照亮、背景一片黑，暗度 85% 远超默认门槛 60，录脸直接报错：

```text
All frames were too dark, please check dark_threshold in config
Average darkness: [70.12969], Threshold: 60.0
```

`/etc/howdy/config.ini` 里 `dark_threshold = 90`。留 10 个点的余量给"灯没亮"（92% 仍然会被拒），LED 亮着的 84~86% 稳过。

第三张账单最反直觉：**晚上开着灯的房间，在 IR 波段是黑的**。

| 条件 | 亮度均值 | 暗度 | 检出 |
|---|---|---|---|
| 夜里，灯灭（白光 LED 照明下） | 7.2 | 92% | 0/15 |
| 夜里，我们的 LED 60 档 | 11.4 | 85% | 11/15 |
| 夜里，我们的 LED 100 档 | 11.9 | 85% | **15/15** |
| 下午同位置（日光） | 113（昨天文章的读数） | — | 正常 |

白光 LED 灯珠（蓝光芯片+荧光粉）几乎不发近红外，人眼看到的亮度来自可见光波段，IR 相机只认 850nm 附近——**可见光亮度不能代表红外亮度，白天和夜里是两个世界**。日光没了，环境 IR 亮度从 113 掉到 7.2，跟关灯无异；补光灯从"锦上添花"变成"没有它就没法用"。昨天文章里"36.8 是补光灯刚点亮、自动曝光还没收敛"那句是错的：**当时灯根本没亮**，36.8 → 113.0 纯粹是自动曝光收敛，已在原文更正。

暗室里 LED 点亮后的画面：脸清清楚楚，背景全黑，这正是 Windows Hello 的工作画面。关灯刷脸，从此可用。

## 姿态是隐藏变量

模型重录后测姿态敏感性，三组 15 秒、每组数百帧：

| 姿态 | 检出 | 全局 min 距离 |
|---|---|---|
| 正对镜头 | 280/280 | **0.158**（gaze1）、0.168（t2） |
| 自然看屏幕 | 283/283 | **0.205**（gaze1）、0.248（t2） |
| 深低头看键盘 | 282/282 | 0.421（全员不合格） |

检出率全程 100%，掉的只有距离——**摄像头在屏幕顶端，你低头看屏时脸就偏了轴**。dlib 的 5 点对齐补不了俯仰变化，深低头姿态下连专门录的 ir-down 都不认（0.47）。对策是按姿态铺模型：正对用 t2、看屏用 gaze1、远处位用 ir-far，认证取所有模型的最小值。

实测还有个生活化结论：**坐远一点更好**。坐近了看屏幕俯角大，坐远了视线跟镜头的夹角趋近于零，"看屏幕"和"看镜头"几乎是同一个姿态。认证场景你多数时候在看屏幕，往后靠半米，三个子系统（检出、比对、点头）同时受益。

## 照片结论修正：可读 ≠ 检出

昨天的结论是"实测 OLED 屏在 IR 下清晰可读，光谱防线不成立"。要加一个当时不成立的前提：**那次测试没有主动照明**（补光灯压根没亮），屏幕靠自身近红外发射被拍到。

今天灯亮了，同一实验结果反转。把全屏照片的手机举到镜头前，40 秒 1188 帧：

```text
done: 检出帧=0 未检出=1188
```

存下的画面里，手机屏是**一团过曝的白色星芒**——LED 直射加屏幕自身发射叠加，屏幕内容完全淹没在眩光里，没有任何五官结构。HOG 检测器要找的是脸的几何结构，白块给不了，**攻击死在第一关（检测），根本轮不到距离比对**。这比死在阈值关更硬：阈值可以调，结构缺失调不回来。

防线重新记账：

| 攻击 | 昨天（RGB、certainty 2.0） | 今天（IR + LED） |
|---|---|---|
| 手机屏照片 | 识别阶段被 0.20 阈值拒 | **检测阶段 0/1188 检不出** |
| 手持照片上下移 | `nod` 挡不住（实测复现） | 同左（nod 未变，见下节） |
| 打印照片 | 未测 | **未测**（手里没有打印件，残余风险） |

`certainty` 因此定在 `4.0`（阈值 0.40）：真人最优 0.16~0.21，留足余量换成功率；屏幕照片反正死在检测关，收紧没有收益。代价是 0.30~0.40 区间的攻击（主要是没测过的打印照片）会放行——保守派可以改回 `3.0`，真人 min 0.205 对 0.30 还有 1.5 倍余量。

## nod 的噪声解剖

昨天对 `nod` 的分析停在源码推断，今天把它按在地上量了一遍。先复述判定逻辑：`movement = 每帧位移 × 100 / 眼距`，超过 `min_distance` 记一次方向，**正反两个方向各达标一次**才算确认（y 轴点头、x 轴摇头），`failsafe` 超时返回 `not True = False` → `exit 15` → 密码——超时是**拒绝**，这条昨天推断的链路今天多次实测确认。

实测数据（8 秒静止、7 秒点头、6 秒摇头，293 帧原始记录）：

| 段 | x 位移幅度 | y 位移幅度 |
|---|---|---|
| 静止 | 34.4（σ≈5~7，单帧峰值 30.9） | 25.0（σ≈1.4） |
| 点头 | 90.4 | **34.0** |
| 摇头 | **118.8** | 16.5 |

两个结构性问题：

1. **x 轴（摇头轴）静止时就在狂抖**：单帧噪声峰值 30.9，意味着 `min_distance` 取 6、12、15、20、25 时，静止 8 秒内都会攒够两次反向——x 轴总是在你完成点头之前抢先判 `Aborted authentication`。
2. **y 轴（点头轴）信噪比只有 1.4 倍**：点头的位移幅度 34，静止噪声就有 25。而且点头是"快下慢回"，回抬的每帧速度常低于阈值，速度式计数攒不出第二次反向——10/15/20/25 四档阈值在点头段全部"未达到"。

阈值体验的完整标定：

| `min_distance` | 含义（≈每帧像素） | 实际体验 |
|---|---|---|
| 6 | ~1.5px，低于 x 轴噪声 | 连环误杀（初次装完那阵的 15 报错） |
| 12 | ~3px | **出厂值**，折中 |
| 15 | ~3.75px | 唯一一次点头成功是这档 |
| 25 | ~6px | "要动太多"，放弃 |

当前配置：`enabled = true`（主动开启，见下）+ `min_distance = 12`。

### 安全发现一：rubberstamp 异常是 fail-open

试 `hotkey` 时连吃三个异常，回头读 `rubberstamps/__init__.py` 才发现处理方式：

```python
try:
    result = instance.run()
except Exception:
    print(_("Internal error in rubberstamp:"))
    traceback.print_exc()
    continue          # ← 异常不是否定，是跳过

# 循环走完（所有规则处理完毕）：
sys.exit(0)           # ← 认证成功
```

`result` 初始化成 `False` 只对"stamp 正常返回 False"生效；**抛异常走 `continue`，跳过 `exit(15)`，规则表走完直接 `exit(0)` 放行**。实测确认：hotkey 崩溃期间 `sudo -v` 拿到 exit 0，journal 里是 `pam_howdy(sudo:auth): Login approved`——**在场证明环节整个崩掉，认证反而通过了**，代价只是终端刷一屏 traceback。

结论直接写进操作纪律：**stamp 要么修好，要么删掉，绝不能留一个坏的**——坏的 stamp 不是"没有门"，是"看起来有门的空气墙"。

### 安全发现二：keyboard 模块在这台机器上是三层墙

昨天栽在 `ensure_root` 的 euid 硬检查（`compare.py` 跑在 euid 1000）。今天把检查绕过去，还有两层：

```text
subprocess.CalledProcessError: Command '['dumpkeys', '--keys-only']' returned non-zero
无法获取指向控制台的文件描述符        ← keyboard 初始化要 dumpkeys，PAM 子进程没有控制台
Permission denied (/dev/input/event1) ← compare 的补充组是登录会话的旧快照，usermod 不生效
```

中途还确认了一个身份事实：后台抓到的进程是 `xing 1000 python3 compare.py`，`pam_howdy.so` exec 时不留 root，所以 `/dev/input` 的 `crw-rw---- root input` 那道组权限才是关键，`usermod -aG input` 要**重新登录**才对新 spawn 的进程生效。

我按这个认知写了第四个 stamp 原型 `keytap.py`（40 行：直读 `event*` 的 `input_event`，固定扫描码 Enter=28、KPEnter=96、Esc=1，连键位表都不需要；设备不可读时返回 `False` 拒绝而不是崩溃）——设计上正好绕开三层墙。**按"回滚到 nod"的决定，它没有部署**，留在 `/tmp/opencode/keytap.py`，重启即失。

### 出厂值考古

争论"出厂到底是 6 还是 12"时把证据链走完了：

- `.deb` 解包（`dpkg-deb --fsys-tarfile`）：`enabled = false`、`min_distance=12`
- 上游 tag v3.0.2 的 `howdy/src/config.ini` 第 131 行：`min_distance=12`
- `nod.py` 的 `declare_config` 默认 `6`——那是**行缺失时的运行时 fallback**，不是出厂配置

所以出厂态其实是：**stamps 总开关关闭，刷脸即过**。本机的 `enabled = true` 和一度出现的 `min_distance=6` 都是后来的改动（在我介入之前已是如此，改动来源无日志可追）。开 `enabled` 的理由成立：默认状态下，能在机器上跑代码的东西调一句 `sudo`，howdy 就自己开摄像头自己放行，`nod` 是唯一的动作门槛——哪怕它的 y 轴确认很难攒出来，**"5 秒超时回落密码"本身就挡住了无人值守的后台调用**。

## 最终状态

| 项 | 值 | 说明 |
|---|---|---|
| `device_path` | `/dev/video2` | IR sensor |
| 模型 | t2 / ir-down / ir-far / gaze1 | 全部开灯录制，RGB 与废模型有备份 |
| `certainty` | `4.0` | 真人 0.16~0.21，屏幕照片死在检测关 |
| `dark_threshold` | `90` | 暗室 85% 能过，灯灭 92% 拒 |
| `[rubberstamps] enabled` | `true` | 后台 sudo 的动作门槛 |
| `stamp_rules` | `nod 5s failsafe min_distance=12` | 出厂阈值 |
| LED 配置 | unit 5 selector 2，值 100 | `~/.config/linux-enable-ir-emitter.toml` |
| 补灯服务 | `howdy-led-sentinel.service` enabled | inotify，开流后 0.3s/1.0s 补写 |
| 已知残余风险 | 打印照片未测 | `certainty` 保守值见上文 |

撤销路径：`systemctl disable --now howdy-led-sentinel` 停灯、`sudo howdy set device_path /dev/video0` 切回 RGB（模型要重录）、`dark_threshold` 和 `stamp_rules` 改回即可。备份：`~/Documents/xing.dat.rgb7.bak`（RGB 七条）、`~/Documents/xing.dat.ir-bad3.bak`（废 IR 三条）。

## 小结

一夜下来，推翻的和捡到的一样多：推翻"36.8 是补光灯刚点亮"（灯没亮过）、推翻"屏幕 IR 下可读所以照片防线不成立"（那是无照明条件，有照明后 1188 帧 0 检出）、推翻"出厂 min_distance 是 6"（是 12，6 是 fallback）；捡到 stamp 异常 fail-open、keyboard 三层墙、开流清零的固件行为、以及"坐远一点更好"这个几何常识。

最有普适性的一条是**录入条件必须等于使用条件**：无灯录的模型在开灯状态下全是 0.45 的废数据，而这件事在 `howdy add` 一路 `Scan complete` 的顺利假象里完全看不出来——工具不会告诉你录进去的光和用起来的光不是同一种光。