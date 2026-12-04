import { chmod, copyFile, cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, "src/index.mjs");
const distDir = resolve(__dirname, "dist");
const dest = resolve(distDir, "index.mjs");
const registrySrc = resolve(__dirname, "../../apps/web/public/r");
const registryDest = resolve(distDir, "r");

async function build() {
  await mkdir(distDir, { recursive: true });
  await copyFile(src, dest);
  await chmod(dest, 0o755);
  await rm(registryDest, { recursive: true, force: true });
  await cp(registrySrc, registryDest, { recursive: true });
  console.log("✔ Built CLI at packages/cli/dist/index.mjs (with bundled registry)");
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
