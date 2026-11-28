# 小小东 CLIProxyAPI 教程

把 [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) 讲给第一次接触的人：它能帮你什么、哪些账号和模型能用、哪些不能用、怎么接到 AI 工具里。读者的服务器按 [小小东 VPS 教程](https://vps.xiaoxiaodong.ai) 配好，CLIProxyAPI 已经装在上面。

网站：https://cpa.xiaoxiaodong.ai （中文在根路径，英文在 `/en/`）

## 「支持哪些模型」页从哪来

| 文件 | 内容 | 怎么更新 |
| --- | --- | --- |
| `src/data/catalog.json` | 每家账号的模型清单，和写在程序里的出图、视频、语音模型 | `npm run models`：从上游拉最新正式版的清单（程序自己也每 3 小时拉一次） |
| `src/data/accounts.js` | 每种账号的结论（推荐、能用、有坑、别接、接不了）、怎么接、坑在哪、出处 | 手改。`CHECKED` 写着核对的是哪个版本 |
| `scripts/check-sources.mjs` | 核对 `accounts.js` 里每条出处在那个版本的源码里还在不在 | `npm run check-sources`，有一条失效就退出非 0 |

上游一天发好几个版本，所以模型名一个都不手抄。上游改了某家的接法或限制，改 `accounts.js` 和它的 `CHECKED`，再跑一次核对。

## 本地看、发布

```bash
npm ci
npm run build          # 构建到 dist/
npm run release        # 拉清单 → 核对出处 → 构建 → 部署到 Cloudflare
```

## 文件

| 路径 | 做什么 |
| --- | --- |
| `src/data/nav.js` | 站点结构的唯一来源：主线几步、How-to 分组、术语 |
| `src/views/ModelsPage.astro` | 支持哪些模型：总表、逐个账号、做不到的事、怎么看自己的服务器 |
| `src/views/Home.astro` | 首页：它能帮你什么（转换插头的比方和一张图） |
| `src/pages/guide/`、`src/pages/howto/` | 主线教程和 How-to，英文在 `src/pages/en/` |
| `src/data/wiki*.js`、`src/data/faq*.js` | Wiki 名词和常见问题 |
| `public/xxd/` | 小小东 UI Kit，用 `npm run sync-xxd` 更新，不要手改 |

界面和骨架沿用小小东 VPS 教程站。
