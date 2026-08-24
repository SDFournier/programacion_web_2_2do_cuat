require('dotenv').config();
const express = require('express');
const productsService = require('./products.service');

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/products', async (req, res, next) => {
  try {
    const products = await productsService.listProducts();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
});

app.get('/products/:id', async (req, res, next) => {
  try {
    const product = await productsService.getProductById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

app.post('/products', async (req, res, next) => {
  try {
    const product = await productsService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  res.status(error.status ?? 500).json({
    message: error.message ?? 'Error interno del servidor',
  });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en puerto ${port}`);
});
