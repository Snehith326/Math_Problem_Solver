// services/compoundInterestSolver.js
const Solution = require('../models/solution');
const Step = require('../models/step');
const { STEP_TYPES } = require('../utils/constants');
const math = require('../utils/mathHelpers');

class CompoundInterestSolver {
  
  // ============================================
  // MAIN SOLVE METHOD
  // ============================================
  solve(problemId, inputData) {
    const { principal, rate, time, amount } = inputData;
    
    // Determine what to calculate
    if (principal && rate && time && !amount) {
      // Calculate Amount
      return this.calculateAmount(problemId, principal, rate, time);
    } else if (principal && amount && time && !rate) {
      // Calculate Rate
      return this.calculateRate(problemId, principal, amount, time);
    } else if (rate && amount && time && !principal) {
      // Calculate Principal
      return this.calculatePrincipal(problemId, rate, amount, time);
    } else if (principal && rate && amount && !time) {
      // Calculate Time (advanced)
      return this.calculateTime(problemId, principal, rate, amount);
    } else {
      throw new Error('Invalid combination of inputs for compound interest');
    }
  }
  
  // ============================================
  // CALCULATE AMOUNT (Given P, R, T)
  // ============================================
  calculateAmount(problemId, principal, rate, time) {
    const solution = new Solution(problemId);
    
    // Step 1: Show formula
    const step1 = new Step(1, 'Compound Interest Formula');
    step1.setType(STEP_TYPES.FORMULA);
    step1.setContent({
      formula: 'A = P(1 + R/100)^T',
      result: 'Formula for calculating Amount'
    });
    solution.addStep(step1.toJSON());
    
    // Step 2: Substitute values
    const step2 = new Step(2, 'Substitute given values');
    step2.setType(STEP_TYPES.SUBSTITUTION);
    step2.setContent({
      formula: `A = ${principal}(1 + ${rate}/100)^${time}`,
      substitution: [
        `P = ${math.formatCurrency(principal)}`,
        `R = ${rate}%`,
        `T = ${time} years`
      ],
      result: `A = ${principal}(1 + ${rate/100})^${time}`
    });
    solution.addStep(step2.toJSON());
    
    // Step 3: Simplify base
    const base = 1 + rate / 100;
    const step3 = new Step(3, 'Simplify the base');
    step3.setType(STEP_TYPES.SIMPLIFICATION);
    step3.setContent({
      formula: `A = ${principal}(${base})^${time}`,
      calculation: `Base = 1 + ${rate}/100 = ${base}`,
      result: `A = ${principal} × (${base})^${time}`
    });
    solution.addStep(step3.toJSON());
    
    // Step 4: Calculate power
    const powerResult = math.power(base, time);
    const step4 = new Step(4, 'Calculate the power');
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      formula: `(${base})^${time}`,
      calculation: `(${base})^${time} = ${math.roundTo(powerResult, 4)}`,
      result: math.roundTo(powerResult, 4).toString()
    });
    solution.addStep(step4.toJSON());
    
    // Step 5: Final calculation
    const amount = principal * powerResult;
    const step5 = new Step(5, 'Calculate final amount');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      formula: `A = ${principal} × ${math.roundTo(powerResult, 4)}`,
      calculation: `A = ${math.roundTo(amount, 2)}`,
      result: math.formatCurrency(math.roundTo(amount, 2))
    });
    solution.addStep(step5.toJSON());
    
    // Calculate CI
    const ci = amount - principal;
    const step6 = new Step(6, 'Calculate Compound Interest');
    step6.setType(STEP_TYPES.CALCULATION);
    step6.setContent({
      formula: 'CI = Amount - Principal',
      calculation: `CI = ${math.roundTo(amount, 2)} - ${principal}`,
      result: math.formatCurrency(math.roundTo(ci, 2))
    });
    solution.addStep(step6.toJSON());
    
    solution.setFinalAnswer(math.roundTo(amount, 2), '₹');
    return solution;
  }
  
  // ============================================
  // CALCULATE RATE (Given P, A, T)
  // ============================================
  calculateRate(problemId, principal, amount, time) {
    const solution = new Solution(problemId);
    
    // Step 1: Show formula
    const step1 = new Step(1, 'Compound Interest Formula');
    step1.setType(STEP_TYPES.FORMULA);
    step1.setContent({
      formula: 'A = P(1 + R/100)^T',
      result: 'Formula for compound interest'
    });
    solution.addStep(step1.toJSON());
    
    // Step 2: Substitute known values
    const step2 = new Step(2, 'Substitute known values');
    step2.setType(STEP_TYPES.SUBSTITUTION);
    step2.setContent({
      formula: `${amount} = ${principal}(1 + R/100)^${time}`,
      substitution: [
        `A = ${math.formatCurrency(amount)}`,
        `P = ${math.formatCurrency(principal)}`,
        `T = ${time} years`
      ],
      result: 'Values substituted'
    });
    solution.addStep(step2.toJSON());
    
    // Step 3: Rearrange formula
    const ratio = amount / principal;
    const step3 = new Step(3, 'Rearrange to isolate (1 + R/100)^T');
    step3.setType(STEP_TYPES.SIMPLIFICATION);
    step3.setContent({
      formula: `(1 + R/100)^${time} = ${amount}/${principal}`,
      calculation: `(1 + R/100)^${time} = ${math.roundTo(ratio, 4)}`,
      result: `${math.roundTo(ratio, 4)}`
    });
    solution.addStep(step3.toJSON());
    
    // Step 4: Take root to remove power
    const base = math.power(ratio, 1 / time);
    const step4 = new Step(4, `Take ${time}${this.getOrdinalSuffix(time)} root`);
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      formula: `1 + R/100 = (${math.roundTo(ratio, 4)})^(1/${time})`,
      calculation: `1 + R/100 = ${math.roundTo(base, 6)}`,
      result: math.roundTo(base, 6).toString()
    });
    solution.addStep(step4.toJSON());
    
    // Step 5: Solve for R
    const rate = (base - 1) * 100;
    const step5 = new Step(5, 'Solve for Rate (R)');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      formula: `R = (${math.roundTo(base, 6)} - 1) × 100`,
      calculation: `R = ${math.roundTo(base - 1, 6)} × 100`,
      result: `${math.roundTo(rate, 2)}%`
    });
    solution.addStep(step5.toJSON());
    
    solution.setFinalAnswer(math.roundTo(rate, 2), '%');
    return solution;
  }
  
  // ============================================
  // CALCULATE PRINCIPAL (Given R, A, T)
  // ============================================
  calculatePrincipal(problemId, rate, amount, time) {
    const solution = new Solution(problemId);
    
    // Step 1: Show formula
    const step1 = new Step(1, 'Compound Interest Formula');
    step1.setType(STEP_TYPES.FORMULA);
    step1.setContent({
      formula: 'A = P(1 + R/100)^T',
      result: 'Rearrange to find Principal'
    });
    solution.addStep(step1.toJSON());
    
    // Step 2: Rearrange for P
    const step2 = new Step(2, 'Rearrange for Principal (P)');
    step2.setType(STEP_TYPES.FORMULA);
    step2.setContent({
      formula: 'P = A / (1 + R/100)^T',
      substitution: [
        `A = ${math.formatCurrency(amount)}`,
        `R = ${rate}%`,
        `T = ${time} years`
      ],
      result: 'Formula rearranged'
    });
    solution.addStep(step2.toJSON());
    
    // Step 3: Calculate base
    const base = 1 + rate / 100;
    const step3 = new Step(3, 'Calculate base');
    step3.setType(STEP_TYPES.CALCULATION);
    step3.setContent({
      formula: `1 + ${rate}/100`,
      calculation: `1 + ${rate/100} = ${base}`,
      result: base.toString()
    });
    solution.addStep(step3.toJSON());
    
    // Step 4: Calculate power
    const powerResult = math.power(base, time);
    const step4 = new Step(4, 'Calculate the power');
    step4.setType(STEP_TYPES.CALCULATION);
    step4.setContent({
      formula: `(${base})^${time}`,
      calculation: `${math.roundTo(powerResult, 4)}`,
      result: math.roundTo(powerResult, 4).toString()
    });
    solution.addStep(step4.toJSON());
    
    // Step 5: Calculate principal
    const principal = amount / powerResult;
    const step5 = new Step(5, 'Calculate Principal');
    step5.setType(STEP_TYPES.CALCULATION);
    step5.setContent({
      formula: `P = ${amount} / ${math.roundTo(powerResult, 4)}`,
      calculation: `P = ${math.roundTo(principal, 2)}`,
      result: math.formatCurrency(math.roundTo(principal, 2))
    });
    solution.addStep(step5.toJSON());
    
    solution.setFinalAnswer(math.roundTo(principal, 2), '₹');
    return solution;
  }
  
  // ============================================
  // CALCULATE TIME (Given P, R, A) - Advanced
  // ============================================
  calculateTime(problemId, principal, rate, amount) {
    const solution = new Solution(problemId);
    
    // Step 1: Show formula
    const step1 = new Step(1, 'Compound Interest Formula');
    step1.setType(STEP_TYPES.FORMULA);
    step1.setContent({
      formula: 'A = P(1 + R/100)^T',
      result: 'Use logarithms to solve for T'
    });
    solution.addStep(step1.toJSON());
    
    // Step 2: Take logarithm
    const ratio = amount / principal;
    const base = 1 + rate / 100;
    const time = Math.log(ratio) / Math.log(base);
    
    const step2 = new Step(2, 'Apply logarithms');
    step2.setType(STEP_TYPES.CALCULATION);
    step2.setContent({
      formula: `T = log(${amount}/${principal}) / log(1 + ${rate}/100)`,
      calculation: `T = ${math.roundTo(time, 2)}`,
      result: `${math.roundTo(time, 2)} years`
    });
    solution.addStep(step2.toJSON());
    
    solution.setFinalAnswer(math.roundTo(time, 2), 'years');
    return solution;
  }
  
  // ============================================
  // HELPER: GET ORDINAL SUFFIX (1st, 2nd, 3rd, 4th...)
  // ============================================
  getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  }
}

// Export singleton instance
module.exports = new CompoundInterestSolver();