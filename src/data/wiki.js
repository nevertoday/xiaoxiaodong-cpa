// Wiki 条目：每条同样的结构 —— 一句话（one）、比喻（like）、在这套方案里（here）、常见误区（myths）、相关（see）、动手操作（howto，How-to 的 slug）。
// 文字里可以用 **粗体** 和 `代码`（WikiEntry 里简单转换）。模型名只举例，而且必须在 catalog.json 里有。
// GLOSSARY（nav.js）里每个术语的 wiki 都要在这里有一条。

export const WIKI = [
  {
    slug: "api", title: "接口（API）", group: "基础概念",
    one: "接口是程序和程序说话的门。AI 工具通过它把问题发给模型，再把回答拿回来。",
    like: "像银行的业务窗口。你不用进金库，把单子从窗口递进去，里面办完再递出来。窗口有固定的位置（地址），办业务要出示卡（Key）。",
    here: "你的服务器上就有这样一个窗口：`https://你的IP:8318/v1`。AI 工具把问题递到这里，CLIProxyAPI 用你加好的账号去问，再把回答递回给工具。",
    myths: [
      "「接口是程序员用的，我用不着」：Cherry Studio 这类工具里，接口就是填两个空：地址和 Key。",
      "「有了接口就不用账号了」：接口背后用的还是你自己的账号，没加账号就什么都问不了。",
    ],
    see: ["base-url", "api-key", "formats"],
  },
  {
    slug: "api-key", title: "API Key", group: "基础概念",
    one: "调用接口时出示的门禁卡。谁拿到它，谁就能用你的接口。",
    like: "像公司大楼的门禁卡。卡上不写你的名字，门只认卡。卡丢了，捡到的人就能刷卡进门。",
    here: "你手上有两把：**API Key**（`sk-` 开头）给 AI 工具用；**管理中心登录 Key** 只用来登录后台。两把都在登录信息文件里。API Key 泄露了，可以在管理中心「配置面板」的「客户端 API 密钥」里生成一把新的，删掉旧的，保存后生效。",
    myths: [
      "「两把 Key 随便用哪把」：拿错了，工具会报 401，后台也进不去。",
      "「DeepSeek 给我的 Key 就是这里说的 API Key」：不是。别家的 Key 填进管理中心，让服务器去用；你服务器的 API Key 填进工具，让工具来用你的服务器。",
      "「Key 写在代码里没关系，仓库是私有的」：私有仓库也可能被误公开。Key 放在环境变量里。",
    ],
    see: ["api", "management"],
    howto: "errors",
  },
  {
    slug: "base-url", title: "Base URL（接口地址）", group: "基础概念",
    one: "接口的地址。工具要知道把请求发到哪里，填的就是它。",
    like: "像快递单上的收件地址。写错一个字，包裹就送不到。",
    here: "登录信息文件里的「API 地址（Base URL）」：`https://你的IP:8318/v1`。大多数工具填这个。Claude Code 要填不带 `/v1` 的 `https://你的IP:8318`。Cherry Studio 填不带 `/v1` 的也行，它会自己补上。",
    myths: [
      "「地址后面一定要带 `/v1`」：看工具。按 OpenAI 格式的一般要带，Claude Code 不能带。",
      "「照抄官方文档里的 `http://127.0.0.1:8317`」：那是程序在服务器本机的地址，只有服务器自己能用。你的电脑要用 `https://你的IP:8318`。",
    ],
    see: ["api", "formats"],
    howto: "cherry-studio",
  },
  {
    slug: "token", title: "Token", group: "基础概念",
    one: "模型读写文字的计量单位。按量付费的 API 按 token 算钱，一次能读多长也按 token 算。",
    like: "像出租车按公里计价。车费不看你坐了几站，看表上跳了多少公里。",
    here: "ChatGPT 这类订阅账号不按 token 收钱，有的是「5 小时限额」「周限额」这种额度。DeepSeek、OpenAI API 这类按量付费的 Key 按 token 扣钱，花了多少到那一家的网站上看。",
    myths: [
      "「一个 token 就是一个字」：不一定，中文和英文差得不少。",
      "「OAuth 里的 token 也是这个」：那是登录授权的「令牌」，是另一回事，见 OAuth。",
    ],
    see: ["quota", "model", "oauth"],
  },
  {
    slug: "cliproxyapi", title: "CLIProxyAPI", group: "你服务器上的",
    one: "装在你服务器上的一个开源程序：把你自己的 AI 账号（比如 ChatGPT）变成一个接口，给各种 AI 工具用。",
    like: "像出差带的万能转换插头。你的 ChatGPT 账号本来只能插在 ChatGPT 自己的 App 上，插上转换插头，Cherry Studio、Codex、Claude Code 都能用它。",
    here: "小小东 VPS 教程替你装好了。对外的地址是 `https://你的IP:8318`。刚装好时里面没有任何账号，要在管理中心加你自己的。它每 30 分钟检查一次新版本，等没有请求在跑的时候才换，大约 1 秒，换失败会自动退回。配置和授权文件每天备份，留 7 份。",
    myths: [
      "「装好就能免费用 AI」：它只是转接你自己的账号，额度和费用还是你账号的。",
      "「可以给很多人共用」：共用会很快用完额度，还可能违反 AI 服务的使用条款。",
      "「官方文档说支持的，我都能用」：文档有些地方过时了，比如 Qwen 登录和 Gemini 网页版，当前版本都没有。以「支持哪些模型」那一页为准。",
    ],
    see: ["management", "api", "quota"],
  },
  {
    slug: "management", title: "管理中心", group: "你服务器上的",
    one: "CLIProxyAPI 的后台网页。加账号、看账号状态、看额度都在这里。",
    like: "像家里路由器的管理页面。平时上网用不着它，要加设备、改设置时才进去。",
    here: "地址是 `https://你的IP:8318/management.html`，用「管理中心登录 Key」登录。左边菜单里常用的是「OAuth 登录」（用账号登录来加账号）、「认证文件」（登录进来的账号）、「AI 提供商」（粘贴 Key 来加账号）和「额度管理」。连续输错 5 次 Key，你的 IP 会被拦 30 分钟。",
    myths: [
      "「管理中心登录 Key 就是 API Key」：是两把不同的 Key。",
      "「关掉管理中心的网页，服务就停了」：网页只是个遥控器，程序一直在服务器上跑。",
      "「赞助商那几个一键添加的中转也是它的功能」：那是广告，不是 CLIProxyAPI 的功能。",
    ],
    see: ["cliproxyapi", "api-key", "oauth"],
  },
  {
    slug: "oauth", title: "OAuth（用账号登录授权）", group: "账号和额度",
    one: "用账号登录来授权：不交出密码，只给程序一张有期限的通行证。",
    like: "像酒店的房卡。前台核对你的身份证，给你一张能开这个房间的卡。卡会到期，前台随时能作废它，你的身份证一直在你手里。",
    here: "在管理中心「OAuth 登录」里加 ChatGPT、Kimi、Grok 这类账号，用的就是它。有两种：一种授权后要把浏览器地址栏的网址贴回管理中心（ChatGPT、Grok 等）；一种输一串验证码就行（Kimi、GitHub Copilot、Meta Muse）。拿到的通行证存在你的服务器上，列在「认证文件」里。",
    myths: [
      "「授权等于把密码给了服务器」：没有。服务器拿到的只是通行证，你的密码没离开那一家的网站。",
      "「授权后跳到打不开的 localhost 页面，就是失败了」：这是正常的。把那个网址完整复制回管理中心就行。",
      "「授权一次就永远有效」：通行证会过期或被撤销，到时重新登录一次。",
    ],
    see: ["api-key", "quota"],
    howto: "localhost-page",
  },
  {
    slug: "model", title: "模型", group: "账号和额度",
    one: "真正回答问题的那个 AI。每个都有自己的名字，比如 `gpt-6-luna`、`gemini-2.5-flash`。",
    like: "账号是你在餐厅的会员卡，模型是后厨的厨师。点菜时要报对厨师的名字，报错了服务员会说「没有这个人」。",
    here: "你能用哪些模型，看你加了哪些账号、订阅的是哪个等级。看自己的清单有两种办法：管理中心「认证文件」里点账号的「模型」；或者打开 `/v1/models`。程序每 3 小时更新一次清单。GitHub Copilot 的模型名前面要加 `copilot/`，Devin 的要加 `devin/`。",
    myths: [
      "「名字写个大概就行」：要一字不差。错一个字母就报「模型不存在」。",
      "「网上看到的模型我都能用」：只能用你账号里有的。免费版 ChatGPT 就没有 Plus 的那几个。",
    ],
    see: ["quota", "cliproxyapi"],
    howto: "errors",
  },
  {
    slug: "quota", title: "额度", group: "账号和额度",
    one: "你账号能用多少。接口用的是你自己账号的额度，不会凭空多出来。",
    like: "像手机套餐的流量。换一部手机插同一张卡，还是那个套餐的流量。",
    here: "ChatGPT 账号有「5 小时限额」和「周限额」，在管理中心「额度管理」能看到每个登录账号还剩多少、什么时候恢复。用完了工具会报 429。按量付费的 Key 花了多少钱，到那一家的网站上看，CLIProxyAPI 从 v6.10.0 起不再带用量统计面板。",
    myths: [
      "「接进 CLIProxyAPI，额度就多了」：一点都不会多。",
      "「免费版接进来就变成 Plus 了」：不会，还是免费版的模型和额度。",
      "「接口借给朋友用不要紧」：扣的是你账号的额度，很快就用完。",
    ],
    see: ["model", "oauth", "token"],
    howto: "errors",
  },
  {
    slug: "compatible", title: "OpenAI 兼容", group: "接口格式",
    one: "按 OpenAI 的格式说话的接口。大多数 AI 工具都认这种格式。",
    like: "像 USB-C 口。很多厂家都做成同一种口，一根线到处能插。",
    here: "这个词在两个地方出现。一是你的服务器本身就是 OpenAI 兼容的，工具里选「OpenAI」类型、填 `https://你的IP:8318/v1` 就能用。二是管理中心「AI 提供商」里的「OpenAI 兼容」：DeepSeek、智谱、OpenRouter 这类服务的 Key 填在这里。",
    myths: [
      "「OpenAI 兼容就只能用 OpenAI 的模型」：它说的是格式，不是哪家的模型。用这个格式也能问 Kimi、Gemini。",
      "「兼容就是什么都能做」：做向量（Embeddings）、语音转文字这些接口，你的服务器都没有。",
    ],
    see: ["formats", "base-url"],
    howto: "add-api-key",
  },
  {
    slug: "formats", title: "三种接口格式", group: "接口格式",
    one: "OpenAI、Claude（Anthropic）、Gemini 三家各有一套说话的方式。你的服务器三种都会。",
    like: "像酒店前台会说英语、日语和中文。客人说哪种都行，后厨还是同一个。",
    here: "OpenAI 格式在 `/v1/chat/completions` 和 `/v1/responses`，大多数工具用它；Claude 格式在 `/v1/messages`，Claude Code 用它；Gemini 格式在 `/v1beta/…` 下面。格式和账号不用对上，程序会替你翻译。比如 Claude Code 说的是 Claude 的话，背后可以是你的 ChatGPT 账号。",
    myths: [
      "「用 Claude Code 就得有 Claude 账号」：不用。Claude Code 这个工具连你的接口，背后用 ChatGPT 账号也行。",
      "「工具的格式和账号不是一家的，就用不了」：程序会翻译，绝大多数情况都能用。",
    ],
    see: ["compatible", "base-url", "api"],
    howto: "claude-code",
  },
];

export const WIKI_GROUPS = ["基础概念", "你服务器上的", "账号和额度", "接口格式"];
