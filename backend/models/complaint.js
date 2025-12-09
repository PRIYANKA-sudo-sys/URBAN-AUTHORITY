// const mongoose = require('mongoose');

// const ComplaintSchema = new mongoose.Schema({
//     title: { type: String, required: true },
//     description: { type: String, required: true },
//     category: { type: String, required: true },
//     // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'registrations', required: true },
//     createdAt: { type: Date, default: Date.now },
//     status: { type: String, default: 'Pending' } // Adding status field for complaint tracking
// });

// module.exports = mongoose.model('Complaint', ComplaintSchema);


const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    email: { type: String, required: true },            // Adding email field for complaint
    //category: { type: String, required: true },
    // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'registrations', required: true },
    createdAt: { type: Date, default: Date.now },
  
});

module.exports = mongoose.model('Complaint', ComplaintSchema);