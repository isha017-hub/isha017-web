require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./Student');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) =>
  res.json({ server: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

app.get('/api/students', async (req, res) => {
  // Escape special characters so the search text is treated as plain text
  const q = String(req.query.q || '').trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const filter = q ? { $or: [{ name: new RegExp(q, 'i') }, { rollNo: new RegExp(q, 'i') }] } : {};
  res.json(await Student.find(filter).sort({ createdAt: -1 }));
});

app.post('/api/students', async (req, res) => {
  res.status(201).json(await Student.create(req.body || {}));
});

app.put('/api/students/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body || {}, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
});

app.delete('/api/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
});

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// One place for all errors
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'This roll number already exists' });
  if (err.name === 'ValidationError')
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
  if (err.name === 'CastError') return res.status(400).json({ message: `Invalid ${err.path}` });
  if (err.status === 400) return res.status(400).json({ message: 'Invalid request data' });
  console.error(err);
  res.status(500).json({ message: 'Server error. Please try again.' });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentdb')
  .then(async () => {
    await Student.init(); // builds the unique roll number index
    app.listen(PORT, () => console.log(`MongoDB connected. API on port ${PORT}`));
  })
  .catch((err) => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
