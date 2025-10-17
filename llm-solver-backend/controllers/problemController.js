// controllers/problemController.js
const CompoundInterestSolver = require('../services/compoundInterestSolver');
const SimpleInterestSolver = require('../services/simpleInterestSolver');
const PythagoreanSolver = require('../services/pythagoreanSolver');

class ProblemController {
  async solveProblem(req, res) {
    try {
      const { problemType, inputData } = req.body;

      if (!problemType || !inputData) {
        return res.status(400).json({ 
          success: false, 
          error: 'Missing required fields: problemType and inputData' 
        });
      }

      let solution;

      switch (problemType) {
        case 'simpleInterest':
          solution = SimpleInterestSolver.solve(problemType, inputData);
          break;
          
        case 'compoundInterest':
          solution = CompoundInterestSolver.solve(problemType, inputData);
          break;
          
        case 'pythagorean':
          solution = PythagoreanSolver.solve(problemType, inputData);
          break;

        default:
          return res.status(400).json({ 
            success: false, 
            error: `Unsupported problem type: ${problemType}. Supported types: simpleInterest, compoundInterest, pythagorean` 
          });
      }

      res.json({ success: true, data: solution });
    } catch (err) {
      console.error('❌ Error in solveProblem:', err);
      res.status(500).json({ 
        success: false, 
        error: 'Internal Server Error', 
        details: err.message 
      });
    }
  }

  // Get available problem types
  async getProblemTypes(req, res) {
    try {
      const problemTypes = [
        {
          id: 'simpleInterest',
          name: 'Simple Interest',
          description: 'Calculate simple interest, principal, rate, or time',
          requiredFields: ['Any 3 of: principal, rate, time, amount']
        },
        {
          id: 'compoundInterest', 
          name: 'Compound Interest',
          description: 'Calculate compound interest, principal, rate, or time',
          requiredFields: ['Any 3 of: principal, rate, time, amount']
        },
        {
          id: 'pythagorean',
          name: 'Pythagorean Triplet',
          description: 'Generate Pythagorean triplet from given number',
          requiredFields: ['givenNumber']
        }
      ];

      res.json({ success: true, data: problemTypes });
    } catch (err) {
      console.error('❌ Error in getProblemTypes:', err);
      res.status(500).json({ 
        success: false, 
        error: 'Internal Server Error', 
        details: err.message 
      });
    }
  }
}

// ✅ Export an *instance* of the controller
module.exports = new ProblemController();
