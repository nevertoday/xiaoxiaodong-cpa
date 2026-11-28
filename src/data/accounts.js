// 「支持哪些模型」页和首页的事实来源：你手上有什么账号 → 能不能接 → 怎么接 → 能用哪些模型 → 坑在哪 → 出处。
// 模型名不在这里手抄：catalog 指向 src/data/catalog.json 里的清单（scripts/models.mjs 从上游拉），builtin 是写死在源码里的那几个。
// 结论和坑是按 CHECKED 那个版本的源码核对的；src 里每一条都能点开看到那一行。上游改了行为，改这里，再改 CHECKED。
// 文字里可以用 **粗体** 和 `代码`（lib/md.js 转换）。

export const CHECKED = { tag: "v8.1.8", panel: "v1.29.2", date: "2026-11-27" };

const CPA = `https://github.com/router-for-me/CLIProxyAPI/blob/${CHECKED.tag}/`;
const MC = `https://github.com/router-for-me/Cli-Proxy-API-Management-Center/blob/${CHECKED.panel}/`;
/** "cpa:sdk/x.go:155-179" → 指到那几行的 GitHub 链接；"mc:" 是管理中心；http 开头的原样用 */
export const srcUrl = (s) => {
  if (/^https?:/.test(s)) return s;
  const [repo, rest] = [s.slice(0, s.indexOf(":")), s.slice(s.indexOf(":") + 1)];
  const [path, lines = ""] = rest.split(/:(?=[\d,-]+$)/);
  const [a, b] = lines.split(",")[0].split("-");
  return (repo === "mc" ? MC : CPA) + path + (a ? `#L${a}${b ? `-L${b}` : ""}` : "");
};
/** 出处链接上显示的字：文件名和行号 */
export const srcLabel = (s) => (/^https?:/.test(s) ? s.replace(/^https?:\/\//, "").replace(/\/$/, "") : s.slice(s.indexOf(":") + 1).split("/").pop());

/** 结论的五档：tone 是 xxd 徽标的颜色 */
export const VERDICTS = {
  best: { tone: "success", zh: "推荐", en: "Recommended" },
  ok: { tone: "success", zh: "能用", en: "Works" },
  caveat: { tone: "warning", zh: "能用，有坑", en: "Works, with a catch" },
  dont: { tone: "danger", zh: "别接", en: "Don't" },
  no: { tone: "danger", zh: "接不了", en: "Not possible" },
};

/** 怎么接：在管理中心哪里点、要不要把网址贴回去 */
export const HOW = {
  paste: { short: { zh: "登录，贴回网址", en: "Sign in, paste URL" }, zh: "管理中心「OAuth 登录」，授权后把网址贴回去", en: "Management center → OAuth login; paste the URL back after authorizing" },
  code: { short: { zh: "登录，输验证码", en: "Sign in with a code" }, zh: "管理中心「OAuth 登录」，输一串验证码，不用贴网址", en: "Management center → OAuth login; enter a code, no URL to paste" },
  key: { short: { zh: "粘贴 Key", en: "Paste a key" }, zh: "管理中心「AI 提供商」，粘贴 API Key", en: "Management center → AI providers; paste the API key" },
  compat: { short: { zh: "填地址和 Key", en: "Address and key" }, zh: "管理中心「AI 提供商」→ OpenAI 兼容：填地址、Key、模型", en: "Management center → AI providers → OpenAI-compatible: address, key, models" },
  plugin: { short: { zh: "装插件再登录", en: "Plugin, then sign in" }, zh: "先在服务器上装官方插件，再登录", en: "Install the official plugin on the server first, then sign in" },
  tab: { short: { zh: "开着网页中转", en: "Keep a tab open" }, zh: "电脑浏览器一直开着一个网页做中转", en: "A browser tab on your computer stays open as the relay" },
};

export const ACCOUNTS = [
  {
    id: "codex", verdict: "best", how: "paste", howto: "add-codex",
    name: { zh: "ChatGPT 账号（Codex）", en: "ChatGPT account (Codex)" },
    have: { zh: "一个 ChatGPT 账号，免费版也行", en: "A ChatGPT account; the free plan works too" },
    plans: [
      { catalog: "codex-free", zh: "免费版", en: "Free" },
      { catalog: "codex-plus", zh: "Plus、Team、Pro（目前同一份）", en: "Plus, Team, Pro (currently the same list)" },
    ],
    builtin: "codex",
    note: {
      zh: "最省心的一个，作者自己主要用它，尤其是做图。订阅等级决定能用哪些模型：免费版只有几个，Plus 起多出最新的大模型。所有等级的列表里都多 8 个出图模型（`gpt-image-…`），免费版能出多少图由 OpenAI 决定。用的是你账号自己的额度。",
      en: "The easiest one, and the author's own main account, especially for images. Your plan decides the models: the free plan has a few, Plus and up add the newest large models. Every plan's list also has 8 image models (`gpt-image-…`); how many images a free account can make is up to OpenAI. It spends your own account's quota.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:164-179", "cpa:internal/registry/model_definitions.go:10-17", "mc:src/i18n/locales/en.json:961"],
  },
  {
    id: "kimi", verdict: "ok", how: "code",
    name: { zh: "Kimi 账号（Kimi Code）", en: "Kimi account (Kimi Code)" },
    have: { zh: "Kimi Code 会员。国内站 kimi.com 和国际站 kimi.ai 是两个入口，账号不通用", en: "A Kimi Code plan. kimi.com (China) and kimi.ai (international) are separate entries; accounts don't cross over" },
    catalog: "kimi",
    note: { zh: "登录用验证码，不用贴网址，是最好接的一个。", en: "Sign-in uses a code with no URL to paste, so it is the easiest to add." },
    src: ["cpa:internal/auth/kimi/kimi.go:36-50", "mc:src/i18n/locales/en.json:918,929", "cpa:README.md:19"],
  },
  {
    id: "xai", verdict: "ok", how: "paste",
    name: { zh: "Grok 账号（xAI）", en: "Grok account (xAI)" },
    have: { zh: "Grok 账号，或者 xAI 的 API Key（也能直接粘贴）", en: "A Grok account, or an xAI API key (which you can paste instead)" },
    catalog: "xai", builtin: "xai",
    note: {
      zh: "唯一能出视频和把文字念成语音的一家。免费额度按滚动 24 小时恢复；语音可能提示你的套餐不支持。",
      en: "The only one that makes video and reads text aloud. The free allowance refills over a rolling 24 hours; speech may say your plan doesn't include it.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:182-191", "cpa:internal/runtime/executor/xai_executor_response.go:1313-1314", "cpa:internal/runtime/executor/xai_executor_speech.go:30-42"],
  },
  {
    id: "gemini-key", verdict: "ok", how: "key", howto: "add-gemini",
    name: { zh: "Gemini API Key", en: "Gemini API key" },
    have: { zh: "在 Google AI Studio 申请的 Gemini API Key", en: "A Gemini API key from Google AI Studio" },
    catalog: "gemini",
    note: {
      zh: "Google 这边最稳的接法。哪些模型能调、有没有免费额度，由 Google 按你的 Key 决定。能出图的 Gemini 模型要在聊天里出图，不能用「出图接口」。",
      en: "The steadiest way in for Google. Which models your key may call, and whether it has a free allowance, is up to Google. Gemini's image models return images inside a chat, not through the image endpoint.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:94-103", "cpa:sdk/api/handlers/openai/openai_images_handlers.go:318-355"],
  },
  {
    id: "compat", verdict: "ok", how: "compat", howto: "add-api-key",
    name: { zh: "别家的 API Key（DeepSeek、智谱、OpenRouter 等）", en: "Other providers' API keys (DeepSeek, Zhipu, OpenRouter…)" },
    have: { zh: "任何一家提供「OpenAI 兼容接口」的服务的 Key", en: "A key from any service that offers an OpenAI-compatible API" },
    models: { zh: "你填哪些就是哪些。管理中心可以替你从那家拉一份模型列表。", en: "Exactly the ones you enter. The management center can fetch the list from that provider for you." },
    note: {
      zh: "DeepSeek、GLM 这类国内外模型只能这样接。质量和条款看那一家。管理中心里一键添加的几家「赞助商中转」是广告，不是 CLIProxyAPI 的功能。",
      en: "This is the only way to reach DeepSeek, GLM and the like. Quality and terms depend on that provider. The one-click \"sponsor relays\" in the management center are ads, not CLIProxyAPI features.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:216-330", "mc:src/services/api/models.ts:156", "mc:src/features/providers/descriptors.ts:167-267"],
  },
  {
    id: "openai-key", verdict: "ok", how: "key",
    name: { zh: "OpenAI 官方 API Key", en: "OpenAI API key" },
    have: { zh: "OpenAI 开放平台的 API Key（按量付费），填在「Codex」那一栏", en: "An OpenAI Platform API key (pay as you go), entered under \"Codex\"" },
    models: { zh: "你在这个 Key 上填的模型；没填就当它能用 Pro 那一份，调到没有的会报错。", en: "The models you list on the key; with none listed it assumes the Pro list, and calls to missing ones fail." },
    note: { zh: "和 ChatGPT 订阅是两回事：订阅不含 API 额度，API 按用量另外付钱。", en: "Not the same as a ChatGPT plan: a plan includes no API credit, and the API is billed separately by usage." },
    src: ["cpa:sdk/cliproxy/service_models.go:156-161", "mc:src/features/providers/descriptors.ts:67"],
  },
  {
    id: "copilot", verdict: "caveat", how: "code",
    name: { zh: "GitHub Copilot", en: "GitHub Copilot" },
    have: { zh: "开了 Copilot 的 GitHub 账号", en: "A GitHub account with Copilot" },
    catalog: "copilot", prefix: "copilot/",
    note: {
      zh: "坑：模型名前面**一定要加 `copilot/`**，比如 `copilot/claude-opus-5`，不加就找不到。能用哪些看你的 Copilot 套餐。",
      en: "The catch: model names **must start with `copilot/`**, such as `copilot/claude-opus-5`, or they aren't found. Which ones you get depends on your Copilot plan.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:192-205", "cpa:config.example.yaml:1145-1147"],
  },
  {
    id: "meta", verdict: "ok", how: "code",
    name: { zh: "Meta Muse", en: "Meta Muse" },
    have: { zh: "Muse Code 账号，或者 Meta 的模型 API Key", en: "A Muse Code account, or a Meta model API key" },
    catalog: "meta",
    note: { zh: "Muse Wonder Full 只给 Muse Code 订阅用户。", en: "Muse Wonder Full is for Muse Code subscribers only." },
    src: ["cpa:sdk/cliproxy/service_models.go:206-215", "cpa:README.md:39"],
  },
  {
    id: "antigravity", verdict: "caveat", how: "paste",
    name: { zh: "Google 账号（Antigravity）", en: "Google account (Antigravity)" },
    have: { zh: "任何 Google 账号；里面的 Claude 模型要 Google AI Pro 或 Ultra", en: "Any Google account; the Claude models in it need Google AI Pro or Ultra" },
    catalog: "antigravity",
    note: {
      zh: "坑：Google 可能以「违反服务条款」停掉这个授权，程序收到后会永久停用它。**别用你的主力 Google 账号。**",
      en: "The catch: Google can cut off this sign-in for \"violating the terms of service\", and the program then disables it for good. **Don't use your main Google account.**",
    },
    src: ["cpa:internal/runtime/executor/antigravity_executor_credits.go:639-644", "cpa:sdk/cliproxy/antigravity_models.go:794-821", "cpa:README.md:31"],
  },
  {
    id: "gemini-cli", verdict: "caveat", how: "plugin",
    name: { zh: "Google 账号（Gemini CLI）", en: "Google account (Gemini CLI)" },
    have: { zh: "Google 账号，外加服务器上装官方的 gemini-cli 插件", en: "A Google account, plus the official gemini-cli plugin on the server" },
    catalog: "gemini-cli",
    note: {
      zh: "坑：从 v8 起**不再内置**，没装插件时这类授权文件会被直接跳过。插件最后一次更新是 2026 年 7 月，能不能配新版用，作者没有核实。",
      en: "The catch: since v8 it is **no longer built in**, and without the plugin these sign-in files are simply skipped. The plugin was last updated in July 2026; whether it works with the current version is unverified.",
    },
    src: ["cpa:internal/watcher/synthesizer/file.go:116-120", "https://github.com/router-for-me/cpa-plugin-gemini-cli"],
  },
  {
    id: "vertex", verdict: "caveat", how: "key",
    name: { zh: "Google Cloud（Vertex AI）", en: "Google Cloud (Vertex AI)" },
    have: { zh: "开通了 Vertex AI 的 Google Cloud 项目，和它的服务账号密钥文件", en: "A Google Cloud project with Vertex AI, and its service-account key file" },
    catalog: "vertex",
    note: { zh: "坑：这是开发者用的，要会开 Google Cloud 项目。出差的人用不着。", en: "The catch: it's a developer setup that needs a Google Cloud project. Travellers don't need it." },
    src: ["cpa:sdk/cliproxy/service_models.go:114-126", "cpa:internal/api/handlers/management/auth_files_v8.go:532-540"],
  },
  {
    id: "devin", verdict: "caveat", how: "paste",
    name: { zh: "Devin", en: "Devin" },
    have: { zh: "Devin 账号", en: "A Devin account" },
    catalog: "devin", prefix: "devin/",
    note: {
      zh: "坑：模型名前面要加 `devin/`；列表不按你的套餐筛，列出来的不一定都能用。",
      en: "The catch: model names need a `devin/` prefix, and the list isn't filtered by your plan, so not everything listed will work.",
    },
    src: ["cpa:sdk/cliproxy/service_models.go:192-205", "cpa:internal/registry/devin_models_updater.go:12-13"],
  },
  {
    id: "claude-key", verdict: "caveat", how: "key",
    name: { zh: "Claude 官方 API Key", en: "Anthropic (Claude) API key" },
    have: { zh: "Anthropic 控制台的 API Key（按量付费）", en: "An Anthropic Console API key (pay as you go)" },
    catalog: "claude",
    note: {
      zh: "**能接，但作者不建议。** 程序默认会把别的工具的请求伪装成 Claude Code、替换掉系统提示词再发给 Anthropic。要用 Claude，直接用 Anthropic 官方的 App 和 Claude Code 最稳。",
      en: "**It works, but the author advises against it.** By default the program disguises other tools' requests as Claude Code and replaces their system prompt before sending them to Anthropic. For Claude, Anthropic's own apps and Claude Code are the safest.",
    },
    src: ["cpa:config.example.yaml:572-577"],
  },
  {
    id: "claude", verdict: "dont", how: "paste",
    name: { zh: "Claude 订阅账号（Pro、Max）", en: "Claude subscription (Pro, Max)" },
    have: { zh: "Claude.ai 的订阅账号", en: "A Claude.ai subscription" },
    note: {
      zh: "**别接。** Anthropic 的政策不允许把 Claude 订阅账号接进这类工具。技术上管理中心里有这个入口，登录时程序会模仿 Claude Code 的调用，这正是政策不允许的。",
      en: "**Don't.** Anthropic's policy doesn't allow connecting a Claude subscription to tools like this. The management center does have the button, and signing in makes the program mimic Claude Code's calls, which is exactly what the policy forbids.",
    },
    src: ["cpa:internal/auth/claude/anthropic_auth.go:308-311", "cpa:config.example.yaml:572-577"],
  },
  {
    id: "aistudio", verdict: "dont", how: "tab",
    name: { zh: "Google AI Studio 网页中转", en: "Google AI Studio browser relay" },
    have: { zh: "登录了 Google 的电脑浏览器，一直开着 AI Studio 的一个页面", en: "A Google-signed-in browser on your computer with an AI Studio page kept open" },
    catalog: "aistudio",
    note: { zh: "**出差别用。** 请求要经过你电脑上那个网页，网页一关、电脑一睡就断。", en: "**Not for travel.** Requests pass through that page on your computer; close it or let the computer sleep and it stops." },
    src: ["cpa:internal/runtime/executor/aistudio_executor.go:1-3", "https://help.router-for.me/configuration/provider/ai-studio"],
  },
  {
    id: "gemini-web", verdict: "no",
    name: { zh: "Gemini 网页版（cookie 登录）", en: "Gemini web (cookie sign-in)" },
    have: { zh: "Gemini 网页版的登录状态", en: "A signed-in Gemini web session" },
    note: { zh: "当前版本没有这条路，官方文档里的「用网页版做 Nano Banana」教程已经过时。想用 Gemini 出图，用 Gemini API Key。", en: "The current version has no such route; the docs' \"Nano Banana via Gemini web\" tutorial is out of date. For Gemini images, use a Gemini API key." },
    src: ["https://help.router-for.me/hands-on/tutorial-3"],
  },
  {
    id: "qwen", verdict: "no",
    name: { zh: "通义千问（Qwen Code）、iFlow 登录", en: "Qwen Code and iFlow sign-in" },
    have: { zh: "Qwen Code 或 iFlow 账号", en: "A Qwen Code or iFlow account" },
    note: { zh: "当前版本没有这两家的登录，官方文档的「支持的模型」页还写着，是过时的。它们家如果给 OpenAI 兼容的 API Key，可以按「别家的 API Key」接。", en: "The current version has no sign-in for either; the docs' \"Supported models\" page still lists them and is out of date. If they offer an OpenAI-compatible API key, add it as another provider's API key." },
    src: ["cpa:cmd/server/main.go:152-164", "https://help.router-for.me/introduction/what-is-cliproxyapi"],
  },
];

/** 不管接了什么账号都做不到的事 */
export const LIMITS = [
  { zh: ["向量（Embeddings）", "没有这个接口。做知识库检索要另找服务。"], en: ["Embeddings", "There is no such endpoint. Use another service for knowledge-base search."], src: ["cpa:internal/api/server_routes.go:69-156", "cpa:sdk/api/handlers/gemini/gemini_handlers.go:175-189"] },
  { zh: ["语音转文字", "没有这个接口。"], en: ["Speech to text", "There is no such endpoint."], src: ["cpa:internal/api/server_routes.go:69-118"] },
  { zh: ["文字念成语音", "只有 Grok（xAI）账号能用。"], en: ["Text to speech", "Only with a Grok (xAI) account."], src: ["cpa:sdk/api/handlers/openai/openai_speech_handlers.go:19-21"] },
  { zh: ["用「出图接口」出图", "只认 ChatGPT 账号的 `gpt-image-…`、Grok 的 `grok-imagine-image…`，和你在兼容服务里标了「能出图」的模型。Gemini 的出图模型要在聊天里出图。"], en: ["Images through the image endpoint", "Only ChatGPT's `gpt-image-…`, Grok's `grok-imagine-image…`, and compatible models you mark as image models. Gemini's image models return images inside a chat."], src: ["cpa:sdk/api/handlers/openai/openai_images_handlers.go:318-355"] },
  { zh: ["视频", "只有 Grok。你请求 `sora-2`，它会悄悄换成 Grok 的视频模型，不是 OpenAI 的 Sora。"], en: ["Video", "Grok only. Ask for `sora-2` and it is quietly swapped for Grok's video model, not OpenAI's Sora."], src: ["cpa:sdk/api/handlers/openai/openai_videos_handlers.go:212-214"] },
  { zh: ["实时语音对话", "只有 ChatGPT 账号。"], en: ["Realtime voice", "ChatGPT accounts only."], src: ["cpa:internal/client/codex/live/live.go:518-523"] },
  { zh: ["上传文件、批量任务、Assistants、内容审核、微调", "这些接口都没有。"], en: ["File uploads, batches, Assistants, moderation, fine-tuning", "None of these endpoints exist."], src: ["cpa:internal/api/server_routes.go:69-156"] },
  { zh: ["用量统计面板", "v6.10.0 起去掉了。用了多少，到各家自己的网站看。"], en: ["Usage dashboard", "Removed in v6.10.0. Check usage on each provider's own site."], src: ["cpa:README.md:176-180"] },
  { zh: ["凭空多出额度", "用的永远是你账号自己的额度和费用。"], en: ["Extra quota out of nowhere", "It always spends your own account's quota and money."], src: [] },
];
