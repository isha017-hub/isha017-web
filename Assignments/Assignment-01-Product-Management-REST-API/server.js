const express = require('express');
const app = express();
app.use(express.json());
let products = [
  { id: 1, name: 'Keyboard', category: 'Electronics', price: 1200, quantity: 10 },
  { id: 2, name: 'Notebook', category: 'Stationery', price: 80, quantity: 50 }
];
let nextId = 3;

app.get('/products', (req, res) => res.json(products));
app.get('/products/category/:category', (req, res) => {
  const result = products.filter(p => p.category.toLowerCase() === req.params.category.toLowerCase());
  if (!result.length) return res.status(404).json({ message: 'Category not found' });
  res.json(result);
});
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product ID not found' });
  res.json(product);
});
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;
  if (!name || !category || !Number.isFinite(price) || !Number.isInteger(quantity))
    return res.status(400).json({ message: 'name, category, numeric price and integer quantity are required' });
  const product = { id: nextId++, name, category, price, quantity };
  products.push(product); res.status(201).json(product);
});
app.put('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ message: 'Product ID not found' });
  products[index] = { ...products[index], ...req.body, id: products[index].id };
  res.json(products[index]);
});
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ message: 'Product ID not found' });
  res.json({ message: 'Product deleted', product: products.splice(index, 1)[0] });
});
app.listen(3000, () => console.log('Product API running at http://localhost:3000'));
