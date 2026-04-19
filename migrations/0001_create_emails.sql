CREATE TABLE IF NOT EXISTS emails (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  sender      TEXT NOT NULL,
  recipient   TEXT NOT NULL,
  subject     TEXT,
  body        TEXT,
  received_at TEXT NOT NULL DEFAULT (datetime('now'))
);
