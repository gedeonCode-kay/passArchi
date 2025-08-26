const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db.sqlite');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS passports (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      birth_date TEXT NOT NULL,
      birth_place TEXT NOT NULL,
      nationality TEXT NOT NULL,
      sex TEXT NOT NULL,
      address TEXT NOT NULL,
      photo TEXT,
      issue_date TEXT NOT NULL
    )
  `);
});

module.exports = db;
