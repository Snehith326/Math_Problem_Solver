// models/Solution.js

class Solution {
  constructor(problemId) {
    this.problemId = problemId;  // Links solution to problem
    this.steps = [];             // Array of Step objects
    this.finalAnswer = {
      value: '',                 // The answer: "6", "(12, 35, 37)", etc.
      unit: '',                  // Unit if any: "₹", "%", etc.
      highlighted: true          // Should it be highlighted in template?
    };
    this.templateData = null;    // Will be set by templateMapper
    this.createdAt = new Date();
  }

  // ============================================
  // ADD A STEP TO SOLUTION
  // ============================================
  addStep(step) {
    // Can accept Step object or plain JSON
    if (typeof step === 'object') {
      this.steps.push(step);
    } else {
      throw new Error('Step must be an object');
    }
    return this; // Allow method chaining
  }

  // ============================================
  // ADD MULTIPLE STEPS AT ONCE
  // ============================================
  addSteps(steps) {
    if (!Array.isArray(steps)) {
      throw new Error('Steps must be an array');
    }
    steps.forEach(step => this.addStep(step));
    return this;
  }

  // ============================================
  // SET FINAL ANSWER
  // ============================================
  setFinalAnswer(value, unit = '') {
    this.finalAnswer = {
      value: value,
      unit: unit,
      highlighted: true
    };
    return this;
  }

  // ============================================
  // SET TEMPLATE DATA
  // ============================================
  setTemplateData(data) {
    this.templateData = data;
    return this;
  }

  // ============================================
  // GET TOTAL NUMBER OF STEPS
  // ============================================
  getStepCount() {
    return this.steps.length;
  }

  // ============================================
  // GET SPECIFIC STEP BY NUMBER
  // ============================================
  getStep(stepNumber) {
    return this.steps.find(step => step.stepNumber === stepNumber);
  }

  // ============================================
  // CHECK IF SOLUTION IS COMPLETE
  // ============================================
  isComplete() {
    return this.steps.length > 0 && this.finalAnswer.value !== '';
  }

  // ============================================
  // VALIDATE SOLUTION
  // ============================================
  validate() {
    if (!this.problemId) {
      throw new Error('Problem ID is required');
    }

    if (this.steps.length === 0) {
      throw new Error('Solution must have at least one step');
    }

    if (!this.finalAnswer.value) {
      throw new Error('Final answer is required');
    }

    // Check if step numbers are sequential
    for (let i = 0; i < this.steps.length; i++) {
      const expectedStepNumber = i + 1;
      const actualStepNumber = this.steps[i].stepNumber;
      
      if (actualStepNumber !== expectedStepNumber) {
        throw new Error(`Step numbers must be sequential. Expected ${expectedStepNumber}, got ${actualStepNumber}`);
      }
    }

    return true;
  }

  // ============================================
  // CONVERT TO JSON
  // ============================================
  toJSON() {
    return {
      problemId: this.problemId,
      steps: this.steps,
      finalAnswer: this.finalAnswer,
      templateData: this.templateData,
      stepCount: this.getStepCount(),
      isComplete: this.isComplete(),
      createdAt: this.createdAt
    };
  }

  // ============================================
  // GET SUMMARY (for debugging/logging)
  // ============================================
  getSummary() {
    return {
      problemId: this.problemId,
      totalSteps: this.getStepCount(),
      finalAnswer: `${this.finalAnswer.value}${this.finalAnswer.unit}`,
      isComplete: this.isComplete()
    };
  }
}

module.exports = Solution;