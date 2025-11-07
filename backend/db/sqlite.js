import sqlite3 from "sqlite3";
import { open } from "sqlite";

let db;

async function init() {
  db = await open({
    filename: "./db/jobhunt.db",
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      title TEXT,
      company TEXT,
      website TEXT,
      about TEXT,
      generated_email TEXT,
      status TEXT DEFAULT 'pending'
    );
  `);

  console.log("📦 SQLite initialized successfully");
}

async function insertContacts(contacts) {
  const stmt = await db.prepare(
    "INSERT INTO contacts (name, email, title, company) VALUES (?, ?, ?, ?)"
  );
  for (const c of contacts) {
    await stmt.run(c.name, c.email, c.title, c.company);
  }
  await stmt.finalize();
}

async function getPendingContacts() {
  return await db.all("SELECT * FROM contacts WHERE status = 'pending'");
}

async function updateContact(id, website, about, emailText) {
  return await db.run(
    "UPDATE contacts SET website = ?, about = ?, generated_email = ?, status = 'done' WHERE id = ?",
    [website, about, emailText, id]
  );
}

await init();

export default { insertContacts, getPendingContacts, updateContact };
