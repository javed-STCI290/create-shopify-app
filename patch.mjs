import fs from "node:fs";
import path from "node:path";

// Insert `text` right after/before an anchor line; fail loudly if the anchor is gone.
function insert(src, anchor, text, where) {
  if (!src.includes(anchor)) {
    throw new Error(
      `Anchor not found in web/index.js:\n  ${anchor}\nShopify's template changed - update patch.mjs.`,
    );
  }
  return src.replace(
    anchor,
    where === "after" ? `${anchor}\n${text}` : `${text}\n${anchor}`,
  );
}

export function patchIndex(appDir) {
  const file = path.join(appDir, "web", "index.js");
  let src = fs.readFileSync(file, "utf8");
  if (src.includes("./middlewares/globalErrorHandler.js")) return; // already patched

  src = insert(
    src,
    `import PrivacyWebhookHandlers from "./privacy.js";`,
    `import globalErrorHandler from "./middlewares/globalErrorHandler.js";\nimport indexRouter from "./routes/indexRouter.js";\nimport { connectDB } from "./config/database.js";\n`,
    "after",
  );

  src = insert(
    src,
    `app.use(express.json());`,
    `app.use("/api/index", indexRouter);`,
    "after",
  );

  src = insert(
    src,
    `app.listen(PORT);`,
    `// Org: central error handler for /api routes\napp.use("/api", globalErrorHandler);\n`,
    "before",
  );

  fs.writeFileSync(file, src);
}
