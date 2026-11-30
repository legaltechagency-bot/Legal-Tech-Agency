const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const vm = require("node:vm");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const siteConfig = require("../site.config.json");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
let preview;
let base;
const productionDomain = "legal-tech-production.example";

before(async () => {
  const build = spawn(process.execPath, [path.join(root, "scripts", "build.js")], { env: { ...process.env, SITE_URL: `https://${productionDomain}`, GOOGLE_SITE_VERIFICATION: "" }, stdio: "ignore", windowsHide: true });
  const [code] = await once(build, "exit");
  assert.equal(code, 0, "Static build failed");
  preview = spawn(process.execPath, [path.join(root, "scripts", "preview.js")], {
    env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "pipe"], windowsHide: true
  });
  base = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Preview did not start")), 10000);
    preview.stdout.on("data", chunk => {
      const match = String(chunk).match(/http:\/\/localhost:\d+/);
      if (match) { clearTimeout(timer); resolve(match[0]); }
    });
    preview.once("error", error => { clearTimeout(timer); reject(error); });
    preview.once("exit", code => { clearTimeout(timer); reject(new Error(`Preview exited: ${code}`)); });
  });
});

after(async () => {
  if (preview && preview.exitCode === null) {
    const closed = once(preview, "exit");
    preview.kill();
    await closed;
  }
});

test("Publish directory contains only the static website", async () => {
  const files = await fs.readdir(publicDir);
  assert.deepEqual(files.sort(), ["404.html", "_headers", "_redirects", "app.js", "assets", "consultation-terms.html", "contact.js", "cookies.html", "disclaimer.html", "favicon.svg", "index.html", "layanan", "portofolio", "privacy.html", "robots.txt", "sitemap.xml", "styles.css", "terms.html"].sort());
  assert.deepEqual((await fs.readdir(path.join(publicDir, "layanan"))).sort(), ["pendirian-yayasan.html", "website-yayasan.html"]);
  assert.deepEqual(await fs.readdir(path.join(publicDir, "portofolio")), ["wbs-digital-operations.html"]);
  for (const file of (await fs.readdir(publicDir, { recursive: true })).filter(file => /\.(html|js)$/.test(file))) {
    const content = await fs.readFile(path.join(publicDir, file), "utf8");
    assert.doesNotMatch(content, /(?:localStorage|sessionStorage)\s*\.|["']\/api\/|supabase|LegalTech2026|data-admin|data-articles|id="insight"|article\.html|newsletter|<form\b/i, file);
    if (file.endsWith(".js")) new vm.Script(content, { filename: file });
  }
});

test("All page links, anchors, images, and scripts resolve", async () => {
  for (const file of (await fs.readdir(publicDir, { recursive: true })).filter(file => file.endsWith(".html"))) {
    const html = await fs.readFile(path.join(publicDir, file), "utf8");
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size, `Duplicate ID in ${file}`);
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const link = match[1];
      if (link.startsWith("#")) { assert.ok(ids.includes(link.slice(1)), `${file}: ${link}`); continue; }
      if (/^https?:/.test(link)) continue;
      const url = new URL(link, `https://static.test/${file.replaceAll("\\", "/")}`);
      const response = await fetch(base + url.pathname + url.search);
      assert.equal(response.status, 200, `${file}: ${link}`);
      assert.ok((await response.arrayBuffer()).byteLength > 0, link);
    }
  }
  const css = await fs.readFile(path.join(publicDir, "styles.css"), "utf8");
  for (const match of css.matchAll(/url\("([^"]+)"\)/g)) assert.equal((await fetch(`${base}/${match[1]}`)).status, 200);
});

test("Content and WhatsApp links work without JavaScript", async () => {
  const html = await fs.readFile(path.join(publicDir, "index.html"), "utf8");
  assert.match(html, /<h1>Legal Tech Agency<\/h1>/);
  assert.equal((html.match(/class="product-card"/g) || []).length, 8);
  assert.equal((html.match(/<details class="faq-item"/g) || []).length, 10);
  const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*data-whatsapp[^>]*>/g)];
  assert.ok(anchors.length >= 20);
  for (const [, href] of anchors) assert.equal(new URL(href).pathname, "/6285181760072");
  const css = await fs.readFile(path.join(publicDir, "styles.css"), "utf8");
  assert.doesNotMatch(css, /\.reveal\s*\{[^}]*opacity:\s*0/);
});

test("WhatsApp message encoding and service-specific messages", async () => {
  const links = [
    { dataset: {}, closest: () => null },
    { dataset: {}, closest: () => ({ querySelector: () => ({ textContent: "Dashboard Keuangan" }) }) },
    { dataset: { message: "Audit & dokumen + kebutuhan\nUji" }, closest: () => null }
  ];
  const scope = vm.createContext({ document: { querySelectorAll: () => links } });
  vm.runInContext(await fs.readFile(path.join(publicDir, "contact.js"), "utf8"), scope);
  for (const link of links) assert.equal(new URL(link.href).pathname, "/6285181760072");
  assert.match(new URL(links[1].href).searchParams.get("text"), /Dashboard Keuangan/);
  assert.equal(new URL(links[2].href).searchParams.get("text"), links[2].dataset.message);
});

test("SEO canonical, sitemap and robots agree and exclude removed pages", async () => {
  const site = `https://${productionDomain}`;
  const html = await fs.readFile(path.join(publicDir, "index.html"), "utf8");
  assert.ok(html.includes(`<link rel="canonical" href="${site}/">`));
  const sitemap = await fs.readFile(path.join(publicDir, "sitemap.xml"), "utf8");
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), [`${site}/`, `${site}/layanan/website-yayasan`, `${site}/portofolio/wbs-digital-operations`, `${site}/layanan/pendirian-yayasan`]);
  assert.doesNotMatch(sitemap, /admin|article|insight|legaltechagency\.id/);
  assert.ok((await fs.readFile(path.join(publicDir, "robots.txt"), "utf8")).includes(`${site}/sitemap.xml`));
});

test("Policy pages stay accessible and noindex while service pages remain indexable", async () => {
  const homepage = await (await fetch(base)).text();
  assert.doesNotMatch(homepage, /noindex/);
  for (const file of ["privacy.html", "terms.html", "disclaimer.html", "cookies.html", "consultation-terms.html"]) {
    assert.ok(homepage.includes(`href="${file}"`), `Policy footer link remains: ${file}`);
    const response = await fetch(`${base}/${file}`);
    assert.equal(response.status, 200, file);
    const html = await response.text();
    assert.match(html, /name="robots" content="noindex, follow"/, file);
    assert.equal((html.match(/name="robots"/g) || []).length, 1, file);
    assert.match(html, /href="(?:index\.html|\/)"/, `Link back to homepage: ${file}`);
  }
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.match(robots, /^Allow: \/$/m);
  assert.doesNotMatch(robots, /^Disallow:/m, "Crawlers must be able to read policy noindex tags");
});

test("Old admin, API, database and source files are not publicly served", async () => {
  for (const url of ["/admin.html", "/admin.js", "/article.html", "/api/data", "/api/records", "/data/db.json", "/server.js", "/package.json", "/netlify.toml", "/_headers", "/_redirects", "/scripts/build.js", "/missing", "/deep/missing", "/%2e%2e%5cREADME.md"]) {
    const response = await fetch(base + url);
    assert.equal(response.status, 404, url);
    assert.match(await response.text(), /Halaman Tidak Ditemukan/);
  }
  assert.equal((await fetch(base + "/", { method: "POST", body: "test" })).status, 405);
});

test("Preview enforces static-site security headers and serves correct media types", async () => {
  const response = await fetch(base);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy"), /connect-src 'none'/);
  assert.match(response.headers.get("content-security-policy"), /frame-src https:\/\/maps.google.com/);
  assert.match((await fetch(base + "/contact.js")).headers.get("content-type"), /javascript/);
  assert.equal((await fetch(base + "/assets/legal-tech-mark.png")).headers.get("content-type"), "image/png");
  assert.equal((await fetch(base + "/assets/legal-tech-mark.png")).headers.get("cache-control"), "public, max-age=86400");
});

test("Netlify configuration publishes only generated static output", async () => {
  const config = await fs.readFile(path.resolve(root, "..", "netlify.toml"), "utf8");
  assert.match(config, /^\[build\]\s+base = "\."\s+command = "node legal-tech-agency-project\/scripts\/build\.js"\s+publish = "legal-tech-agency-project\/public"/m);
  assert.match(config, /^\[build\.processing\.html\]\s+pretty_urls = false/m);
  assert.doesNotMatch(config, /\[\[redirects\]\]|\[(?:functions|edge_functions)\]/, "No catch-all or backend needed");
  const headers = await fs.readFile(path.join(publicDir, "_headers"), "utf8");
  assert.equal(headers, await fs.readFile(path.join(root, "_headers"), "utf8"));
});

test("Legacy Vercel deployment permanently redirects every path to the official domain", async () => {
  const config = JSON.parse(await fs.readFile(path.resolve(root, "..", "vercel.json"), "utf8"));
  assert.deepEqual(config.redirects, [{
    source: "/",
    destination: "https://legaltechagency.my.id/",
    permanent: true
  }, {
    source: "/:path*",
    destination: "https://legaltechagency.my.id/:path*",
    permanent: true
  }]);
  assert.equal(config.buildCommand, "node legal-tech-agency-project/scripts/build.js");
  assert.equal(config.outputDirectory, "legal-tech-agency-project/public");
  assert.ok(!config.rewrites && !config.routes, "No competing routing rules");
  for (const redirect of config.redirects) assert.equal(new URL(redirect.destination).origin, siteConfig.url);
});

test("Netlify subdomain and www redirect to the official domain without a wildcard loop", async () => {
  const redirects = await fs.readFile(path.join(publicDir, "_redirects"), "utf8");
  assert.equal(redirects, await fs.readFile(path.join(root, "_redirects"), "utf8"));
  assert.deepEqual(redirects.trim().split(/\r?\n/), [
    "https://legaltechagency.netlify.app/* https://legaltechagency.my.id/:splat 301!",
    "https://www.legaltechagency.my.id/* https://legaltechagency.my.id/:splat 301!",
    "/layanan/website-yayasan /layanan/website-yayasan.html 200",
    "/portofolio/wbs-digital-operations /portofolio/wbs-digital-operations.html 200",
    "/layanan/pendirian-yayasan /layanan/pendirian-yayasan.html 200"
  ]);
});

test("Domain overrides, pinned production origin, and invalid origins are handled safely", async () => {
  const runBuild = async site => {
    const child = spawn(process.execPath, [path.join(root, "scripts", "build.js")], {
      env: { ...process.env, SITE_URL: site, CONTEXT: "deploy-preview", URL: "https://unrelated.netlify.app", DEPLOY_PRIME_URL: "https://deploy-preview-1--legaltechagency.netlify.app" }, stdio: "ignore", windowsHide: true
    });
    return (await once(child, "exit"))[0];
  };
  assert.equal(await runBuild("https://custom-domain.example"), 0);
  assert.match(await fs.readFile(path.join(publicDir, "index.html"), "utf8"), /canonical" href="https:\/\/custom-domain\.example\//);
  assert.equal(await runBuild(""), 0);
  const origin = "https://legaltechagency.my.id";
  const sitemap = await fs.readFile(path.join(publicDir, "sitemap.xml"), "utf8");
  assert.equal((sitemap.match(/<loc>/g) || []).length, 4);
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    assert.equal(new URL(url).origin, origin);
    const pathname = new URL(url).pathname;
    const file = pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`;
    const html = await fs.readFile(path.join(publicDir, file), "utf8");
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`));
    assert.doesNotMatch(html, /deploy-preview|\.netlify\.app|\.vercel\.app|\{\{SITE_ORIGIN\}\}/);
  }
  assert.match(await fs.readFile(path.join(publicDir, "robots.txt"), "utf8"), /^Sitemap: https:\/\/legaltechagency\.my\.id\/sitemap\.xml$/m);
  for (const invalid of ["http://insecure.example", "https://user:secret@invalid.example", "https://invalid.example/subpath", "https://invalid.example/?q=test"]) {
    assert.notEqual(await runBuild(invalid), 0);
  }
  assert.equal(await runBuild(`https://${productionDomain}`), 0);
});

test("Search metadata and business microdata match visible business details", async () => {
  const html = await fs.readFile(path.join(publicDir, "index.html"), "utf8");
  assert.match(html, /<title>Legal Tech Agency Tangerang \| Legalitas &amp; Digitalisasi<\/title>/);
  assert.match(html, /property="og:title" content="Legal Tech Agency Tangerang \| Legalitas &amp; Digitalisasi"/);
  assert.match(html, /name="twitter:title" content="Legal Tech Agency Tangerang \| Legalitas &amp; Digitalisasi"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.match(html, /name="robots" content="index, follow, max-image-preview:large"/);
  assert.match(html, /name="twitter:image"/);
  assert.match(html, /itemtype="https:\/\/schema.org\/WebSite"/);
  assert.match(html, /itemtype="https:\/\/schema.org\/LocalBusiness"/);
  assert.match(html, /itemtype="https:\/\/schema.org\/PostalAddress"/);
  assert.match(html, /itemprop="telephone" content="\+6285181760072"/);
  assert.match(html, /itemprop="addressLocality">Kota Tangerang/);
  assert.match(html, /itemprop="postalCode">15141/);
  assert.match(html, /itemprop="addressCountry" content="ID"/);
  assert.match(html, /itemprop="openingHours" content="Mo-Fr 09:00-17:00"/);
  assert.match(html, new RegExp(`itemprop="url" content="https://${productionDomain.replaceAll(".", "\\.")}/"`));
  assert.doesNotMatch(html, /aggregateRating|reviewRating|\{\{SITE_ORIGIN\}\}/);
  if (siteConfig.googleSiteVerification) assert.ok(html.includes(`<meta name="google-site-verification" content="${siteConfig.googleSiteVerification}">`));
  const titles = [];
  for (const file of (await fs.readdir(publicDir)).filter(file => file.endsWith(".html"))) {
    const page = await fs.readFile(path.join(publicDir, file), "utf8");
    titles.push(page.match(/<title>([^<]+)<\/title>/)[1]);
    assert.match(page, file === "index.html" ? /name="robots" content="index, follow/ : /name="robots" content="noindex, follow"/);
  }
  assert.equal(titles.length, new Set(titles).size);
});

test("Search Console verification uses configuration, supports overrides, and rejects malformed tokens", async () => {
  let buildError = "";
  const runBuild = async token => {
    const child = spawn(process.execPath, [path.join(root, "scripts", "build.js")], {
      env: { ...process.env, SITE_URL: `https://${productionDomain}`, GOOGLE_SITE_VERIFICATION: token }, stdio: ["ignore", "ignore", "pipe"], windowsHide: true
    });
    buildError = "";
    child.stderr.on("data", chunk => { buildError += chunk; });
    return (await once(child, "exit"))[0];
  };
  assert.equal(await runBuild("Test_SearchConsole-Token_123"), 0, buildError);
  assert.match(await fs.readFile(path.join(publicDir, "index.html"), "utf8"), /name="google-site-verification" content="Test_SearchConsole-Token_123"/);
  assert.doesNotMatch(await fs.readFile(path.join(publicDir, "privacy.html"), "utf8"), /google-site-verification/);
  assert.notEqual(await runBuild('bad"><script>'), 0);
  assert.equal(await runBuild(""), 0);
  const html = await fs.readFile(path.join(publicDir, "index.html"), "utf8");
  if (siteConfig.googleSiteVerification) {
    assert.ok(html.includes(`<meta name="google-site-verification" content="${siteConfig.googleSiteVerification}">`));
  } else {
    assert.doesNotMatch(html, /google-site-verification/);
  }
  assert.doesNotMatch(html, /Test_SearchConsole-Token_123/);
});

test("Foundation service opens directly with its own SEO, content, and WhatsApp message", async () => {
  const servicePath = "/layanan/website-yayasan";
  const response = await fetch(`${base}${servicePath}?preview=1`, { redirect: "manual" });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("location"), null);
  assert.equal(response.headers.get("x-robots-tag"), null);
  assert.match(response.headers.get("content-type"), /text\/html/);
  const html = await response.text();
  assert.match(html, /<title>Jasa Website Yayasan di Tangerang \| Legal Tech Agency<\/title>/);
  assert.match(html, /<h1>Jasa Pembuatan Website Yayasan di Tangerang<\/h1>/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://${productionDomain}${servicePath}"`));
  assert.match(html, /name="robots" content="index, follow/);
  assert.doesNotMatch(html, /noindex|<form\b|google-site-verification/);
  for (const text of ["Profil yayasan", "Publikasi program", "Formulir sesuai kebutuhan", "Tahapan Pengerjaan", "Perencanaan Biaya", "Serah terima", "Opsi maintenance", "Siapa yang pegang domain dan akses setelah website selesai?", "perlu dikonfirmasi"]) {
    assert.ok(html.includes(text), text);
  }
  const message = "Halo PIC Legal Tech Agency, saya ingin konsultasi pembuatan website yayasan di Tangerang.";
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*data-whatsapp[^>]*data-message="([^"]+)"[^>]*>/g)];
  assert.ok(links.length >= 4);
  for (const [, href, dataMessage] of links) {
    const url = new URL(href);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/6285181760072");
    assert.equal(url.searchParams.get("text"), message);
    assert.equal(dataMessage, message);
  }
  const homepage = await (await fetch(base)).text();
  assert.match(homepage, /href="\/layanan\/website-yayasan">Lihat layanan website yayasan<\/a>/);
  const head = await fetch(`${base}${servicePath}`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal((await fetch(`${base}/layanan/missing-service`)).status, 404);
});

test("WBS case study has a direct route, distinct SEO, sourced content and related service", async () => {
  const casePath = "/portofolio/wbs-digital-operations";
  const response = await fetch(`${base}${casePath}?preview=1`, { redirect: "manual" });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("location"), null);
  assert.equal(response.headers.get("x-robots-tag"), null);
  assert.match(response.headers.get("content-type"), /text\/html/);
  const html = await response.text();
  assert.match(html, /<title>Studi Kasus WBS Digital Operations \| Legal Tech Agency<\/title>/);
  assert.match(html, /name="description" content="Studi kasus WBS Digital Operations System:/);
  assert.match(html, /<h1>WBS Digital Operations System<\/h1>/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://${productionDomain}${casePath}"`));
  assert.ok(html.includes(`property="og:url" content="https://${productionDomain}${casePath}"`));
  assert.ok(html.includes(`property="og:image" content="https://${productionDomain}/assets/legal-tech-operations-illustration.png"`));
  assert.match(html, /property="og:image:alt" content="Mockup konsep WBS/);
  assert.match(html, /name="robots" content="index, follow/);
  assert.doesNotMatch(html, /noindex|google-site-verification|<form\b/);
  for (const content of ["Masalah Awal", "Pekerjaan yang Dilakukan", "Komponen &amp; Status", "Hasil yang Terdokumentasi", "Proyek uji coba", "Ringkasan WBS di beranda LTA", "bukan tangkapan layar sistem aktif", "Pencarian data lebih cepat", "Monitoring lebih jelas", "Dokumentasi lebih tertata"]) {
    assert.ok(html.includes(content), content);
  }
  assert.equal((html.match(/Belum dirinci per komponen\./g) || []).length, 7);
  assert.match(html, /<figcaption>Mockup konsep sistem operasional WBS/);
  assert.doesNotMatch(html, /\b\d+(?:[.,]\d+)?\s*(?:%|persen|pengguna|donatur|jam|menit)\b/i);
  assert.match(html, /href="\/layanan\/website-yayasan">Lihat layanan website yayasan<\/a>/);
  const homepage = await (await fetch(base)).text();
  assert.match(homepage, /href="\/portofolio\/wbs-digital-operations">Baca studi kasus WBS<\/a>/);
  assert.match(html, /href="\/#portofolio"/);
  const head = await fetch(`${base}${casePath}`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal((await fetch(`${base}/portofolio/missing-project`)).status, 404);
});

test("Foundation establishment service has reviewed official sources, safe scope and dedicated consultation", async () => {
  const servicePath = "/layanan/pendirian-yayasan";
  const response = await fetch(`${base}${servicePath}?preview=1`, { redirect: "manual" });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("location"), null);
  assert.equal(response.headers.get("x-robots-tag"), null);
  assert.match(response.headers.get("content-type"), /text\/html/);
  const html = await response.text();
  assert.match(html, /<title>Pendirian Yayasan di Tangerang \| Legal Tech Agency<\/title>/);
  assert.match(html, /<h1>Pendampingan Pendirian Yayasan di Tangerang<\/h1>/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://${productionDomain}${servicePath}"`));
  assert.match(html, /name="description" content="Pendampingan pendirian yayasan di Tangerang:/);
  assert.match(html, /name="robots" content="index, follow/);
  assert.doesNotMatch(html, /noindex|google-site-verification|<form\b/);
  for (const text of ["Ruang Lingkup Pendampingan", "Sebelum Konsultasi", "Alur Konsultasi LTA", "Biaya &amp; Waktu", "Sumber Resmi", "LTA tidak menggantikan kewenangan", "bukan daftar persyaratan hukum final", "LTA tidak menjamin hasil pengesahan", "tarif PNBP terkini"]) {
    assert.ok(html.includes(text), text);
  }
  assert.match(html, /<time datetime="2026-11-29">29 November 2026<\/time>/);
  assert.match(html, /href="https:\/\/portal\.ahu\.go\.id\/page\/faq"/);
  assert.match(html, /href="https:\/\/peraturan\.bpk\.go\.id\/Details\/133128\/permenkumham-no-13-tahun-2019"/);
  assert.match(html, /href="https:\/\/peraturan\.bpk\.go\.id\/Details\/357188\/permenkum-no-14-tahun-2026-tata-cara-pengumuman-perseroan-terbatas-dalam-berita"/);
  assert.match(html, /href="https:\/\/jdih\.kemenkeu\.go\.id\/api\/download\/fulltext\/2001\/16TAHUN2001UU\.htm"/);
  assert.equal((html.match(/<details class="faq-item"/g) || []).length, 5);
  assert.doesNotMatch(html, /\bRp\.?\s*\d|\b\d+\s*(?:hari|minggu)\b/i);
  const message = "Halo PIC Legal Tech Agency, saya ingin konsultasi pendampingan pendirian yayasan di Tangerang.";
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*data-whatsapp[^>]*data-message="([^"]+)"[^>]*>/g)];
  assert.ok(links.length >= 3);
  for (const [, href, dataMessage] of links) {
    const url = new URL(href);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/6285181760072");
    assert.equal(url.searchParams.get("text"), message);
    assert.equal(dataMessage, message);
  }
  const homepage = await (await fetch(base)).text();
  assert.match(homepage, /href="\/layanan\/pendirian-yayasan">Lihat pendampingan pendirian yayasan<\/a>/);
  const head = await fetch(`${base}${servicePath}`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

test("Homepage Organization JSON-LD agrees with visible identity and owner-confirmed profiles", async () => {
  const html = await (await fetch(base)).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const organization = JSON.parse(blocks[0][1]);
  const site = `https://${productionDomain}`;
  assert.equal(organization["@context"], "https://schema.org");
  assert.equal(organization["@type"], "Organization");
  assert.equal(organization["@id"], `${site}/#organization`);
  assert.equal(organization.name, "Legal Tech Agency");
  assert.equal(organization.url, `${site}/`);
  assert.equal(organization.logo, `${site}/assets/legal-tech-mark.png`);
  assert.equal(organization.telephone, "+6285181760072");
  assert.equal(organization.address["@type"], "PostalAddress");
  assert.equal(organization.contactPoint["@type"], "ContactPoint");
  assert.equal(organization.contactPoint.telephone, organization.telephone);
  assert.equal(organization.contactPoint.url, "https://wa.me/6285181760072");
  assert.equal(organization.contactPoint.contactType, "konsultasi layanan");
  assert.deepEqual(organization.sameAs, [
    "https://www.instagram.com/legaltechagency/",
    "https://www.facebook.com/legaltechagency/",
    "https://www.tiktok.com/@legaltechagency"
  ]);
  assert.deepEqual(organization.sameAs, siteConfig.sameAs);
  for (const profile of organization.sameAs) {
    assert.ok(html.includes(`href="${profile}" target="_blank" rel="noopener noreferrer"`));
    assert.equal(new URL(profile).protocol, "https:");
  }
  for (const [key, value] of Object.entries(organization.address)) {
    if (key === "@type") continue;
    assert.ok(html.includes(value), `Address field must be visible or microdata: ${key}`);
  }
  assert.match(html, /<strong>Nama merek<\/strong><span>Legal Tech Agency<\/span>/);
  assert.match(html, /Legal Tech Agency \(LTA\) berbasis di Tangerang dan membantu yayasan serta UMKM/);
  assert.ok(html.includes(`itemid="${organization["@id"]}"`));
  assert.ok(html.includes(`rel="canonical" href="${site}/"`));
  assert.match(html, /AI dan Otomatisasi/);
  assert.match(html, /Konsultasi Transformasi Digital/);
  assert.doesNotMatch(blocks[0][1], /aggregateRating|reviewRating|legalName|foundingDate|linkedin|netlify|vercel/);
  for (const [, attributes, content] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc=/.test(attributes)) {
      assert.match(attributes, /type="application\/ld\+json"/);
      assert.doesNotThrow(() => JSON.parse(content));
    }
  }
  const headers = await fs.readFile(path.join(publicDir, "_headers"), "utf8");
  assert.match(headers, /script-src 'self';/);
  assert.doesNotMatch(headers, /unsafe-inline|unsafe-eval/);
  const logoPath = new URL(organization.logo).pathname;
  assert.equal((await fetch(base + logoPath)).status, 200);
});
