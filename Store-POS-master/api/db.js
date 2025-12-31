const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(process.env.APPDATA, 'POS', 'server', 'databases');

// Ensure directory exists
if (!fs.existsSync(dbPath)) {
  fs.mkdirSync(dbPath, { recursive: true });
}

const databases = {};

function getDatabase(name) {
  if (!databases[name]) {
    const dbFile = path.join(dbPath, `${name}.db`);
    databases[name] = new Database(dbFile);
    databases[name].pragma('journal_mode = WAL');
  }
  return databases[name];
}

module.exports = { getDatabase };
