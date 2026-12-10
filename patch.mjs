import fs from "node:fs";
import path from "node:path";

// Insert `text` right after/before an anchor line; fail loudly if the anchor is gone.
function insert(src, anchor, text, where) {
  if (!src.includes(anchor)) {
    throw new Error(`Anchor not found in web/index.js:\n  ${anchor}\nShopify's template changed - update patch.mjs.`);
  }
  return src.replace(anchor, where === "after" ? `${anchor}\n${text}` : `${text}\n${anchor}`);
}

export function patchIndex(appDir) {
  const file = path.join(appDir, "web", "index.js");
  let src = fs.readFileSync(file, "utf8");
  if (src.includes("./middleware/index.js")) return; // already patched

  src = insert(src,
    `import PrivacyWebhookHandlers from "./privacy.js";`,
    `import { globalErrorHandler } from "./middleware/index.js";`,
    "after");

  src = insert(src,
    `app.use(shopify.cspHeaders());`,
    `// Org: central error handler for /api routes\napp.use("/api", globalErrorHandler);\n`,
    "before");

  fs.writeFileSync(file, src);
}
