import { Router } from "express";
import { body, validationResult } from "express-validator";
import ContactMessage from "../models/ContactMessage.js";

const router = Router();

router.post(
  "/",
  [
    body("fullName").trim().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("message").trim().notEmpty(),
    body("subject").optional().trim(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    const { fullName, email, subject, message } = req.body;
    await ContactMessage.create({ fullName, email, subject: subject || "", message });
    res.status(201).json({ message: "Message received. Our team will respond shortly." });
  }
);

export default router;
