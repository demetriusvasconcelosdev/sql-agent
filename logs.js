import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
export async function ingest(db, path) {
  db.exec(
    "create table if not exists logs(time text, level text, message text)",
  );
  const insert = db.prepare("insert into logs values(?,?,?)");
  db.exec("begin;delete from logs");
  try {
    for await (const line of createInterface({
      input: createReadStream(path),
    })) {
      if (!line.trim()) continue;
      const entry = JSON.parse(line);
      insert.run(
        entry.time || entry.timestamp || "",
        entry.level || "info",
        entry.message || "",
      );
    }
    db.exec("commit");
  } catch (e) {
    db.exec("rollback");
    throw e;
  }
}
