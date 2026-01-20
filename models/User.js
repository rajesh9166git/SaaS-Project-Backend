const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    role: { 
        type: String, 
        enum: ['admin', 'manager', 'user'], 
        default: 'user' 
    },
    orgId: { 
        type: String, // Ye SaaS ke liye hai, taaki users apni company se jude rahein
        required: true 
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);