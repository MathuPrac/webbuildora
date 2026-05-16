import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret_in_production";

// In-memory admin — replace with Admin mongoose model for production
const ADMIN = {
  email: process.env.ADMIN_EMAIL || "admin@webbuildora.com",
  // Generate with: bcrypt.hashSync("yourpassword", 10)
  passwordHash: process.env.ADMIN_PASSWORD_HASH || "$2a$10$placeholder_set_real_hash_in_env",
};

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required." });
    }
    if (email !== ADMIN.email) {
      return res.status(401).json({ success: false, message: "Invalid credentials." });
    }
    const match = await bcrypt.compare(password, ADMIN.passwordHash);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid credentials." });
    }
    const token = jwt.sign({ email, role: "admin" }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ success: true, token });
  } catch (err) {
    res.status(500).json({ success: false, message: "Login failed." });
  }
});

// POST /api/auth/verify — check token validity
router.post("/verify", (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ success: false, valid: false });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ success: true, valid: true, user: decoded });
  } catch {
    res.json({ success: false, valid: false });
  }
});

export default router;
