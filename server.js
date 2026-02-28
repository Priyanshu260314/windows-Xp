import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("winxp.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    wallpaper TEXT DEFAULT 'https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png'
  );
  CREATE TABLE IF NOT EXISTS files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    name TEXT,
    content TEXT,
    type TEXT,
    parent_id INTEGER DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Migration for existing DBs
try {
  db.exec("ALTER TABLE users ADD COLUMN wallpaper TEXT DEFAULT 'https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png'");
} catch (e) {}
try {
  db.exec("ALTER TABLE files ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP");
  db.exec("ALTER TABLE files ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP");
} catch (e) {}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' })); // Increase limit for base64 images
  app.use(cookieParser());

  // Auth Middleware
  const auth = (req, res, next) => {
    const userId = req.cookies.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    req.userId = userId;
    next();
  };

  // API Routes
  app.post("/api/auth/register", async (req, res) => {
    const { username, password } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const stmt = db.prepare("INSERT INTO users (username, password) VALUES (?, ?)");
      const result = stmt.run(username, hashedPassword);
      res.cookie("userId", result.lastInsertRowid, { httpOnly: true, sameSite: "none", secure: true });
      res.json({ id: result.lastInsertRowid, username });
    } catch (e) {
      res.status(400).json({ error: "Username already exists" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
    if (user && await bcrypt.compare(password, user.password)) {
      res.cookie("userId", user.id, { httpOnly: true, sameSite: "none", secure: true });
      res.json({ id: user.id, username });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("userId");
    res.json({ success: true });
  });

  app.get("/api/auth/me", (req, res) => {
    const userId = req.cookies.userId;
    if (!userId) return res.status(401).json({ error: "Not logged in" });
    const user = db.prepare("SELECT id, username, wallpaper FROM users WHERE id = ?").get(userId);
    if (user) res.json(user);
    else res.status(401).json({ error: "User not found" });
  });

  app.put("/api/auth/wallpaper", auth, (req, res) => {
    const { wallpaper } = req.body;
    const stmt = db.prepare("UPDATE users SET wallpaper = ? WHERE id = ?");
    stmt.run(wallpaper, req.userId);
    res.json({ success: true });
  });

  // File Routes
  app.get("/api/files", auth, (req, res) => {
    const files = db.prepare("SELECT * FROM files WHERE user_id = ?").all(req.userId);
    res.json(files);
  });

  app.post("/api/files", auth, (req, res) => {
    const { name, content, type, parent_id } = req.body;
    const stmt = db.prepare("INSERT INTO files (user_id, name, content, type, parent_id) VALUES (?, ?, ?, ?, ?)");
    const result = stmt.run(req.userId, name, content || "", type, parent_id);
    res.json({ id: result.lastInsertRowid, name, content, type, parent_id });
  });

  app.put("/api/files/:id", auth, (req, res) => {
    const { name, content, parent_id } = req.body;
    const fileId = parseInt(req.params.id);
    
    try {
      if (name !== undefined) {
        db.prepare("UPDATE files SET name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?").run(name, fileId, req.userId);
      }
      if (content !== undefined) {
        db.prepare("UPDATE files SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?").run(content, fileId, req.userId);
      }
      if (parent_id !== undefined) {
        db.prepare("UPDATE files SET parent_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?").run(parent_id, fileId, req.userId);
      }
      res.json({ success: true });
    } catch (err) {
      console.error("Update error:", err);
      res.status(500).json({ error: "Failed to update file" });
    }
  });

  app.post("/api/files/:id/copy", auth, (req, res) => {
    const file = db.prepare("SELECT * FROM files WHERE id = ? AND user_id = ?").get(req.params.id, req.userId);
    if (!file) return res.status(404).json({ error: "File not found" });
    
    const stmt = db.prepare("INSERT INTO files (user_id, name, content, type, parent_id) VALUES (?, ?, ?, ?, ?)");
    const result = stmt.run(req.userId, `${file.name} (Copy)`, file.content, file.type, file.parent_id);
    res.json({ id: result.lastInsertRowid });
  });

  app.delete("/api/files/:id", auth, (req, res) => {
    const stmt = db.prepare("DELETE FROM files WHERE id = ? AND user_id = ?");
    stmt.run(req.params.id, req.userId);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
