require('dotenv').config();
const express = require('express');
const productsRepository = require('./products.repository');

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/products', async (req, res) => {
  const products = await productsRepository.findAll();
  res.status(200).json(products);
});

app.get('/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  const product = await productsRepository.findById(id);

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  return res.status(200).json(product);
});

app.post('/products', async (req, res) => {
  const product = await productsRepository.create(req.body);
  res.status(201).json(product);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en puerto ${port}`);
});
