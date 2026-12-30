const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
let books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', year: 1988 },
  { id: 2, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', year: 1999 }
];
let nextId = 3;
app.get('/api/books', (req, res) => res.json(books));
app.post('/api/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) return res.status(400).json({ message: 'All fields are required' });
  const book = { id: nextId++, title, author, year: Number(year) };
  books.push(book); res.status(201).json(book);
});
app.put('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  Object.assign(book, req.body, { id: book.id }); res.json(book);
});
app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ message: 'Book not found' });
  books.splice(index, 1); res.json({ message: 'Book deleted' });
});
app.listen(3000, () => console.log('Library app: http://localhost:3000'));
