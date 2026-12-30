const express = require('express');
const path = require('path');
const app = express();
const pages = path.join(__dirname, 'public');

app.get('/', (req, res) => res.sendFile(path.join(pages, 'index.html')));
app.get('/about', (req, res) => res.sendFile(path.join(pages, 'about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(pages, 'contact.html')));
app.use((req, res) => res.status(404).send('<h1>404 - Page not found</h1>'));

app.listen(3000, () => console.log('Open http://localhost:3000'));
