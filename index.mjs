#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { patchIndex } from "./patch.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv[2];
if (!name) {
  console.error("Usage: create-shopify-app <app-name>");
  process.exit(1);
}

// Remember folders that exist before, so we can spot the new one
const before = new Set(fs.readdirSync("."));

// 1. Shopify's latest Node template
execSync(
  `npm init @shopify/app@latest -- --template=node --name="${name}" --path=.`,
  { stdio: "inherit" }
);

// 2. Find the folder the CLI just created
const created = fs.readdirSync(".").filter(
  (d) => !before.has(d) && fs.existsSync(path.join(d, "shopify.app.toml"))
);
if (created.length !== 1) throw new Error("Could not find the generated app folder");
const appDir = path.resolve(created[0]);

// 3. Copy org files (web/middleware/...)
fs.cpSync(path.join(here, "overlay"), appDir, { recursive: true, force: true });

// 4. Wire the error handler into web/index.js
patchIndex(appDir);

// 5. Install npm packages the org code needs (empty for now)
const orgDeps = [];
if (orgDeps.length) {
  execSync(`npm install ${orgDeps.join(" ")}`, {
    cwd: path.join(appDir, "web"),
    stdio: "inherit",
  });
}

console.log(`\n✔ ${created[0]} created with Shopify's latest template + org middleware`);
