import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import carRoutes from './routes/carRoutes.js';
import dealRoutes from './routes/dealRoutes.js';
import salesRoutes from './routes/salesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middlewares
app.use(helmet({
  crossOriginResourcePolicy: false
}));

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:4173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl) or allowed origins
    if (!origin || allowedOrigins.includes(origin) || origin.includes('vercel.app')) {
      callback(null, true);
    } else {
      callback(null, true); // Permissive for production deployment flexibility
    }
  },
  credentials: true
}));

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Root Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Khan Japan Motors API is active & running',
    dealership: 'Khan Japan Motors (Sahiwal, Punjab, Pakistan)',
    contact: '+92 304 6638500',
    endpoints: {
      health: '/api/health',
      cars: '/api/cars',
      deals: '/api/deals',
      analytics: '/api/analytics/dashboard'
    },
    timestamp: new Date()
  });
});

// Health / Status Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    dealership: 'Khan Japan Motors',
    location: 'Sahiwal, Punjab, Pakistan',
    contact: '+92 304 6638500',
    timestamp: new Date()
  });
});

// API Routes
app.use('/api/cars', carRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/upload', uploadRoutes);

// Global 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err.stack || err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const server = app.listen(PORT, () => {
  console.log(`[Khan Japan Motors API] Server active on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const nextPort = Number(PORT) + 1;
    console.warn(`[Server Warning] Port ${PORT} is in use. Trying port ${nextPort}...`);
    app.listen(nextPort, () => {
      console.log(`[Khan Japan Motors API] Server active on port ${nextPort}`);
    });
  } else {
    console.error('[Server Listen Error]', err);
  }
});
