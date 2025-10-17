const compoundSolver = require('./services/compoundInterestSolver');

console.log('='.repeat(50));
console.log('TEST 1: Calculate Amount (P=5000, R=10%, T=2)');
console.log('='.repeat(50));

const solution1 = compoundSolver.solve('prob_ci_001', {
  principal: 5000,
  rate: 10,
  time: 2
});

console.log('Final Answer:', solution1.finalAnswer.value + solution1.finalAnswer.unit);
console.log('Total Steps:', solution1.getStepCount());

solution1.steps.forEach(step => {
  console.log(`\nStep ${step.stepNumber}: ${step.title}`);
  if (step.content.result) console.log('  Result:', step.content.result);
});

console.log('\n' + '='.repeat(50));
console.log('TEST 2: Calculate Rate (P=5000, A=6050, T=2)');
console.log('='.repeat(50));

const solution2 = compoundSolver.solve('prob_ci_002', {
  principal: 5000,
  amount: 6050,
  time: 2
});

console.log('Final Answer:', solution2.finalAnswer.value + solution2.finalAnswer.unit);

solution2.steps.forEach(step => {
  console.log(`Step ${step.stepNumber}: ${step.title} → ${step.content.result}`);
});

console.log('\n' + '='.repeat(50));
console.log('TEST 3: Calculate Principal (R=10%, A=6050, T=2)');
console.log('='.repeat(50));

const solution3 = compoundSolver.solve('prob_ci_003', {
  rate: 10,
  amount: 6050,
  time: 2
});

console.log('Final Answer:', solution3.finalAnswer.value + solution3.finalAnswer.unit);

console.log('\n' + '='.repeat(50));
console.log('TEST 4: Validate all solutions');
console.log('='.repeat(50));

try {
  solution1.validate();
  console.log('✅ Solution 1 is valid');
  
  solution2.validate();
  console.log('✅ Solution 2 is valid');
  
  solution3.validate();
  console.log('✅ Solution 3 is valid');
} catch (error) {
  console.log('❌ Validation error:', error.message);
}

console.log('\n' + '='.repeat(50));
console.log('TEST 5: Solution summaries');
console.log('='.repeat(50));

console.log('Amount calculation:', solution1.getSummary());
console.log('Rate calculation:', solution2.getSummary());
console.log('Principal calculation:', solution3.getSummary());