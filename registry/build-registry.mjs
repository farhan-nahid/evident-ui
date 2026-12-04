import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const outDir = resolve(rootDir, "apps/web/public/r");

const FRAMEWORKS = ["react", "vue", "svelte", "wc", "flutter"];

async function buildRegistry() {
  await mkdir(outDir, { recursive: true });
  const index = {};

  for (const fw of FRAMEWORKS) {
    const fwDir = resolve(__dirname, fw);
    let entries = [];
    try {
      entries = await readdir(fwDir, { withFileTypes: true });
    } catch {
      continue;
    }

    const fwOutDir = resolve(outDir, fw);
    await mkdir(fwOutDir, { recursive: true });
    index[fw] = [];

    for (const entry of entries) {
      if (!entry.isFile()) continue;
      // Skip Flutter pubspec or non-component files if needed
      if (fw === "flutter" && entry.name === "pubspec.yaml") continue;

      const filePath = resolve(fwDir, entry.name);
      const content = await readFile(filePath, "utf8");
      const name = basename(entry.name, extname(entry.name)).toLowerCase();

      const targetDir =
        fw === "flutter" ? "lib/components/ui" : "components/ui";

      const payload = {
        name,
        framework: fw,
        dependencies: [],
        files: [
          {
            path: `${targetDir}/${entry.name}`,
            content,
          },
        ],
      };

      await writeFile(
        resolve(fwOutDir, `${name}.json`),
        JSON.stringify(payload, null, 2),
        "utf8"
      );
      index[fw].push(name);
    }
  }

  // Also publish base CSS & Dart tokens in /r/styles/
  const stylesOutDir = resolve(outDir, "styles");
  await mkdir(stylesOutDir, { recursive: true });

  const [cssContent, dartTokens] = await Promise.all([
    readFile(resolve(rootDir, "packages/core-css/dist/evident.css"), "utf8"),
    readFile(resolve(rootDir, "packages/tokens/dist/evident_tokens.dart"), "utf8"),
  ]);

  await writeFile(resolve(stylesOutDir, "evident.css"), cssContent, "utf8");
  await writeFile(resolve(stylesOutDir, "evident_tokens.dart"), dartTokens, "utf8");

  await writeFile(
    resolve(outDir, "index.json"),
    JSON.stringify({ frameworks: index }, null, 2),
    "utf8"
  );

  console.log("✔ Built static registry in apps/web/public/r/");
}

buildRegistry().catch((err) => {
  console.error(err);
  process.exit(1);
});
