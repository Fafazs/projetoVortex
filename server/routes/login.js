import express from 'express';
import jwt from "jsonwebtoken";
import User from '../models/User.js';
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const SECRET = process.env.JWT_SECRET

router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("🔐 Login attempt:", { email });

    const user = await User.login(email, password);

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "✅ Login Bem-sucedido",
      token,
      user,
    });
  } catch (error) {
    console.error("❌ Login error:", error.message);
    res.status(401).json({ message: error.message });
  }
});

export default router;