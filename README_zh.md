<div align="center">
  <img src="docs/public/icon.webp" alt="LDL Ultimate 图标" width="96" height="96" />
  <h1>LDL Ultimate</h1>
  <p><strong>Android 系统设置编辑与性能调优工具，内置无线 ADB Shell 与 Root 支持</strong></p>
  <p>
    <a href="README.md">English</a> | <a href="README_zh.md">简体中文</a> | <a href="https://docs.lovedolove.qzz.io">文档站点</a> | <a href="docs/whitepaper/whitepaper.zh.md">白皮书</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Platform-Android_6.0+_(API_23--36)-3DDC84?logo=android&logoColor=white" alt="Platform" />
    <img src="https://img.shields.io/badge/Language-Java_21_/_Kotlin_1.9-ED8B00?logo=openjdk&logoColor=white" alt="Language" />
    <img src="https://img.shields.io/badge/UI-Material_3-00897B?logo=materialdesign&logoColor=white" alt="Material 3" />
    <img src="https://img.shields.io/badge/Architecture-6_Modules_/_Detached_Daemon-2C2C2C?logo=gradle&logoColor=white" alt="Architecture" />
    <img src="https://img.shields.io/badge/Docs-MIT-blue" alt="Docs License" />
  </p>
</div>

LDL Ultimate 是一款面向高级用户、爱好者和开发者的 Android 系统配置与设备调优应用。它可以编辑 System、Secure 和 Global 设置，调整屏幕刷新率与 GPU 渲染器，调整 zRAM 大小，微调触摸行为，查看已安装应用，并提供交互式 Shell 终端。

特权命令通过两个层级之一执行。Shell 层级通过配对 Android 自带的无线调试工作（uid 2000），不需要电脑，也不需要 Root。Root 层级在已 Root 的设备上使用 `su`（uid 0）。每次写入都会从系统读回以确认生效，每项改动都有恢复路径。

## 为什么选择 LDL Ultimate

- **内置无线 ADB。** 在 Android 11 及以上版本上，用六位配对码配对一次即可。应用自带 mDNS 发现、SPAKE2 配对和 TLS 1.3 客户端，不需要电脑或单独的 ADB 工具。
- **常驻服务，而非一次性命令。** 特权操作通过独立的 `ldl_server` 进程执行，它比应用和无线调试开关活得更久。Watchdog 会在它停止时自动重启。
- **两个层级，如实呈现。** Shell 和 Root 各自只执行自己能做到的操作。应用会告诉你每项功能需要哪个层级，以及层级不可用时缺少什么。
- **写入后校验。** 设置修改后会读回确认。如果值没有生效，应用会报告失败，而不是假装成功。
- **可读、可恢复的调整。** 刷新率、触摸设置、渲染器和 zRAM 的改动都可以在同一页面恢复到设备默认值。
- **逐个应用的控制。** 对每个已安装应用调整电源模式、帧率上限、渲染缩放、图形驱动、后台限制、电池优化豁免和启用状态。
- **加固的模块机制。** 安装在有 Shell 或 Root 层级中运行的已签名模块 zip，带 RSA 签名校验、安装时环境锁和加密的 WebUI 资源。
- **Shizuku 与 Shell 互通。** 其他应用可以通过 LDL 导出的 Shell Provider 申请 Shell 访问；开启 Shizuku 兼容后，Shizuku API 应用可以由 LDL 提供服务。

## 功能一览

| 模块 | 你可以做什么 | 所需层级 |
|---|---|---|
| **Editor Pro** | 浏览并编辑 System、Secure、Global 设置，支持写入校验、撤销和敏感键警告；搜索按匹配度排序，可切换排序方式并筛选收藏；查看 Android 属性、Java 属性和环境变量；支持以 JSON 或 Shell 脚本导入导出。 | 设置表需要 Shell 或 Root；Props、Java 和 Env 在应用内读取 |
| **FPS Control** | 在 24 到 360 Hz 之间设置刷新率，读取面板支持的模式，校验写入结果，并可恢复默认值。 | Shell 或 Root |
| **Render Engine** | 在系统默认、Skia Vulkan、Skia OpenGL 和旧版 OpenGL ES 之间切换全局 HWUI 渲染器；为所有应用启用游戏驱动或 ANGLE；支持重启后重新应用。 | Shell 或 Root |
| **Virtual RAM** | 调整 zRAM 大小、压缩算法和 swappiness，或开关厂商的 RAM 扩展。 | Shell，zRAM 需要 Root |
| **RAM Cleaner** | 查看实时内存占用，一键释放内存，逐个应用结束后台进程，并在可用内存低于 20% 时自动清理。 | Shell，内核回收需要 Root |
| **Touch Sensitivity** | 通过预设调整八项真实的触摸与动画设置，并提供触摸测试实验室。 | Shell 或 Root |
| **Hidden Network** | 扫描隐藏热点，加入隐藏 SSID（Open、OWE、WPA2、WPA3），查看已保存网络和当前网络上的设备。 | Shell，加入网络需要 Root |
| **Shell Terminal** | 在常驻服务上运行交互式 PTY Shell，带 ANSI 屏幕显示和一键命令。 | Shell 或 Root |
| **Device Details** | 读取设备的 CPU、内存、存储、电池、显示、网络、系统和温度信息。 | 完整数据需要 Shell 或 Root |
| **Apps** | 调整每个已安装应用的电源模式、帧率上限、渲染缩放、驱动、后台访问、电池豁免和 LDL 访问授权。 | Shell 或 Root |
| **Modules** | 安装模块 zip，运行模块动作，打开模块 WebUI，并在 Shell 或 Root 层级管理模块。 | Shell 或 Root |
| **Settings** | 开机自动激活、TCP 模式、Watchdog、userdebug 版本的 ADB Root、Shizuku 兼容和更新检查。 | 视功能而定 |

## 工作原理

LDL Ultimate 会选用设备能够提供的最高层级：

| 层级 | 来源 | UID | 典型用途 |
|---|---|---|---|
| **Root** | 已 Root 设备上的 `su` | 0 | 内核与 sysfs 写入、仅 Root 可用的模块 |
| **Shell** | 已配对的无线调试 | 2000 | 通用 Shell 命令、设置、模块 |
| **None** | 无特权访问 | - | 仅只读页面 |

执行命令时，先尝试通过常驻服务走 Shell 路径，再尝试直接 ADB 传输。只有当 Shell 路径无法执行该命令时才使用 Root。任一后端返回的真实退出码都是最终结果，不会在另一后端重试。

## 快速上手

**环境要求**

- Android 6.0（API 23）及以上。无线调试配对需要 Android 11（API 30）及以上。
- 具备 Shell 层级（无线调试）或设备已 Root（Magisk、KernelSU 或 APatch）。
- 本应用为付费产品。请从官方商店站点安装，并在首次启动时完成一次性的设备绑定。

**方式一：无线 ADB（无需 Root，Android 11 及以上）**

1. 打开应用，进入 **Home**。
2. 点击 **Start via Wireless Debugging**，再点击 **Start pairing**。
3. 在 Android 通知中输入开发者选项里显示的六位配对码。
4. 状态显示 **Paired** 后，点击 **Activate now**。
5. 打开 **Toolbox** 查看所有功能及各自需要的层级。

**方式二：Root**

1. 确认 Root 管理器已授予 LDL Ultimate 超级用户权限。
2. 打开 **Home**，点击 **Start (for rooted devices)**，或直接点击 **Activate now**。
3. Home 卡片上的 **Root access** 会显示为已激活。

**方式三：电脑（较旧设备或首次设置）**

在 Home 页面使用 **Start by connecting to a computer** 查看 ADB 命令，在电脑上执行一次，每次重启后需要重复执行。

## 文档

- [文档站点](https://docs.lovedolove.qzz.io)
- [简介与快速开始](docs/guide/introduction.md)
- [功能指南](docs/guide/features/ram-cleaner.md)
- [架构说明](docs/architecture/overview.md)
- [白皮书（English）](docs/whitepaper/whitepaper.md) 与 [白皮书（简体中文）](docs/whitepaper/whitepaper.zh.md)
- [术语表](docs/reference/glossary.md)

## 从源码构建应用

应用源码位于 [LoveDoLove/SetEditLoveDoLove](https://github.com/LoveDoLove/SetEditLoveDoLove)。构建需要 Android Studio Ladybug 2024.2.1 或更新版本、JDK 21、Android SDK 36（Build Tools 36.0.0）、NDK 27.0.12077973 和 Gradle 8.11.1。

```bash
./gradlew testDebugUnitTest assembleDebug
```

调试版 APK 输出到 `app/build/outputs/apk/debug/app-debug.apk`。

## 参与文档站点开发

本仓库保存文档和发布文档的 VitePress 站点。站点由 VitePress 构建，并部署到 Cloudflare Workers Static Assets。

```bash
pnpm install
pnpm dev       # 本地预览 http://localhost:5173
pnpm build     # 构建到 docs/.vitepress/dist
pnpm deploy    # 构建并部署到 Cloudflare
```

仓库指引见 [AGENTS.md](AGENTS.md)，如何提交修改见 [docs/contributing.md](docs/contributing.md)。

## 许可

本仓库中的文档站点以 [MIT 许可证](LICENSE) 发布。LDL Ultimate 应用本身按照应用仓库中的最终用户许可协议（EULA）分发。
