const mongoose = require("mongoose");

const clientProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },

    companyName: String,
    industry: String,
    address: String,
    website: String,

    subdomain: { type: String, unique: true, sparse: true },
    whiteLabel: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ClientProfile", clientProfileSchema);
