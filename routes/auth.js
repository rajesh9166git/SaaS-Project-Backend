const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register a new user (Signup)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, orgId } = req.body;
        
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        // Create new user
        user = new User({ name, email, password, orgId });
        await user.save();

        res.status(201).json({ msg: 'User registered successfully ✅' });
    } catch (err) {
        res.status(500).send('Server Error ❌');
    }
});
// User Login Route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check karein ki user hai ya nahi
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Ghalat Email ya Password!' });

        // 2. Password check karein (Abhi bina hashing ke)
        if (user.password !== password) {
            return res.status(400).json({ msg: 'Ghalat Email ya Password!' });
        }

 // 3. Login success logic aur Token generation
 const jwt = require('jsonwebtoken'); 
        
 const token = jwt.sign(
     { id: user._id, orgId: user.orgId }, 
     'secretkey123', // Aapki secret key
     { expiresIn: '1h' }
 );

 // 4. Response mein token aur user data bhejye
 res.json({ 
     msg: 'Login safal raha! 🚀',
     token: token, 
     user: { 
         id: user._id, 
         name: user.name, 
         email: user.email, 
         orgId: user.orgId 
     }
 });

} catch (err) {
 console.error(err.message);
 res.status(500).send('Server Error ❌');
}
});

module.exports = router; // Ye file ki aakhiri line honi chahiye