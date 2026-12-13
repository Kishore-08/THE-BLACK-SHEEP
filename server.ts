import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { authRouter } from './server/routes/auth.routes.ts';
import { productRouter } from './server/routes/product.routes.ts';
import { searchRouter } from './server/routes/search.routes.ts';
import { cartRouter } from './server/routes/cart.routes.ts';
import { checkoutRouter } from './server/routes/checkout.routes.ts';
import { orderRouter } from './server/routes/order.routes.ts';
import { paymentRouter } from './server/routes/payment.routes.ts';
import { adminRouter } from './server/routes/admin.routes.ts';
import { factoryRouter } from './server/routes/factory.routes.ts';
import { aiRouter } from './server/routes/ai.routes.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Body Parsers with generous limit for brand logo image uploads
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Serve static assets from public directory
app.use('/public', express.static(path.resolve(__dirname, 'public')));
app.use(express.static(path.resolve(__dirname, 'public')));

// CORS setup for local & cloud environments
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'ThreadCraft MedusaJS-compatible Engine',
    version: '1.0.0',
    database: 'PostgreSQL-ready',
    search: 'Meilisearch-ready',
    logistics: 'Shiprocket active',
    payment: 'Razorpay / Stripe active',
  });
});

// Mount Modular API Routes
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/search', searchRouter);
app.use('/api/cart', cartRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/orders', orderRouter);
app.use('/api/payments', paymentRouter);
app.use('/api/admin', adminRouter);
app.use('/api/factory', factoryRouter);
app.use('/api/ai', aiRouter);

// Development / Production static handling
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    // Production: serve built static client
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    // Development: mount Vite middlewares
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ThreadCraft Engine] Server running on http://0.0.0.0:${PORT}`);
    console.log(`[Architecture] Full-stack Node/Express engine initialized with modular routers.`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
