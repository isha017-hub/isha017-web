require('dotenv').config();
const mongoose = require('mongoose');

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB');
    const db = mongoose.connection.db;
    await db.collection('students').updateOne(
      { email: 'demo@student.com' },
      { $setOnInsert: { name: 'Demo Student', email: 'demo@student.com', age: 21, course: 'CSE' } },
      { upsert: true }
    );
    console.log('Connected to studentDB');
    console.log('Collections:', await db.listCollections().toArray());
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}
main();
