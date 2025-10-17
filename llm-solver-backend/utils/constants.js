// utils/constants.js

// ============================================
// PROBLEM TYPES
// ============================================
const PROBLEM_TYPES = {
  PYTHAGOREAN_TRIPLET: 'pythagorean_triplet',
  SIMPLE_INTEREST: 'simple_interest',
  COMPOUND_INTEREST: 'compound_interest'
};

// ============================================
// TEMPLATE TYPES
// ============================================
const TEMPLATE_TYPES = {
  TEMPLATE_1: 'template_1', // For linear steps, arithmetic breakdown
  TEMPLATE_2: 'template_2'  // For powers, multiplication, interest growth
};

// ============================================
// STEP TYPES
// ============================================
const STEP_TYPES = {
  FORMULA: 'formula',           // Showing the formula
  CALCULATION: 'calculation',   // Performing calculation
  SUBSTITUTION: 'substitution', // Substituting values
  SIMPLIFICATION: 'simplification', // Simplifying expression
  REARRANGEMENT: 'rearrangement',   // Rearranging equations
  VERIFICATION: 'verification'      // Verifying results
};

// ============================================
// BOX TYPES (for template visualization)
// ============================================
const BOX_TYPES = {
  NUMBER: 'number',
  VARIABLE: 'variable',
  FRACTION: 'fraction',
  FORMULA: 'formula',
  RESULT: 'result',
  HIGHLIGHT: 'highlight'
};

// ============================================
// ARROW DIRECTIONS
// ============================================
const ARROW_DIRECTIONS = {
  DOWN: 'down',
  RIGHT: 'right',
  LEFT: 'left',
  UP: 'up'
};

// ============================================
// EXPORT ALL CONSTANTS
// ============================================
module.exports = {
  PROBLEM_TYPES,
  TEMPLATE_TYPES,
  STEP_TYPES,
  BOX_TYPES,
  ARROW_DIRECTIONS
};