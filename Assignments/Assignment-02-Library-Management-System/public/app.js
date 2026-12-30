const form = document.getElementById('bookForm');
const booksBox = document.getElementById('books');
const message = document.getElementById('message');
let editingId = null;
async function loadBooks() {
  const response = await fetch('/api/books');
  const books = await response.json();
  document.getElementById('count').textContent = `${books.length} books`;
  booksBox.innerHTML = '';
  books.forEach(book => {
    const card = document.createElement('article');
    card.className = 'book';
    const info = document.createElement('div');
    const title = document.createElement('strong'); title.textContent = book.title;
    const detail = document.createElement('p'); detail.textContent = `${book.author} · ${book.year}`;
    info.append(title, detail);
    const actions = document.createElement('div');
    const edit = document.createElement('button'); edit.textContent = 'Edit';
    edit.onclick = () => startEdit(book);
    const del = document.createElement('button'); del.textContent = 'Delete'; del.className = 'delete';
    del.onclick = () => deleteBook(book.id);
    actions.append(edit, del); card.append(info, actions); booksBox.append(card);
  });
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = { title: titleInput.value.trim(), author: authorInput.value.trim(), year: yearInput.value };
  const url = editingId ? `/api/books/${editingId}` : '/api/books';
  const response = await fetch(url, { method: editingId ? 'PUT' : 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
  const result = await response.json();
  if (!response.ok) { message.textContent = result.message; return; }
  resetForm(); message.textContent = 'Book saved successfully.'; loadBooks();
});
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const yearInput = document.getElementById('year');
function startEdit(book) {
  editingId = book.id; titleInput.value = book.title; authorInput.value = book.author; yearInput.value = book.year;
  document.getElementById('formTitle').textContent = 'Update book';
  document.getElementById('saveBtn').textContent = 'Update Book';
  document.getElementById('cancelBtn').hidden = false;
}
function resetForm() {
  editingId = null; form.reset();
  document.getElementById('formTitle').textContent = 'Add a book';
  document.getElementById('saveBtn').textContent = 'Add Book';
  document.getElementById('cancelBtn').hidden = true;
}
async function deleteBook(id) {
  if (!confirm('Delete this book?')) return;
  const response = await fetch(`/api/books/${id}`, { method: 'DELETE' });
  const result = await response.json(); message.textContent = result.message; loadBooks();
}
document.getElementById('cancelBtn').onclick = resetForm;
loadBooks();
