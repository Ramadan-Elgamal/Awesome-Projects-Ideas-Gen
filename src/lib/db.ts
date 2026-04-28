import Database from "better-sqlite3";

// Create or connect to the database
export const db = new Database("sqlite.db");

// Initialize custom tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS idea (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    audience TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    milestones TEXT NOT NULL,
    tags TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES user(id) ON DELETE CASCADE
  );
`);
