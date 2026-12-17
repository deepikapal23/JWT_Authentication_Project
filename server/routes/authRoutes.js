import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

// In-memory user storage, as required by the assignment.
const users = [];

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username?.trim() || !password) {
      return res.status(400).json({ message: "Username and password are required." });
    }
    if (username.trim().length < 3) {
      return res.status(400).json({ message: "Username must contain at least 3 characters." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must contain at least 6 characters." });
    }

    const normalizedUsername = username.trim();
    const existingUser = users.find(
      (user) => user.username.toLowerCase() === normalizedUsername.toLowerCase()
    );

    if (existingUser) {
      return res.status(409).json({ message: "That username is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: String(Date.now()),
      username: normalizedUsername,
      password: hashedPassword
    };
    users.push(newUser);

    return res.status(201).json({ message: "Registration successful. You can now log in." });
  } catch (_error) {
    return res.status(500).json({ message: "Unable to register user." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username?.trim() || !password) {
      return res.status(400).json({ message: "Username and password are required." });
    }

    const user = users.find(
      (item) => item.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Incorrect username or password." });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.json({
      message: "Login successful.",
      token,
      user: { id: user.id, username: user.username }
    });
  } catch (_error) {
    return res.status(500).json({ message: "Unable to log in." });
  }
});

export default router;
