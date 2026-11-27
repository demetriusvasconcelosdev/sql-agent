import { DatabaseSync } from "node:sqlite";
import { ingest } from "./logs.js";
const db = new DatabaseSync("logs.db");
await ingest(db, process.argv[2]);
const questions = {
  levels: "select level,count(*) as count from logs group by level",
  total: "select count(*) as count from logs",
  errors:
    "select * from logs where lower(level)='error' order by time desc limit 20",
};
let key = process.argv.slice(3).join(" ") || "levels";
if (!Object.hasOwn(questions, key)) {
  const res = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    body: JSON.stringify({
      model: process.env.MODEL || "llama3.2",
      stream: false,
      prompt:
        "Choose one word only: levels, total, errors. Which query answers this question? " +
        key,
    }),
  });
  key = (await res.json()).response.trim().toLowerCase();
}
if (!Object.hasOwn(questions, key)) throw Error("Unsupported question");
console.table(db.prepare(questions[key]).all());
