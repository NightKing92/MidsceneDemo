# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

基于 Playwright + Midscene.js 的交互式命令行管家 (CLI Agent)。用户在终端输入自然语言指令，脚本控制可见的 Mac Chrome 浏览器执行对应操作（导航、查询页面内容、模拟点击/输入等）。

## 常用命令

```bash
# 安装依赖
npm install --legacy-peer-deps

# 启动 CLI Agent
npm start          # 或 node index.js
```

## 架构

单文件应用 (`index.js`)，ES Modules 格式：

- **浏览器启动**: 使用 `chromium.launchPersistentContext` 以非无头模式启动，`user_data/` 目录保留登录态
- **REPL 循环**: `readline` 递归 prompt 模式，确保每条指令执行完毕后再接收下一条
- **指令路由**: 按前缀分发 — `goto/打开` → `page.goto()`，`询问/检查` → `agent.aiQuery()`，其余 → `agent.aiAct()`
- **Midscene Agent**: `PlaywrightAgent` 包装 Playwright Page，通过多模态大模型实现视觉定位和自然语言操作

## 关键依赖

- `playwright` — 浏览器自动化
- `@midscene/web/playwright` — 导出 `PlaywrightAgent`，提供 `aiAct()` / `aiQuery()` / `aiAssert()` 等 AI 方法
- `dotenv` — 加载 `.env` 中的模型 API Key

## 环境变量

配置在 `.env` 文件中（参考 `.env.example`）：

- `MIDSCENE_MODEL_BASE_URL` — 模型 API 地址
- `MIDSCENE_MODEL_API_KEY` — 模型 API Key（必填）
- `MIDSCENE_MODEL_NAME` — 模型名称（如 gpt-4o）
