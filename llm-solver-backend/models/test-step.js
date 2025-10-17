const Step = require('./models/Step');
const { STEP_TYPES, BOX_TYPES, ARROW_DIRECTIONS } = require('./utils/constants');

console.log('='.repeat(50));
console.log('TEST 1: Creating a step');
console.log('='.repeat(50));

// Create Step 1: Formula step
const step1 = new Step(1, 'Use Pythagorean Triplet Formula');
step1.setType(STEP_TYPES.FORMULA);
step1.setContent({
  formula: 'For n > 1: (2n, n²-1, n²+1)',
  result: 'Formula identified'
});

console.log('Step 1:', step1.toJSON());

console.log('\n' + '='.repeat(50));
console.log('TEST 2: Creating a calculation step with boxes');
console.log('='.repeat(50));

// Create Step 2: Calculation step
const step2 = new Step(2, 'Find value of n');
step2.setType(STEP_TYPES.CALCULATION);
step2.setContent({
  formula: '2n = 12',
  substitution: ['n = 12/2'],
  calculation: 'n = 6',
  result: '6'
});

// Add visual elements
step2.addBox(BOX_TYPES.FORMULA, '2n = 12');
step2.addBox(BOX_TYPES.CALCULATION, 'n = 6');
step2.addBox(BOX_TYPES.RESULT, '6', true); // highlighted
step2.addArrow(ARROW_DIRECTIONS.DOWN, 'Next');

console.log('Step 2:', step2.toJSON());

console.log('\n' + '='.repeat(50));
console.log('TEST 3: Method chaining');
console.log('='.repeat(50));

// Using method chaining for cleaner code
const step3 = new Step(3, 'Calculate other numbers')
  .setType(STEP_TYPES.SUBSTITUTION)
  .setContent({
    formula: 'n² - 1 and n² + 1',
    substitution: ['6² - 1', '6² + 1'],
    calculation: '36 - 1, 36 + 1',
    result: '35, 37'
  })
  .addBox(BOX_TYPES.NUMBER, '35')
  .addBox(BOX_TYPES.NUMBER, '37')
  .addHighlight('35, 37');

console.log('Step 3:', step3.toJSON());

console.log('\n' + '='.repeat(50));
console.log('TEST 4: Validation');
console.log('='.repeat(50));

try {
  step1.validate();
  console.log('✅ Step 1 is valid');
  
  step2.validate();
  console.log('✅ Step 2 is valid');
  
  step3.validate();
  console.log('✅ Step 3 is valid');
} catch (error) {
  console.log('❌ Validation error:', error.message);
}