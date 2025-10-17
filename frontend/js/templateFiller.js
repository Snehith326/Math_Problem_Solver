// public/js/templateFiller.js
// Intelligently loads and fills templates with solution data

class TemplateFiller {
    constructor() {
        this.currentTemplate = null;
        this.templateContainer = null;
    }

    /**
     * Main method: Load template and fill with solution data
     */
    async loadAndFill(problemType, solutionData) {
        console.log('🎨 Loading template for:', problemType);
        console.log('📊 Solution data:', solutionData);

        // Get template configuration
        const problemConfig = config.problemTypes[problemType];
        if (!problemConfig) {
            throw new Error(`Unknown problem type: ${problemType}`);
        }

        const templateType = problemConfig.template;
        const templateConfig = config.templates[templateType];

        // Load template HTML
        await this.loadTemplate(templateConfig.file);

        // Fill template based on problem type
        if (problemType === 'pythagorean') {
            this.fillTemplate1Pythagorean(solutionData);
        } else if (problemType === 'compound-interest') {
            this.fillTemplate2CompoundInterest(solutionData);
        } else if (problemType === 'simple-interest') {
            this.fillTemplate1SimpleInterest(solutionData);
        }

        // Show solution actions
        this.showSolutionActions();

        console.log('✅ Template filled successfully');
    }

    /**
     * Load template HTML into container
     */
    async loadTemplate(templateFile) {
        this.templateContainer = document.getElementById('template-container');
        
        try {
            const response = await fetch(templateFile);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const html = await response.text();
            this.templateContainer.innerHTML = html;
            
            // Wait for DOM to update
            await new Promise(resolve => setTimeout(resolve, 100));
            
            console.log('✅ Template loaded:', templateFile);
        } catch (error) {
            console.error('❌ Error loading template:', error);
            this.templateContainer.innerHTML = `
                <div class="error-container">
                    <div class="error-icon">⚠️</div>
                    <div class="error-message">
                        <h3>Failed to load template</h3>
                        <p>${error.message}</p>
                    </div>
                    <button class="btn btn-primary" onclick="location.reload()">Reload Page</button>
                </div>
            `;
        }
    }

    /**
     * Fill Template 1 with Pythagorean Triplet solution
     */
    fillTemplate1Pythagorean(data) {
        const { steps, finalAnswer, problemId } = data;

        console.log('📐 Filling Pythagorean template');

        // Problem title
        this.fillElement('.problem-title', 'Pythagorean Triplet Solution');

        // Fill each step
        steps.forEach((step, index) => {
            const stepContainer = this.querySelector(`[data-step="${step.stepNumber}"]`);
            if (!stepContainer) {
                console.warn(`Step container ${step.stepNumber} not found`);
                return;
            }

            // Show the step
            stepContainer.style.display = 'block';

            // Fill step title
            const titleEl = stepContainer.querySelector('.step-title');
            if (titleEl) titleEl.textContent = step.title;

            const content = step.content;

            // Step 1: Formula
            if (step.stepNumber === 1) {
                this.fillElementInContext(stepContainer, '.formula', content.formula || '');
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
            
            // Step 2: Find n
            else if (step.stepNumber === 2) {
                this.fillElementInContext(stepContainer, '.calculation', content.calculation || content.formula || '');
                
                // Fill substitution items
                if (content.substitution) {
                    const subContainer = stepContainer.querySelector('.substitution');
                    if (subContainer) {
                        subContainer.innerHTML = content.substitution
                            .map(item => `<div class="substitution-item">${item}</div>`)
                            .join('');
                    }
                }
                
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
            
            // Step 3: Calculate
            else if (step.stepNumber === 3) {
                if (content.substitution && content.substitution.length >= 2) {
                    const breakdownContainer = stepContainer.querySelector('.breakdown');
                    if (breakdownContainer) {
                        breakdownContainer.innerHTML = content.substitution
                            .map(item => `<div class="breakdown-item">${item}</div>`)
                            .join('');
                    }
                }
                
                this.fillElementInContext(stepContainer, '.calculation', content.calculation || '');
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
            
            // Step 4: Verification
            else if (step.stepNumber === 4) {
                this.fillElementInContext(stepContainer, '.formula', content.formula || '');
                
                if (content.substitution) {
                    const subContainer = stepContainer.querySelector('.substitution');
                    if (subContainer) {
                        subContainer.innerHTML = content.substitution
                            .map(item => `<div class="substitution-item">${item}</div>`)
                            .join('');
                    }
                }
                
                this.fillElementInContext(stepContainer, '.calculation', content.calculation || '');
                this.fillElementInContext(stepContainer, '.result', content.result || 'Verified ✓');
                
                // Add verified class
                stepContainer.classList.add('verified');
            }
        });

        // Fill final answer
        const finalAnswerEl = this.querySelector('.final-answer .answer-value');
        if (finalAnswerEl) {
            finalAnswerEl.textContent = finalAnswer.value + (finalAnswer.unit || '');
        }

        // Animate steps
        this.animateSteps();
    }

    /**
     * Fill Template 2 with Compound Interest solution
     */
    fillTemplate2CompoundInterest(data) {
        const { steps, finalAnswer, problemId } = data;

        console.log('💰 Filling Compound Interest template');

        // Problem title
        this.fillElement('.problem-title', 'Compound Interest Solution');

        // Fill each step
        steps.forEach((step, index) => {
            const stepContainer = this.querySelector(`[data-step="${step.stepNumber}"]`);
            if (!stepContainer) {
                console.warn(`Step container ${step.stepNumber} not found`);
                return;
            }

            // Show the step
            stepContainer.style.display = 'block';

            // Fill step title
            const titleEl = stepContainer.querySelector('.step-title');
            if (titleEl) titleEl.textContent = step.title;

            const content = step.content;

            // Step 1: Formula
            if (step.stepNumber === 1) {
                const formulaEl = stepContainer.querySelector('.formula');
                if (formulaEl) {
                    // Format power notation properly
                    let formula = content.formula || '';
                    formula = this.formatPowerNotation(formula);
                    formulaEl.innerHTML = formula;
                }
                
                const explanationEl = stepContainer.querySelector('.explanation-text');
                if (explanationEl) {
                    explanationEl.textContent = content.explanation || content.result || '';
                }
            }
            
            // Step 2: Substitution
            else if (step.stepNumber === 2) {
                const formulaEl = stepContainer.querySelector('.formula');
                if (formulaEl) {
                    let formula = content.formula || '';
                    formula = this.formatPowerNotation(formula);
                    formulaEl.innerHTML = formula;
                }
                
                // Fill values list
                if (content.substitution) {
                    const valuesContainer = stepContainer.querySelector('.values-list');
                    if (valuesContainer) {
                        valuesContainer.innerHTML = content.substitution
                            .map(item => `<div class="value-item">${item}</div>`)
                            .join('');
                    }
                }
            }
            
            // Step 3: Simplify base
            else if (step.stepNumber === 3) {
                this.fillElementInContext(stepContainer, '.calculation', 
                    this.formatPowerNotation(content.calculation || content.formula || ''));
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
            
            // Step 4: Power calculation (HIGHLIGHTED)
            else if (step.stepNumber === 4) {
                stepContainer.classList.add('highlighted');
                
                // Parse power calculation
                if (content.power) {
                    const powerCalc = stepContainer.querySelector('.power-calculation');
                    if (powerCalc) {
                        const baseEl = powerCalc.querySelector('.base');
                        const exponentEl = powerCalc.querySelector('.exponent');
                        const resultEl = powerCalc.querySelector('.result');
                        
                        if (baseEl) baseEl.textContent = content.power.base || '';
                        if (exponentEl) exponentEl.textContent = content.power.exponent || '';
                        if (resultEl) resultEl.textContent = content.power.result || content.result || '';
                    }
                } else if (content.calculation) {
                    // Try to parse from calculation string
                    const match = content.calculation.match(/\(([^)]+)\)\^(\d+)\s*=\s*(.+)/);
                    if (match) {
                        const powerCalc = stepContainer.querySelector('.power-calculation');
                        if (powerCalc) {
                            const baseEl = powerCalc.querySelector('.base');
                            const exponentEl = powerCalc.querySelector('.exponent');
                            const resultEl = powerCalc.querySelector('.result');
                            
                            if (baseEl) baseEl.textContent = match[1];
                            if (exponentEl) exponentEl.textContent = match[2];
                            if (resultEl) resultEl.textContent = match[3];
                        }
                    }
                }
                
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
            
            // Step 5 & 6: Final calculations
            else {
                this.fillElementInContext(stepContainer, '.calculation', content.calculation || '');
                this.fillElementInContext(stepContainer, '.result', content.result || '');
            }
        });

        // Fill final answer
        const finalAnswerEl = this.querySelector('.final-answer .answer-value');
        if (finalAnswerEl) {
            finalAnswerEl.textContent = finalAnswer.value + (finalAnswer.unit || '');
        }

        // Animate steps
        this.animateSteps();
    }

    /**
     * Fill Template 1 with Simple Interest solution
     */
    fillTemplate1SimpleInterest(data) {
        const { steps, finalAnswer, problemId } = data;

        console.log('📊 Filling Simple Interest template');

        // Problem title
        this.fillElement('.problem-title', 'Simple Interest Solution');

        // Fill each step (similar to Pythagorean but with SI-specific content)
        steps.forEach((step, index) => {
            const stepContainer = this.querySelector(`[data-step="${step.stepNumber}"]`);
            if (!stepContainer) {
                console.warn(`Step container ${step.stepNumber} not found`);
                return;
            }

            // Show the step
            stepContainer.style.display = 'block';

            // Fill step title
            const titleEl = stepContainer.querySelector('.step-title');
            if (titleEl) titleEl.textContent = step.title;

            const content = step.content;

            // Fill based on content type
            if (content.formula) {
                this.fillElementInContext(stepContainer, '.formula', content.formula);
            }

            if (content.calculation) {
                this.fillElementInContext(stepContainer, '.calculation', content.calculation);
            }

            if (content.breakdown) {
                const breakdownContainer = stepContainer.querySelector('.breakdown');
                if (breakdownContainer) {
                    breakdownContainer.innerHTML = content.breakdown
                        .map(item => `<div class="breakdown-item">${item}</div>`)
                        .join('');
                }
            }

            if (content.substitution) {
                const subContainer = stepContainer.querySelector('.substitution');
                if (subContainer) {
                    subContainer.innerHTML = content.substitution
                        .map(item => `<div class="substitution-item">${item}</div>`)
                        .join('');
                }
            }

            this.fillElementInContext(stepContainer, '.result', content.result || '');
        });

        // Fill final answer
        const finalAnswerEl = this.querySelector('.final-answer .answer-value');
        if (finalAnswerEl) {
            finalAnswerEl.textContent = finalAnswer.value + (finalAnswer.unit || '');
        }

        // Animate steps
        this.animateSteps();
    }

    /**
     * Format power notation (replace ^ with superscript)
     */
    formatPowerNotation(text) {
        if (!text) return '';
        
        // Convert ^2 to ² etc.
        const superscripts = {
            '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
            '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
        };

        return text.replace(/\^(\d+)/g, (match, num) => {
            return num.split('').map(d => superscripts[d] || d).join('');
        });
    }

    /**
     * Fill element by selector
     */
    fillElement(selector, content) {
        const element = this.templateContainer.querySelector(selector);
        if (element) {
            if (content.includes('<')) {
                element.innerHTML = content;
            } else {
                element.textContent = content;
            }
        } else {
            console.warn(`Element not found: ${selector}`);
        }
    }

    /**
     * Fill element within a context (like a step container)
     */
    fillElementInContext(context, selector, content) {
        const element = context.querySelector(selector);
        if (element) {
            if (typeof content === 'string' && content.includes('<')) {
                element.innerHTML = content;
            } else {
                element.textContent = content;
            }
        }
    }

    /**
     * Query selector wrapper
     */
    querySelector(selector) {
        return this.templateContainer.querySelector(selector);
    }

    /**
     * Animate steps sequentially
     */
    async animateSteps() {
        if (!config.ui.enableAnimations) return;

        const steps = this.templateContainer.querySelectorAll('[data-step]');
        
        for (let i = 0; i < steps.length; i++) {
            if (steps[i].style.display !== 'none') {
                await this.delay(config.ui.showStepDelay);
                steps[i].classList.add('fade-in');
            }
        }

        // Animate final answer
        const finalAnswer = this.templateContainer.querySelector('.final-answer');
        if (finalAnswer) {
            await this.delay(config.ui.showStepDelay);
            finalAnswer.classList.add('fade-in', 'pulse');
        }
    }

    /**
     * Show solution action buttons
     */
    showSolutionActions() {
        const actionsContainer = document.getElementById('solution-actions');
        if (actionsContainer) {
            actionsContainer.style.display = 'flex';
        }
    }

    /**
     * Delay helper
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Clear template
     */
    clear() {
        if (this.templateContainer) {
            this.templateContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <p>Select a problem type and enter values to see the solution</p>
                </div>
            `;
        }

        // Hide solution actions
        const actionsContainer = document.getElementById('solution-actions');
        if (actionsContainer) {
            actionsContainer.style.display = 'none';
        }
    }
}

// Create global instance
let templateFiller;
document.addEventListener('DOMContentLoaded', () => {
    templateFiller = new TemplateFiller();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TemplateFiller;
}