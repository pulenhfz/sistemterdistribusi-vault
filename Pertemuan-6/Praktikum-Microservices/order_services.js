import express from 'express';

const app = express();
const PORT = 3002;

app.use(express.json());

// Data dummy orders
const orders = [
  { id: 101, userId: 1, item: 'Laptop', price: 15000000 },
  { id: 102, userId: 2, item: 'Smartphone', price: 5000000 },
  { id: 103, userId: 1, item: 'Mouse', price: 200000 },
  { id: 104, userId: 3, item: 'Keyboard', price: 300000 },
  { id: 105, userId: 3, item: 'Monitor', price: 2500000 },
  { id: 106, userId: 4, item: 'Headphones', price: 800000 }
];

// Endpoint mendapatkan semua order
app.get('/orders', (req, res) => {
  console.log('[Order Service] Menerima request GET /orders');
  res.json({
    status: 'success',
    data: orders
  });
});

// Endpoint mendapatkan order berdasarkan userId
app.get('/orders/user/:userId', (req, res) => {
  console.log(`[Order Service] Menerima request GET /orders/user/${req.params.userId}`);
  const userOrders = orders.filter(
    o => o.userId === parseInt(req.params.userId)
  );

  res.json({
    status: 'success',
    data: userOrders
  });
});

app.listen(PORT, () => {
  console.log(`[Order Service] Berjalan di http://localhost:${PORT}`);
});