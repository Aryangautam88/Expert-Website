import { randomBytes, createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export function openDatabase(dir = process.env.DATA_DIR || '../.shenron') {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(resolve(dir, 'shenron.sqlite'));
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS recovery (
      user INTEGER PRIMARY KEY REFERENCES users, digest TEXT NOT NULL UNIQUE, expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      digest TEXT PRIMARY KEY, user INTEGER REFERENCES users, expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY, user INTEGER REFERENCES users, broker TEXT NOT NULL,
      account TEXT NOT NULL, region TEXT NOT NULL, status TEXT DEFAULT 'pending',
      created TEXT DEFAULT CURRENT_TIMESTAMP, decided TEXT
    );
    CREATE UNIQUE INDEX IF NOT EXISTS active_review ON reviews(user) WHERE status IN ('pending','approved');
    CREATE UNIQUE INDEX IF NOT EXISTS linked_account ON reviews(broker,account) WHERE status='approved';
    CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY, kind TEXT NOT NULL, user INTEGER REFERENCES users, details TEXT NOT NULL,
      created TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return db;
}

export function decide(db, id, status) {
  const from = status === 'revoked' ? 'approved' : 'pending';
  if (!['approved','declined','revoked'].includes(status)) throw Error('Unknown review decision');
  const result = db.prepare('UPDATE reviews SET status=?, decided=CURRENT_TIMESTAMP WHERE id=? AND status=?')
    .run(status, id, from);
  if (!result.changes) throw Error('Check the review ID and current status.');
}

export const digest = token => createHash('sha256').update(token).digest('hex');

export function issueReset(db,email) {
  const user = db.prepare('SELECT id FROM users WHERE email=?').get(email.toLowerCase());
  if (!user) throw Error('Unknown account.');
  const token = randomBytes(24).toString('base64url');
  db.prepare('INSERT OR REPLACE INTO recovery VALUES(?,?,?)').run(user.id,digest(token),Date.now()+15*60000);
  return token;
}
