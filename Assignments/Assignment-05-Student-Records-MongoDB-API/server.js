require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');
const app = express();
app.use(express.json());
app.use('/students', studentRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB')
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running on port', process.env.PORT || 5000)))
  .catch(err => console.error('MongoDB connection error:', err.message));
