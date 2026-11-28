// English Wiki entries: same slugs and structure as wiki.js.
export const WIKI_EN = {
  api: {
    title: "API", group: "Basics",
    one: "An API is the door programs talk through. An AI tool sends your question to a model through it and gets the answer back.",
    like: "Think of a bank counter. You never walk into the vault; you pass your slip through the window and get the result back. The window has a fixed place (the address), and you show a card (the key) to be served.",
    here: "Your server has one of these windows at `https://YOUR-IP:8318/v1`. An AI tool passes its question there, CLIProxyAPI asks the model with an account you added, and the answer goes back to the tool.",
    myths: [
      "\"APIs are for programmers\": in a tool like Cherry Studio, using an API means filling in two fields, the address and the key.",
      "\"With an API I don't need an account\": the API runs on your own accounts. With no account added, it can't answer anything.",
    ],
  },
  "api-key": {
    title: "API key", group: "Basics",
    one: "The key card you show when calling an API. Whoever holds it can use your API.",
    like: "Like an office building's key card. It doesn't carry your name; the door only checks the card. Lose it, and whoever picks it up gets in.",
    here: "You have two: the **API key** (it starts with `sk-`) goes into AI tools; the **management login key** only opens the management center. Both are in your login-info file. If the API key leaks, open **Config Panel** in the management center, generate a new one under **Client API Keys**, delete the old one and save.",
    myths: [
      "\"Either key will do\": use the wrong one and tools get a 401, and the management center won't let you in.",
      "\"The key DeepSeek gave me is my API key\": it isn't. Another provider's key goes into the management center, so your server can use that provider. Your server's API key goes into your tools, so they can use your server.",
      "\"A key in my code is fine, the repo is private\": private repos get made public by mistake. Keep keys in environment variables.",
    ],
  },
  "base-url": {
    title: "Base URL", group: "Basics",
    one: "The API's address. It tells a tool where to send requests.",
    like: "The delivery address on a parcel. Get one character wrong and it never arrives.",
    here: "The \"API base URL\" line in your login-info file: `https://YOUR-IP:8318/v1`. Most tools take exactly that. Claude Code wants it without `/v1`: `https://YOUR-IP:8318`. Cherry Studio is happy either way, because it adds `/v1` itself.",
    myths: [
      "\"It always ends in `/v1`\": depends on the tool. OpenAI-style tools usually need it; Claude Code must not have it.",
      "\"I'll use the `http://127.0.0.1:8317` from the official docs\": that address only works on the server itself. Your computer uses `https://YOUR-IP:8318`.",
    ],
  },
  token: {
    title: "Token", group: "Basics",
    one: "The unit models count text in. Pay-as-you-go APIs bill by the token, and how much a model can read at once is measured in tokens too.",
    like: "Like a taxi meter. The fare doesn't depend on how many stops you made, only on the distance on the meter.",
    here: "Subscription accounts such as ChatGPT don't bill per token; they have limits like a 5-hour window and a weekly cap. Pay-as-you-go keys such as DeepSeek or the OpenAI API are billed by the token, and the provider's own site shows what you've spent.",
    myths: [
      "\"One token is one word\": not quite, and the ratio differs a lot between languages.",
      "\"The token in OAuth is the same thing\": that's a sign-in token, a different idea. See OAuth.",
    ],
  },
  cliproxyapi: {
    title: "CLIProxyAPI", group: "On your server",
    one: "An open-source program on your server that turns your own AI accounts (such as ChatGPT) into an API that all kinds of AI tools can use.",
    like: "A travel plug adapter. Your ChatGPT account only fits ChatGPT's own app; put the adapter in between and Cherry Studio, Codex and Claude Code can all use it.",
    here: "The XXD VPS guide installed it for you. Its address is `https://YOUR-IP:8318`. It starts with no accounts; you add your own in the management center. Every 30 minutes it checks for a new version and only switches when no request is running. The switch takes about a second and rolls back if it fails. Config and sign-in files are backed up daily, with 7 kept.",
    myths: [
      "\"Once it's installed, AI is free\": it only connects your own accounts. Quota and cost are still your account's.",
      "\"Lots of people can share it\": sharing burns through the quota and may break the AI services' terms.",
      "\"Everything in the official docs works\": parts of the docs are out of date. Qwen sign-in and Gemini web, for example, don't exist in the current version. Trust the \"Supported models\" page on this site.",
    ],
  },
  management: {
    title: "Management center", group: "On your server",
    one: "CLIProxyAPI's admin web page. You add accounts, check their status and see quota there.",
    like: "Like your home router's admin page. You don't need it to browse, only when you add a device or change a setting.",
    here: "It lives at `https://YOUR-IP:8318/management.html` and you sign in with the management login key. In the left menu you'll mostly use **OAuth Login** (add an account by signing in), **Auth Files** (the accounts you signed in), **AI Providers** (add an account by pasting a key) and **Quota Management**. Five wrong keys in a row block your IP for 30 minutes.",
    myths: [
      "\"The management login key is the API key\": they are two different keys.",
      "\"Closing the page stops the service\": the page is a remote control. The program keeps running on the server.",
      "\"The one-click sponsor relays are part of it\": they are ads, not CLIProxyAPI features.",
    ],
  },
  oauth: {
    title: "OAuth (sign-in authorization)", group: "Accounts and quota",
    one: "Authorizing by signing in: you don't hand over your password, you give the program a time-limited pass.",
    like: "A hotel key card. The front desk checks your passport and gives you a card for your room. The card expires, the desk can cancel it any time, and your passport never leaves your hands.",
    here: "Adding ChatGPT, Kimi or Grok under **OAuth Login** in the management center uses this. It comes in two kinds: for some (ChatGPT, Grok and others) you paste the browser's final URL back into the management center; for others (Kimi, GitHub Copilot, Meta Muse) you type a short code. The pass is stored on your server and listed under **Auth Files**.",
    myths: [
      "\"Authorizing gives my password to the server\": it doesn't. The server only gets the pass; your password never leaves the provider's site.",
      "\"Landing on a localhost page that won't load means it failed\": that's expected. Copy that full URL back into the management center.",
      "\"One sign-in lasts forever\": passes expire or get revoked. Sign in again when that happens.",
    ],
  },
  model: {
    title: "Model", group: "Accounts and quota",
    one: "The AI that actually answers. Each has its own exact name, such as `gpt-6-luna` or `gemini-2.5-flash`.",
    like: "Your account is the membership card; the models are the chefs in the kitchen. Order by the chef's exact name, or the waiter says there's nobody by that name.",
    here: "Which models you get depends on the accounts you added and their plans. Two ways to see your own list: click **Models** on an account under **Auth Files**, or open `/v1/models`. The program refreshes its list every 3 hours. GitHub Copilot model names need a `copilot/` prefix, and Devin's need `devin/`.",
    myths: [
      "\"Close enough is fine\": names must match exactly. One wrong letter and you get \"model not found\".",
      "\"Any model I read about is mine to use\": only the ones your accounts include. A free ChatGPT plan doesn't have the Plus models.",
    ],
  },
  quota: {
    title: "Quota", group: "Accounts and quota",
    one: "How much your account can use. The API spends your own account's quota and never adds any.",
    like: "Like a phone plan's data. Put the same SIM in another phone and you still have the same allowance.",
    here: "ChatGPT accounts have a 5-hour limit and a weekly limit. **Quota Management** in the management center shows what's left on each signed-in account and when it resets. When it runs out, tools get a 429. For pay-as-you-go keys, check spending on the provider's site: CLIProxyAPI dropped its usage dashboard in v6.10.0.",
    myths: [
      "\"Connecting it gives me more quota\": not one bit more.",
      "\"A free plan becomes Plus once connected\": it keeps the free plan's models and limits.",
      "\"Lending the API to a friend is harmless\": it spends your account's quota, fast.",
    ],
  },
  compatible: {
    title: "OpenAI-compatible", group: "API formats",
    one: "An API that speaks OpenAI's format. Most AI tools understand it.",
    like: "Like USB-C. Many makers build the same port, so one cable fits everything.",
    here: "You'll see the term in two places. Your server itself is OpenAI-compatible: pick the OpenAI type in a tool and enter `https://YOUR-IP:8318/v1`. And under **AI Providers** in the management center, **OpenAI Compatible** is where keys from DeepSeek, Zhipu, OpenRouter and similar services go.",
    myths: [
      "\"OpenAI-compatible means OpenAI models only\": it's about the format, not whose model. The same format reaches Kimi or Gemini.",
      "\"Compatible means everything works\": your server has no embeddings or speech-to-text endpoints, for example.",
    ],
  },
  formats: {
    title: "The three API formats", group: "API formats",
    one: "OpenAI, Claude (Anthropic) and Gemini each have their own way of talking. Your server speaks all three.",
    like: "A hotel front desk that speaks English, Japanese and Chinese. Guests can use any of them; the kitchen stays the same.",
    here: "The OpenAI format lives at `/v1/chat/completions` and `/v1/responses` and most tools use it. The Claude format is `/v1/messages`, used by Claude Code. The Gemini format sits under `/v1beta/…`. The format doesn't have to match the account: the program translates. Claude Code speaks Claude's format, yet it can run on your ChatGPT account.",
    myths: [
      "\"Claude Code needs a Claude account\": it doesn't. The Claude Code tool can talk to your API with a ChatGPT account behind it.",
      "\"If the tool's format and the account's maker differ, it won't work\": the program translates, and it works in almost every case.",
    ],
  },
};

export const WIKI_GROUPS_EN = { "基础概念": "Basics", "你服务器上的": "On your server", "账号和额度": "Accounts and quota", "接口格式": "API formats" };
