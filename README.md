
# 识车家 (Car Identification) - 部署与使用指南

这是一个基于 React 和 Google Gemini AI 的高性能识车 PWA 应用。

## 🚀 快速部署

### 第一步：获取 API Key
前往 [Google AI Studio](https://aistudio.google.com/) 获取您的免费 API Key。

### 第二步：一键部署到 Vercel (推荐)
1. 创建一个新的 GitHub 仓库并将本项目代码上传。
2. 在 [Vercel](https://vercel.com) 导入此仓库。
3. 在 **Settings -> Environment Variables** 中添加：
   - `API_KEY`: 填写您第一步获取的密钥。
4. 点击 **Deploy**。

### 第三步：作为 App 安装
部署成功并获得 `https` 网址后：
- **iOS**: 使用 Safari 打开，点击“分享”按钮 -> “添加到主屏幕”。
- **Android**: 使用 Chrome 打开，点击“...”菜单 -> “安装应用”。

## 🛠️ 技术细节
- **AI 模型**: 使用 `gemini-3-flash-preview` 进行极速图像解析。
- **离线支持**: 内置 Service Worker (sw.js) 支持离线加载。
- **响应式**: 适配所有主流智能手机屏幕尺寸。

## ⚠️ 注意事项
- 识别功能依赖于网络连接以访问 Gemini API。
- 请勿将 API Key 公开提交到公共代码仓库。
