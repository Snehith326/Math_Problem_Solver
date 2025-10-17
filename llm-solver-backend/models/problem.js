// models/Problem.js
const { PROBLEM_TYPES, TEMPLATE_TYPES } = require('../utils/constants');

class Problem {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.type = data.type; // 'pythagorean_triplet', 'simple_interest', 'compound_interest'
    this.templateType = data.templateType; // 'template_1' or 'template_2'
    this.question = {
      text: data.question?.text || '',
      given: data.question?.given || [],
      toFind: data.question?.toFind || ''
    };
    this.inputData = data.inputData || {}; // Raw input values like { principal: 5000, rate: 10 }
    this.createdAt = new Date();
  }

  // ============================================
  // GENERATE UNIQUE ID
  // ============================================
  generateId() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 9);
    return `prob_${timestamp}_${random}`;
  }

  // ============================================
  // VALIDATE PROBLEM DATA
  // ============================================
  validate() {
    // Check if type is valid
    const validTypes = Object.values(PROBLEM_TYPES);
    if (!this.type) {
      throw new Error('Problem type is required');
    }
    if (!validTypes.includes(this.type)) {
      throw new Error(`Invalid problem type. Must be one of: ${validTypes.join(', ')}`);
    }

    // Check if template type is valid
    const validTemplates = Object.values(TEMPLATE_TYPES);
    if (!this.templateType) {
      throw new Error('Template type is required');
    }
    if (!validTemplates.includes(this.templateType)) {
      throw new Error(`Invalid template type. Must be one of: ${validTemplates.join(', ')}`);
    }

    // Check if question text exists
    if (!this.question.text) {
      throw new Error('Question text is required');
    }

    // Check if input data exists
    if (!this.inputData || Object.keys(this.inputData).length === 0) {
      throw new Error('Input data is required');
    }

    return true;
  }

  // ============================================
  // GET PROBLEM AS JSON
  // ============================================
  toJSON() {
    return {
      id: this.id,
      type: this.type,
      templateType: this.templateType,
      question: this.question,
      inputData: this.inputData,
      createdAt: this.createdAt
    };
  }
}

module.exports = Problem;