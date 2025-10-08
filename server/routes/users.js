import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// GET /user/:id
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Buscar usuário no DynamoDB pelo id
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Retorna os campos importantes
    return res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      userInviteCode: user.userInviteCode,
      usedBy: user.usedBy
    });
  } catch (err) {
    console.error("Error fetching user:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
});

export default router;