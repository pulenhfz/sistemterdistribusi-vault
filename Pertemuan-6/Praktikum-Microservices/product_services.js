import express from 'express';

const app = express();
const PORT = 3003;

app.use(express.json());

// Data dummy products (nama produk harus sama dengan nama item di Order Service)
const products = [
  { id: 1, name: 'Laptop', price: 15000000 },
  { id: 2, name: 'Smartphone', price: 5000000 },
  { id: 3, name: 'Mouse', price: 200000 },
  { id: 4, name: 'Keyboard', price: 300000 },
  { id: 5, name: 'Monitor', price: 2500000 },
  { id: 6, name: 'Headphones', price: 800000 }
];

// Endpoint mendapatkan semua produk
app.get('/products', (req, res) => {
  console.log('[Product Service] Menerima request GET /products');
  res.json({
    status: 'success',
    data: products
  });
});

// Endpoint mendapatkan produk berdasarkan ID
app.get('/products/:id', (req, res) => {
  console.log(`[Product Service] Menerima request GET /products/${req.params.id}`);
  const product = products.find(
    p => p.id === parseInt(req.params.id)
  );

  if (product) {
    res.json({
      status: 'success',
      data: product
    });
  } else {
    res.status(404).json({
      error: 'Produk tidak ditemukan'
    });
  }
});

app.listen(PORT, () => {
  console.log(`[Product Service] Berjalan di http://localhost:${PORT}`);
});