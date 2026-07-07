import { execFile } from "node:child_process";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { promisify } from "node:util";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, test, expect } from "vitest";

const execFileAsync = promisify(execFile);
const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function buildSite(env: NodeJS.ProcessEnv = {}) {
  const outDir = await mkdtemp(join(tmpdir(), "phoenician-site-build-"));
  tempDirs.push(outDir);

  await execFileAsync("npm", ["run", "build", "--", "--outDir", outDir], {
    cwd: process.cwd(),
    env: { ...process.env, ...env },
  });

  return outDir;
}

test("build emits a crawlable English home page", async () => {
  const outDir = await buildSite();

  const indexPath = join(outDir, "index.html");

  await expect(access(indexPath)).resolves.toBeUndefined();

  const html = await readFile(indexPath, "utf8");

  expect(html).toContain("<html");
  expect(html).toContain('lang="en"');
  expect(html).toContain("Phoenician Alphabet");
});

test("build emits a Chinese home page with language navigation", async () => {
  const outDir = await buildSite();

  const zhIndexPath = join(outDir, "zh-cn", "index.html");

  await expect(access(zhIndexPath)).resolves.toBeUndefined();

  const html = await readFile(zhIndexPath, "utf8");

  expect(html).toContain('lang="zh-CN"');
  expect(html).toContain('href="/"');
  expect(html).toContain('href="/zh-cn/"');
});

test("language switcher links only to real translated pages", async () => {
  const outDir = await buildSite();

  const zhCapableHtml = await readFile(
    join(outDir, "what-is-phoenician-alphabet", "index.html"),
    "utf8",
  );
  const englishOnlyHtml = await readFile(
    join(outDir, "history", "writing-system", "index.html"),
    "utf8",
  );

  expect(zhCapableHtml).toContain('href="/zh-cn/what-is-phoenician-alphabet/"');
  expect(englishOnlyHtml).not.toContain('href="/zh-cn/history/writing-system/"');
});

test("build emits first-wave guide and letter pages", async () => {
  const outDir = await buildSite();

  const requiredPages = [
    "what-is-phoenician-alphabet/index.html",
    "alphabet/index.html",
    "influence/greek/index.html",
    "influence/latin/index.html",
    "history/origins/index.html",
    "history/writing-system/index.html",
    "faq/index.html",
    "references/index.html",
    "alphabet/aleph/index.html",
    "alphabet/beth/index.html",
    "alphabet/gimel/index.html",
    "zh-cn/what-is-phoenician-alphabet/index.html",
    "zh-cn/alphabet/index.html",
    "zh-cn/influence/greek/index.html",
    "zh-cn/influence/latin/index.html",
    "zh-cn/history/origins/index.html",
    "zh-cn/faq/index.html",
    "zh-cn/references/index.html",
  ];

  await Promise.all(
    requiredPages.map((page) => expect(access(join(outDir, page))).resolves.toBeUndefined()),
  );

  const overviewHtml = await readFile(
    join(outDir, "what-is-phoenician-alphabet", "index.html"),
    "utf8",
  );

  expect(overviewHtml).toContain('href="/alphabet/"');
  expect(overviewHtml).toContain('href="/history/origins/"');
  expect(overviewHtml).toContain('href="/influence/greek/"');

  const alephHtml = await readFile(
    join(outDir, "alphabet", "aleph", "index.html"),
    "utf8",
  );

  expect(alephHtml).toContain('href="/alphabet/"');
  expect(alephHtml).toContain('href="/references/"');
});

test("build emits second-wave search entry pages with focused internal linking", async () => {
  const outDir = await buildSite();

  const requiredPages = [
    "influence/hebrew/index.html",
    "history/abjad/index.html",
    "alphabet/order/index.html",
    "alphabet/names/index.html",
  ];

  await Promise.all(
    requiredPages.map((page) => expect(access(join(outDir, page))).resolves.toBeUndefined()),
  );

  const hebrewHtml = await readFile(
    join(outDir, "influence", "hebrew", "index.html"),
    "utf8",
  );
  const abjadHtml = await readFile(join(outDir, "history", "abjad", "index.html"), "utf8");
  const orderHtml = await readFile(join(outDir, "alphabet", "order", "index.html"), "utf8");

  expect(hebrewHtml).toContain("Hebrew");
  expect(hebrewHtml).toContain('href="/history/origins/"');
  expect(hebrewHtml).toContain('href="/alphabet/aleph/"');

  expect(abjadHtml).toContain("abjad");
  expect(abjadHtml).toContain('href="/history/writing-system/"');
  expect(abjadHtml).toContain('href="/what-is-phoenician-alphabet/"');

  expect(orderHtml).toContain("letter order");
  expect(orderHtml).toContain('href="/alphabet/"');
  expect(orderHtml).toContain('href="/alphabet/names/"');
});

test("build emits third-wave comparison and concept pages with narrow search intent", async () => {
  const outDir = await buildSite();

  const requiredPages = [
    "compare/phoenician-vs-greek/index.html",
    "history/timeline/index.html",
    "history/right-to-left/index.html",
    "alphabet/pronunciation/index.html",
  ];

  await Promise.all(
    requiredPages.map((page) => expect(access(join(outDir, page))).resolves.toBeUndefined()),
  );

  const compareHtml = await readFile(
    join(outDir, "compare", "phoenician-vs-greek", "index.html"),
    "utf8",
  );
  const timelineHtml = await readFile(join(outDir, "history", "timeline", "index.html"), "utf8");
  const rtlHtml = await readFile(
    join(outDir, "history", "right-to-left", "index.html"),
    "utf8",
  );
  const pronunciationHtml = await readFile(
    join(outDir, "alphabet", "pronunciation", "index.html"),
    "utf8",
  );

  expect(compareHtml).toContain("Phoenician vs Greek");
  expect(compareHtml).toContain('href="/influence/greek/"');
  expect(compareHtml).toContain('href="/history/origins/"');

  expect(timelineHtml).toContain("timeline");
  expect(timelineHtml).toContain('href="/history/origins/"');
  expect(timelineHtml).toContain('href="/influence/greek/"');

  expect(rtlHtml).toContain("right-to-left");
  expect(rtlHtml).toContain('href="/history/writing-system/"');
  expect(rtlHtml).toContain('href="/alphabet/"');

  expect(pronunciationHtml).toContain("pronunciation");
  expect(pronunciationHtml).toContain('href="/alphabet/aleph/"');
  expect(pronunciationHtml).toContain('href="/alphabet/names/"');
});

test("build emits fourth-wave letter detail and comparison pages for long-tail searches", async () => {
  const outDir = await buildSite();

  const requiredPages = [
    "alphabet/dalet/index.html",
    "alphabet/he/index.html",
    "alphabet/waw/index.html",
    "alphabet/zayin/index.html",
    "compare/phoenician-vs-hebrew/index.html",
    "compare/phoenician-vs-latin/index.html",
  ];

  await Promise.all(
    requiredPages.map((page) => expect(access(join(outDir, page))).resolves.toBeUndefined()),
  );

  const daletHtml = await readFile(join(outDir, "alphabet", "dalet", "index.html"), "utf8");
  const heHtml = await readFile(join(outDir, "alphabet", "he", "index.html"), "utf8");
  const wawHtml = await readFile(join(outDir, "alphabet", "waw", "index.html"), "utf8");
  const zayinHtml = await readFile(join(outDir, "alphabet", "zayin", "index.html"), "utf8");
  const phoHebrewHtml = await readFile(
    join(outDir, "compare", "phoenician-vs-hebrew", "index.html"),
    "utf8",
  );
  const phoLatinHtml = await readFile(
    join(outDir, "compare", "phoenician-vs-latin", "index.html"),
    "utf8",
  );

  expect(daletHtml).toContain("Dalet");
  expect(daletHtml).toContain('href="/alphabet/"');
  expect(daletHtml).toContain('href="/references/"');

  expect(heHtml).toContain("He");
  expect(heHtml).toContain('href="/alphabet/"');

  expect(wawHtml).toContain("Waw");
  expect(wawHtml).toContain('href="/alphabet/"');

  expect(zayinHtml).toContain("Zayin");
  expect(zayinHtml).toContain('href="/alphabet/"');

  expect(phoHebrewHtml).toContain("Phoenician vs Hebrew");
  expect(phoHebrewHtml).toContain('href="/influence/hebrew/"');
  expect(phoHebrewHtml).toContain('href="/history/origins/"');

  expect(phoLatinHtml).toContain("Phoenician vs Latin");
  expect(phoLatinHtml).toContain('href="/influence/latin/"');
  expect(phoLatinHtml).toContain('href="/influence/greek/"');
});

test("build emits a reference hub and shareable social metadata", async () => {
  const outDir = await buildSite();

  const requiredPages = ["resources/index.html"];

  await Promise.all(
    requiredPages.map((page) => expect(access(join(outDir, page))).resolves.toBeUndefined()),
  );

  const resourcesHtml = await readFile(join(outDir, "resources", "index.html"), "utf8");
  const overviewHtml = await readFile(
    join(outDir, "what-is-phoenician-alphabet", "index.html"),
    "utf8",
  );

  expect(resourcesHtml).toContain("Reference Hub");
  expect(resourcesHtml).toContain('href="/references/"');
  expect(resourcesHtml).toContain('href="/history/timeline/"');
  expect(overviewHtml).toContain('property="og:title"');
  expect(overviewHtml).toContain('property="og:description"');
  expect(overviewHtml).toContain('name="twitter:card"');
});

test("build emits canonical urls, alternates, structured data, and crawl artifacts", async () => {
  const outDir = await buildSite();

  const overviewHtml = await readFile(
    join(outDir, "what-is-phoenician-alphabet", "index.html"),
    "utf8",
  );
  const writingSystemHtml = await readFile(
    join(outDir, "history", "writing-system", "index.html"),
    "utf8",
  );
  const faqHtml = await readFile(join(outDir, "faq", "index.html"), "utf8");
  const homeHtml = await readFile(join(outDir, "index.html"), "utf8");
  const sitemapXml = await readFile(join(outDir, "sitemap.xml"), "utf8");
  const robotsTxt = await readFile(join(outDir, "robots.txt"), "utf8");

  expect(overviewHtml).toContain(
    '<link rel="canonical" href="https://example.com/what-is-phoenician-alphabet/"',
  );
  expect(overviewHtml).toContain('hreflang="en"');
  expect(overviewHtml).toContain('hreflang="zh-CN"');
  expect(writingSystemHtml).not.toContain('hreflang="zh-CN"');
  expect(homeHtml).toContain('"@type":"WebSite"');
  expect(faqHtml).toContain('"@type":"FAQPage"');
  expect(sitemapXml).toContain("<urlset");
  expect(sitemapXml).toContain("https://example.com/zh-cn/what-is-phoenician-alphabet/");
  expect(robotsTxt).toContain("Sitemap: https://example.com/sitemap.xml");
});

test("build includes optional verification and analytics tags when configured", async () => {
  const outDir = await buildSite({
    PUBLIC_GOOGLE_SITE_VERIFICATION: "google-token-123",
    PUBLIC_CF_WEB_ANALYTICS_TOKEN: "cf-token-456",
    PUBLIC_GA_MEASUREMENT_ID: "G-TEST1234",
  });

  const html = await readFile(join(outDir, "index.html"), "utf8");

  expect(html).toContain('name="google-site-verification"');
  expect(html).toContain("google-token-123");
  expect(html).toContain("cf-token-456");
  expect(html).toContain("G-TEST1234");
});
