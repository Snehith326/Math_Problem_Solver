// services/pythagoreanSolver.js
const Solution = require('../models/solution');
const Step = require('../models/step');
const { STEP_TYPES } = require('../utils/constants');
const math = require('../utils/mathHelpers');

class PythagoreanSolver {
  
  // ============================================
  // MAIN SOLVE METHOD
  // ============================================
  solve(problemId, inputData) {
    const { givenNumber } = inputData;
    
    // Create new solution
    const solution = new Solution(problemId);
    
    // Calculate n from given number
    const n = givenNumber / 2;
    
    // Generate triplet
    const triplet = math.generatePythagoreanTriplet(n);
    const { first, second, third } = triplet;
    
    // Build solution steps
    this.addFormulaStep(solution);
    this.addFindNStep(solution, givenNumber, n);
    this.addCalculateStep(solution, n, second, third);
    this.addVerificationStep(solution, first, second, third);
    
    // Set final answer
    solution.setFinalAnswer(`(${first}, ${second}, ${third})`);
    
    return solution;
  }
  
  // ============================================
  // STEP 1: SHOW FORMULA
  // ============================================
  addFormulaStep(solution) {
    const step = new Step(1, 'Use Pythagorean Triplet Formula');
    
    step.setType(STEP_TYPES.FORMULA);
    step.setContent({
      formula: 'For n > 1: (2n, n² - 1, n² + 1)',
      result: 'Formula identified'
    });
    
    solution.addStep(step.toJSON());
  }
  
  // ============================================
  // STEP 2: FIND VALUE OF n
  // ============================================
  addFindNStep(solution, givenNumber, n) {
    const step = new Step(2, 'Find value of n');
    
    step.setType(STEP_TYPES.CALCULATION);
    step.setContent({
      formula: `2n = ${givenNumber}`,
      substitution: [`n = ${givenNumber}/2`],
      calculation: `n = ${n}`,
      result: n.toString()
    });
    
    solution.addStep(step.toJSON());
  }
  
  // ============================================
  // STEP 3: CALCULATE OTHER NUMBERS
  // ============================================
  addCalculateStep(solution, n, second, third) {
    const step = new Step(3, 'Calculate remaining numbers');
    
    step.setType(STEP_TYPES.SUBSTITUTION);
    step.setContent({
      formula: 'n² - 1 and n² + 1',
      substitution: [
        `${n}² - 1 = ${n * n} - 1`,
        `${n}² + 1 = ${n * n} + 1`
      ],
      calculation: `${second}, ${third}`,
      result: `${second}, ${third}`
    });
    
    solution.addStep(step.toJSON());
  }
  
  // ============================================
  // STEP 4: VERIFY USING PYTHAGORAS THEOREM
  // ============================================
  addVerificationStep(solution, a, b, c) {
    const step = new Step(4, 'Verify using Pythagoras theorem');
    
    const aSquared = a * a;
    const bSquared = b * b;
    const cSquared = c * c;
    const sum = aSquared + bSquared;
    
    step.setType(STEP_TYPES.CALCULATION);
    step.setContent({
      formula: 'a² + b² = c²',
      substitution: [`${a}² + ${b}² = ${c}²`],
      calculation: `${aSquared} + ${bSquared} = ${cSquared}`,
      result: sum === cSquared ? 'Verified ✓' : 'Not verified ✗'
    });
    
    solution.addStep(step.toJSON());
  }
  
  // ============================================
  // ALTERNATIVE: SOLVE WITH GIVEN AS n² - 1 or n² + 1
  // ============================================
  solveFromMiddleNumber(problemId, givenNumber, isMinusOne = true) {
    const solution = new Solution(problemId);
    
    // Find n from n² - 1 or n² + 1
    const nSquared = isMinusOne ? givenNumber + 1 : givenNumber - 1;
    const n = Math.sqrt(nSquared);
    
    if (!math.isInteger(n)) {
      throw new Error('Given number does not form a valid Pythagorean triplet');
    }
    
    const first = 2 * n;
    const second = n * n - 1;
    const third = n * n + 1;
    
    // Add steps
    const step1 = new Step(1, 'Identify pattern');
    step1.setType(STEP_TYPES.FORMULA);
    step1.setContent({
      formula: `Given: ${givenNumber} = n² ${isMinusOne ? '- 1' : '+ 1'}`,
      result: 'Pattern identified'
    });
    solution.addStep(step1.toJSON());
    
    const step2 = new Step(2, 'Find n');
    step2.setType(STEP_TYPES.CALCULATION);
    step2.setContent({
      formula: `n² = ${nSquared}`,
      calculation: `n = √${nSquared}`,
      result: n.toString()
    });
    solution.addStep(step2.toJSON());
    
    const step3 = new Step(3, 'Calculate triplet');
    step3.setType(STEP_TYPES.SUBSTITUTION);
    step3.setContent({
      formula: '(2n, n² - 1, n² + 1)',
      substitution: [`2(${n})`, `${n}² - 1`, `${n}² + 1`],
      calculation: `${first}, ${second}, ${third}`,
      result: `${first}, ${second}, ${third}`
    });
    solution.addStep(step3.toJSON());
    
    solution.setFinalAnswer(`(${first}, ${second}, ${third})`);
    return solution;
  }
}

// Export singleton instance
module.exports = new PythagoreanSolver();