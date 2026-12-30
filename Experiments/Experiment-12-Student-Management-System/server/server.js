require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./student');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/students', async (req, res) => res.json(await Student.find().sort({ createdAt: -1 })));
app.post('/api/students', async (req, res) => {
  try { res.status(201).json(await Student.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.code === 11000 ? 'Email already exists' : e.message }); }
});
app.put('/api/students/:id', async (req, res) => {
  try {
    const item = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json(item);
  } catch (e) { res.status(400).json({ message: e.message }); }
});
app.delete('/api/students/:id', async (req, res) => {
  const item = await Student.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
});
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentManagement')
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('API running on port 5000')))
  .catch(e => console.error('MongoDB error:', e.message));
