const mongoose = require('mongoose');

const text = (label) => ({ type: String, required: [true, `${label} is required`], trim: true });

module.exports = mongoose.model('Student', new mongoose.Schema({
  rollNo: { ...text('Roll number'), unique: true, uppercase: true },
  name: { ...text('Name'), minlength: [2, 'Name needs at least 2 letters'] },
  email: { ...text('Email'), lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'] },
  phone: { ...text('Phone'), match: [/^\d{10}$/, 'Phone must be 10 digits'] },
  course: text('Course'),
  year: { type: Number, required: [true, 'Year is required'], min: [1, 'Year must be 1 to 4'], max: [4, 'Year must be 1 to 4'] },
}, { timestamps: true }));
