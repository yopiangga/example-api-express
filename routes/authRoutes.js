import express from "express";
import { signIn } from "../services/authServices.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const { token, user } = await signIn(email, password);
    res.status(200).json({ token, user });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.get("/status", (req, res) => {
  res.status(200).json({ message: "Auth service is running" });
});

export default router;
