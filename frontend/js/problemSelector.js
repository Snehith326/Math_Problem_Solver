// public/js/problemSelector.js
// Handles problem selection and input form generation

class ProblemSelector {
  constructor() {
    this.currentProblemType = null;
    this.formContainer = document.getElementById('input-form');
    this.problemSelect = document.getElementById('problem-type');
    this.solveButton = document.getElementById('solve-btn');
    this.buttonGroup = document.getElementById('button-group');
    this.selectorSection = document.getElementById('selector-section');
    this.templateSection = document.getElementById('template-section');
    this.templateContainer = document.getElementById('template-container');
    this.backButton = document.getElementById('back-btn');
    this.resetButton = document.getElementById('reset-btn');
    
    this.init();
  }

  /**
   * Initialize the problem selector
   */
  init() {
    this.populateProblemDropdown();
    this.attachEventListeners();
  }

  /**
   * Populate the problem type dropdown
   */
  populateProblemDropdown() {
    const problemTypes = Object.keys(config.problemTypes);
    
    // Clear existing options except the first one
    this.problemSelect.innerHTML = '<option value="">-- Select Problem Type --</option>';
    
    problemTypes.forEach(type => {
      const problemConfig = config.problemTypes[type];
      const option = document.createElement('option');
      option.value = type;
      option.textContent = problemConfig.name;
      this.problemSelect.appendChild(option);
    });
  }

  /**
   * Attach event listeners
   */
  attachEventListeners() {
    // Problem selection change
    this.problemSelect.addEventListener('change', (e) => {
      this.onProblemChange(e.target.value);
    });

    // Solve button click
    this.solveButton.addEventListener('click', () => {
      this.onSolveClick();
    });

    // Reset button click
    if (this.resetButton) {
      this.resetButton.addEventListener('click', () => {
        this.reset();
      });
    }

    // Back button click
    if (this.backButton) {
      this.backButton.addEventListener('click', () => {
        this.showSelector();
      });
    }

    // Submit with Enter key on inputs
    this.formContainer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.onSolveClick();
      }
    });
  }

  /**
   * Handle problem type change
   */
  onProblemChange(problemType) {
    if (!problemType) {
      this.formContainer.innerHTML = '';
      this.solveButton.disabled = true;
      if (this.buttonGroup) this.buttonGroup.style.display = 'none';
      return;
    }

    this.currentProblemType = problemType;
    this.generateInputForm(problemType);
    this.solveButton.disabled = false;
    if (this.buttonGroup) this.buttonGroup.style.display = 'flex';
  }

  /**
   * Generate dynamic input form based on problem type
   */
  generateInputForm(problemType) {
    const problemConfig = config.problemTypes[problemType];
    
    if (!problemConfig) {
      console.error('Invalid problem type:', problemType);
      return;
    }

    // Clear existing form
    this.formContainer.innerHTML = '';

    // Add problem description
    const description = document.createElement('p');
    description.className = 'problem-description';
    description.textContent = problemConfig.description;
    this.formContainer.appendChild(description);

    // Add note if exists
    if (problemConfig.note) {
      const note = document.createElement('p');
      note.className = 'problem-note';
      note.innerHTML = `<strong>Note:</strong> ${problemConfig.note}`;
      this.formContainer.appendChild(note);
    }

    // Create form fields
    const fieldsContainer = document.createElement('div');
    fieldsContainer.className = 'form-fields';

    problemConfig.inputs.forEach(input => {
      const fieldGroup = this.createFormField(input);
      fieldsContainer.appendChild(fieldGroup);
    });

    this.formContainer.appendChild(fieldsContainer);

    // Add template indicator
    const templateInfo = document.createElement('div');
    templateInfo.className = 'template-info';
    const templateCfg = config.templates[problemConfig.template];
    if (templateCfg) {
      templateInfo.innerHTML = `
        <span class="template-badge">Template ${problemConfig.template}</span>
        <span class="template-name">${templateCfg.name}</span>
      `;
      this.formContainer.appendChild(templateInfo);
    }
  }

  /**
   * Create a single form field
   */
  createFormField(inputConfig) {
    const fieldGroup = document.createElement('div');
    fieldGroup.className = 'form-group';

    // Label
    const label = document.createElement('label');
    label.textContent = inputConfig.label;
    if (inputConfig.required) {
      label.innerHTML += ' <span class="required">*</span>';
    }
    fieldGroup.appendChild(label);

    // Input
    const input = document.createElement('input');
    input.type = inputConfig.type;
    input.name = inputConfig.name;
    input.placeholder = inputConfig.placeholder;
    input.className = 'form-input';
    
    if (inputConfig.required) {
      input.required = true;
    }

    if (inputConfig.validation) {
      if (inputConfig.validation.min) {
        input.min = inputConfig.validation.min;
      }
      if (inputConfig.validation.max) {
        input.max = inputConfig.validation.max;
      }
    }

    fieldGroup.appendChild(input);

    return fieldGroup;
  }

  /**
   * Get form data as object
   */
  getFormData() {
    const formData = {};
    const inputs = this.formContainer.querySelectorAll('.form-input');
    
    inputs.forEach(input => {
      const value = input.value.trim();
      
      // Only include non-empty values
      if (value !== '') {
        formData[input.name] = parseFloat(value);
      }
    });

    return formData;
  }

  /**
   * Validate form data
   */
  validateForm() {
    const problemConfig = config.problemTypes[this.currentProblemType];
    const formData = this.getFormData();
    const errors = [];

    // Check required fields
    problemConfig.inputs.forEach(input => {
      if (input.required && !formData[input.name]) {
        errors.push(`${input.label} is required`);
      }
    });

    // Special validation for pythagorean (must be even)
    if (this.currentProblemType === 'pythagorean') {
      const givenNumber = formData.givenNumber;
      if (givenNumber && givenNumber % 2 !== 0) {
        errors.push('Given number must be even');
      }
      if (givenNumber && givenNumber < 2) {
        errors.push('Given number must be at least 2');
      }
    }

    // Special validation for interest problems (need at least 3 values)
    if (this.currentProblemType.includes('interest')) {
      const valueCount = Object.keys(formData).length;
      if (valueCount < 3) {
        errors.push('Please provide at least 3 values');
      }
    }

    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * Handle solve button click
   */
  async onSolveClick() {
    if (!this.currentProblemType) {
      this.showError('Please select a problem type');
      return;
    }

    // Validate form
    const validation = this.validateForm();
    if (!validation.isValid) {
      this.showError(validation.errors.join('\n'));
      return;
    }

    // Get form data
    const inputData = this.getFormData();

    // Show loading state
    this.setLoadingState(true);

    try {
      // Call API
      const response = await api.solveProblem(this.currentProblemType, inputData);

      if (response.success) {
        // Use templateFiller to load and fill template
        await templateFiller.loadAndFill(this.currentProblemType, response.data);
        // Show template section
        this.showTemplate();
        // Scroll to solution
        this.scrollToSolution();
      } else {
        this.showError(response.error || 'Failed to solve problem');
      }

    } catch (error) {
      console.error('Error solving problem:', error);
      this.showError(error.message || 'An error occurred while solving the problem');
    } finally {
      this.setLoadingState(false);
    }
  }

  /**
   * Set loading state
   */
  setLoadingState(isLoading) {
    this.solveButton.disabled = isLoading;
    
    if (isLoading) {
      this.solveButton.innerHTML = '<span class="spinner"></span> Solving...';
      document.getElementById('template-container').innerHTML = 
        '<div class="loading">Processing your solution...</div>';
    } else {
      this.solveButton.textContent = '🚀 Solve & Show Template';
    }
  }

  /**
   * Show error message
   */
  showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    // Remove existing error
    const existingError = this.formContainer.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    this.formContainer.insertBefore(errorDiv, this.formContainer.firstChild);

    // Auto-remove after 5 seconds
    setTimeout(() => errorDiv.remove(), 5000);
  }

  /**
   * Scroll to solution smoothly
   */
  scrollToSolution() {
    const solutionContainer = document.getElementById('template-container');
    solutionContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Reset form
   */
  reset() {
    this.problemSelect.value = '';
    this.formContainer.innerHTML = '';
    this.currentProblemType = null;
    this.solveButton.disabled = true;
    if (this.buttonGroup) this.buttonGroup.style.display = 'none';
    if (typeof templateFiller !== 'undefined') {
      templateFiller.clear();
    }
    this.showSelector();
  }

  /**
   * Show template view and hide selector
   */
  showTemplate() {
    if (this.selectorSection) this.selectorSection.style.display = 'none';
    if (this.templateSection) this.templateSection.style.display = 'block';
  }

  /**
   * Show selector view and hide template
   */
  showSelector() {
    if (this.templateSection) this.templateSection.style.display = 'none';
    if (this.selectorSection) this.selectorSection.style.display = 'block';
  }
}

// Initialize when DOM is ready
let problemSelector;
document.addEventListener('DOMContentLoaded', () => {
  problemSelector = new ProblemSelector();
});