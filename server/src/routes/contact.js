import { Router } from "express";
import Contact from "../models/Contact.js";
import { contactLimiter } from "../middleware/rateLimiter.js";

// Optional: Nodemailer notification (configure via .env)
// import nodemailer from "nodemailer";

const router = Router();

// POST /api/contact — save to DB, rate limited 5/hr per IP
router.post("/", contactLimiter, async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      ip: req.ip,
    });

    // ── Email notification stub ─────────────────────────────────────────────
    // Uncomment and configure when Nodemailer/Resend credentials are ready:
    //
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: Number(process.env.SMTP_PORT) || 587,
    //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // });
    // await transporter.sendMail({
    //   from: `"WebBuildora" <${process.env.SMTP_FROM}>`,
    //   to: process.env.NOTIFY_EMAIL,
    //   subject: `New enquiry from ${name}`,
    //   html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
    // });

    res.status(201).json({
      success: true,
      message: "Message received — we'll be in touch within 24 hours.",
      id: contact._id,
    });
  } catch (err) {
    console.error("Contact error:", err);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
});

export default router;
