/**
 * Website verification checks. Fetches pages without running JavaScript and
 * prints a Markdown report. Exits with code 1 if any check fails.
 *
 *   node scripts/verify-site.mjs                          the live site
 *   node scripts/verify-site.mjs http://localhost:3000    a local build
 *
 * Domain, SSL, crawler and email checks only run against the live site.
 */
import tls from "node:tls";

const DOMAIN = "hallcraft.online";
const SITE = `https://www.${DOMAIN}`;
const DKIM_SELECTOR = "zmail";
const base = (process.argv[2] ?? SITE).replace(/\/$/, "");
const isLive = base === SITE;

const PAGES = [
  "/",
  "/about",
  "/products",
  "/contact",
  "/verify",
  "/intelligence",
  "/templates",
  "/privacy",
  "/terms",
];
const CRITICAL = PAGES.slice(0, 5);
const MIN_WORDS = 100;
const CRAWLERS = {
  Googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  Bingbot: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  curl: "curl/8.0",
  "python-requests": "python-requests/2.32",
};

const results = [];
const check = (area, name, pass, detail) => results.push({ area, name, pass: Boolean(pass), detail });

const get = (url, options = {}) =>
  fetch(url, { signal: AbortSignal.timeout(20_000), ...options });

function readableText(html) {
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0] ?? html.replace(/<head[\s\S]*?<\/head>/i, "");
  return main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const sameUrl = (a, b) => a?.replace(/\/$/, "") === b.replace(/\/$/, "");

async function checkPages() {
  const titles = await Promise.all(
    PAGES.map(async (path) => {
      const response = await get(base + path, { redirect: "manual" });
      const html = await response.text();
      const words = readableText(html).split(" ").filter(Boolean).length;
      const heading = /<h1[\s>]/i.test(html);
      check(
        "Pages without JavaScript",
        path,
        response.status === 200 && words >= MIN_WORDS && heading,
        `HTTP ${response.status}, ${words} words, ${heading ? "has" : "no"} main heading`,
      );
      const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
      check(
        "Canonical URLs",
        path,
        canonicals.length === 1 && sameUrl(canonicals[0], SITE + path),
        canonicals.join(", ") || "missing",
      );
      check("Indexing", path, !/<meta name="robots" content="[^"]*noindex/i.test(html) && !/noindex/i.test(response.headers.get("x-robots-tag") ?? ""), "no noindex rule expected");
      return html.match(/<title>([^<]*)<\/title>/)?.[1];
    }),
  );
  check("Indexing", "Page titles are unique", new Set(titles).size === titles.length, `${new Set(titles).size} titles on ${titles.length} pages`);
}

async function checkCrawlFiles() {
  const [robots, sitemap, missing] = await Promise.all([
    get(`${base}/robots.txt`).then(async (r) => ({ status: r.status, text: await r.text() })),
    get(`${base}/sitemap.xml`).then(async (r) => ({ status: r.status, text: await r.text() })),
    get(`${base}/this-page-does-not-exist`),
  ]);
  const blocked = [...robots.text.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]);
  check(
    "Crawler access",
    "robots.txt",
    robots.status === 200 &&
      robots.text.includes(`Sitemap: ${SITE}/sitemap.xml`) &&
      !PAGES.some((path) => blocked.some((rule) => path.startsWith(rule))),
    `HTTP ${robots.status}, blocks only ${blocked.join(", ")}`,
  );
  const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const statuses = await Promise.all(
    urls.map((url) => get(url.replace(SITE, base), { redirect: "manual" }).then((r) => r.status)),
  );
  check(
    "Crawler access",
    "sitemap.xml",
    sitemap.status === 200 &&
      PAGES.every((path) => urls.some((url) => sameUrl(url, SITE + path))) &&
      statuses.every((status) => status === 200),
    `${urls.length} URLs, statuses: ${[...new Set(statuses)].join(", ")}`,
  );
  check("Crawler access", "Unknown page returns 404", missing.status === 404, `HTTP ${missing.status}`);
}

async function checkCrawlers() {
  await Promise.all(
    Object.entries(CRAWLERS).map(async ([name, agent]) => {
      const statuses = await Promise.all(
        CRITICAL.map((path) => get(base + path, { headers: { "user-agent": agent } }).then((r) => r.status)),
      );
      check("Crawler access", `${name} user agent`, statuses.every((s) => s === 200), `HTTP ${statuses.join(", ")}`);
    }),
  );
}

async function checkRedirects() {
  await Promise.all(
    [`http://${DOMAIN}`, `https://${DOMAIN}`, `http://www.${DOMAIN}`, SITE].map(async (origin) => {
      const response = await get(`${origin}/about`);
      check("URL variants", `${origin}/about`, response.status === 200 && response.url === `${SITE}/about`, `ends at ${response.url}, HTTP ${response.status}`);
    }),
  );
}

function checkCertificate() {
  return new Promise((resolve) => {
    const host = new URL(SITE).hostname;
    const socket = tls.connect({ host, port: 443, servername: host, timeout: 15_000 }, () => {
      const certificate = socket.getPeerCertificate();
      const days = Math.floor((new Date(certificate.valid_to) - Date.now()) / 86_400_000);
      check("Crawler access", "SSL certificate", socket.authorized && days > 7, `${certificate.issuer.O}, ${days} days left`);
      socket.end();
      resolve();
    });
    const fail = (error) => {
      check("Crawler access", "SSL certificate", false, error?.message ?? "timed out");
      socket.destroy();
      resolve();
    };
    socket.once("error", fail);
    socket.once("timeout", fail);
  });
}

async function dns(name, type) {
  const response = await get(`https://dns.google/resolve?name=${name}&type=${type}`);
  const { Answer = [] } = await response.json();
  return Answer.map((answer) => answer.data);
}

async function checkEmail() {
  const [mx, txt, dkim, dmarc] = await Promise.all([
    dns(DOMAIN, "MX"),
    dns(DOMAIN, "TXT"),
    dns(`${DKIM_SELECTOR}._domainkey.${DOMAIN}`, "TXT"),
    dns(`_dmarc.${DOMAIN}`, "TXT"),
  ]);
  const spf = txt.filter((record) => record.startsWith("v=spf1"));
  const dmarcRecords = dmarc.filter((record) => record.startsWith("v=DMARC1"));
  check("Email DNS", "MX", mx.length > 0, mx.join(" ") || "missing");
  check("Email DNS", "SPF", spf.length === 1, spf.join(" ") || "missing");
  check("Email DNS", "DKIM", dkim.some((record) => /p=\S+/.test(record)), dkim.length ? `${DKIM_SELECTOR} selector has a public key` : "missing");
  check("Email DNS", "DMARC", dmarcRecords.length === 1, dmarcRecords.join(" ") || "missing");
}

const jobs = [checkPages, checkCrawlFiles];
if (isLive) jobs.push(checkCrawlers, checkRedirects, checkCertificate, checkEmail);
const outcomes = await Promise.allSettled(jobs.map((job) => job()));
outcomes.forEach((outcome, index) => {
  if (outcome.status === "rejected") check("Script", jobs[index].name, false, String(outcome.reason));
});

const failed = results.filter((result) => !result.pass);
console.log(`# Website verification: ${base}\n`);
console.log(`Run ${new Date().toISOString()}. ${results.length - failed.length} of ${results.length} checks passed.`);
for (const area of [...new Set(results.map((result) => result.area))]) {
  console.log(`\n## ${area}\n\n| Check | Result | Detail |\n| --- | --- | --- |`);
  for (const result of results.filter((item) => item.area === area)) {
    console.log(`| ${result.name} | ${result.pass ? "Pass" : "**FAIL**"} | ${result.detail} |`);
  }
}
process.exitCode = failed.length ? 1 : 0;
