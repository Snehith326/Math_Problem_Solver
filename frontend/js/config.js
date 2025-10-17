// js/config.js
// Configuration for Math Problem Solver

const config = {
    // Backend API
    api: {
        baseURL: 'http://localhost:5000/api',  // ← Make sure this matches your backend port
        endpoints: {
            solve: '/solutions/solve',
            health: '/health'
        }
    },

    // Templates config used by TemplateFiller and ProblemSelector
    templates: {
        1: {
            name: 'Template 1',
            file: 'templates/template1.html'
        },
        2: {
            name: 'Template 2',
            file: 'templates/template2.html'
        }
    },

    // UI preferences
    ui: {
        enableAnimations: true,
        showStepDelay: 200
    },

    // Problem Types Configuration
    // IMPORTANT: These keys must match what backend expects!
    problemTypes: {
        // Frontend key → Backend expects "pythagorean"
        pythagorean: {
            name: 'Pythagorean Triplet',
            description: 'Find Pythagorean triplet using formula (2n, n²-1, n²+1)',
            template: 1,
            templateFile: 'templates/template1.html',
            backendType: 'pythagorean',  // ← What to send to backend
            inputs: [
                {
                    name: 'givenNumber',
                    label: 'Given Number (must be even)',
                    type: 'number',
                    placeholder: 'e.g., 12',
                    required: true,
                    validation: {
                        min: 2,
                        even: true
                    }
                }
            ]
        },

        // Frontend key → Backend expects "compound-interest"
        'compound-interest': {
            name: 'Compound Interest',
            description: 'Calculate using A = P(1 + R/100)^T',
            template: 2,
            templateFile: 'templates/template2.html',
            backendType: 'compoundInterest',  // ← Backend expects camelCase
            inputs: [
                {
                    name: 'principal',
                    label: 'Principal Amount (₹)',
                    type: 'number',
                    placeholder: 'e.g., 5000',
                    required: false
                },
                {
                    name: 'rate',
                    label: 'Rate of Interest (%)',
                    type: 'number',
                    placeholder: 'e.g., 10',
                    required: false
                },
                {
                    name: 'time',
                    label: 'Time Period (years)',
                    type: 'number',
                    placeholder: 'e.g., 2',
                    required: false
                },
                {
                    name: 'amount',
                    label: 'Final Amount (₹) - Optional',
                    type: 'number',
                    placeholder: 'Leave blank to calculate',
                    required: false
                }
            ],
            note: 'Provide at least 3 values to calculate the 4th'
        },

        // Frontend key → Backend expects "simple-interest"
        'simple-interest': {
            name: 'Simple Interest',
            description: 'Calculate using SI = (P × R × T) / 100',
            template: 1,
            templateFile: 'templates/template1.html',
            backendType: 'simpleInterest',  // ← Backend expects camelCase
            inputs: [
                {
                    name: 'principal',
                    label: 'Principal Amount (₹)',
                    type: 'number',
                    placeholder: 'e.g., 10000',
                    required: false
                },
                {
                    name: 'rate',
                    label: 'Rate of Interest (%)',
                    type: 'number',
                    placeholder: 'e.g., 5',
                    required: false
                },
                {
                    name: 'time',
                    label: 'Time Period (years)',
                    type: 'number',
                    placeholder: 'e.g., 2',
                    required: false
                },
                {
                    name: 'simpleInterest',  // ← Changed from 'interest' to match backend
                    label: 'Simple Interest (₹) - Optional',
                    type: 'number',
                    placeholder: 'Leave blank to calculate',
                    required: false
                }
            ],
            note: 'Provide at least 3 values to calculate others'
        }
    },

    // Template selectors - IDs/classes in your template HTML
    templateSelectors: {
        template1: {
            step: '.step',
            stepTitle: '.step-title',
            numberBox: '.number-box',
            variableBox: '.variable-box',
            formulaBox: '.formula-box',
            resultBox: '.result-box',
            highlightBox: '.highlight-box',
            arrow: '.arrow'
        },
        template2: {
            step: '.step',
            stepTitle: '.step-title',
            numberBox: '.number-box',
            powerBox: '.power-box',
            fractionBox: '.fraction-box',
            resultBox: '.result-box',
            highlightBox: '.highlight-box',
            arrow: '.arrow'
        }
    }
};

console.log('✅ Config loaded successfully');