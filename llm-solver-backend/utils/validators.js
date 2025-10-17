// utils/validators.js

const validators = {
  
  // ============================================
  // VALIDATE PYTHAGOREAN TRIPLET INPUT
  // ============================================
  validatePythagoreanInput(data) {
    // Check if givenNumber exists
    if (!data.givenNumber) {
      throw new Error('Given number is required');
    }

    // Check if it's a number
    if (typeof data.givenNumber !== 'number' || isNaN(data.givenNumber)) {
      throw new Error('Given number must be a valid number');
    }

    // Check if it's positive
    if (data.givenNumber <= 0) {
      throw new Error('Given number must be positive');
    }

    // Check if it's an even number (for 2n formula)
    if (data.givenNumber % 2 !== 0) {
      throw new Error('Given number must be even for Pythagorean triplet using 2n formula');
    }

    return true;
  },

  // ============================================
  // VALIDATE SIMPLE INTEREST INPUT
  // ============================================
  validateSimpleInterestInput(data) {
    // For SI, we need at least 3 out of 4 values: P, R, T, SI
    const { principal, rate, time, interest } = data;
    
    let providedCount = 0;
    if (principal !== undefined && principal !== null) providedCount++;
    if (rate !== undefined && rate !== null) providedCount++;
    if (time !== undefined && time !== null) providedCount++;
    if (interest !== undefined && interest !== null) providedCount++;

    // Need at least 3 values to calculate the 4th
    if (providedCount < 3) {
      throw new Error('At least 3 values are required (Principal, Rate, Time, or Interest)');
    }

    // Validate each provided value
    if (principal !== undefined && principal !== null) {
      if (typeof principal !== 'number' || principal <= 0) {
        throw new Error('Principal must be a positive number');
      }
    }

    if (rate !== undefined && rate !== null) {
      if (typeof rate !== 'number' || rate < 0 || rate > 100) {
        throw new Error('Rate must be a number between 0 and 100');
      }
    }

    if (time !== undefined && time !== null) {
      if (typeof time !== 'number' || time <= 0) {
        throw new Error('Time must be a positive number');
      }
    }

    if (interest !== undefined && interest !== null) {
      if (typeof interest !== 'number' || interest < 0) {
        throw new Error('Interest must be a non-negative number');
      }
    }

    return true;
  },

  // ============================================
  // VALIDATE COMPOUND INTEREST INPUT
  // ============================================
  validateCompoundInterestInput(data) {
    const { principal, rate, time, amount } = data;

    // Count how many values are provided
    let providedCount = 0;
    if (principal !== undefined && principal !== null) providedCount++;
    if (rate !== undefined && rate !== null) providedCount++;
    if (time !== undefined && time !== null) providedCount++;
    if (amount !== undefined && amount !== null) providedCount++;

    // Need at least 3 values
    if (providedCount < 3) {
      throw new Error('At least 3 values are required (Principal, Rate, Time, or Amount)');
    }

    // Validate principal
    if (principal !== undefined && principal !== null) {
      if (typeof principal !== 'number' || principal <= 0) {
        throw new Error('Principal must be a positive number');
      }
    }

    // Validate rate
    if (rate !== undefined && rate !== null) {
      if (typeof rate !== 'number' || rate < 0 || rate > 100) {
        throw new Error('Rate must be a number between 0 and 100');
      }
    }

    // Validate time
    if (time !== undefined && time !== null) {
      if (typeof time !== 'number' || time <= 0) {
        throw new Error('Time must be a positive number');
      }
    }

    // Validate amount
    if (amount !== undefined && amount !== null) {
      if (typeof amount !== 'number' || amount <= 0) {
        throw new Error('Amount must be a positive number');
      }

      // Amount should be greater than principal
      if (principal !== undefined && amount <= principal) {
        throw new Error('Amount must be greater than Principal in compound interest');
      }
    }

    return true;
  },

  // ============================================
  // VALIDATE PROBLEM TYPE
  // ============================================
  validateProblemType(type) {
    const validTypes = ['pythagorean_triplet', 'simple_interest', 'compound_interest'];
    
    if (!type) {
      throw new Error('Problem type is required');
    }

    if (!validTypes.includes(type)) {
      throw new Error(`Invalid problem type. Must be one of: ${validTypes.join(', ')}`);
    }

    return true;
  },

  // ============================================
  // VALIDATE TEMPLATE TYPE
  // ============================================
  validateTemplateType(templateType) {
    const validTemplates = ['template_1', 'template_2'];
    
    if (!templateType) {
      throw new Error('Template type is required');
    }

    if (!validTemplates.includes(templateType)) {
      throw new Error(`Invalid template type. Must be one of: ${validTemplates.join(', ')}`);
    }

    return true;
  }
};

module.exports = validators;