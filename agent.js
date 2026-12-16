import { DatabaseSync } from "node:sqlite";
import { ingest } from "./logs.js";
const db = new DatabaseSync("logs.db");
await ingest(db, process.argv[2]);
import { ask } from "./src/application/ask.js";
import { questions } from "./src/infrastructure/queries.js";
import { classify } from "./src/infrastructure/classify.js";
console.table(
  await ask(
    process.argv.slice(3).join(" ") || "levels",
    questions,
    classify,
    (sql) => db.prepare(sql).all(),
  ),
);
