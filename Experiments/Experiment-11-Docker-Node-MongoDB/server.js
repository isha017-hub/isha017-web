const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.get('/', (req, res) => res.json({ message: 'Node.js app is running in Docker' }));

const uri = process.env.MONGO_URI || 'mongodb://mongo:27017/dockerWorkshop';
mongoose.connect(uri)
  .then(() => app.listen(5000, () => console.log('App listening on 5000')))
  .catch(err => { console.error(err.message); process.exit(1); });
