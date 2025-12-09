// const mongoose = require("mongoose");

// const licenseSchema = new mongoose.Schema({
//     Name: { type: String, required: true },
//     LName: { type: String, required: true },
//     licenseNumber: { type: String, unique: true, required: true },
//     dateOfBirth: { type: Date, required: true },
//     nationality: { type: String, required: true },
//     address: { type: String, required: true },
//     duration: { type: String, required: true }, // Add duration
//     email: { type: String, required: true },
//     // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Link to user
//     // status: { type: String, default: "Active" }, // License status
//     // expiryDate: { type: Date, required: true }, // Expiry date
// });

// module.exports = mongoose.model("License", licenseSchema);


const mongoose = require("mongoose");

const licenseSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    LName: { type: String, required: true },
    licenseNumber: { type: String, unique: true, required: true },
    dateOfBirth: { type: Date, required: true },
    nationality: { type: String, required: true },
    address: { type: String, required: true },
    duration: { type: String, required: true }, // Add duration
    email: { type: String, required: true },
    category: { type: String, required: true },
    // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Link to user
    status: { type: String, default: "Pending" }, // License status
    renewalRequest: { type: Boolean, default: false }, // New field
    // expiryDate: { type: Date, required: true }, // Expiry date
});

module.exports = mongoose.model("License", licenseSchema);