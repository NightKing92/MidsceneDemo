# Midscene CLI Agent - 交互式网页管家

[![Powered by Midscene](https://img.shields.io/badge/powered%20by-Midscene.js-blue)](https://midscenejs.com)
[![Playwright](https://img.shields.io/badge/automation-Playwright-green)](https://playwright.dev)

Midscene CLI Agent 是一个基于 **Playwright** 和 **Midscene.js** 构建的交互式命令行工具。它允许你通过自然语言直接控制浏览器，像和真人对话一样进行网页操作、数据查询和自动化流程。

## ✨ 特性

- **自然语言交互**：无需编写复杂的 CSS 选择器或 XPath，直接输入“帮我搜索最新的 AI 新闻”或“点击登录按钮”。
- **持久化上下文**：自动保存 `user_data`，保留网站登录状态、Cookie 和缓存，无需重复登录。
- **多模态 AI 驱动**：利用 Midscene.js 的视觉定位能力，精准识别网页元素。
- **交互式 REPL**：内置命令行循环，支持实时输入指令并观察浏览器反馈。
- **自动补全与路由**：智能识别“打开”、“询问”或“执行”等动作。

## 🚀 快速开始

### 1. 前置要求

- [Node.js](https://nodejs.org/) (建议 v18+)
- [Google Chrome](https://www.google.com/chrome/) (项目默认使用本地安装的 Chrome)

### 2. 安装依赖

```bash
git clone <your-repo-url>
cd MidsceneDemo
npm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env` 并填写你的模型 API 配置：

```bash
# 获取 API KEY (例如来自 OpenAI, DashScope 等)
MIDSCENE_MODEL_API_KEY=your_api_key_here
MIDSCENE_MODEL_BASE_URL=https://api.openai.com/v1
MIDSCENE_MODEL_NAME=gpt-4o
```

### 4. 启动程序

```bash
npm start
```

## ⌨️ 使用说明

启动后，你可以在终端输入以下格式的指令：

- **打开页面**：输入 `打开 google.com` 或 `goto baidu.com`。
- **查询内容**：输入 `询问 页面上有哪些热搜？` 或 `检查 按钮是否变绿了？`。
- **执行动作**：输入 `在搜索框输入 Midscene`、`点击第一项`、`向下滚动一屏`。
- **退出**：输入 `exit` 或 `quit`。

## 📂 项目结构

- `index.js`: 核心逻辑实现，包含浏览器初始化和指令路由。
- `CLAUDE.md`: 开发规范与架构参考。
- `user_data/`: (已忽略) 用于存储浏览器持久化数据。
- `.env`: (已忽略) 存放敏感配置信息。

## 🛠️ 技术栈

- [Midscene.js](https://midscenejs.com/) - 为浏览器自动化注入 AI 能力。
- [Playwright](https://playwright.dev/) - 强大的浏览器控制引擎。
- [Dotenv](https://github.com/motdotla/dotenv) - 环境变量管理。

---

Made with ❤️ and AI.
