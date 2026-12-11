# Antigravity File Right-Click

[简体中文](README.md) · **English**

Right-click a local file link in an Antigravity chat to open a PDF, Markdown document, image, or video in the Windows app you prefer. You can also open it in the default app, reveal it in File Explorer, or copy its full path.

This is an unofficial Windows desktop patch. It works with local file links that carry an absolute path or a file URI. Open actions support common documents, images, audio, video, and archives. The separate MCP file browser is outside the scope of this repository.

## Install and roll back

Supports Antigravity 2.38.0 and 2.39.0. Requires Node.js and Windows PowerShell. The installer builds the patch from your local app bundle. If you use localization or Observer patches, apply those first.

1. Quit Antigravity completely.
2. Run `powershell -NoProfile -File .\install.ps1` from this repository.
3. Launch Antigravity and right-click a local file link in a chat.

To roll back, quit Antigravity and run `powershell -NoProfile -File .\install.ps1 -Rollback`. The installer stores backups in `%LOCALAPPDATA%\AntigravityFileContextMenu`. New Antigravity versions require a compatibility check and an updated patch.

## Third-party code

`asar-patcher.cjs` comes from [antigravity-observer](https://github.com/yunjuanyunshu114-byte/antigravity-observer) and is distributed under its [MIT license](LICENSE.vendor).
