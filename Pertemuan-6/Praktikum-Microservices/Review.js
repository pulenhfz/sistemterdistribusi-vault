import express from 'express';

const app = express();
const PORT = 3007;

app.use(express.json());

// Data dummy review (productId mengacu ke Product Service, userId ke User Service)
// CATATAN: sesuaikan productId dengan id produk di Product Service kelompok
const reviews = [
  { id: 1, productId: 1, userId: 1, rating: 5, comment: 'Performa kencang, cocok untuk coding' },
  { id: 2, productId: 3, userId: 1, rating: 4, comment: 'Nyaman dipakai' },
  { id: 3, productId: 2, userId: 2, rating: 5, comment: 'Kameranya bagus' },
  { id: 4, productId: 1, userId: 3, rating: 4, comment: 'Baterai awet' }
];

// Endpoint mendapatkan semua review
app.get('/reviews', (req, res) => {
  console.log('[Review Service] Menerima request GET /reviews');
  res.json({
    status: 'success',
    data: reviews
  });
});

// Endpoint mendapatkan review berdasarkan productId
app.get('/reviews/product/:productId', (req, res) => {
  console.log(`[Review Service] Menerima request GET /reviews/product/${req.params.productId}`);
  const productReviews = reviews.filter(
    r => r.productId === parseInt(req.params.productId)
  );

  res.json({
    status: 'success',
    data: productReviews
  });
});

// Endpoint mendapatkan review berdasarkan userId
app.get('/reviews/user/:userId', (req, res) => {
  console.log(`[Review Service] Menerima request GET /reviews/user/${req.params.userId}`);
  const userReviews = reviews.filter(
    r => r.userId === parseInt(req.params.userId)
  );

  res.json({
    status: 'success',
    data: userReviews
  });
});

app.listen(PORT, () => {
  console.log(`[Review Service] Berjalan di http://localhost:${PORT}`);
});