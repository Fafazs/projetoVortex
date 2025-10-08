// routes/register.js
import { Router } from "express";
import User from "../models/User.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, password, inviteCode } = req.body;

    const { newUser, inviteOwner } = await User.register({
      name,
      email,
      password,
      inviteUsed: inviteCode,
    });

    // Retornando somente os campos úteis
    res.json({
      message: "✅ User successfully registered!",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        userInviteCode: newUser.userInviteCode,
      },
      inviteOwner: inviteOwner
        ? {
            id: inviteOwner.id,
            name: inviteOwner.name,
            userInviteCode: inviteOwner.userInviteCode,
            usedBy: inviteOwner.usedBy,
          }
        : null,
    });
  } catch (error) {
    console.error("❌ Register error:", error.message);
    res.status(400).json({ message: error.message });
  }
});

export default router;
