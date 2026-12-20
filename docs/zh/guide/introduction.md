# 简介

LDL Ultimate 是一款 Android 系统设置编辑与性能调校应用。它可以编辑 System、Secure 和 Global 设置，调整屏幕刷新率与 GPU 渲染器，调整 zRAM 大小，调节触摸行为，查看已安装应用，并打开交互式 Shell 终端。

特权命令通过两种权限层之一执行：

- **Shell 层**：让应用与 Android 自带的无线调试配对，以 uid 2000 执行命令。不需要电脑，也不需要 Root。
- **Root 层**：在已 Root 的设备上通过 `su` 以 uid 0 执行命令。

应用会选择设备能提供的最高权限层，并标明每个功能需要的权限层。每次写入都会从系统读回确认生效。

## 本指南的读者

你是一名想要配置和使用该应用的用户。内部设计请参阅[架构说明](/architecture/overview)，愿景与长期规划请参阅[白皮书](/whitepaper/whitepaper.zh)。

## 五个页面

应用底部有五个导航标签。

| 标签 | 内容 |
|---|---|
| **首页** | 权限层状态、内存加速卡片，以及 Renderer、Terminal、Virtual RAM、Refresh rate 快捷操作 |
| **应用** | 所有已安装应用及其单应用调校 |
| **工具箱** | 所有特权功能，按 Performance、System、Tools、Device 分组 |
| **模块** | 已安装的模块及各自运行的权限层 |
| **设置** | 服务、兼容性、更新和关于选项 |

## 各功能所需权限

| 功能 | 权限层 |
|---|---|
| [RAM Cleaner](/guide/features/ram-cleaner) | Shell；Root 可额外回收内核内存 |
| [FPS Control](/guide/features/fps-control) | Shell 或 Root |
| [Render Engine](/guide/features/render-engine) | Shell 或 Root |
| [Virtual RAM](/guide/features/virtual-ram) | Shell；写入 zRAM 需要 Root |
| [Editor Pro](/guide/features/editor-pro) | 设置表需要 Shell 或 Root；Props、Java 和 Env 在应用内读取 |
| [Touch Sensitivity](/guide/features/touch-sensitivity) | Shell 或 Root |
| [Hidden Network](/guide/features/hidden-network) | Shell；加入网络需要 Root |
| [Shell Terminal](/guide/features/shell-terminal) | Shell 或 Root |
| [Device Details](/guide/features/device-details) | 完整数据需要 Shell 或 Root |
| [应用](/guide/features/apps) | Shell 或 Root |
| [模块](/guide/features/modules) | Shell 或 Root |

## 下一步

1. [安装应用](/guide/installation)。
2. [了解权限层](/guide/privilege-tiers)。
3. [激活权限层](/guide/activation)。
4. 从上方表格打开你需要的功能指南。

English version: [Introduction](/guide/introduction)
