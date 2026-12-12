# PreMat — 室内设计工作室

**用 3D 设计房间，让每个细节都符合你的风格。**

PreMat 是一款基于浏览器的室内设计工作室，使用 Three.js 和 Vite 构建。它结合了程序化家具目录、可编辑的 3D 房间、照片参考、项目文件和高分辨率导出。

## 主要功能

创建可调整尺寸、墙面颜色和地板材质的房间。照片作为视觉参考放置；单张照片不会重建不可见的空间几何。浏览由 20 种程序化模型和 20 种饰面生成的 1,000 个 SKU 变体。可添加、拖动、选择、移动、旋转、复制和删除家具。支持最多 40 步撤销/重做、保存 `.premat.json` 项目、恢复本地自动保存，以及导出目标宽度最高 6K 的 PNG 或交互式 HTML5 场景。

## 工作室模式

Orbit：旋转、缩放和平移。Plan：俯视平面图。Elevation：正面立面图。Walk：使用 W/A/S/D 和鼠标移动。Measure：点击地板上的两个点，测量米制距离。Lighting：切换暖色工作室光和日光。Present：隐藏编辑面板；按 Escape 返回。

## 安装

静态服务器需要 Python 3.10+；Vite 需要 Node.js 20+ 和 npm。解压文件夹，运行 `python3 server.py`（Windows 使用 `py server.py`），然后打开 `http://127.0.0.1:4173`。开发：`npm install`、`npm run dev`。检查和构建：`npm run check`、`npm run build`、`npm run preview`。

## 快捷键

1 Orbit · 2 Plan · 3 Elevation · 4 Walk · 5 Measure · L Lighting · P Present · Ctrl/⌘+K 命令面板 · Ctrl/⌘+Z 撤销 · Ctrl/⌘+Shift+Z 重做 · Delete 删除 · Escape 关闭。

## 项目与导出

保存项目会下载可编辑的 JSON 文件。打开项目会在加载前验证格式。自动保存使用浏览器本地存储；请下载项目以保留长期备份。PNG 目标宽度为 6,144 像素，实际尺寸受 GPU 限制。HTML5 文件包含场景数据，并通过 CDN 加载 Three.js，因此需要联网。PNG/JPEG/WEBP 照片最大 30 MB。

## 故障排除

如果 3D 视口空白，请启用 WebGL 并更新显卡驱动。如果模块无法加载，请检查 jsDelivr 网络连接或使用 Vite。如果 4173 端口被占用，请释放该端口。大型 PNG 导出失败时，请关闭占用 GPU 的标签页。本地存储空间不足时可能无法保存大照片，请下载项目文件。

## 技术说明

房间和家具由程序化 Three.js 网格生成。1,000 个 SKU 是 20 种模型的饰面、尺寸和价格变体，并非 1,000 个独立制作的 GLB 文件。照片是参考纹理；当前不包含 AI 房间重建、GLB/GLTF 导入、联网商店或云同步。

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
