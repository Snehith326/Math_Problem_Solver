const templateMapper = require('./services/templateMapper');
const pythagoreanSolver = require('./services/pythagoreanSolver');
const compoundSolver = require('./services/compoundInterestSolver');
const simpleSolver = require('./services/simpleInterestSolver');

console.log('='.repeat(70));
console.log('TEMPLATE MAPPER TESTS');
console.log('='.repeat(70));

// TEST 1: Template 1 - Pythagorean Triplet
console.log('\n📐 TEST 1: Map Pythagorean Solution to Template 1');
console.log('-'.repeat(70));

const pythSolution = pythagoreanSolver.solve('prob_001', { givenNumber: 12 });
const mappedTemplate1 = templateMapper.mapToTemplate(pythSolution, 1);

console.log('Template Type:', mappedTemplate1.templateType);
console.log('Template Name:', mappedTemplate1.templateName);
console.log('Total Steps:', mappedTemplate1.totalSteps);
console.log('Final Answer:', mappedTemplate1.finalAnswer.value);
console.log('\nStep Details:');
mappedTemplate1.steps.forEach(step => {
  console.log(`  Step ${step.stepNumber}: ${step.title}`);
  console.log(`    Type: ${step.type}`);
  console.log(`    Display: ${step.content.display || 'default'}`);
  if (step.visualization.enabled) {
    console.log(`    Visualization: ${step.visualization.type}`);
  }
});

// TEST 2: Template 2 - Compound Interest
console.log('\n\n💰 TEST 2: Map Compound Interest to Template 2');
console.log('-'.repeat(70));

const compoundSolution = compoundSolver.solve('prob_002', {
  principal: 5000,
  rate: 10,
  time: 2
});
const mappedTemplate2 = templateMapper.mapToTemplate(compoundSolution, 2);

console.log('Template Type:', mappedTemplate2.templateType);
console.log('Template Name:', mappedTemplate2.templateName);
console.log('Total Steps:', mappedTemplate2.totalSteps);
console.log('Final Answer:', mappedTemplate2.finalAnswer.value);
console.log('Has Exponents:', mappedTemplate2.metadata.hasExponents);
console.log('\nStep Details:');
mappedTemplate2.steps.forEach(step => {
  console.log(`  Step ${step.stepNumber}: ${step.title}`);
  console.log(`    Display: ${step.content.display || 'default'}`);
  console.log(`    Highlighted: ${step.highlight ? 'Yes' : 'No'}`);
});

// TEST 3: Template 3 - Simple Interest
console.log('\n\n📊 TEST 3: Map Simple Interest to Template 3');
console.log('-'.repeat(70));

const simpleSolution = simpleSolver.solve('prob_003', {
  principal: 10000,
  rate: 5,
  time: 2
});
const mappedTemplate3 = templateMapper.mapToTemplate(simpleSolution, 3);

console.log('Template Type:', mappedTemplate3.templateType);
console.log('Template Name:', mappedTemplate3.templateName);
console.log('Total Steps:', mappedTemplate3.totalSteps);
console.log('Final Answer:', mappedTemplate3.finalAnswer.value);
console.log('Has Division:', mappedTemplate3.metadata.hasDivision);
console.log('\nStep Details:');
mappedTemplate3.steps.forEach(step => {
  console.log(`  Step ${step.stepNumber}: ${step.title}`);
  console.log(`    Display: ${step.content.display || 'default'}`);
  console.log(`    Show Progress: ${step.showProgress ? 'Yes' : 'No'}`);
});

// TEST 4: Template Recommendation
console.log('\n\n🎯 TEST 4: Template Recommendations');
console.log('-'.repeat(70));

const recommendations = [
  'pythagorean',
  'compound interest',
  'simple interest',
  'exponential growth',
  'triplet verification'
];

recommendations.forEach(problemType => {
  const recommended = templateMapper.constructor.recommendTemplate(problemType);
  const info = templateMapper.constructor.getTemplateInfo(recommended);
  console.log(`${problemType} → Template ${recommended} (${info.name})`);
});

// TEST 5: Template Compatibility Check
console.log('\n\n✅ TEST 5: Template Compatibility Validation');
console.log('-'.repeat(70));

// Check if Pythagorean solution is compatible with Template 1
const compat1 = templateMapper.validateTemplateCompatibility(pythSolution, 1);
console.log('Pythagorean + Template 1:');
console.log('  Compatible:', compat1.isCompatible ? '✓' : '✗');
if (!compat1.isCompatible) {
  console.log('  Errors:', compat1.errors);
}

// Check if Simple Interest is compatible with Template 2 (should fail)
const compat2 = templateMapper.validateTemplateCompatibility(simpleSolution, 2);
console.log('\nSimple Interest + Template 2:');
console.log('  Compatible:', compat2.isCompatible ? '✓' : '✗');
if (!compat2.isCompatible) {
  console.log('  Errors:', compat2.errors);
}

// Check if Compound Interest is compatible with Template 2
const compat3 = templateMapper.validateTemplateCompatibility(compoundSolution, 2);
console.log('\nCompound Interest + Template 2:');
console.log('  Compatible:', compat3.isCompatible ? '✓' : '✗');

// TEST 6: Get All Template Info
console.log('\n\n📋 TEST 6: All Template Information');
console.log('-'.repeat(70));

[1, 2, 3].forEach(templateNum => {
  const info = templateMapper.constructor.getTemplateInfo(templateNum);
  console.log(`\nTemplate ${templateNum}: ${info.name}`);
  console.log(`  Description: ${info.description}`);
  console.log(`  Use Cases: ${info.useCases.join(', ')}`);
  console.log(`  Difficulty: ${info.difficulty}`);
  console.log(`  Color Theme: ${info.color}`);
});

// TEST 7: Full JSON Output (for API)
console.log('\n\n📤 TEST 7: Sample API Response Format');
console.log('-'.repeat(70));

const apiResponse = {
  success: true,
  data: mappedTemplate1,
  timestamp: new Date().toISOString(),
  processingTime: '45ms'
};

console.log(JSON.stringify(apiResponse, null, 2));

console.log('\n' + '='.repeat(70));
console.log('ALL TESTS COMPLETED ✓');
console.log('='.repeat(70));