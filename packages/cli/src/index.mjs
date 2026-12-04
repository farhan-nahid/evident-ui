#!/usr/bin/env node
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_REGISTRY = "bundled";

async function resolveBundledRegistry() {
  const distRegistry = resolve(__dirname, "r");
  if (await exists(distRegistry)) return distRegistry;
  const monorepoRegistry = resolve(__dirname, "../../../apps/web/public/r");
  if (await exists(monorepoRegistry)) return monorepoRegistry;
  throw new Error("Bundled registry not found. Pass --registry <url|path>.");
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function detectFramework(cwd) {
  if (await exists(resolve(cwd, "pubspec.yaml"))) return "flutter";
  const pkgPath = resolve(cwd, "package.json");
  if (await exists(pkgPath)) {
    const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (deps.next || deps.react) return "react";
    if (deps.vue || deps.nuxt) return "vue";
    if (deps.svelte) return "svelte";
  }
  return "wc";
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const cmd = args[0];
  const positional = [];
  const flags = {};

  for (let i = 1; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = args[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positional.push(a);
    }
  }
  return { cmd, positional, flags };
}

async function fetchText(registryBase, relPath) {
  if (registryBase === "bundled") {
    const bundledDir = await resolveBundledRegistry();
    return readFile(resolve(bundledDir, relPath), "utf8");
  }
  if (!registryBase.startsWith("http://") && !registryBase.startsWith("https://")) {
    return readFile(resolve(registryBase, relPath), "utf8");
  }
  const url = `${registryBase.replace(/\/$/, "")}/${relPath}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url} (${res.status})`);
  }
  return res.text();
}

async function cmdInit(cwd, flags) {
  const framework = flags.framework || (await detectFramework(cwd));
  const registry = flags.registry || DEFAULT_REGISTRY;
  const configPath = resolve(cwd, "evident.config.json");

  const config = {
    framework,
    registry,
    stylesPath:
      framework === "flutter" ? "lib/theme/evident_tokens.dart" : "styles/evident.css",
  };

  await writeFile(configPath, JSON.stringify(config, null, 2), "utf8");

  const sourceStyle =
    framework === "flutter" ? "styles/evident_tokens.dart" : "styles/evident.css";
  const styleContent = await fetchText(registry, sourceStyle);
  const destStyle = resolve(cwd, config.stylesPath);
  await mkdir(dirname(destStyle), { recursive: true });
  await writeFile(destStyle, styleContent, "utf8");

  console.log(`✔ Initialized evident-ui for "${framework}"`);
  console.log(`  Config: ${configPath}`);
  console.log(`  Styles: ${destStyle}`);
}

async function cmdAdd(cwd, positional, flags) {
  const component = positional[0];
  if (!component) {
    console.error("Usage: evident-ui add <component> [--framework <fw>]");
    process.exit(1);
  }

  let config = { framework: await detectFramework(cwd), registry: DEFAULT_REGISTRY };
  const configPath = resolve(cwd, "evident.config.json");
  if (await exists(configPath)) {
    config = { ...config, ...JSON.parse(await readFile(configPath, "utf8")) };
  }

  const framework = flags.framework || config.framework;
  const registry = flags.registry || config.registry;

  const rawJson = await fetchText(registry, `${framework}/${component}.json`);
  const item = JSON.parse(rawJson);

  for (const file of item.files) {
    const dest = resolve(cwd, file.path);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, file.content, "utf8");
    console.log(`✔ Added ${file.path}`);
  }
}

async function cmdList(cwd, flags) {
  let registry = flags.registry || DEFAULT_REGISTRY;
  const configPath = resolve(cwd, "evident.config.json");
  if (!flags.registry && (await exists(configPath))) {
    const config = JSON.parse(await readFile(configPath, "utf8"));
    if (config.registry) registry = config.registry;
  }
  const index = JSON.parse(await fetchText(registry, "index.json"));
  console.log("Available components by framework:");
  for (const [fw, items] of Object.entries(index.frameworks)) {
    console.log(`  ${fw}: ${items.join(", ") || "(none)"}`);
  }
}

async function main() {
  const { cmd, positional, flags } = parseArgs(process.argv);
  const cwd = process.cwd();

  if (cmd === "init") {
    await cmdInit(cwd, flags);
  } else if (cmd === "add") {
    await cmdAdd(cwd, positional, flags);
  } else if (cmd === "list") {
    await cmdList(cwd, flags);
  } else {
    console.log(`evident-ui CLI (Bun & Node compatible)

Commands:
  init [--framework react|vue|svelte|wc|flutter] [--registry <url|path>]
  add <component> [--framework <fw>] [--registry <url|path>]
  list [--registry <url|path>]`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
