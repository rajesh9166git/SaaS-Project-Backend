const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    status: { 
        type: String, 
        enum: ['pending', 'in-progress', 'completed'], 
        default: 'pending' 
    },
    orgId: { 
        type: String, 
        required: true // Ye ensures karta hai ki task sahi company se juda ho
    },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' // Kis user ne banaya hai uska reference
    }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);