import express from 'express';
import User from '../models/User.js';

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("🔐 Login attempt:", { email });

    const user = await User.login(email, password);

    res.json({
      message: "✅ Login successful!",
      user,
    });
  } catch (error) {
    console.error("❌ Login error:", error.message);
    res.status(401).json({ message: error.message });
  }
});

export default router;