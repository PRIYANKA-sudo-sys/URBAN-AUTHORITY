const mongoose = require('mongoose');

// Define the Admin schema
const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/, // Assuming a 10-digit phone number format
  },
//   profilePic: {
//     type: String, // URL or file path for the profile picture
//     default: '', // Can be set to an empty string or a default image path
//   },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields automatically
});

// Create the Admin model
const Admin = mongoose.model('AdminDetail', adminSchema);

module.exports = Admin;
