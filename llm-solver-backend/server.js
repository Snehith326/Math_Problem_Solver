// server.js - FINAL CLEAN VERSION
const express = require('express');
const cors = require('cors');
const routes = require('./routes');  // Import all routes

const app = express();
const PORT = process.env.PORT || 5000;  // Changed to 5000 to match frontend

// ============================================
// MIDDLEWARE
// ============================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================
// HEALTH CHECK
// ============================================
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Math Solver API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// ============================================
// API ROUTES
// ============================================
app.use('/api', routes);

// ============================================
// 404 HANDLER
// ============================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: `Cannot ${req.method} ${req.path}`,
    availableEndpoints: '/api'
  });
});

// ============================================
// ERROR HANDLING MIDDLEWARE
// ============================================
app.use((err, req, res, next) => {
  console.error('='.repeat(50));
  console.error('❌ Error:', err.message);
  console.error(err.stack);
  console.error('='.repeat(50));
  
  res.status(err.status || 500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 Math Solver API Server Started');
  console.log('='.repeat(60));
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌐 Base URL: http://localhost:${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/api`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
  console.log('='.repeat(60));
  console.log('Available Endpoints:');
  console.log('  POST   /api/problems/solve');
  console.log('  GET    /api/problems/types');
  console.log('  GET    /api/solutions');
  console.log('  GET    /api/solutions/:id');
  console.log('  GET    /api/solutions/stats/all');
  console.log('='.repeat(60));
});

module.exports = app;