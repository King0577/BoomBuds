# Boom Buds · Android TV

[English](README.en.md) · [项目首页](../README.md)

Android TV 和 Google TV 版用 WebView 加载与网页版相同的游戏。Gradle 调用 `npm run build`，将构建产物和 `android/tv` 的适配代码一起打包。

- `MainActivity.java` 捕获手柄和遥控器事件，`tv/tv.js` 将其适配为 Gamepad API。键盘和鼠标直接由 WebView 接收。
- `NativeAudio.java` 使用 Android SoundPool 预加载短音效和语音，音乐交给 Web Audio 播放。
- 应用按当前刷新率选择合适的高分辨率显示模式，并请求电视启用低延迟模式。
- 界面默认跟随电视系统语言。英语系统显示英文，其他系统默认显示简体中文。可在「设置 → 语言」手动切换。

## 操作

| 设备 | 移动 | 放炸弹 | 特殊能力 | 暂停 |
| --- | --- | --- | --- | --- |
| 手柄 | 摇杆或方向键 | A | B | Start |
| 手柄左半边 | 左摇杆或方向键 | LB | LT | Select |
| 手柄右半边 | 右摇杆 | A 或 RB | B 或 RT | Start |
| 遥控器 | 方向键 | OK | 长按 OK | 返回 |
| 键盘或鼠标 | 与网页版相同 | | | Esc |

在「本地游戏」里，长按手柄任意按钮或遥控器 OK 加入。再次长按同一手柄可把手柄分给两人。方向键在菜单控件间移动，OK 确认，返回键退出当前菜单。蓝牙手柄通过电视系统设置配对。

「设置 → 显示 → 帧率和输入延迟」可显示应用把按键传到网页及画面的耗时。

## 构建与测试

需要 Node.js 22.18+、JDK 17+ 和 Android SDK Platform 36。在项目根目录安装网页依赖，再进入 `android` 构建。

```powershell
npm ci
cd android
.\gradlew.bat :app:assembleSideloadDebug
```

用于本地调试的侧载包名为 `com.github.boombuds.sideload`，可与 Google Play 版 `com.github.boombuds` 同时安装。电视测试见 [测试文档](TESTING.md)。

若网络限制 WebRTC 直连，游戏可使用 TURN 中继。手动运行 Gradle 时可提供 `VITE_TURN_API`，发布脚本也可用 GitHub CLI 读取仓库变量 `TURN_API`。

## GitHub 发布

运行 `publishing\0-build-sideload-apk.bat` 构建签名 APK，产物为 `publishing/releases/boom-buds-tv.apk`。将 APK 添加到当前仓库的 GitHub Release。后续 APK 使用同一侧载签名密钥，方便电视覆盖升级。

构建前可设置 `VITE_PUBLISHER_NAME` 和 `VITE_PROJECT_URL`，将发行名称和 GitHub 仓库地址写入应用。

| `publishing` 中的脚本 | 用途 |
| --- | --- |
| `0-build-sideload-apk.bat` | 构建签名侧载 APK |
| `1-generate-upload-keystore.bat` | 生成上传密钥和侧载密钥 |
| `2-show-fingerprints.bat` | 显示签名证书指纹 |
| `3-build-play-aab.bat` | 构建 Play AAB 和侧载 APK |
| `4-publish-to-play.bat` | 发布到配置的测试轨道 |
| `5-publish-to-play-production.bat` | 发布到 Alpha 和正式轨道 |
| `LAUNCH.bat` / `6-install-on-tv.bat` | 构建并通过无线调试安装到电视 |
| `7-update-play-listing.bat` | 更新商店页面，可一并上传截图 |

发布时在 `version.properties` 更新版本名，并编辑 `app/src/main/play/release-notes/en-US/default.txt`。版本号由发布脚本分配。签名文件、密码和版本号状态位于 `publishing/secrets/`，请备份此目录。

