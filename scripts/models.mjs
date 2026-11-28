// 拉一份 CLIProxyAPI 当前的模型清单，写进 src/data/catalog.json，「支持哪些模型」页从这里读。
// 上游每 3 小时从同样的地址刷新一次清单，一天发好几个版本，所以页面不手抄模型名，发布前跑一次：
//   node scripts/models.mjs
// 读三样东西：最新正式版的版本号；models.json 和 devin_models.json 两份清单（程序运行时也是从这里拉）；
// 那个版本源码里写死的出图、视频、语音模型（不在清单里，见 internal/registry/model_definitions.go）。
import { writeFile } from "node:fs/promises";

const REPO = "router-for-me/CLIProxyAPI";
const MIRRORS = (file) => [`https://raw.githubusercontent.com/router-for-me/models/refs/heads/main/${file}`, `https://models.router-for.me/${file}`];

async function get(url, as = "json") {
  const res = await fetch(url, { headers: { "user-agent": "xxd-cpa-site" } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return as === "json" ? res.json() : res.text();
}
async function firstOf(urls) {
  let last;
  for (const u of urls) {
    try { return await get(u); } catch (e) { last = e; }
  }
  throw last;
}

const release = await get(`https://api.github.com/repos/${REPO}/releases/latest`);
const tag = release.tag_name;
const [models, devin, defs] = await Promise.all([
  firstOf(MIRRORS("models.json")),
  firstOf(MIRRORS("devin_models.json")),
  get(`https://raw.githubusercontent.com/${REPO}/${tag}/internal/registry/model_definitions.go`, "text"),
]);

/** 一个模型只留页面要用的：名字、显示名、能看懂什么、能产出什么、上下文多长 */
const slim = (m) => ({
  id: m.id,
  name: m.display_name || m.name || m.id,
  in: m.supportedInputModalities ?? [],
  out: m.supportedOutputModalities ?? [],
  context: m.context_length ?? m.inputTokenLimit ?? null,
});
const sections = Object.fromEntries(Object.entries(models).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.map(slim)]));
const devinList = Array.isArray(devin) ? devin : Object.values(devin).find(Array.isArray) ?? [];
sections.devin = devinList.map(slim);

// 写死在源码里的模型：const codexBuiltin…ModelID = "gpt-image-2" 这样的常量，按前缀归到 codex、xai
const builtin = { codex: [], xai: [] };
for (const [, name, id] of defs.matchAll(/^\s*(codexBuiltin\w*|xaiBuiltin\w*)ModelID\s*=\s*"([^"]+)"/gm)) {
  builtin[name.startsWith("codex") ? "codex" : "xai"].push(id);
}
if (!sections["codex-free"] || !builtin.codex.length) throw new Error("清单格式变了：找不到 codex-free 或 codex 的出图模型，先看一眼上游再改脚本");

const out = {
  checked: new Date().toISOString().slice(0, 10),
  release: { tag, date: release.published_at.slice(0, 10), url: release.html_url },
  sections,
  builtin: Object.fromEntries(Object.entries(builtin).map(([k, v]) => [k, [...new Set(v)]])),
};
await writeFile(new URL("../src/data/catalog.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
console.log(`CLIProxyAPI ${tag}（${out.release.date}）：${Object.entries(sections).map(([k, v]) => `${k} ${v.length}`).join("，")}；写死的：codex ${out.builtin.codex.length}，xai ${out.builtin.xai.length}`);
