<p align="center"><img src="favicon.svg" width="96" height="96" alt="雅思打字练习图标"></p>

# 雅思打字练习（本地版）

**▶ 在线体验：https://zkx0529.github.io/ielts-typing-local/**（点开就能练，手机也能用）

**💻 Windows 软件版：[到 Releases 页面下载 `.exe` 安装包](https://github.com/zkx0529/ielts-typing-local/releases/latest)**，装好后双击图标就能用，不用打开浏览器。

单文件 IELTS 打字练习工具，有三种用法：在线版（点开链接）、Windows 软件版（下载安装包），或下载后双击 `index.html` 在浏览器（推荐 Edge / Chrome）中使用，无需服务器。注意三种用法的练习记录、设置分别保存在各自的存储里，互不同步。

## Windows 软件版

- 下载：[最新版安装包](https://github.com/zkx0529/ielts-typing-local/releases/latest)（文件名形如 `IELTS.Typing.Practice_1.0.0_x64-setup.exe`），双击安装即可，装在当前用户目录下，不需要管理员权限。
- 首次运行如果弹出「Windows 已保护你的电脑」，点「更多信息」→「仍要运行」。安装包未做代码签名，这是个人开源项目的常见提示。
- 软件版用 Tauri 打包，基于系统自带的 WebView2，体积小、启动快；Win10 / Win11 一般无需额外安装组件，缺失时安装程序会自动下载。
- 软件版的练习记录、自定义文本和 DeepSeek API Key 保存在软件自己的数据目录里，与在线版、本地双击版互不同步；换用法前可用日志的 JSON 导出 / 导入迁移练习记录。

## 功能

- 默认题库：Task 1 图表描述 6 篇 + Task 2 议论文 6 篇，自由练习（正计时）
- 自定义文本：粘贴自己的英文文本保存练习，可删除；也支持 AI 生成练习文本
- 打字计分：WPM、准确率按每个字符的**首次按键**计算，Backspace 修正不提高准确率；空格与标点不计入准确率
- 复盘分析：最易出错字母 TOP 8、最快 / 最慢字母 TOP 8、键盘错误热力图、左右手与键盘行错误分布、常见错法
- 专项练习：按近期数据生成针对性练习（熟练度 / 慢速权重 65% + 错误率权重 35%），可选约 50 / 100 / 180 / 250 词
- 练习日志：自动保存（未打完的打满 50 个字母/数字后开始存），支持 JSON 导出 / 导入 / 清空
- 全屏专注模式、手动暂停、5 秒无输入自动暂停

## 数据与隐私

- 自定义文本、练习日志和设置都保存在浏览器 `localStorage` 里，不会上传到任何服务器；换浏览器或换打开方式（`file://` 与 `http://localhost`）数据不互通，请固定一种打开方式。
- AI 功能可选：在「设置」里填入自己的 DeepSeek API Key 后，错误统计会发送到你配置的 Base URL（默认 `https://api.deepseek.com`）生成分析 / 练习文本。Key 只保存在本机浏览器中，代码里没有内置任何 Key。不填 Key 时本地统计分析照常可用。

## 如果 AI 请求失败（CORS）

以 `file://` 方式打开时个别浏览器可能拦截请求。可以在本文件夹运行本地服务器后访问：

```powershell
python -m http.server 8765
```

然后打开 `http://localhost:8765`。

## 文件

- `index.html` —— 全部程序（题库、逻辑、样式都在这一个文件里），在线版与软件版共用这一份
- `src-tauri/` —— Windows 软件版的 Tauri 外壳；`.github/workflows/release.yml` —— 自动构建安装包并发布到 Releases
- `README.txt` —— 原始使用说明

## 自己构建软件版

需要 Node.js 和 Rust。在仓库根目录运行：

```powershell
npm ci
npm run build
```

安装包生成在 `src-tauri/target/release/bundle/nsis/`。发布新版本时，同步改 `package.json`、`src-tauri/Cargo.toml`、`src-tauri/tauri.conf.json` 里的版本号，再推送 `v*` 标签（或在 Actions 页面手动运行 Release 工作流），安装包会自动发布到 Releases。
