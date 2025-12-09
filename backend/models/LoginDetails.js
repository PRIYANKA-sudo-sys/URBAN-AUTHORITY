const mongoose = require("mongoose");

const loginDetailSchema = new mongoose.Schema({
  email: { type: String, required: true },
  loginTime: { type: Date, default: Date.now },
  ipAddress: { type: String },
});

module.exports = mongoose.model("LoginDetail", loginDetailSchema);