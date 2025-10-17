  const pythagoreanSolver = require('./services/pythagoreanSolver');

  console.log('='.repeat(50));
  console.log('TEST 1: Solve Pythagorean triplet for 12');
  console.log('='.repeat(50));

  const solution1 = pythagoreanSolver.solve('prob_001', { givenNumber: 12 });

  console.log('Problem ID:', solution1.problemId);
  console.log('Total Steps:', solution1.getStepCount());
  console.log('Final Answer:', solution1.finalAnswer.value);
  console.log('\nStep-by-step solution:');

  solution1.steps.forEach(step => {
    console.log(`\nStep ${step.stepNumber}: ${step.title}`);
    console.log('  Type:', step.type);
    if (step.content.formula) console.log('  Formula:', step.content.formula);
    if (step.content.calculation) console.log('  Calculation:', step.content.calculation);
    if (step.content.result) console.log('  Result:', step.content.result);
  });

  console.log('\n' + '='.repeat(50));
  console.log('TEST 2: Solve for different number (20)');
  console.log('='.repeat(50));

  const solution2 = pythagoreanSolver.solve('prob_002', { givenNumber: 20 });
  console.log('Final Answer:', solution2.finalAnswer.value);

  solution2.steps.forEach(step => {
    console.log(`Step ${step.stepNumber}: ${step.title} → ${step.content.result}`);
  });

  console.log('\n' + '='.repeat(50));
  console.log('TEST 3: Validate solution');
  console.log('='.repeat(50));

  try {
    solution1.validate();
    console.log('✅ Solution 1 is valid');
    
    solution2.validate();
    console.log('✅ Solution 2 is valid');
  } catch (error) {
    console.log('❌ Validation error:', error.message);
  }

  console.log('\n' + '='.repeat(50));
  console.log('TEST 4: Solution summary');
  console.log('='.repeat(50));

  console.log('Solution 1 Summary:', solution1.getSummary());
  console.log('Solution 2 Summary:', solution2.getSummary());

  console.log('\n' + '='.repeat(50));
  console.log('TEST 5: Full JSON output');
  console.log('='.repeat(50));

  console.log(JSON.stringify(solution1.toJSON(), null, 2));