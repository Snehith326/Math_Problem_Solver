// models/Step.js
const { STEP_TYPES } = require('../utils/constants');

class Step {
  constructor(stepNumber, title) {
    this.stepNumber = stepNumber;  // 1, 2, 3, etc.
    this.title = title;            // "Find value of n"
    this.type = '';                // 'formula', 'calculation', 'substitution', 'simplification'
    
    // Content of the step
    this.content = {
      formula: '',           // The formula being used: "2n = 12"
      substitution: [],      // Values being substituted: ["n = 12/2"]
      calculation: '',       // The calculation: "n = 6"
      result: ''            // Final result of this step: "6"
    };
    
    // Visual representation (for template mapping)
    this.visual = {
      boxes: [],      // Array of box objects to display
      arrows: [],     // Array of arrow directions
      highlights: []  // Elements to highlight
    };
  }

  // ============================================
  // SET STEP TYPE
  // ============================================
  setType(type) {
    const validTypes = Object.values(STEP_TYPES);
    if (!validTypes.includes(type)) {
      throw new Error(`Invalid step type. Must be one of: ${validTypes.join(', ')}`);
    }
    this.type = type;
    return this; // Allow method chaining
  }

  // ============================================
  // SET CONTENT
  // ============================================
  setContent(content) {
    // Merge new content with existing
    this.content = {
      ...this.content,
      ...content
    };
    return this; // Allow method chaining
  }

  // ============================================
  // SET VISUAL DATA
  // ============================================
  setVisual(visual) {
    // Merge new visual data with existing
    this.visual = {
      ...this.visual,
      ...visual
    };
    return this; // Allow method chaining
  }

  // ============================================
  // ADD A BOX TO VISUAL
  // ============================================
  addBox(boxType, content, highlighted = false) {
    this.visual.boxes.push({
      type: boxType,
      content: content,
      highlighted: highlighted
    });
    return this;
  }

  // ============================================
  // ADD AN ARROW TO VISUAL
  // ============================================
  addArrow(direction, label = '') {
    this.visual.arrows.push({
      direction: direction,
      label: label
    });
    return this;
  }

  // ============================================
  // ADD HIGHLIGHT
  // ============================================
  addHighlight(element) {
    this.visual.highlights.push(element);
    return this;
  }

  // ============================================
  // VALIDATE STEP
  // ============================================
  validate() {
    if (!this.stepNumber || this.stepNumber < 1) {
      throw new Error('Step number must be a positive integer');
    }

    if (!this.title || this.title.trim() === '') {
      throw new Error('Step title is required');
    }

    if (!this.type) {
      throw new Error('Step type is required');
    }

    return true;
  }

  // ============================================
  // CONVERT TO JSON
  // ============================================
  toJSON() {
    return {
      stepNumber: this.stepNumber,
      title: this.title,
      type: this.type,
      content: this.content,
      visual: this.visual
    };
  }
}

module.exports = Step;