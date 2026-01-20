const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json()); // JSON data read karne ke liye
app.use(cors()); // Frontend se connection allow karne ke liye
// Routes
app.use('/api/auth', require('./routes/auth'));
// Tasks ke liye route connect karein
app.use('/api/tasks', require('./routes/tasks'));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => {
    console.log("❌ Connection Error:");
    console.error(err.message);
  });

// Ek sample route check karne ke liye
app.get('/', (req, res) => {
  res.send("SaaS Task Management API is running...");
});

// Port setting
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});