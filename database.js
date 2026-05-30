const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'game.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS ranking (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      nome             TEXT    NOT NULL,
      pontuacao        INTEGER NOT NULL DEFAULT 0,
      acertos          INTEGER NOT NULL DEFAULT 0,
      total_perguntas  INTEGER NOT NULL DEFAULT 20,
      data             DATETIME DEFAULT (datetime('now','localtime'))
    )
  `);
  db.run(`CREATE INDEX IF NOT EXISTS idx_pontuacao ON ranking (pontuacao DESC)`);
});

// Promisify helpers para usar com async/await
db.asyncAll = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows))
  );

db.asyncRun = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.run(sql, params, function (err) { err ? reject(err) : resolve(this); })
  );

db.asyncGet = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.get(sql, params, (err, row) => err ? reject(err) : resolve(row))
  );

module.exports = db;
