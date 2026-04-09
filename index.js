import { chromium } from "playwright";
import { PlaywrightAgent } from "@midscene/web/playwright";
import readline from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";

// ==================== 配置 ====================

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 用户数据目录，用于保留登录态和 Cookie
const USER_DATA_DIR = path.join(__dirname, "user_data");

// ==================== 浏览器启动 ====================

/**
 * 使用持久化上下文启动 Chromium 浏览器
 * - headless: false 以便用户可以看到浏览器窗口
 * - userDataDir 保留登录状态
 */
async function launchBrowser() {
  const context = await chromium.launchPersistentContext(USER_DATA_DIR, {
    headless: false,
    channel: "chrome", // 使用本地安装的 Chrome，无需下载 Playwright 自带浏览器
    viewport: null, // 使用浏览器默认窗口大小
    args: [
      "--start-maximized", // 最大化窗口
      "--disable-blink-features=AutomationControlled", // 减少自动化检测
    ],
  });

  // 获取默认页面，如果没有则新建一个
  const page = context.pages()[0] || (await context.newPage());
  return { context, page };
}

// ==================== 指令路由 ====================

/**
 * 解析用户输入并路由到对应的处理逻辑
 * @param {string} input - 用户输入的原始文本
 * @param {import('playwright').Page} page - Playwright 页面实例
 * @param {PlaywrightAgent} agent - Midscene Agent 实例
 */
async function handleCommand(input, page, agent) {
  const trimmed = input.trim();

  // 场景 A：导航 — 以 "goto " 或 "打开 " 开头
  if (/^(goto|打开)\s*/i.test(trimmed) && trimmed.replace(/^(goto|打开)\s*/i, "").trim()) {
    let url = trimmed.replace(/^(goto|打开)\s*/i, "").trim();
    // 自动补全协议头
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }
    console.log(`\x1b[36m=> 正在导航到: ${url}\x1b[0m`);
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    console.log(`\x1b[32m=> 页面加载完成\x1b[0m`);
    return;
  }

  // 场景 B：查询 — 以 "询问 " 或 "检查 " 开头
  if (/^(询问|检查)\s*/i.test(trimmed) && trimmed.replace(/^(询问|检查)\s*/i, "").trim()) {
    const question = trimmed.replace(/^(询问|检查)\s*/i, "").trim();
    console.log(`\x1b[36m=> 正在查询: ${question}\x1b[0m`);
    const result = await agent.aiQuery(question);
    console.log(`\x1b[32m=> 查询结果:\x1b[0m`);
    console.log(typeof result === "string" ? result : JSON.stringify(result, null, 2));
    return;
  }

  // 场景 C：动作 — 其他所有输入透传给 aiAction
  console.log(`\x1b[36m=> 正在执行: ${trimmed}\x1b[0m`);
  await agent.aiAct(trimmed);
  console.log(`\x1b[32m=> 执行完成\x1b[0m`);
}

// ==================== REPL 主循环 ====================

async function main() {
  console.log("\x1b[35m");
  console.log("╔══════════════════════════════════════╗");
  console.log("║   Midscene CLI Agent - 交互式管家    ║");
  console.log("╚══════════════════════════════════════╝");
  console.log("\x1b[0m");

  // 检查环境变量
  if (!process.env.MIDSCENE_MODEL_API_KEY) {
    console.log("\x1b[33m[警告] 未检测到 MIDSCENE_MODEL_API_KEY，请确保已配置 .env 文件\x1b[0m");
  }

  // 启动浏览器
  console.log("\x1b[36m=> 正在启动浏览器...\x1b[0m");
  const { context, page } = await launchBrowser();
  console.log("\x1b[32m=> 浏览器已启动\x1b[0m\n");

  // 创建 Midscene Agent
  const agent = new PlaywrightAgent(page);

  // 创建 readline 接口
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  /**
   * 提示用户输入并处理指令
   * 使用递归方式保持循环，确保异步操作完成后再提示下一次输入
   */
  const prompt = () => {
    rl.question("\n🤖 请输入指令 (输入 'exit' 退出): ", async (input) => {
      const trimmed = input.trim();

      // 场景 D：退出
      if (/^(exit|quit)$/i.test(trimmed)) {
        console.log("\x1b[36m=> 正在关闭浏览器...\x1b[0m");
        rl.close();
        await context.close();
        console.log("\x1b[35m=> 再见！\x1b[0m");
        process.exit(0);
      }

      // 忽略空输入
      if (!trimmed) {
        prompt();
        return;
      }

      // 执行指令并捕获异常
      try {
        await handleCommand(trimmed, page, agent);
      } catch (err) {
        console.error(`\x1b[31m[错误] ${err.message}\x1b[0m`);
      }

      // 继续等待下一条指令
      prompt();
    });
  };

  console.log("使用说明:");
  console.log("  打开 <url>        — 导航到指定网址");
  console.log("  询问 <问题>       — 查询页面内容");
  console.log("  <自然语言指令>    — 执行点击、输入等操作");
  console.log("  exit / quit       — 退出程序");

  prompt();
}

// 启动
main().catch((err) => {
  console.error(`\x1b[31m[致命错误] ${err.message}\x1b[0m`);
  process.exit(1);
});
