// 核对「支持哪些模型」页的出处：accounts.js 里每一条 cpa: / mc: 出处，到 GitHub 上 CHECKED 那个版本的源码里看
// 文件在不在、引的行在不在；http 开头的文档链接看能不能打开。上游改了版本、挪了代码，重跑一次就知道哪条该改：
//   node scripts/check-sources.mjs
import { ACCOUNTS, LIMITS, CHECKED } from "../src/data/accounts.js";

const RAW = { cpa: `https://raw.githubusercontent.com/router-for-me/CLIProxyAPI/${CHECKED.tag}/`, mc: `https://raw.githubusercontent.com/router-for-me/Cli-Proxy-API-Management-Center/${CHECKED.panel}/` };
const all = [...new Set([...ACCOUNTS, ...LIMITS].flatMap((x) => x.src))];
const files = new Map();
const text = (url) => files.get(url) ?? files.set(url, fetch(url).then((r) => (r.ok ? r.text() : null))).get(url);

let bad = 0;
for (const s of all) {
  let problem = null;
  if (/^https?:/.test(s)) {
    const res = await fetch(s, { method: "GET", redirect: "follow" }).catch(() => null);
    if (!res || !res.ok) problem = `打不开（${res ? res.status : "网络错误"}）`;
  } else {
    const repo = s.slice(0, s.indexOf(":"));
    const rest = s.slice(s.indexOf(":") + 1);
    const [path, lines = ""] = rest.split(/:(?=[\d,-]+$)/);
    const body = await text(RAW[repo] + path);
    if (body == null) problem = "文件不存在";
    else {
      const count = body.split("\n").length;
      const max = Math.max(0, ...lines.split(/[,-]/).filter(Boolean).map(Number));
      if (max > count) problem = `引到第 ${max} 行，文件只有 ${count} 行`;
    }
  }
  if (problem) bad++;
  console.log(problem ? `✗ ${s}：${problem}` : `✓ ${s}`);
}
console.log(`\n${all.length} 条出处，${bad} 条有问题（${CHECKED.tag} / 管理中心 ${CHECKED.panel}）`);
process.exit(bad ? 1 : 0);
