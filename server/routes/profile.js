import express from "express";
import { verifyToken } from "../middleware/jwtAuth.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    delete user.password;
    const usedByCount = Array.isArray(user.usedBy) ? user.usedBy.length : 0;

    res.json({ message: "✅ Profile loaded", user, usedByCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;