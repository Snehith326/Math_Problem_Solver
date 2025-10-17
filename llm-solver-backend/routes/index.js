// routes/index.js
const express = require('express');
const router = express.Router();

// Import route modules
const problemRoutes = require('./problemRoutes');
const solutionRoutes = require('./solutionRoutes');

// ============================================
// API INFO ROUTE
// ============================================
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Math Solver API',
    version: '1.0.0',
    endpoints: {
      problems: {
        solve: 'POST /api/problems/solve',
        types: 'GET /api/problems/types',
        health: 'GET /api/problems/health'
      },
      solutions: {
        getAll: 'GET /api/solutions',
        getById: 'GET /api/solutions/:id',
        getByType: 'GET /api/solutions/type/:type',
        export: 'GET /api/solutions/:id/export',
        delete: 'DELETE /api/solutions/:id',
        clearAll: 'DELETE /api/solutions',
        statistics: 'GET /api/solutions/stats/all',
        health: 'GET /api/solutions/health/check'
      }
    },
    documentation: 'Visit /api for endpoint details'
  });
});

// ============================================
// MOUNT ROUTE MODULES
// ============================================
router.use('/problems', problemRoutes);
router.use('/solutions', problemRoutes);  // Frontend expects /api/solutions/solve
router.use('/solutions', solutionRoutes);  // Also mount solution routes

module.exports = router;