import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const tokensCssPath = resolve(__dirname, "../tokens/dist/tokens.css");
const coreCssPath = resolve(__dirname, "src/core.css");
const distDir = resolve(__dirname, "dist");

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

async function build() {
  const [tokensCss, coreCss] = await Promise.all([
    readFile(tokensCssPath, "utf8"),
    readFile(coreCssPath, "utf8"),
  ]);

  const combined = `${tokensCss}\n${coreCss}`;
  const minified = minifyCss(combined);

  await mkdir(distDir, { recursive: true });
  await writeFile(resolve(distDir, "evident.css"), combined, "utf8");
  await writeFile(resolve(distDir, "evident.min.css"), minified, "utf8");

  const gzSize = gzipSync(Buffer.from(minified, "utf8")).length;
  console.log(
    `✔ Built evident.css (${Buffer.byteLength(minified)} B min / ${gzSize} B gzip)`
  );
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
