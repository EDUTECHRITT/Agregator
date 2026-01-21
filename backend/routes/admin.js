const express = require("express");
const auth = require("../middleware/auth");
const adminOnly = require("../middleware/admin");
const User = require("../models/User");

const router = express.Router();

/**
 * Pending approvals (partner/client)
 */
router.get("/pending-approvals", auth, adminOnly, async (req, res) => {
  const users = await User.find({
    role: { $in: ["partner", "client"] },
    isApproved: false,
  }).sort({ createdAt: -1 });

  res.json(
    users.map((u) => ({
      id: u._id,
      fullName: u.fullName,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
    }))
  );
});

/**
 * Approve
 */
router.post("/approve/:id", auth, adminOnly, async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { isApproved: true });
  res.json({ message: "Approved successfully" });
});

/**
 * Reject/Delete
 */
router.post("/reject/:id", auth, adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Rejected and deleted" });
});

module.exports = router;
