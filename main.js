require('dotenv').config();
const express = require('express');

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());

const products = [
  { id: 1, name: 'Yerba', price: 3000 },
  { id: 2, name: 'Café', price: 4500 },
  { id: 3, name: 'Té', price: 2500 },
];

app.get('/products', (req, res) => {
  res.status(200).json(products);
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  return res.status(200).json(product);
});

app.post('/products', (req, res) => {
  products.push(req.body);
  res.status(201).json(req.body);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en puerto ${port}`);
});
