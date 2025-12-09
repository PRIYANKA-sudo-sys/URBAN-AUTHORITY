const mongoose = require('mongoose');

const PermissionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    email: { type: String, required: true },            
    //category: { type: String, required: true },
    // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'registrations', required: true },
    createdAt: { type: Date, default: Date.now },
    
});

module.exports = mongoose.model('Permission', PermissionSchema);