import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("tweet.db");

db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
)`);

db.exec(`
CREATE TABLE IF NOT EXISTS tweet (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  tweet TEXT,
  likes INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id)
)`);

db.exec(`
CREATE TABLE IF NOT EXISTS tweet_likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  tweet_id INTEGER,
  UNIQUE(user_id, tweet_id),
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY(tweet_id) REFERENCES tweet(id) ON DELETE CASCADE
);
`);


export default db;