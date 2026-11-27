import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const serverEntry = path.resolve("dist-server/entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync("dist/index.html", "utf8");
const routes = [
  "/", "/about", "/services", "/services/recurring-cleaning",
  "/services/deep-cleaning", "/services/move-in-move-out-cleaning",
  "/services/commercial-cleaning", "/reviews", "/faq", "/get-a-quote",
  "/contact", "/privacy", "/accessibility", "/areas", "/areas/westlake-oh", "/areas/avon-oh",
  "/areas/cleveland-oh", "/areas/aurora-oh", "/areas/akron-oh",
  "/areas/barberton-oh", "/dev/seo-audit"
];
for (const route of routes) {
  const { html, seo, schema } = render(route);
  const canonical = `https://www.example.com${route}`;
  const robots = ["/dev/seo-audit", "/privacy", "/accessibility"].includes(route) ? "noindex,nofollow" : "index,follow";
  const head = `
    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:type" content="website" />
    <script id="page-schema" type="application/ld+json">${schema}</script>`;
  const output = template.replace(/<title>.*?<\/title>/s, "").replace("</head>", `${head}\n</head>`).replace("<!--app-html-->", html);
  const dir = route === "/" ? "dist" : path.join("dist", route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), output);
  console.log(`Prerendered ${route}`);
}
function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
