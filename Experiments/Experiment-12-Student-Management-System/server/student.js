const mongoose = require('mongoose');
module.exports = mongoose.model('Student', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  course: { type: String, required: true }
}, { timestamps: true }));
