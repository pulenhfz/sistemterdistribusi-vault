import express from 'express';

const app = express();
const PORT = 3001;

app.use(express.json());

// Data dummy users
const users = [
  { id: 1, name: 'Budi' },
  { id: 2, name: 'Siti' },
  { id: 3, name: 'Asep' },
  { id: 4, name: 'Cecep' }
];

// Endpoint mendapatkan semua pengguna
app.get('/users', (req, res) => {
  console.log('[User Service] Menerima request GET /users');
  res.json({
    status: 'success',
    data: users
  });
});

// Endpoint mendapatkan pengguna berdasarkan ID
app.get('/users/:id', (req, res) => {
  console.log(`[User Service] Menerima request GET /users/${req.params.id}`);
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );

  if (user) {
    res.json({
      status: 'success',
      data: user
    });
  } else {
    res.status(404).json({
      error: 'User tidak ditemukan'
    });
  }
});

app.listen(PORT, () => {
  console.log(`[User Service] Berjalan di http://localhost:${PORT}`);
});