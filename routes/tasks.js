const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

// 1. Apni Organization ke saare tasks dekhna (GET)
router.get('/', auth, async (req, res) => {
    try {
        // req.user.orgId humein middleware se mil jayega
        const tasks = await Task.find({ orgId: req.user.orgId });
        res.json(tasks);
    } catch (err) {
        res.status(500).send('Server Error ❌');
    }
});

// 2. Naya task banana (POST)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTask = new Task({
            title,
            description,
            orgId: req.user.orgId, 
            createdBy: req.user.id
        });
        const task = await newTask.save();
        res.json(task);
    } catch (err) {
        res.status(500).send('Server Error ❌');
    }
});

module.exports = router;