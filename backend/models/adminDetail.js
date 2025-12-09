const mongoose = require("mongoose");

const adminDetailSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type:String, required:true},
  loginTime: { type: Date, default: Date.now },
  ipAddress: { type: String },
});

module.exports = mongoose.model("adminDetail", adminDetailSchema);