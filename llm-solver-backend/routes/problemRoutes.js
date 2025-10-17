// routes/problemRoutes.js
const express = require('express');
const router = express.Router();
const problemController = require('../controllers/problemController');

// ✅ Note: Use the instance and bind its context
router.post('/solve', problemController.solveProblem.bind(problemController));
router.get('/types', problemController.getProblemTypes.bind(problemController));

module.exports = router;
