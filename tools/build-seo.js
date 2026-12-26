/* Genera producto/<slug>/index.html (una página estática por producto, con SEO y vista previa para compartir)
   y sitemap.xml. Uso:  node tools/build-seo.js   (requiere playwright).
   Volver a ejecutar si cambias el catálogo (las páginas de productos eliminados hay que borrarlas a mano). */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), SITE = "https://heiderserna01-sketch.github.io/extraordinary/";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route(/fonts\./, (r) => r.abort());
  await p.goto("file://" + ROOT + "/index.html", { waitUntil: "domcontentloaded" });
  const items = await p.evaluate(() => PRODUCTS.filter((x) => x.id <= STATIC_MAX).map((x) => ({ ...x, slug: slug(x) })));
  await b.close();
  for (const x of items) {
    const url = SITE + "producto/" + x.slug + "/", img = SITE + x.img, hash = "../../#/producto/" + x.id;
    const title = `${x.name} — Camiseta ${x.color} ${x.gender === "mujer" ? "de mujer" : "oversize"} | EXTRAORDINARY`;
    const desc = `${x.desc} Envíos en el Valle de Aburrá. Precio: $${x.price.toLocaleString("es-CO")} COP.`.slice(0, 300);
    const ld = [
      { "@context": "https://schema.org", "@type": "Product", name: x.name, description: x.desc, color: x.color, category: x.cat, image: img, url, brand: { "@type": "Brand", name: "EXTRAORDINARY" }, offers: { "@type": "Offer", priceCurrency: "COP", price: x.price, url } },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: x.gender === "mujer" ? "Mujer" : "Hombre", item: SITE + "#tienda" },
        { "@type": "ListItem", position: 3, name: x.name, item: url }] },
    ];
    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="../../favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="32x32" href="../../img/favicon-32.png"><link rel="icon" type="image/png" sizes="192x192" href="../../img/icon-192.png"><link rel="apple-touch-icon" href="../../img/apple-touch-icon.png"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="product"><meta property="og:site_name" content="EXTRAORDINARY"><meta property="og:locale" content="es_CO"><meta property="og:title" content="${esc(x.name)} — EXTRAORDINARY"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${img}">
<meta property="product:price:amount" content="${x.price}"><meta property="product:price:currency" content="COP"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#fff;color:#111}main{max-width:560px;margin:0 auto;padding:24px;text-align:center}img{width:100%;height:auto;border-radius:8px;background:#eee}a.b{display:inline-block;margin-top:18px;background:#111;color:#fff;padding:16px 30px;border-radius:99px;font-weight:700;text-decoration:none;text-transform:uppercase}</style>
<script>location.replace(${JSON.stringify(hash)})</script></head>
<body><main><p><a href="../../">← EXTRAORDINARY</a></p><h1>${esc(x.name)}</h1><img src="../../${esc(x.img.replace(/\.jpg$/, ".webp"))}" alt="${esc(x.name)} — camiseta ${esc(x.color)} EXTRAORDINARY" width="640" height="800">
<p>${esc(x.cat)} · ${esc(x.color)}</p><p>${esc(x.desc)}</p><p><b>$${x.price.toLocaleString("es-CO")} COP</b></p><a class="b" href="${hash}">Ver y comprar</a></main></body></html>`;
    const dir = path.join(ROOT, "producto", x.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
  const today = new Date().toISOString().slice(0, 10);
  const urls = [{ loc: SITE, pr: "1.0" }, ...items.map((x) => ({ loc: SITE + "producto/" + x.slug + "/", pr: "0.7" }))];
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.pr}</priority></url>`).join("\n")}\n</urlset>\n`);
  console.log(items.length + " páginas + sitemap");
})();
