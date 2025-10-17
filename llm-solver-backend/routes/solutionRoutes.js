// routes/solutionRoutes.js
const express = require('express');
const router = express.Router();
const solutionController = require('../controllers/solutionController');

// ============================================
// SOLUTION ROUTES
// ============================================

/**
 * @route   GET /api/solutions
 * @desc    Get all solutions (history)
 * @access  Public
 * @query   limit, offset (for pagination)
 */
router.get('/', (req, res) => {
  solutionController.getAllSolutions(req, res);
});

/**
 * @route   GET /api/solutions/stats/all
 * @desc    Get statistics about solutions  
 * @access  Public
 */
router.get('/stats/all', (req, res) => {
  solutionController.getStatistics(req, res);
});

/**
 * @route   GET /api/solutions/health/check
 * @desc    Health check for solution controller
 * @access  Public
 */
router.get('/health/check', (req, res) => {
  solutionController.healthCheck(req, res);
});

/**
 * @route   GET /api/solutions/type/:type
 * @desc    Get solutions by problem type
 * @access  Public
 * @params  type (pythagorean_triplet, simple_interest, compound_interest)
 */
router.get('/type/:type', (req, res) => {
  solutionController.getSolutionsByType(req, res);
});

/**
 * @route   GET /api/solutions/:id
 * @desc    Get specific solution by ID
 * @access  Public
 * @params  id (solution ID or problem ID)
 */
router.get('/:id', (req, res) => {
  solutionController.getSolutionById(req, res);
});

/**
 * @route   GET /api/solutions/:id/export
 * @desc    Export solution as JSON file
 * @access  Public
 * @params  id (solution ID or problem ID)
 */
router.get('/:id/export', (req, res) => {
  solutionController.exportSolution(req, res);
});

/**
 * @route   DELETE /api/solutions/:id
 * @desc    Delete a specific solution
 * @access  Public
 * @params  id (solution ID or problem ID)
 */
router.delete('/:id', (req, res) => {
  solutionController.deleteSolution(req, res);
});

/**
 * @route   DELETE /api/solutions
 * @desc    Clear all solution history
 * @access  Public
 */
router.delete('/', (req, res) => {
  solutionController.clearHistory(req, res);
});

module.exports = router;