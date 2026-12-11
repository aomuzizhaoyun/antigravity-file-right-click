# Antigravity 聊天文件右键菜单

**简体中文** · [English](README.en.md)

在反重力聊天里看到 PDF、Markdown、图片或视频时，直接右键文件链接，就能用自己喜欢的软件打开，省去先复制路径、再去资源管理器找文件的步骤。

右键菜单提供「选择打开方式」「用默认程序打开」「在资源管理器中显示」和「复制绝对路径」。这是 Windows 上的非官方桌面补丁。

## 安装与回滚

支持 Antigravity 2.38.0 和 2.39.0。需要 Node.js 和 Windows PowerShell。补丁从本机应用包构建。若同时使用汉化和观察窗，先安装它们，再安装右键补丁。

1. 完全退出 Antigravity。
2. 在仓库目录运行 `powershell -NoProfile -File .\install.ps1`。
3. 启动 Antigravity，在聊天中右键本地文件链接。

完全退出后运行 `powershell -NoProfile -File .\install.ps1 -Rollback` 可恢复安装前的应用包。备份保存在当前用户的 `%LOCALAPPDATA%\AntigravityFileContextMenu`。客户端升级后，需要针对新版本重新适配。

支持携带本地绝对路径或 file URI 的聊天文件项。打开操作支持常见文档、图片、音视频和压缩包。独立的 MCP 文件浏览面板未包含在本仓库。

## 第三方代码

`asar-patcher.cjs` 来自 [antigravity-observer](https://github.com/yunjuanyunshu114-byte/antigravity-observer)，按其 [MIT 许可证](LICENSE.vendor) 分发。
