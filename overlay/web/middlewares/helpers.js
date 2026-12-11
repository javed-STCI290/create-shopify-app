import sqlite3 from "sqlite3";
import { fileURLToPath } from "url";
import path from "path";

// The SAME session DB the server/OAuth install writes to — anchored to web/
// (this file is web/middlewares/helpers.js), NOT process.cwd(), so the workers
// read the real access token no matter where they're launched from.
const DB_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "database.sqlite");

//GET ACCESS TOKEN FROM SQLITE
const getATFromSQL = async () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_FILE);
    db.all(`SELECT shop, accessToken FROM shopify_sessions`, (err, rows) => {
      if (err) {
        reject(err);
      } else if (rows) {
        resolve(rows);
      } else {
        resolve(null);
      }
    });
    db.close();
  });
};

export { getATFromSQL };
