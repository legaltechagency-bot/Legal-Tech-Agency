const fs = require("node:fs/promises");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "public");
const pages = ["index.html", "404.html", "privacy.html", "terms.html", "disclaimer.html", "cookies.html", "consultation-terms.html", "layanan/website-yayasan.html", "portofolio/wbs-digital-operations.html", "layanan/pendirian-yayasan.html"];
const indexablePages = ["index.html", "layanan/website-yayasan.html", "portofolio/wbs-digital-operations.html", "layanan/pendirian-yayasan.html"];
const pagePath = file => file === "index.html" ? "/" : `/${indexablePages.includes(file) ? file.replace(/\.html$/, "") : file}`;
const files = [...pages, "styles.css", "app.js", "contact.js", "favicon.svg", "_headers", "_redirects"];
const assets = ["legal-tech-mark.png", "legal-tech-hero-command-center.png", "legal-tech-operations-illustration.png"];

async function build() {
  const config = JSON.parse(await fs.readFile(path.join(root, "site.config.json"), "utf8"));
  const origin = process.env.SITE_URL || config.url;
  const site = origin ? new URL(origin) : null;
  if (site && (site.protocol !== "https:" || site.username || site.password || site.pathname !== "/" || site.search || site.hash)) {
    throw new Error("SITE_URL must be an HTTPS site origin");
  }
  const verification = process.env.GOOGLE_SITE_VERIFICATION || config.googleSiteVerification;
  if (verification && (typeof verification !== "string" || !/^[A-Za-z0-9_-]+$/.test(verification))) {
    throw new Error("GOOGLE_SITE_VERIFICATION must contain only the token from Google's HTML tag");
  }
  if (config.sameAs && (!Array.isArray(config.sameAs) || !config.sameAs.every(profile => {
    try {
      const url = new URL(profile);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch { return false; }
  }))) throw new Error("sameAs must contain only confirmed HTTPS profile URLs");
  // Only this generated directory is refreshed; source files stay outside it.
  if (path.dirname(output) !== root || path.basename(output) !== "public") throw new Error("Unsafe output directory");
  await fs.rm(output, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  await fs.mkdir(path.join(output, "assets"), { recursive: true });
  for (const file of files) {
    let content = await fs.readFile(path.join(root, file));
    if (file.endsWith(".html")) {
      let html = content.toString("utf8");
      html = site ? html.replaceAll("{{SITE_ORIGIN}}", site.origin) : html.replace(/^.*<meta[^>]*\{\{SITE_ORIGIN\}\}[^>]*>.*\n/gm, "");
      const robots = indexablePages.includes(file) ? "index, follow, max-image-preview:large" : "noindex, follow";
      html = html.replace("</head>", `    <meta name="robots" content="${robots}">\n${file === "index.html" && verification ? `    <meta name="google-site-verification" content="${verification}">\n` : ""}  </head>`);
      if (site && file === "index.html") {
        const organization = {
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${site.origin}/#organization`,
          name: "Legal Tech Agency",
          url: `${site.origin}/`,
          logo: `${site.origin}/assets/legal-tech-mark.png`,
          telephone: "+6285181760072",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jl. Irigasi Sipon RT. 03/03 No. 107, RT.003/RW.003, Poris Plawad Utara, Kec. Cipondoh",
            addressLocality: "Kota Tangerang",
            addressRegion: "Banten",
            postalCode: "15141",
            addressCountry: "ID"
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+6285181760072",
            contactType: "konsultasi layanan",
            url: "https://wa.me/6285181760072"
          },
          ...(config.sameAs?.length ? { sameAs: config.sameAs } : {})
        };
        const json = JSON.stringify(organization, null, 2).replaceAll("<", "\\u003c");
        html = html.replace("</head>", `    <script type="application/ld+json">${json}</script>\n  </head>`);
      }
      content = Buffer.from(html);
    }
    if (site && file.endsWith(".html") && file !== "404.html") {
      const url = `${site.origin}${pagePath(file)}`;
      const isWbs = file === "portofolio/wbs-digital-operations.html";
      const shareImage = isWbs ? "legal-tech-operations-illustration.png" : "legal-tech-hero-command-center.png";
      const imageAlt = isWbs ? "Mockup konsep WBS Digital Operations System, bukan tangkapan layar sistem aktif" : "Legal Tech Agency - legalitas dan transformasi digital";
      const meta = `    <link rel="canonical" href="${url}">\n    <meta property="og:url" content="${url}">\n    <meta property="og:image" content="${site.origin}/assets/${shareImage}">\n    <meta property="og:image:alt" content="${imageAlt}">\n    <meta name="twitter:card" content="summary_large_image">\n    <meta name="twitter:image" content="${site.origin}/assets/${shareImage}">\n`;
      content = Buffer.from(content.toString("utf8").replace("</head>", meta + "  </head>"));
    }
    await fs.mkdir(path.dirname(path.join(output, file)), { recursive: true });
    await fs.writeFile(path.join(output, file), content);
  }
  for (const asset of assets) await fs.copyFile(path.join(root, "assets", asset), path.join(output, "assets", asset));
  if (site) {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexablePages.map(p => `  <url><loc>${site.origin}${pagePath(p)}</loc></url>`).join("\n")}\n</urlset>\n`;
    await fs.writeFile(path.join(output, "sitemap.xml"), sitemap);
  }
  await fs.writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site.origin}/sitemap.xml\n` : ""}`);
  console.log(`Static website ready in ${output}${site ? ` for ${site.origin}` : " (no public domain configured)"}`);
}
build().catch(error => { console.error(error.message); process.exitCode = 1; });
