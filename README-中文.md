# PDF Homework Editor 1.0 — 安装和使用

这是 Windows / iPad 通用的英文 PDF 作业编辑器源代码。没有登录、AI、广告、收费或作业上传接口。所有 PDF 及答案在浏览器内处理。

## 推荐安装方式：GitHub Pages（免费，同时支持 Windows 和 iPad）

准备：在 Windows 上用浏览器访问 https://github.com 注册免费账号，解压本压缩包。

1. 在 GitHub 右上角 + → New repository，名称填 `pdf-homework-editor`，选择 Public，创建仓库。
2. 进入仓库，使用 Add file → Upload files（空仓库可选择 uploading an existing file）。上传解压后的 **内层 `pdf-homework-editor` 文件夹中的内容**，不是上传 ZIP。务必保持目录结构：根目录应能看到 `index.html`、`package.json`、`scripts/` 等。Windows 资源管理器可打开“显示隐藏的项目”，确认 `.github` 目录也上传了。
3. 如果网页上传遗漏 `.github/workflows/pages.yml`，可在仓库 Add file → Create new file，在文件名中输入 `.github/workflows/pages.yml`，将本地同名文件全部内容复制进去，Commit changes。`scripts` 目录及两个 .mjs 文件也必须存在。
4. 在仓库 Settings → Pages → Build and deployment → Source，选择 GitHub Actions。
5. 在 Actions 标签，选择 Deploy PDF Homework Editor → Run workflow（branch: main）→ Run workflow。如果 Actions 提示需要启用，先启用。工作流会从 npm 获取开源 PDF.js 和 PDF-lib，构建并部署网站。查看任务日志，绿色勾代表部署成功。
6. 在 Settings → Pages 查阅实际发布网址（一般为 `https://你的用户名.github.io/pdf-homework-editor/`）。不要使用上述占位网址直接访问。

### Windows 安装

在 Edge 打开实际网址，菜单 … → 应用 / Apps（不同版本可能放在“更多工具”）→ 将此站点安装为应用 / Install this site as an app。可以固定到开始菜单或任务栏。Chrome 也支持网页应用安装。如果公司电脑禁止安装网页应用，可直接使用浏览器。

### iPad 安装

在 Safari 打开同一网址，点击分享按钮 → 添加到主屏幕（Add to Home Screen），如有“作为 Web App 打开”则启用，点击添加。以后从主屏幕启动。无需越狱、开发者账号、安装证书。

## 可选：只在 Windows 上本地试用（无需 GitHub）

1. 从 https://nodejs.org 安装 Node.js 22 LTS 或兼容的较新 LTS。安装可能需要管理员权限。
2. 解压后双击 `START-WINDOWS.cmd`。首次需要互联网下载 npm 依赖；命令窗口保持打开，浏览器将打开 http://localhost:8080 。如果浏览器先于服务器启动，刷新即可。
3. 结束时关闭命令窗口。此方式仅允许本机访问，不适用于 iPad 安装。若需要以后离线启动，保留已下载的 node_modules 文件夹。

## 使用方法

| 英文按钮 | 功能 |
|---|---|
| Open file | 打开 PDF 或 `.pdfwork` 可编辑工程 |
| Text | 在页面空白处点击，输入文字，可换行，Apply 确认。再次点击文字可修改 |
| Pen / Highlight | 自由画线 / 拖出半透明高亮区域 |
| Line / Circle | 拖动绘制直线 / 椭圆 |
| ✓ / ✗ | 点击添加对号、叉号 |
| Select | 点击选中自己的标记，拖动移动；双击文字修改 |
| Erase / Delete | 删除整个新增标记，不影响原作业 |
| Undo / Redo | 撤销 / 恢复操作 |
| Color / Size / Width | 新增标记的颜色、字号（PDF 显示坐标单位）、笔迹宽度 |
| Pencil only | 手写工具只响应 Apple Pencil 或鼠标；取消后手指也可以画。切换 Pan 可用手指滚动 |
| Pan / Fit / + / − | 滚动 / 适合窗口宽度 / 缩放 |
| Save editable | 下载 `.pdfwork` 工程，包含原始 PDF 和可移动修改的所有答案 |
| Export PDF | 导出标准 PDF，保留原文和新增答案，默认名为 `原名-completed.pdf` |

iPad 保存：导出后选择 Share → Save to Files（若设备支持网页文件分享），或者点击 Download 后在“文件”App 的下载目录查看。保存工程后，Windows 和 iPad 可通过 iCloud Drive、OneDrive、U盘等手动交换文件。

Windows 快捷键：Ctrl+S 保存可编辑工程；Ctrl+Z 撤销；Ctrl+Shift+Z 或 Ctrl+Y 恢复；Delete 删除选中对象；方向键左右翻页；T 文字、P 笔、H 高亮、L 直线、O 圆、V 选择、E 橡皮。

## 保存规则（重要）

- `Save editable` 是继续修改答案的格式，`.pdfwork` 不是给老师提交的 PDF。它包含完整原件及答案，不建议发给不需要这些信息的人。
- `Export PDF` 是最终交付格式。新增标记以高分辨率透明图层写入原 PDF，不会把原页面整体转成图片；新增文字本身不能像原文字那样选中复制或在导出 PDF 中单独修改。打开工程文件才能继续编辑之前的答案。
- 自动保存仅保留当前设备最近一份作业的草稿，刷新后可点 Resume last draft。不是可靠的长期备份，浏览器清理数据、存储不足或设备切换都可能丢失草稿；应主动保存工程。
- 软件安装并成功缓存后可以离线使用。为提高首次离线的可靠性，部署构建会预缓存 PDF 引擎和字体资源；如果缓存失败，可联网使用。iPad 的浏览器缓存可能被系统清理。
- 不支持直接修改原 PDF 文字、OCR、密码保护文档、数字签名保持有效、复杂交互式 XFA 表单；特大文件可能受内存限制。高亮是矩形区域，不是文字选择式高亮。手写不包含原生 Apple Pencil 的完整压感或高级防误触。

## 当前版本验证情况

本版本是可部署的第一版源代码，内含两页示例作业 `demo.pdf`。已通过 JavaScript 语法检查、部分独立逻辑测试（标记位置、移动、矩形坐标、文件编码往返）和示例 PDF 页数检查。本地开发环境无法联网安装 PDF.js / PDF-lib，浏览器访问本地测试服务器也被环境策略禁止，因此真实 PDF 渲染、导出、完整界面交互及 iPad 真机测试尚未完成。首次部署时 GitHub Actions 会下载依赖；部署后请先用 Try sample worksheet 测试：输入文字、画线、翻到第2页、撤销恢复、保存并重新打开工程、导出并在系统 PDF 阅读器中查看两页。再用一份实际作业检查位置和清晰度。不要先拿唯一一份重要文件做测试。

## 技术及许可

依赖版本：PDF.js (pdfjs-dist 4.10.38，Apache-2.0)、PDF-lib (1.17.1，MIT)。构建时从 npm 下载，授权文本随构建产物保留。没有服务器端业务程序；GitHub Pages 只提供静态程序和示例 PDF。托管服务可能记录正常网站访问日志，不会接收打开的作业文件。应用没有自动跨设备同步功能。
