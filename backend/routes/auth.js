const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const User = require("../models/User");
const ClientProfile = require("../models/ClientProfile");
const EmailVerification = require("../models/EmailVerification");
const { sendVerificationEmail } = require("../utils/mailer");

const router = express.Router();

/**
 * REGISTER
 */
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, phone, password, role, clientProfile } = req.body;

    if (!fullName || !email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, 10);

    const userRole = role.toLowerCase();

    const needsApproval = userRole === "partner" || userRole === "client";
    const isApproved = !needsApproval;

    const user = await User.create({
      fullName,
      email,
      phone,
      passwordHash,
      role: userRole,
      isVerified: false,
      isApproved,
    });

    // save client profile if role=client
    if (userRole === "client") {
      const {
        companyName,
        industry,
        address,
        website,
        subdomain,
        whiteLabel,
      } = clientProfile || {};

      await ClientProfile.create({
        userId: user._id,
        companyName,
        industry,
        address,
        website,
        subdomain,
        whiteLabel: !!whiteLabel,
      });
    }

    // email verification token
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    await EmailVerification.findOneAndUpdate(
      { userId: user._id },
      { token, expiresAt },
      { upsert: true, new: true }
    );

    const verifyLink = `${process.env.API_URL}/api/auth/verify-email?token=${token}`;
    await sendVerificationEmail(email, verifyLink);

    return res.json({
      message: "Registration successful. Check your email to verify.",
      userId: user._id,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

/**
 * VERIFY EMAIL
 */
router.get("/verify-email", async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send("Missing token");

    const record = await EmailVerification.findOne({ token });
    if (!record) return res.status(400).send("Invalid token");

    if (record.expiresAt < new Date()) return res.status(400).send("Token expired");

    await User.findByIdAndUpdate(record.userId, { isVerified: true });
    await EmailVerification.deleteOne({ userId: record.userId });

    return res.redirect(`${process.env.APP_URL}/login?verified=1`);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
});

/**
 * LOGIN
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    if (!user.isVerified) return res.status(403).json({ message: "Email not verified" });

    if ((user.role === "partner" || user.role === "client") && !user.isApproved) {
      return res.status(403).json({ message: "Awaiting admin approval" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
