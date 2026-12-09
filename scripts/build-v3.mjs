import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function toDataUri(filePath, mime) {
  return `data:${mime};base64,${fs.readFileSync(filePath).toString("base64")}`;
}

// 1. Clean & assemble deployable dist/ directory
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

fs.copyFileSync(path.join(rootDir, "index.html"), path.join(distDir, "index.html"));
fs.writeFileSync(path.join(distDir, ".nojekyll"), "");
copyDir(path.join(rootDir, "css"), path.join(distDir, "css"));
copyDir(path.join(rootDir, "js"), path.join(distDir, "js"));
copyDir(path.join(rootDir, "assets"), path.join(distDir, "assets"));

// 2. Build self-contained single-file standalone HTML preview
let html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "css/styles.css"), "utf8");
let dataJs = fs.readFileSync(path.join(rootDir, "js/data.js"), "utf8");
const appJs = fs.readFileSync(path.join(rootDir, "js/app.js"), "utf8");

const imgDir = path.join(rootDir, "assets/images");
for (const file of fs.readdirSync(imgDir)) {
  const ext = path.extname(file).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";
  const uri = toDataUri(path.join(imgDir, file), mime);
  dataJs = dataJs.replaceAll(`./assets/images/${file}`, uri);
  html = html.replaceAll(`./assets/images/${file}`, uri);
}

const cvDir = path.join(rootDir, "assets/cv");
for (const file of fs.readdirSync(cvDir)) {
  if (!file.toLowerCase().endsWith(".pdf")) continue;
  const uri = toDataUri(path.join(cvDir, file), "application/pdf");
  dataJs = dataJs.replaceAll(`./assets/cv/${file}`, uri);
  html = html.replaceAll(`./assets/cv/${file}`, uri);
}

html = html
  .replace('<link rel="stylesheet" href="./css/styles.css" />', `<style>\n${css}\n</style>`)
  .replace('<script src="./js/data.js"></script>', `<script>\n${dataJs}\n</script>`)
  .replace('<script src="./js/app.js"></script>', `<script>\n${appJs}\n</script>`);

const standalonePath = path.join(distDir, "Aiman_Portfolio_V3_Standalone.html");
fs.writeFileSync(standalonePath, html);

console.log("Aiman Portfolio V3 build complete:");
console.log("  Deployable static folder: dist/");
console.log("  Standalone single-file HTML:", Buffer.byteLength(html), "bytes");
