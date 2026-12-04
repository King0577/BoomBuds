<p align="center">
  <img src="public/icons/icon-192.png" width="128" height="128" alt="Boom Buds">
</p>

<h1 align="center">Boom Buds</h1>

<p align="center">大屏炸弹人派对游戏，支持 Android TV / Google TV，已适配 GenTV 桌面扩展。</p>

<p align="center"><a href="#在电视上游玩">电视安装</a> · <a href="#在-gentv-中启用">GenTV 桌面入口</a> · <a href="README.en.md">English</a></p>

本项目在 Boom Buds 同人重制版的基础上适配客厅大屏。使用电视遥控器或手柄即可游玩，可以添加电脑玩家、在同一网络查找房间，或用房间码邀请远程好友。每局最多 10 名玩家，真人和电脑玩家均计入。GenTV 桌面可直接打开「本地游戏」和「联机游戏」，也可以从 Android TV 或 Google TV 的应用列表启动。

上游源码和原版游戏素材的权利说明见[免责声明](#免责声明)。

![GenTV 电视桌面上的 Boom Buds 本地游戏与联机游戏封面](docs/screenshots/gentv-desktop.jpg)

## 游戏特色

- **最多 10 人**。任意搭配本地玩家、联机玩家和电脑玩家。
- **同屏多人**。一副键盘最多四人，一个手柄或一部手机最多两人。支持 USB 或蓝牙手柄、鼠标、触控和电视遥控器。
- **局域网与远程联机**。同一网络自动发现房间，远程好友可通过六位房间码或邀请链接加入。浏览器间使用 WebRTC 连接，必要时经过中继，配合回滚同步减少输入延迟。
- **两种电脑玩家**。默认使用复刻的 1997 年原版 AI，也可以选用 Boom Buds 的五档难度。
- **原版规则和内容**。11 张地图、传送带、转向箭头、传送门、蹦床、炸弹道具、疾病、围墙收缩、团队赛、金色炸弹人转盘、战役和关卡编辑器。
- **1997 模式**。主菜单可开启原版菜单、隐藏鼠标、回合间等待和冰面滑动。网页版也可在地址末尾加 `?1997`。
- **中英文界面**。浏览器或电视系统首选语言为英语时自动使用英文，其他语言默认使用简体中文。可在「设置 → 语言」手动切换，或恢复「跟随系统」。

## 开始游玩

| 设备 | 启动方式 | 操作 |
| --- | --- | --- |
| 电脑 | 启动本地网页或打开已部署的站点 | 键盘、鼠标、USB 或蓝牙手柄 |
| 手机和平板 | 打开电脑提供的局域网地址或已部署的站点，横屏游玩 | 触控、蓝牙手柄或键盘 |
| Android TV 和 Google TV | 按下方说明安装 | 电视遥控器、蓝牙手柄、键盘或鼠标 |
| 局域网或离线 | 双击 `Launch.bat` 或运行 `npm start` | 支持上述操作方式 |

### 在电视上游玩

从 **Releases** 下载已签名的 v0.0.1 APK 并侧载到电视。也可从源码自行构建 APK。 [Android TV 构建说明](android/README.md)

### 在 GenTV 中启用

1. 安装 APK 后，在 GenTV 打开 **桌面内容 → Gen 扩展 → 我的扩展 → Boom Buds → 允许在桌面显示**。
2. 将 Boom Buds 放到桌面第一行。用遥控器聚焦应用图标，再按 **↑** 进入卡片区域。
3. 选择「本地游戏」打开同屏设置，或选择「联机游戏」创建房间或输入房间码加入。在应用图标上直接按 **OK** 会打开主菜单。

卡片采用 GenTV GHCP 1 桌面内容协议，封面配有玩法说明，文字随电视系统语言显示。 [GenTV 项目](https://github.com/Elaine-Lynn/GenTV)

### 在电脑上本地运行

安装 Node.js 22.18 或更高版本。Windows 下可以双击 `Launch.bat`，首次运行会安装依赖并构建。也可以在项目目录运行以下命令。

```sh
npm ci
npm start
```

默认打开 `http://localhost:8080`。启动器也会显示本机的局域网地址，同一网络的其他设备可打开该地址加入。开发模式支持热更新，默认使用端口 5173。

| 命令 | 用途 |
| --- | --- |
| `npm start` | 构建并启动本地游戏服务器 |
| `npm start -- --dev` | 以开发模式启动 |
| `npm start -- --port 9000` | 指定端口 |
| `npm start -- --no-open` | 启动后不自动打开浏览器 |
| `npm start -- --rebuild` | 强制重新构建 |

## 操作和规则

炸开砖块、拾取道具并成为最后的幸存者。赢下一个回合得一分，率先达到设定胜场数的玩家获胜。

| 操作方式 | 移动 | 放炸弹 | 特殊能力 |
| --- | --- | --- | --- |
| 键盘右侧 | 方向键 | `.` | `,` |
| 键盘左侧 | E S D F | A | Q |
| 键盘中间 | I J K L | `;` | P |
| 数字小键盘 | 8 4 5 6 | 0 | Enter |
| 手柄 | 摇杆或方向键 | A | B |
| 手柄左半边 | 左摇杆或方向键 | LB | LT |
| 手柄右半边 | 右摇杆 | A 或 RB | B 或 RT |
| 电视遥控器 | 方向键 | OK | 长按 OK |
| 鼠标 | 指向要移动的位置 | 左键 | 右键 |
| 触控 | 屏幕摇杆 | A | B |

- 在「本地游戏」中，按键盘布局的炸弹键或长按手柄任意按钮加入。遥控器长按 OK 加入。再次长按同一手柄可把它分给两人。设备断开后，相应玩家会隐藏，重连即可回来。
- 「操作设置」可以查看设备图解、试按按键并录制自定义键盘布局。实际支持的同时按键数由键盘决定。
- 「特殊」可以停止刚踢出的炸弹、用手套击飞炸弹或引爆遥控炸弹。
- 对局中按 Esc、手柄 Start 或遥控器返回键可暂停。联机暂停会作用于所有人，任意玩家可以继续。
- 只剩电脑玩家时，本机可以快进。用左右方向键在 1× 至 8× 之间切换，上下方向键暂停或继续。联机时由房主控制。
- 可指定单张地图、随机地图、随机特殊地图或自选地图列表。点击玩家头像可更换颜色，团队赛可在红白两队之间切换。
- 「设置 → 扩展内容」提供方案编辑器、方案导入导出和战役模式。「游戏指南」列出了所有道具的效果。

### 联机对战

在「联机游戏」中创建房间。同一网络的设备可在「局域网游戏」列表里加入，其他设备可使用房间码或邀请链接。每台设备可以带入多名本地玩家。房主决定规则与电脑玩家，其他人可以在大厅聊天并提交修改请求。

## 开发

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run e2e
```

浏览器端基于 TypeScript、Preact 和 Vite。WebGL2 使用 8 位调色板渲染，模拟以固定 60 Hz 推进。端到端测试默认使用 Chrome。

| 目录 | 内容 |
| --- | --- |
| [src/engine](src/engine) | 渲染、素材加载、输入、音频和触控 |
| [src/game/sim](src/game/sim) | 确定性对局模拟 |
| [src/game/ai](src/game/ai) | 原版 AI 与五档难度 |
| [src/menu](src/menu) | 现代菜单、规则设置、联机大厅 |
| [src/screens](src/screens) / [src/ui](src/ui) | 对局、原版菜单与对话框 |
| [src/net](src/net) | 房间、中继、WebRTC 和回滚同步 |
| [src/i18n](src/i18n) | 语言选择、现代界面和 1997 模式的中文文案 |
| [server](server) | 本地服务器和局域网信令 |
| [android](android) | Android TV 的 WebView、控制器和原生音效 |
| [tools](tools) | 启动器、构建和素材转换脚本 |

可以传入 `?1997` 启动原版菜单、`?diag` 查看帧率与输入延迟、`?join=房间码` 加入房间。更多开发参数见 [英文 README](README.en.md#development)。

### 游戏数据与发布

`public/data` 中的图像、音频、音乐和关卡数据来自已安装的原版游戏。需要重新提取时运行以下命令，处理音频需要 `ffmpeg`。

```sh
npm run assets -- --src "C:/Games/BOMBERMAN"
```

Android TV 构建会复用同一份网页产物。仓库的 **Settings → Pages** 选用 **GitHub Actions** 后，可在 **Actions** 中手动运行网页发布。运行时会先执行类型检查和单元测试，再把网站部署到当前仓库。 [GitHub Pages 工作流](.github/workflows/pages.yml)

## 其他资料

- [与原版的差异](docs/DIFFERENCES.md)
- [验证记录](docs/VERIFICATION.md)
- [路线图](docs/ROADMAP.md)
- [隐私政策](public/privacy.html)

## 项目来源与署名

本版本加入简体中文和 GenTV 桌面入口，并优化了电视遥控器操作。原项目的制片及导演为 Erwin Mayer，首席程序为 Claude Opus（Anthropic）。[Boom Buds 原项目](https://github.com/boom-buds/boom-buds)

菜单英文字体 Lilita One 由 Juan Montoreano 设计，采用 [SIL 开放字体许可证](src/menu/fonts/LICENSE.txt)。

## 免责声明

本项目基于 Boom Buds 同人重制版独立维护，与 Hudson Soft、Konami、Interplay 或 GenTV 无隶属关系。项目中的第三方名称和标识用于说明来源或兼容性。

《Atomic Bomberman》及从原版提取的图像、音频、音乐和关卡数据归各自权利人所有。仓库历史和 v0.0.1 APK 均包含这些素材。上游仓库未标明适用于项目源码的开源许可证。任何公开分发均应以适用于上游源码和游戏素材的授权为依据。

本版本按现状提供。设备兼容性和联机可用性会因系统版本、设备和网络环境而异。涉及权利归属或素材使用的问题，可通过本仓库联系维护者。
