const mongoose = require('mongoose');
const Student = require('../models/Student');

exports.createStudent = async (req, res) => {
  try { res.status(201).json(await Student.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.code === 11000 ? 'Email already exists' : e.message }); }
};
exports.getStudents = async (req, res) => {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const age = Number(req.query.minAge);
    if (!Number.isFinite(age)) return res.status(400).json({ message: 'minAge must be a number' });
    filter.age = { $gte: age };
  }
  res.json(await Student.find(filter));
};
exports.getStudent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID' });
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};
exports.updateStudent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID' });
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (e) { res.status(400).json({ message: e.message }); }
};
exports.deleteStudent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID' });
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted', student });
};
