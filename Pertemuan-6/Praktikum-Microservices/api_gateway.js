import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// ============================================================
// ALAMAT SEMUA LAYANAN (8 SERVICES)
// ============================================================
const USER_SERVICE_URL = 'http://localhost:3001';
const ORDER_SERVICE_URL = 'http://localhost:3002';
const PRODUCT_SERVICE_URL = 'http://localhost:3003';
const VOUCHER_SERVICE_URL = 'http://192.168.0.101:3004';        // Rafly
const NOTIFICATION_SERVICE_URL = 'http://192.168.0.113:3005';   // Ma'ruf
const SHIPPING_SERVICE_URL = 'http://192.168.0.100:3006';       // Ahmad (spasi sudah dihapus)
const REVIEW_SERVICE_URL = 'http://192.168.0.118:3007';         // Ibnu
const PAYMENT_SERVICE_URL = 'http://192.168.0.102:3008';        // Aufi (pastikan IP Aufi benar)

// Helper fetch dengan timeout & fallback agar 1 service mati tidak mematikan semua
async function safeFetch(url, timeoutMs = 3000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (!res.ok) {
            return { ok: false, error: `HTTP ${res.status}`, data: [] };
        }
        const json = await res.json();
        return { ok: true, data: json.data ?? json };
    } catch (err) {
        clearTimeout(timer);
        return { ok: false, error: 'Service offline / tidak terjangkau', data: [] };
    }
}

// ============================================================
// USER (Localhost 3001)
// ============================================================
app.get('/api/users', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke User Service (/users)');
        const response = await fetch(`${USER_SERVICE_URL}/users`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'User Service tidak tersedia' });
    }
});

// ============================================================
// ORDER (Localhost 3002)
// ============================================================
app.get('/api/orders', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Order Service (/orders)');
        const response = await fetch(`${ORDER_SERVICE_URL}/orders`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Order Service tidak tersedia' });
    }
});

// ============================================================
// PRODUCT (Localhost 3003)
// ============================================================
app.get('/api/products', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Product Service (/products)');
        const response = await fetch(`${PRODUCT_SERVICE_URL}/products`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Product Service tidak tersedia' });
    }
});

// ============================================================
// VOUCHER - Rafly (3004)
// ============================================================
app.get('/api/vouchers', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Voucher Service (/vouchers)');
        const response = await fetch(`${VOUCHER_SERVICE_URL}/vouchers`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Voucher Service tidak tersedia' });
    }
});

app.get('/api/users/:id/vouchers', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Voucher Service untuk user ${req.params.id}`);
        const response = await fetch(`${VOUCHER_SERVICE_URL}/vouchers/user/${req.params.id}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Voucher Service tidak tersedia' });
    }
});

// ============================================================
// NOTIFICATION - Ma'ruf (3005)
// ============================================================
app.get('/api/notifications', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Notification Service (/notifications)');
        const response = await fetch(`${NOTIFICATION_SERVICE_URL}/notifications`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Notification Service tidak tersedia' });
    }
});

app.get('/api/users/:id/notifications', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Notification Service untuk user ${req.params.id}`);
        const response = await fetch(`${NOTIFICATION_SERVICE_URL}/notifications/user/${req.params.id}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Notification Service tidak tersedia' });
    }
});

// ============================================================
// SHIPPING - Ahmad (3006)
// ============================================================
app.get('/api/orders/:orderId/shipping', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Shipping Service untuk order ${req.params.orderId}`);
        const response = await fetch(`${SHIPPING_SERVICE_URL}/shipping/order/${req.params.orderId}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Shipping Service tidak tersedia' });
    }
});

// ============================================================
// REVIEW - Ibnu (3007)
// ============================================================
app.get('/api/reviews', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Review Service (/reviews)');
        const response = await fetch(`${REVIEW_SERVICE_URL}/reviews`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Review Service tidak tersedia' });
    }
});

app.get('/api/products/:id/reviews', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Review Service untuk produk ${req.params.id}`);
        const response = await fetch(`${REVIEW_SERVICE_URL}/reviews/product/${req.params.id}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Review Service tidak tersedia' });
    }
});

// ============================================================
// PAYMENT - Aufi (3008)
// ============================================================
app.get('/api/payments', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request ke Payment Service (/payments)');
        const response = await fetch(`${PAYMENT_SERVICE_URL}/payments`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Payment Service tidak tersedia' });
    }
});

app.get('/api/users/:id/payments', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Payment Service untuk user ${req.params.id}`);
        const response = await fetch(`${PAYMENT_SERVICE_URL}/payments/user/${req.params.id}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Payment Service tidak tersedia' });
    }
});

app.get('/api/orders/:orderId/payment', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request ke Payment Service untuk order ${req.params.orderId}`);
        const response = await fetch(`${PAYMENT_SERVICE_URL}/payments/order/${req.params.orderId}`);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Payment Service tidak tersedia' });
    }
});

app.post('/api/payments', async (req, res) => {
    try {
        console.log('[API Gateway] Meneruskan request POST ke Payment Service (/payments)');
        const response = await fetch(`${PAYMENT_SERVICE_URL}/payments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Payment Service tidak tersedia' });
    }
});

app.patch('/api/payments/:id/pay', async (req, res) => {
    try {
        console.log(`[API Gateway] Meneruskan request PATCH ke Payment Service untuk payment ${req.params.id}`);
        const response = await fetch(`${PAYMENT_SERVICE_URL}/payments/${req.params.id}/pay`, {
            method: 'PATCH'
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Payment Service tidak tersedia' });
    }
});

// ============================================================
// 1. CEK SELURUH DATA DARI SEMUA SERVICE SEKALIGUS
// ============================================================
app.get('/api/all', async (req, res) => {
    console.log('[API Gateway] Mengecek seluruh data dari semua microservices...');
    const [
        users,
        orders,
        products,
        vouchers,
        notifications,
        reviews,
        payments,
        shippingSample
    ] = await Promise.all([
        safeFetch(`${USER_SERVICE_URL}/users`),
        safeFetch(`${ORDER_SERVICE_URL}/orders`),
        safeFetch(`${PRODUCT_SERVICE_URL}/products`),
        safeFetch(`${VOUCHER_SERVICE_URL}/vouchers`),
        safeFetch(`${NOTIFICATION_SERVICE_URL}/notifications`),
        safeFetch(`${REVIEW_SERVICE_URL}/reviews`),
        safeFetch(`${PAYMENT_SERVICE_URL}/payments`),
        safeFetch(`${SHIPPING_SERVICE_URL}/shipping/order/101`)
    ]);

    res.json({
        status: 'success',
        services: {
            users: users.ok ? users.data : { error: users.error },
            orders: orders.ok ? orders.data : { error: orders.error },
            products: products.ok ? products.data : { error: products.error },
            vouchers_rafly: vouchers.ok ? vouchers.data : { error: vouchers.error },
            notifications_maruf: notifications.ok ? notifications.data : { error: notifications.error },
            shipping_ahmad_order101: shippingSample.ok ? shippingSample.data : { error: shippingSample.error },
            reviews_ibnu: reviews.ok ? reviews.data : { error: reviews.error },
            payments_aufi: payments.ok ? payments.data : { error: payments.error }
        }
    });
});

// ============================================================
// 2. AGREGASI LENGKAP SATU USER DARI 8 SERVICES
// ============================================================
app.get('/api/users/:id/details', async (req, res) => {
    const userId = req.params.id;
    console.log(`[API Gateway] Agregasi penuh 8 services untuk user ${userId}`);

    // Ambil data utama user dulu
    const userRes = await safeFetch(`${USER_SERVICE_URL}/users/${userId}`);
    if (!userRes.ok) {
        return res.status(404).json({ error: 'User tidak ditemukan di User Service' });
    }

    // Ambil data dari layanan lain secara paralel dengan aman
    const [orderRes, productRes, voucherRes, notifRes, paymentRes] = await Promise.all([
        safeFetch(`${ORDER_SERVICE_URL}/orders/user/${userId}`),
        safeFetch(`${PRODUCT_SERVICE_URL}/products`),
        safeFetch(`${VOUCHER_SERVICE_URL}/vouchers/user/${userId}`),
        safeFetch(`${NOTIFICATION_SERVICE_URL}/notifications/user/${userId}`),
        safeFetch(`${PAYMENT_SERVICE_URL}/payments/user/${userId}`)
    ]);

    const userOrders = Array.isArray(orderRes.data) ? orderRes.data : [];
    const allProducts = Array.isArray(productRes.data) ? productRes.data : [];
    const userProducts = allProducts.filter(product =>
        userOrders.some(order => order.item === product.name)
    );

    // Ambil status shipping berdasarkan orderId milik user & review berdasarkan productId
    const [shippings, reviews] = await Promise.all([
        Promise.all(userOrders.map(o => safeFetch(`${SHIPPING_SERVICE_URL}/shipping/order/${o.id}`))),
        Promise.all(userProducts.map(p => safeFetch(`${REVIEW_SERVICE_URL}/reviews/product/${p.id}`)))
    ]);

    res.json({
        status: 'success',
        data: {
            user: userRes.data,
            orders: userOrders,
            products: userProducts,
            vouchers: voucherRes.ok ? voucherRes.data : { info: voucherRes.error },
            notifications: notifRes.ok ? notifRes.data : { info: notifRes.error },
            payments: paymentRes.ok ? paymentRes.data : { info: paymentRes.error },
            shippings: shippings.map((s, idx) => ({
                orderId: userOrders[idx]?.id,
                detail: s.ok ? s.data : { info: s.error }
            })),
            reviews: reviews.map((r, idx) => ({
                product: userProducts[idx]?.name,
                detail: r.ok ? r.data : { info: r.error }
            }))
        }
    });
});

app.listen(PORT, () => {
    console.log(`[API Gateway] Berjalan di http://localhost:${PORT}`);
    console.log('API Gateway siap menerima request untuk seluruh 8 microservices.');
});