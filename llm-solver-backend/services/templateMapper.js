// services/templateMapper.js

const { STEP_TYPES } = require('../utils/constants');

/**
 * Template Mapper - Maps solution objects to specific template formats
 * 
 * Templates:
 * - Template 1: Verification/Triplet (Pythagorean, etc.)
 * - Template 2: Powers/Exponential (Compound Interest)
 * - Template 3: Linear/Division (Simple Interest)
 */
class TemplateMapper {
  /**
   * Map a solution to a template format
   * @param {Solution} solution - Solution object from solver
   * @param {number} templateType - Template type (1, 2, or 3)
   * @returns {Object} - Formatted solution ready for frontend
   */
  mapToTemplate(solution, templateType) {
    // Validate solution
    solution.validate();

    // Map to appropriate template
    switch (templateType) {
      case 1:
        return this.mapToTemplate1(solution);
      case 2:
        return this.mapToTemplate2(solution);
      case 3:
        return this.mapToTemplate3(solution);
      default:
        throw new Error(`Invalid template type: ${templateType}`);
    }
  }

  /**
   * Template 1: Verification/Triplet Template
   * Used for: Pythagorean triplets, verifications
   * 
   * Format: Formula → Find values → Calculate → Verify
   */
  mapToTemplate1(solution) {
    const mapped = {
      templateType: 1,
      templateName: 'Verification Template',
      problemId: solution.problemId,
      totalSteps: solution.getStepCount(),
      steps: [],
      finalAnswer: solution.finalAnswer,
      metadata: {
        hasVerification: true,
        hasFormula: true,
        difficulty: 'medium'
      }
    };

    // Map each step with template-specific formatting
    solution.steps.forEach((step, index) => {
      const mappedStep = {
        stepNumber: step.stepNumber,
        title: step.title,
        type: step.type,
        content: this.formatForTemplate1(step),
        visualization: this.getVisualizationForStep(step, 1)
      };

      mapped.steps.push(mappedStep);
    });

    return mapped;
  }

  /**
   * Template 2: Powers/Exponential Template
   * Used for: Compound Interest, exponential growth
   * 
   * Format: Formula → Substitute → Powers → Calculate → Result
   */
  mapToTemplate2(solution) {
    const mapped = {
      templateType: 2,
      templateName: 'Powers/Exponential Template',
      problemId: solution.problemId,
      totalSteps: solution.getStepCount(),
      steps: [],
      finalAnswer: solution.finalAnswer,
      metadata: {
        hasExponents: true,
        hasFormula: true,
        difficulty: 'hard'
      }
    };

    solution.steps.forEach((step, index) => {
      const mappedStep = {
        stepNumber: step.stepNumber,
        title: step.title,
        type: step.type,
        content: this.formatForTemplate2(step),
        visualization: this.getVisualizationForStep(step, 2),
        highlight: this.shouldHighlightStep(step, 2)
      };

      mapped.steps.push(mappedStep);
    });

    return mapped;
  }

  /**
   * Template 3: Linear/Division Template
   * Used for: Simple Interest, linear calculations
   * 
   * Format: Formula → Substitute → Multiply → Divide → Result
   */
  mapToTemplate3(solution) {
    const mapped = {
      templateType: 3,
      templateName: 'Linear/Division Template',
      problemId: solution.problemId,
      totalSteps: solution.getStepCount(),
      steps: [],
      finalAnswer: solution.finalAnswer,
      metadata: {
        hasMultiplication: true,
        hasDivision: true,
        hasFormula: true,
        difficulty: 'easy'
      }
    };

    solution.steps.forEach((step, index) => {
      const mappedStep = {
        stepNumber: step.stepNumber,
        title: step.title,
        type: step.type,
        content: this.formatForTemplate3(step),
        visualization: this.getVisualizationForStep(step, 3),
        showProgress: index > 0 // Show progress bar after first step
      };

      mapped.steps.push(mappedStep);
    });

    return mapped;
  }

  // ====== FORMAT HELPERS FOR EACH TEMPLATE ======

  /**
   * Format step content for Template 1 (Verification)
   */
  formatForTemplate1(step) {
    const formatted = { ...step.content };

    // Add template-specific formatting
    if (step.type === STEP_TYPES.FORMULA) {
      formatted.display = 'formula-box';
      formatted.color = 'blue';
    } else if (step.type === STEP_TYPES.CALCULATION) {
      formatted.display = 'calculation-steps';
      formatted.showWorkings = true;
    } else if (step.type === STEP_TYPES.VERIFICATION) {
      formatted.display = 'verification-box';
      formatted.color = 'green';
      formatted.icon = '✓';
    }

    return formatted;
  }

  /**
   * Format step content for Template 2 (Powers/Exponential)
   */
  formatForTemplate2(step) {
    const formatted = { ...step.content };

    // Add template-specific formatting
    if (step.type === STEP_TYPES.FORMULA) {
      formatted.display = 'formula-box';
      formatted.color = 'purple';
      formatted.showExponent = true;
    } else if (step.type === STEP_TYPES.SUBSTITUTION) {
      formatted.display = 'substitution-box';
      formatted.color = 'blue';
    } else if (step.type === STEP_TYPES.POWER) {
      formatted.display = 'power-calculation';
      formatted.color = 'orange';
      formatted.highlight = true;
      formatted.showBase = true;
      formatted.showExponent = true;
    } else if (step.type === STEP_TYPES.CALCULATION) {
      formatted.display = 'calculation-steps';
      formatted.showWorkings = true;
    }

    // Format power notation if present
    if (formatted.power) {
      formatted.powerNotation = this.formatPowerNotation(formatted.power);
    }

    return formatted;
  }

  /**
   * Format step content for Template 3 (Linear/Division)
   */
  formatForTemplate3(step) {
    const formatted = { ...step.content };

    // Add template-specific formatting
    if (step.type === STEP_TYPES.FORMULA) {
      formatted.display = 'formula-box';
      formatted.color = 'teal';
    } else if (step.type === STEP_TYPES.SUBSTITUTION) {
      formatted.display = 'substitution-box';
      formatted.color = 'blue';
      formatted.showValues = true;
    } else if (step.type === STEP_TYPES.CALCULATION) {
      formatted.display = 'step-by-step';
      formatted.showBreakdown = true;
      
      // Highlight division steps
      if (step.title.toLowerCase().includes('divide')) {
        formatted.color = 'orange';
        formatted.icon = '÷';
      }
    }

    // Format fractions if present
    if (formatted.calculation && formatted.calculation.includes('/')) {
      formatted.showAsFraction = true;
    }

    return formatted;
  }

  // ====== VISUALIZATION HELPERS ======

  /**
   * Get visualization config for a step
   */
  getVisualizationForStep(step, templateType) {
    const viz = {
      enabled: false,
      type: null,
      config: {}
    };

    // Template 1: Show triangle for verification
    if (templateType === 1 && step.type === STEP_TYPES.VERIFICATION) {
      viz.enabled = true;
      viz.type = 'triangle';
      viz.config = {
        showLabels: true,
        highlightHypotenuse: true
      };
    }

    // Template 2: Show exponential curve
    if (templateType === 2 && step.type === STEP_TYPES.POWER) {
      viz.enabled = true;
      viz.type = 'exponential-curve';
      viz.config = {
        showGrowth: true,
        animate: true
      };
    }

    // Template 3: Show bar chart for amounts
    if (templateType === 3 && step.title.toLowerCase().includes('amount')) {
      viz.enabled = true;
      viz.type = 'bar-chart';
      viz.config = {
        showComparison: true,
        colors: ['#3b82f6', '#10b981']
      };
    }

    return viz;
  }

  /**
   * Determine if step should be highlighted
   */
  shouldHighlightStep(step, templateType) {
    // Highlight power calculations in Template 2
    if (templateType === 2 && step.type === STEP_TYPES.POWER) {
      return true;
    }

    // Highlight final calculations
    if (step.title.toLowerCase().includes('final') || 
        step.title.toLowerCase().includes('calculate')) {
      return true;
    }

    return false;
  }

  /**
   * Format power notation for display
   * Example: { base: 1.1, exponent: 2 } → "1.1²"
   */
  formatPowerNotation(power) {
    if (!power || !power.base || !power.exponent) {
      return null;
    }

    const superscripts = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
    };

    const expStr = power.exponent.toString();
    const superscript = expStr.split('').map(d => superscripts[d] || d).join('');

    return {
      display: `${power.base}${superscript}`,
      html: `${power.base}<sup>${power.exponent}</sup>`,
      latex: `${power.base}^{${power.exponent}}`
    };
  }

  /**
   * Get template recommendation based on problem type
   */
  static recommendTemplate(problemType) {
    const recommendations = {
      'pythagorean': 1,
      'triplet': 1,
      'verification': 1,
      'compound-interest': 2,
      'compound': 2,
      'exponential': 2,
      'power': 2,
      'simple-interest': 3,
      'simple': 3,
      'linear': 3,
      'division': 3
    };

    const type = problemType.toLowerCase().replace(/\s+/g, '-');
    
    for (const [key, template] of Object.entries(recommendations)) {
      if (type.includes(key)) {
        return template;
      }
    }

    // Default to Template 3 (most versatile)
    return 3;
  }

  /**
   * Validate template compatibility
   */
  validateTemplateCompatibility(solution, templateType) {
    const errors = [];

    // Template 1 checks
    if (templateType === 1) {
      const hasVerification = solution.steps.some(s => s.type === STEP_TYPES.VERIFICATION);
      if (!hasVerification) {
        errors.push('Template 1 requires a verification step');
      }
    }

    // Template 2 checks
    if (templateType === 2) {
      const hasPowers = solution.steps.some(s => 
        s.type === STEP_TYPES.POWER || 
        (s.content && s.content.power)
      );
      if (!hasPowers) {
        errors.push('Template 2 requires power/exponential calculations');
      }
    }

    // Template 3 checks
    if (templateType === 3) {
      const hasCalculation = solution.steps.some(s => s.type === STEP_TYPES.CALCULATION);
      if (!hasCalculation) {
        errors.push('Template 3 requires calculation steps');
      }
    }

    return {
      isCompatible: errors.length === 0,
      errors
    };
  }

  /**
   * Get template metadata
   */
  static getTemplateInfo(templateType) {
    const templates = {
      1: {
        name: 'Verification Template',
        description: 'For problems requiring verification and triplet calculations',
        useCases: ['Pythagorean Triplets', 'Verifications', 'Triple checks'],
        difficulty: 'Medium',
        color: 'blue'
      },
      2: {
        name: 'Powers/Exponential Template',
        description: 'For problems involving powers and exponential growth',
        useCases: ['Compound Interest', 'Exponential Growth', 'Powers'],
        difficulty: 'Hard',
        color: 'purple'
      },
      3: {
        name: 'Linear/Division Template',
        description: 'For linear calculations with multiplication and division',
        useCases: ['Simple Interest', 'Linear Equations', 'Proportions'],
        difficulty: 'Easy',
        color: 'teal'
      }
    };

    return templates[templateType] || null;
  }
}

module.exports = new TemplateMapper();