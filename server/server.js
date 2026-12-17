import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Create a .env file using .env.example.");
  process.exit(1);
}

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://YOUR-VERCEL-DOMAIN.vercel.app"
  ]
}));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "JWT Authentication API is running." });
});

app.use("/api/auth", authRoutes);

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: `Welcome, ${req.user.username}! You accessed protected data.`,
    user: req.user
  });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
