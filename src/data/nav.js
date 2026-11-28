// 站点结构的唯一来源：左侧导航、首页路线图、上一步 / 下一步、How-to 目录、搜索都从这里读。
// ready: false 的页面还没写，导航里显示「编写中」，不给链接。
// optional: true 是选修课：导航和路线图里标「选修」，主线的上一步 / 下一步跳过它，页面开头建议跳过。

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
/** 当前页面的语言：/en/ 下是英文，其余是中文 */
export const langOf = (pathname) => (pathname.slice(BASE.length).startsWith("/en/") || pathname.slice(BASE.length) === "/en" ? "en" : "zh");
/** 站内链接：部署在子路径时自动加前缀；英文页加 /en */
export const link = (path, lang = "zh") => `${BASE}${lang === "en" ? "/en" : ""}${path}`;
/** 同一页的另一种语言 */
export const counterpart = (pathname) => {
  const p = pathname.slice(BASE.length) || "/";
  return BASE + (p.startsWith("/en/") || p === "/en" ? p.replace(/^\/en/, "") || "/" : "/en" + p);
};
/** 取某个对象在当前语言下的字段：en 时优先 x.en[key] */
export const t = (x, key, lang) => (lang === "en" && x.en && x.en[key] !== undefined ? x.en[key] : x[key]);

/** 小小东 VPS 教程：这台服务器和 CLIProxyAPI 是按它装好的 */
export const VPS = "https://vps.xiaoxiaodong.ai";
/** CLIProxyAPI 上游仓库 */
export const UPSTREAM = "https://github.com/router-for-me/CLIProxyAPI";

export const STEPS = [
  { n: 0, slug: "0-what", title: "先弄懂：它能帮你什么", minutes: "读 5 分钟", ready: true, sum: "一句话说清 CLIProxyAPI，值不值得学，要准备什么", en: { title: "First: what it does for you", minutes: "5-minute read", sum: "CLIProxyAPI in one sentence, whether it's worth learning, what you need" } },
  { n: 1, slug: "1-login", title: "登录管理中心", minutes: "2 分钟", ready: true, sum: "用登录信息文件里的地址和 Key 进后台", en: { title: "Log in to the management center", minutes: "2 minutes", sum: "Open the dashboard with the address and key from your login-info file" } },
  { n: 2, slug: "2-accounts", title: "加你的 AI 账号", minutes: "5 分钟", ready: true, sum: "用订阅账号登录，或者填 API Key", en: { title: "Add your AI accounts", minutes: "5 minutes", sum: "Sign in with a subscription account, or paste an API key" } },
  { n: 3, slug: "3-test", title: "测一下通没通", minutes: "3 分钟", ready: true, sum: "列出模型、发一句话，确认接口能用", en: { title: "Check it works", minutes: "3 minutes", sum: "List the models and send one message to confirm the API works" } },
  { n: 4, slug: "4-tools", title: "接到 AI 工具里", minutes: "5 分钟", ready: true, sum: "Cherry Studio、Codex、Claude Code 等怎么填", en: { title: "Connect your AI tools", minutes: "5 minutes", sum: "What to enter in Cherry Studio, Codex, Claude Code and others" } },
  { n: 5, slug: "5-daily", title: "日常：额度、更新、安全", minutes: "随用随看", ready: true, sum: "额度怎么算、账号掉线怎么办、Key 怎么保管", en: { title: "Everyday: quotas, updates, safety", minutes: "Whenever needed", sum: "How quotas work, what to do when an account drops, keeping your keys safe" } },
];
export const stepHref = (s, lang = "zh") => link(`/guide/${s.slug}/`, lang);
/** 主线上的前一步、后一步：跳过选修课 */
export const mainPrev = (n) => STEPS.filter((s) => s.n < n && !s.optional).at(-1);
export const mainNext = (n) => STEPS.find((s) => s.n > n && !s.optional);

export const HOWTO = [
  { group: "加账号", en: { group: "Add accounts" }, items: [
    { slug: "add-codex", title: "加 ChatGPT（Codex）账号", en: { title: "Add a ChatGPT (Codex) account" } },
    { slug: "add-gemini", title: "加 Google（Gemini）账号", en: { title: "Add a Google (Gemini) account" } },
    { slug: "add-api-key", title: "填别家的 API Key（DeepSeek、OpenRouter 等）", en: { title: "Paste another provider's API key (DeepSeek, OpenRouter…)" } },
  ]},
  { group: "接工具", en: { group: "Connect tools" }, items: [
    { slug: "cherry-studio", title: "Cherry Studio", en: { title: "Cherry Studio" } },
    { slug: "codex-cli", title: "Codex 命令行", en: { title: "Codex CLI" } },
    { slug: "claude-code", title: "Claude Code", en: { title: "Claude Code" } },
    { slug: "own-code", title: "自己写的程序（Python、JavaScript）", en: { title: "Your own code (Python, JavaScript)" } },
  ]},
  { group: "出问题了", en: { group: "When something breaks" }, items: [
    { slug: "localhost-page", title: "授权后跳到打不开的 localhost 页面", en: { title: "After authorizing, you land on a localhost page that won't open" } },
    { slug: "errors", title: "看懂常见报错（401、429、模型不存在）", en: { title: "Read common errors (401, 429, model not found)" } },
  ]},
];
export const howtoHref = (slug, lang = "zh") => link(`/howto/${slug}/`, lang);
export const HOWTO_FLAT = HOWTO.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group, groupEn: g.en.group })));

export const wikiHref = (slug, lang = "zh") => link(`/wiki/${slug}/`, lang);
export const modelsHref = (lang = "zh") => link("/models/", lang);

// 正文里虚线标出的术语：悬停看一句话解释（Term 组件）。wiki: 对应的 Wiki 条目
export const GLOSSARY = {
  CLIProxyAPI: { tip: "装在你服务器上的一个程序：把你的 AI 账号变成一个接口，给各种 AI 工具用。", wiki: "cliproxyapi", en: "A program on your server that turns your own AI accounts into an API for all kinds of AI tools." },
  接口: { tip: "程序和程序说话的门。AI 工具通过它把问题发给模型、拿回回答。", wiki: "api", en: "The door programs talk through. AI tools send questions to a model through it and get answers back." },
  "API Key": { tip: "调用接口时出示的「门禁卡」，谁拿到谁就能用，要保密。", wiki: "api-key", en: "The \"key card\" you show when calling an API. Whoever holds it can use it — keep it secret." },
  "Base URL": { tip: "接口的地址。工具要知道把请求发到哪里，填的就是它。", wiki: "base-url", en: "The API's address. It tells a tool where to send requests." },
  OAuth: { tip: "用账号登录授权：不交出密码，只给程序一张有期限的通行证。", wiki: "oauth", en: "Sign-in authorization: you don't hand over your password, you give the program a time-limited pass." },
  模型: { tip: "真正回答问题的那个 AI，比如 gpt-6-luna、gemini-2.5-pro。每个都有自己的名字。", wiki: "model", en: "The AI that actually answers, such as gpt-6-luna or gemini-2.5-pro. Each has its own name." },
  额度: { tip: "你账号能用多少。接口用的是你自己账号的额度，不会凭空多出来。", wiki: "quota", en: "How much your account can use. The API spends your own account's quota; it doesn't create more." },
  "OpenAI 兼容": { tip: "按 OpenAI 的格式说话的接口。大多数 AI 工具都认这种格式。", wiki: "compatible", en: "An API that speaks OpenAI's format. Most AI tools understand it." },
};
