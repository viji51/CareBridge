import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import crypto from "crypto";
import nodemailer from "nodemailer";
import User from "../models/User.js";

const router = Router();

const SignupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["patient", "caregiver"])
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

// create transporter helper
function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({ host, port, auth: { user, pass }, secure: port === 465 });
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = SignupSchema.parse(req.body);
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already in use" });
    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(24).toString("hex");
    const user = await User.create({ name, email, passwordHash, role, verificationToken, isVerified: false });

    // send verification email (best-effort)
    const transporter = createTransporter();
    const backend = process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5000}`;
    const verifyUrl = `${backend.replace(/\/$/, "")}/api/auth/verify?token=${verificationToken}`;
    if (transporter) {
      try {
        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: email,
          subject: "CareBridge - Verify your email",
          html: `<p>Hi ${name},</p>
                 <p>Thanks for creating an account. Please verify your email by clicking the link below:</p>
                 <p><a href="${verifyUrl}">Verify Email</a></p>
                 <p>If the link doesn't work copy-paste this URL into your browser:</p>
                 <pre>${verifyUrl}</pre>`
        });
      } catch (e) {
        console.error("Email send failed:", e);
      }
    } else {
      console.warn("No SMTP configured - verification email not sent. Set SMTP_HOST/USER/PASS in .env");
    }

    res.status(200).json({ message: "Signup successful. A verification email was sent (if SMTP configured)." });
  } catch (e) {
    res.status(400).json({ message: e.message || "Invalid input" });
  }
});

router.get("/verify", async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send("<h3>Missing token</h3>");
    const user = await User.findOne({ verificationToken: token });
    if (!user) return res.status(400).send("<h3>Invalid or expired token</h3>");
    user.isVerified = true;
    user.verificationToken = null;
    await user.save();
    // simple friendly HTML response
    const frontend = process.env.CLIENT_ORIGIN || "http://localhost:5173";
    return res.send(`<h2>Email verified</h2><p>Your account is verified. <a href="${frontend}/login">Click here to login</a>.</p>`);
  } catch (e) {
    res.status(500).send("<h3>Server error</h3>");
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = LoginSchema.parse(req.body);
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    if (!user.isVerified) return res.status(403).json({ message: "Email not verified. Please check your email." });
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    res.status(400).json({ message: e.message || "Invalid input" });
  }
});

export default router;
