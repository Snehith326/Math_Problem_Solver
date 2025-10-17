// services/simpleInterestSolver.js

const Solution = require('../models/solution');
const Step = require('../models/step');
const { STEP_TYPES } = require('../utils/constants');

class SimpleInterestSolver {
  /**
   * Main solve method - determines what to calculate based on input
   * @param {string} problemId - Unique problem identifier
   * @param {Object} inputData - { principal?, rate?, time?, amount?, simpleInterest? }
   * @returns {Solution} - Complete solution with steps
   */
  solve(problemId, inputData) {
    const { principal, rate, time, amount, simpleInterest } = inputData;

    // Determine what we need to calculate
    // If P, R, T are provided, compute SI even if simpleInterest is also provided
    if (principal && rate && time && !amount) {
      return this.calculateSimpleInterest(problemId, principal, rate, time);
    } else if (simpleInterest && rate && time && !principal) {
      return this.calculatePrincipal(problemId, simpleInterest, rate, time);
    } else if (simpleInterest && principal && time && !rate) {
      return this.calculateRate(problemId, simpleInterest, principal, time);
    } else if (simpleInterest && principal && rate && !time) {
      return this.calculateTime(problemId, simpleInterest, principal, rate);
    } else if (principal && rate && time && amount) {
      return this.calculateAndVerify(problemId, principal, rate, time, amount);
    } else {
      throw new Error('Invalid input combination. Provide exactly 3 parameters.');
    }
  }

  /**
   * Calculate Simple Interest when P, R, T are given
   */
  calculateSimpleInterest(problemId, principal, rate, time) {
    const solution = new Solution(problemId);

    // Step 1: Show formula
    this.addFormulaStep(solution, 'SI');

    // Step 2: Substitute values
    this.addSubstitutionStep(solution, principal, rate, time);

    // Step 3: Calculate numerator (P × R × T)
    const numerator = principal * rate * time;
    this.addNumeratorStep(solution, principal, rate, time, numerator);

    // Step 4: Divide by 100
    const simpleInterest = numerator / 100;
    this.addDivisionStep(solution, numerator, simpleInterest);

    // Step 5: Calculate Amount (A = P + SI)
    const amount = principal + simpleInterest;
    this.addAmountStep(solution, principal, simpleInterest, amount);

    // Set final answer
    solution.setFinalAnswer(`SI = ₹${simpleInterest.toFixed(2)}, Amount = ₹${amount.toFixed(2)}`);

    return solution;
  }

  /**
   * Calculate Principal when SI, R, T are given
   */
  calculatePrincipal(problemId, simpleInterest, rate, time) {
    const solution = new Solution(problemId);

    // Step 1: Show formula
    this.addFormulaStep(solution, 'P');

    // Step 2: Rearrange formula
    const step2 = new Step(2, 'Rearrange formula to find Principal');
    step2.setType(STEP_TYPES.REARRANGEMENT);
    step2.setContent({
      formula: 'P = (SI × 100) / (R × T)',
      explanation: 'Multiply both sides by 100 and divide by (R × T)',
      result: 'Formula rearranged'
    });
    solution.addStep(step2.toJSON());

    // Step 3: Substitute values
    const step3 = new Step(3, 'Substitute known values');
    step3.setType(STEP_TYPES.SUBSTITUTION);
    step3.setContent({
      formula: `P = (${simpleInterest} × 100) / (${rate} × ${time})`,
      result: 'Values substituted'
    });
    solution.addStep(step3.toJSON());

    // Step 4: Calculate denominator
    const denominator = rate * time;
    const step4 = new Step(4, 'Calculate denominator (R × T)');
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      calculation: `${rate} × ${time} = ${denominator}`,
      result: denominator.toString()
    });
    solution.addStep(step4.toJSON());

    // Step 5: Calculate Principal
    const principal = (simpleInterest * 100) / denominator;
    const step5 = new Step(5, 'Calculate Principal');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      calculation: `(${simpleInterest} × 100) / ${denominator} = ${principal}`,
      result: `₹${principal.toFixed(2)}`
    });
    solution.addStep(step5.toJSON());

    solution.setFinalAnswer(`₹${principal.toFixed(2)}`);
    return solution;
  }

  /**
   * Calculate Rate when SI, P, T are given
   */
  calculateRate(problemId, simpleInterest, principal, time) {
    const solution = new Solution(problemId);

    // Step 1: Show formula
    this.addFormulaStep(solution, 'R');

    // Step 2: Rearrange formula
    const step2 = new Step(2, 'Rearrange formula to find Rate');
    step2.setType(STEP_TYPES.REARRANGEMENT);
    step2.setContent({
      formula: 'R = (SI × 100) / (P × T)',
      explanation: 'Rearrange to isolate R',
      result: 'Formula rearranged'
    });
    solution.addStep(step2.toJSON());

    // Step 3: Substitute values
    const step3 = new Step(3, 'Substitute known values');
    step3.setType(STEP_TYPES.SUBSTITUTION);
    step3.setContent({
      formula: `R = (${simpleInterest} × 100) / (${principal} × ${time})`,
      result: 'Values substituted'
    });
    solution.addStep(step3.toJSON());

    // Step 4: Calculate denominator
    const denominator = principal * time;
    const step4 = new Step(4, 'Calculate denominator (P × T)');
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      calculation: `${principal} × ${time} = ${denominator}`,
      result: denominator.toString()
    });
    solution.addStep(step4.toJSON());

    // Step 5: Calculate Rate
    const rate = (simpleInterest * 100) / denominator;
    const step5 = new Step(5, 'Calculate Rate');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      calculation: `(${simpleInterest} × 100) / ${denominator} = ${rate}`,
      result: `${rate.toFixed(2)}%`
    });
    solution.addStep(step5.toJSON());

    solution.setFinalAnswer(`${rate.toFixed(2)}%`);
    return solution;
  }

  /**
   * Calculate Time when SI, P, R are given
   */
  calculateTime(problemId, simpleInterest, principal, rate) {
    const solution = new Solution(problemId);

    // Step 1: Show formula
    this.addFormulaStep(solution, 'T');

    // Step 2: Rearrange formula
    const step2 = new Step(2, 'Rearrange formula to find Time');
    step2.setType(STEP_TYPES.REARRANGEMENT);
    step2.setContent({
      formula: 'T = (SI × 100) / (P × R)',
      explanation: 'Rearrange to isolate T',
      result: 'Formula rearranged'
    });
    solution.addStep(step2.toJSON());

    // Step 3: Substitute values
    const step3 = new Step(3, 'Substitute known values');
    step3.setType(STEP_TYPES.SUBSTITUTION);
    step3.setContent({
      formula: `T = (${simpleInterest} × 100) / (${principal} × ${rate})`,
      result: 'Values substituted'
    });
    solution.addStep(step3.toJSON());

    // Step 4: Calculate denominator
    const denominator = principal * rate;
    const step4 = new Step(4, 'Calculate denominator (P × R)');
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      calculation: `${principal} × ${rate} = ${denominator}`,
      result: denominator.toString()
    });
    solution.addStep(step4.toJSON());

    // Step 5: Calculate Time
    const time = (simpleInterest * 100) / denominator;
    const step5 = new Step(5, 'Calculate Time');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      calculation: `(${simpleInterest} × 100) / ${denominator} = ${time}`,
      result: `${time.toFixed(2)} years`
    });
    solution.addStep(step5.toJSON());

    solution.setFinalAnswer(`${time.toFixed(2)} years`);
    return solution;
  }

  /**
   * Calculate and verify when all parameters are given
   */
  calculateAndVerify(problemId, principal, rate, time, expectedAmount) {
    const solution = new Solution(problemId);

    // Calculate SI
    this.addFormulaStep(solution, 'SI');
    this.addSubstitutionStep(solution, principal, rate, time);

    const numerator = principal * rate * time;
    this.addNumeratorStep(solution, principal, rate, time, numerator);

    const simpleInterest = numerator / 100;
    this.addDivisionStep(solution, numerator, simpleInterest);

    const calculatedAmount = principal + simpleInterest;
    this.addAmountStep(solution, principal, simpleInterest, calculatedAmount);

    // Verification step
    const step = new Step(solution.getStepCount() + 1, 'Verify with given amount');
    step.setType(STEP_TYPES.VERIFICATION);
    
    const isCorrect = Math.abs(calculatedAmount - expectedAmount) < 0.01;
    
    step.setContent({
      comparison: `Calculated Amount: ₹${calculatedAmount.toFixed(2)}, Given Amount: ₹${expectedAmount.toFixed(2)}`,
      result: isCorrect ? 'Verified ✓' : 'Does not match ✗'
    });
    solution.addStep(step.toJSON());

    solution.setFinalAnswer(
      isCorrect 
        ? `Verified ✓ - Amount = ₹${calculatedAmount.toFixed(2)}`
        : `Mismatch - Calculated: ₹${calculatedAmount.toFixed(2)}, Given: ₹${expectedAmount.toFixed(2)}`
    );

    return solution;
  }

  // ====== HELPER METHODS ======

  addFormulaStep(solution, finding) {
    const step = new Step(1, 'Simple Interest Formula');
    step.setType(STEP_TYPES.FORMULA);
    
    let formula = 'SI = (P × R × T) / 100';
    let explanation = 'Where: P = Principal, R = Rate (%), T = Time (years)';
    
    if (finding === 'P') {
      formula = 'P = (SI × 100) / (R × T)';
      explanation = 'Rearranged to find Principal';
    } else if (finding === 'R') {
      formula = 'R = (SI × 100) / (P × T)';
      explanation = 'Rearranged to find Rate';
    } else if (finding === 'T') {
      formula = 'T = (SI × 100) / (P × R)';
      explanation = 'Rearranged to find Time';
    }

    step.setContent({
      formula,
      explanation,
      result: 'Formula identified'
    });
    
    solution.addStep(step.toJSON());
  }

  addSubstitutionStep(solution, principal, rate, time) {
    const step = new Step(2, 'Substitute given values');
    step.setType(STEP_TYPES.SUBSTITUTION);
    step.setContent({
      formula: `SI = (${principal} × ${rate} × ${time}) / 100`,
      substitution: [
        `P = ₹${principal}`,
        `R = ${rate}%`,
        `T = ${time} years`
      ],
      result: 'Values substituted'
    });
    solution.addStep(step.toJSON());
  }

  addNumeratorStep(solution, principal, rate, time, numerator) {
    const step = new Step(3, 'Calculate numerator (P × R × T)');
    step.setType(STEP_TYPES.CALCULATION);
    step.setContent({
      calculation: `${principal} × ${rate} × ${time} = ${numerator}`,
      breakdown: [
        `${principal} × ${rate} = ${principal * rate}`,
        `${principal * rate} × ${time} = ${numerator}`
      ],
      result: numerator.toString()
    });
    solution.addStep(step.toJSON());
  }

  addDivisionStep(solution, numerator, simpleInterest) {
    const step = new Step(4, 'Divide by 100 to get Simple Interest');
    step.setType(STEP_TYPES.CALCULATION);
    step.setContent({
      calculation: `${numerator} / 100 = ${simpleInterest}`,
      result: `₹${simpleInterest.toFixed(2)}`
    });
    solution.addStep(step.toJSON());
  }

  addAmountStep(solution, principal, simpleInterest, amount) {
    const step = new Step(5, 'Calculate total Amount (A = P + SI)');
    step.setType(STEP_TYPES.CALCULATION);
    step.setContent({
      formula: 'A = P + SI',
      calculation: `A = ${principal} + ${simpleInterest} = ${amount}`,
      result: `₹${amount.toFixed(2)}`
    });
    solution.addStep(step.toJSON());
  }
}

module.exports = new SimpleInterestSolver();