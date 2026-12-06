---
title: Linux Mint 上装 howdy 人脸识别登录
description: 这台机器是 Linux Mint 22.3 + Cinnamon + LightDM，指纹识别器没有，装的是 howdy 3.0.2。记下过程中遇到的四个问题：人脸模型在全新安装时不会自动下载、GitHub 直连只有 300KB/s、4 个视频节点其实是两颗摄像头（RGB + IR，`video2` 只出灰度）、录脸拍一张就退出是设计如此。另外写了 PAM 怎么接才不会把人锁在门外、识别松紧调哪个参数、以及有 IR 也照样防不了照片的原因。
pubDate: 2026-12-06
tags: ['技术', 'Linux', '安全']
---

这台机器是 Linux Mint 22.3（Zena），Ubuntu 24.04 底子，Cinnamon + LightDM。摄像头的 USB 描述符写着 `Integrated RGB Camera`，看着是颗纯 RGB，后面才发现里面其实装着两颗 sensor。指纹那条路也走不通，`fprintd` 装着但 `fprintd-list` 报 `No devices available`，所以只剩人脸识别一个选项，装的是 howdy 3.0.2。

第一次跑 `sudo howdy add`，拍完一张就打印 `Scan complete` 退出，我以为相机出问题了，翻了 `add.py` 才知道是设计如此。装的过程里还有三个类似的地方，记在下面。

## 方案

| 方案 | 结果 |
|---|---|
| `fprintd` 指纹 | 没有硬件设备，出局 |
| 网上说的“官方安装方式已在新 Ubuntu 上坏掉” | 指的是老的系统级 `pip3 install` 做法，3.0.x 的 PPA 是另一回事 |
| `ppa:boltgolt/howdy` | 有 noble 构建，`howdy 3.0.2` 于 2026-11-25 上传，`howdy-gtk 1.0.1` 同期 |

依赖也全在本地镜像里：`libinireader0`、`python3-opencv`、`cmake`、`build-essential` 一个不缺，pip 已配好国内源，apt 这一层没有障碍。

## 坑一：全新安装不下载人脸模型

装之前我把 `.deb` 解开读了 `postinst`（一个 300 行的 Python 脚本），下载人脸模型的那段包在这样的分支里：

```python
if len(sys.argv) > 2 and sys.argv[2] != "":    # 只有升级才带旧版本号参数
    ...
    if not os.path.exists("/etc/howdy/dlib-data/shape_predictor_5_face_landmarks.dat"):
        sc(["./install.sh"], cwd="/etc/howdy/dlib-data")
    sys.exit(0)

log("Downloading dlib")     # 全新安装从这里开始，不碰模型文件
```

**全新安装只编译 dlib，不下载任何模型文件。** 三个 `.dat`（人脸检测、关键点、特征提取）要等到你跑 `howdy add` 时，由 `/etc/howdy/dlib-data/install.sh` 现场去下：

```bash
wget https://github.com/davisking/dlib-models/raw/master/dlib_face_recognition_resnet_model_v1.dat.bz2
wget https://github.com/davisking/dlib-models/raw/master/mmod_human_face_detector.dat.bz2
wget https://github.com/davisking/dlib-models/raw/master/shape_predictor_5_face_landmarks.dat.bz2
```

失败表现是“装好了，一录脸就叫你去跑 install.sh”，报错信息指不到真正原因。它下在 `raw.githubusercontent.com` 上，实测 25 秒只拉到 25,290 字节，目标 5,706,710 字节，按这个速度要 1 小时 56 分，`--tries 5` 之后大概率还是失败。

对策是在 `apt install` 之前就把三个文件铺进 `/etc/howdy/dlib-data/`。dpkg 解包会合并已存在的目录、不删非包内文件，`add.py` 开头那句 `os.path.isfile(shape_predictor_5_face_landmarks_path())` 就直接放行了，`install.sh` 一次都不会跑。

## 坑二：GitHub 直连的速度，和一个没生效的 wrapper

dlib 源码是 `postinst` 自己用 `wget` 硬编码去拉的，绕不过去，先量了一下直连：

```console
$ curl -L -o /dev/null -w '%{speed_download}B/s\n' https://codeload.github.com/davisking/dlib/tar.gz/refs/tags/v19.24.9
300000B/s        # 19 MB 要 65 秒，60 秒超时时还差 1 MB
$ curl -L -o /dev/null -w '%{speed_download}B/s\n' https://github.com/davisking/dlib-models/raw/master/shape_predictor_5_face_landmarks.dat.bz2
1004B/s          # raw 域名，直接没法用
```

于是四个文件全部改走校园镜像通道：

| 文件 | 字节 |
|---|---|
| `dlib/archive/v19.24.9.tar.gz` | 18,971,864 |
| `dlib_face_recognition_resnet_model_v1.dat.bz2` | 21,428,389 |
| `shape_predictor_5_face_landmarks.dat.bz2` | 5,706,710 |
| `mmod_human_face_detector.dat.bz2` | 694,687 |

模型预先解压成 `.dat` 放好。dlib 源码我另外准备了个 PATH 下的 `wget`/`curl` wrapper，打算把 `postinst` 那次请求直接喂本地缓存：

```bash
sudo env PATH="$BINDIR:$PATH" apt-get install -y howdy-gtk
```

**这个保险没生效。** 事后 `wrapper.log` 根本没被创建，apt/dpkg 在跑维护脚本时重置了 `PATH`，wrapper 一次都没被调用，dlib 那 19 MB 还是直连下完的，靠 300KB/s 撑了过去。写了一层拦截却完全没拦到，只有回头看日志才知道。要是当时 GitHub 再慢一档，安装会挂在 `Downloading dlib` 上，而我准备的方案是无效的。

## 坑三：4 个视频节点其实是两颗摄像头

`/dev/video0` 到 `video3` 不是同一颗摄像头的四个流，是两个独立的 UVC function。`lsusb -t` 里 `If 0~3` 都是 `Class=Video`，`If 4` 是 `Application Specific Interface`；UVC 描述符里 `wTerminalType 0x0201 Camera Sensor` 出现了两次，分别挂在 `baInterfaceNr(0)` 和 `baInterfaceNr(3)`。

用 OpenCV 逐个开一遍（非 root 就能读，说明有 ACL 放行），普通室内光下：

| 节点 | interface | 格式 | 亮度均值 | 是什么 |
|---|---|---|---|---|
| `video0` | `3-6:1.0` | YUYV 4:2:2 640×480 | 126.2 | RGB 彩色 |
| `video1` | `3-6:1.0` | — | — | `is not a capture device`，metadata 节点 |
| `video2` | `3-6:1.2` | gray 8-bit 640×360 | 36.8 → 113.0 | IR 红外 |
| `video3` | `3-6:1.2` | — | — | 同 video1 |

IR 那行是同一次排查里相隔十几分钟的两次读数：36.8 是补光灯刚点亮、自动曝光还没收敛时抓的，稳定下来是 113.0，跟 RGB 的 126.2 基本持平。我一开始拿第一个数当成了它的常态，差点据此判 IR 不可用。

`video2` 只提供 `gray 8-bit Greyscale 640×360`，一颗 RGB 相机不会只输出灰度，这是第一个破绽。我最初只看了 udev 的 `ID_MODEL=Integrated_RGB_Camera` 就断定是纯 RGB，而那是设备级字符串，两个 function 共用同一个 `iProduct`，依据不够；后来对上 Windows Hello 解锁时那个红点（IR 补光灯），才确认下来。

`config.ini` 默认是 `device_path = none`，让 howdy 自己挑。它一旦挑错，症状是每次解锁都超时，而超时通常被归到光线、姿势、`certainty` 上，没人会想到是选错了节点。我先钉死到 RGB：

```bash
sudo howdy set device_path /dev/video0
```

换成 IR 是官方支持的路径，代价是已录的模型要全部重录：`video_capture.read_frame()` 对 `frame.ndim == 2` 有专门分支，`_scale_raw()` 的注释直接写着 “so a dim IR image still uses the full range”，`config.ini` 里也留了 `pixel_format` 和 `raw_black_level` 两个 IR 专用项。

真要比较的话，两个模态各采一批帧跑完整链路（缩放到 `max_height=320`、过 CLAHE、`detector(gs, 1)`），组内特征距离是 0.0712（RGB）和 0.0984（IR），都远低于 `certainty=3.5` 对应的 0.35 阈值：一旦检出，两边都稳。IR 的缩放系数是 0.889，RGB 是 0.667，缩到 320 高时 IR 反而丢的像素少。

最后留在 RGB，两个理由：dlib 的训练集是可见光人脸，IR 属于分布外数据；4 条模型已经录好，没有立刻推翻重来的收益。IR 的优势在开关灯、色温变化这类场景，真撞上了再切。

## 坑四：录脸拍一张就退出

`add.py` 的采集循环长这样：

```python
while frames < 60:                 # 最多读 60 帧
    frame, gsframe = video_capture.read_frame()
    ...
    face_locations = face_detector(gsframe, 1)
    if face_locations:
        break                       # ← 检测到一张脸，立刻停

face_landmark = pose_predictor(frame, face_location)
face_encoding = face_encoder.compute_face_descriptor(frame, face_landmark, 1)
insert_model["data"].append(face_encoding.tolist())
```

一次 `howdy add` 存一个 128 维向量：抓到第一张清晰的脸就 `break`，拿这一帧编码、写盘、打印 `Scan complete`。“拍一张就结束”符合这个设计。

单条向量不够用，光线一变、角度一偏就认不出。多录几次 `howdy add` 就行，每次 `id` 自动 +1，识别时拿当前帧跟全部模型逐一算欧氏距离取最小值：

```bash
sudo howdy add     # 换个姿势再录一次，共录了 4 条
sudo howdy list
```

## PAM 怎么接的

装完的 `/etc/pam.d/common-auth` 是这样：

```
17  auth  [success=2 default=ignore]  /lib/security/howdy/pam_howdy.so
18  auth  [success=1 default=ignore]  pam_unix.so nullok try_first_pass
20  auth  requisite                    pam_deny.so
24  auth  required                     pam_permit.so
```

人脸成功就跳过 2 行落到 `pam_permit`；人脸失败、摄像头打不开、模型为空时走 `default=ignore`，不产生任何错误，继续到第 18 行要密码。摄像头坏了、灯不亮、识别超时，结果都是这次没认出来，密码照常要。

这行由 `pam-auth-update` 写入，包里带着 `/usr/share/pam-configs/howdy`（`Priority: 512`），维护脚本跑 `pam-auth-update --package` 激活。走 Debian 标准机制，回滚也有对应的命令。

## 识别松紧调一个数

阈值逻辑在 `compare.py` 里：

```python
video_certainty = config.getfloat("video", "certainty", fallback=3.5) / 10   # = 0.35
matches = np.linalg.norm(encodings - face_encoding, axis=1)                   # 欧氏距离
if 0 < match < video_certainty:
    认证通过
```

`certainty` 除以 10 就是允许的最大距离。dlib 同一个人的特征距离通常 <0.1、不同人 >0.45，默认 3.5（阈值 0.35）偏松。

| 症状 | 改法 |
|---|---|
| 自己老是认不出、4 秒超时 | 调高到 `4.5` / `5.0`，或把 `timeout` 从 4 提到 6 |
| 担心别人或照片能骗过 | 调低到 `2.5` / `2.0` |

另外两个开关：`abort_if_ssh = true`（SSH 场景不碰摄像头）、`abort_if_lid_closed = true`（合盖不误触发）。

## 编译那一屏警告

dlib 是现场编译的，`pip install --no-build-isolation` + `cmake -j14`，收尾的 LTO 阶段会刷出一堆东西：

```console
lto-wrapper: warning: using serial compilation of 128 LTRANS jobs
memory_manager_stateless_kernel_1.h:54:24: warning: argument 1 value
  '18446744073709551615' exceeds maximum object size 9223372036854775807
  [-Walloc-size-larger-than=]
```

`18446744073709551615` 是 `(size_t)-1`，来自 dlib SVM 训练模板里一处防御性写法，GCC 13 的静态分析穿过内联路径就顺手告警，编译照常通过，跟人脸识别没关系。屏幕上卡住一两分钟也不一定是死机，LTO 那 128 个任务是串行的。

装完验一下：

```console
$ dpkg -l 'howdy*'
ii  howdy      3.0.2  amd64
ii  howdy-gtk  1.0.1  all
$ python3 -c 'import dlib; print(dlib.__version__)'
19.24.9
$ grep pam_howdy /etc/pam.d/common-auth
auth  [success=2 default=ignore]  /lib/security/howdy/pam_howdy.so
```

## 照片能骗过它

这台机器有 IR 补光灯和一颗 IR sensor，但 howdy 拿 IR 当照明用，不当证据。它的流程是取一帧 → dlib 关键点 → 128 维向量 → 跟存好的模型比欧氏距离，全程没有深度、没有结构光投射、没有活体判别。IR 带来的是暗光下也能出图、不受可见光色温和频闪影响，不是防伪。

所以一张清晰的照片、手机上放一段视频，大概率能骗过它。它只能当“少打一次密码”的快捷方式，**密码别废**，也别在没测过识别之前先把密码关掉。

要撤随时撤：

```bash
sudo howdy disable                                 # 只关掉，保留安装
sudo apt-get purge --autoremove howdy howdy-gtk    # 彻底删
```

万一 PAM 那行有残留，`sudo pam-auth-update --package` 取消勾选 Howdy 即可。

## 小结

整个过程交给 LLM 编码代理执行，我在终端里跑了一个脚本，然后对着摄像头录了 4 次脸。回头看，起作用的是这三步：

1. 把 `.deb` 解开读 `postinst`。发现全新安装不下载模型，这决定了预铺 `.dat` 的做法，也解释了为什么别人会卡在 `howdy add`。
2. 提前把 50 MB 资源搬到本地。直连 `codeload` 300KB/s、`raw` 1KB/s，不提前搬就装不完。
3. 逐个开 `/dev/video*` 试。4 个节点其实是两颗摄像头（RGB + IR），设备名却都印着 `Integrated RGB Camera`，`device_path = none` 猜错的症状是永远超时，很难倒查。

这三处的报错信息都指不到真正原因，只能翻源码。那个 wget wrapper 最后一次都没拦到，但不读 `postinst` 的话，我不会知道有那次下载存在。