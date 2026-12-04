import { chmod, copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, "src/index.mjs");
const distDir = resolve(__dirname, "dist");
const dest = resolve(distDir, "index.mjs");

async function build() {
  await mkdir(distDir, { recursive: true });
  await copyFile(src, dest);
  await chmod(dest, 0o755);
  console.log("✔ Built CLI at packages/cli/dist/index.mjs");
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
