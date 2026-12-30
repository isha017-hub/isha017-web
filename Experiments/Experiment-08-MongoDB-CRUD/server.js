require('dotenv').config();
const mongoose = require('mongoose');

async function main() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB');
  const students = mongoose.connection.collection('students');
  try {
    await students.insertMany([
      { name: 'Aarav', email: 'aarav@example.com', age: 19, course: 'CSE' },
      { name: 'Diya', email: 'diya@example.com', age: 22, course: 'IT' },
      { name: 'Kabir', email: 'kabir@example.com', age: 21, course: 'CSE' },
      { name: 'Anaya', email: 'anaya@example.com', age: 23, course: 'ECE' },
      { name: 'Ishaan', email: 'ishaan@example.com', age: 20, course: 'ME' }
    ]);
  } catch (err) {
    if (err.code !== 11000) console.log('Insert note:', err.message);
  }
  console.log('Students older than 20:', await students.find({ age: { $gt: 20 } }).toArray());
  await students.updateOne({ email: 'aarav@example.com' }, { $set: { age: 20 } });
  console.log('Updated Aarav age using $set');
  await students.deleteOne({ email: 'ishaan@example.com' });
  console.log('Deleted one student');
  await mongoose.disconnect();
}
main().catch(async err => { console.error(err); await mongoose.disconnect(); });
