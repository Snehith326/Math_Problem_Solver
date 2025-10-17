// utils/mathHelpers.js

const mathHelpers = {

  // ============================================
  // POWER CALCULATION
  // ============================================
  power(base, exponent) {
    return Math.pow(base, exponent);
  },

  // ============================================
  // SQUARE ROOT
  // ============================================
  sqrt(number) {
    return Math.sqrt(number);
  },

  // ============================================
  // CHECK IF PERFECT SQUARE
  // ============================================
  isPerfectSquare(n) {
    const sqrt = Math.sqrt(n);
    return sqrt === Math.floor(sqrt);
  },

  // ============================================
  // ROUND TO DECIMAL PLACES
  // ============================================
  roundTo(num, decimals = 2) {
    // Handle edge cases
    if (isNaN(num)) return 0;
    if (!isFinite(num)) return 0;
    
    // Use toFixed for reliable rounding
    return Number(parseFloat(num).toFixed(decimals));
  },

  // ============================================
  // FORMAT AS CURRENCY (Indian Rupees)
  // ============================================
  formatCurrency(amount, decimals = 2) {
    const rounded = this.roundTo(amount, decimals);
    
    // Indian number format with commas
    const formatted = rounded.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    
    return `₹${formatted}`;
  },

  // ============================================
  // CALCULATE PERCENTAGE
  // ============================================
  calculatePercentage(part, whole) {
    if (whole === 0) {
      throw new Error('Cannot calculate percentage when whole is 0');
    }
    return (part / whole) * 100;
  },

  // ============================================
  // PERCENTAGE OF A NUMBER
  // ============================================
  percentageOf(percentage, number) {
    return (percentage / 100) * number;
  },

  // ============================================
  // SIMPLE INTEREST FORMULA
  // ============================================
  calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
  },

  // ============================================
  // COMPOUND INTEREST AMOUNT
  // ============================================
  calculateCompoundAmount(principal, rate, time) {
    return principal * Math.pow((1 + rate / 100), time);
  },

  // ============================================
  // COMPOUND INTEREST (CI only, not amount)
  // ============================================
  calculateCompoundInterest(principal, rate, time) {
    const amount = this.calculateCompoundAmount(principal, rate, time);
    return amount - principal;
  },

  // ============================================
  // FIND RATE FROM COMPOUND INTEREST
  // ============================================
  findRateFromCompound(principal, amount, time) {
    // A = P(1 + R/100)^T
    // A/P = (1 + R/100)^T
    // (A/P)^(1/T) = 1 + R/100
    // R = [(A/P)^(1/T) - 1] × 100
    
    const ratio = amount / principal;
    const base = Math.pow(ratio, 1 / time);
    const rate = (base - 1) * 100;
    
    return this.roundTo(rate, 2);
  },

  // ============================================
  // FIND PRINCIPAL FROM COMPOUND INTEREST
  // ============================================
  findPrincipalFromCompound(amount, rate, time) {
    // A = P(1 + R/100)^T
    // P = A / (1 + R/100)^T
    
    const multiplier = Math.pow((1 + rate / 100), time);
    const principal = amount / multiplier;
    
    return this.roundTo(principal, 2);
  },

  // ============================================
  // PYTHAGOREAN TRIPLET GENERATOR
  // ============================================
  generatePythagoreanTriplet(n) {
    // Using formula: (2n, n²-1, n²+1) for n > 1
    if (n <= 1) {
      throw new Error('n must be greater than 1 for Pythagorean triplet');
    }

    return {
      first: 2 * n,
      second: n * n - 1,
      third: n * n + 1
    };
  },

  // ============================================
  // VERIFY PYTHAGOREAN TRIPLET
  // ============================================
  verifyPythagoreanTriplet(a, b, c) {
    // Check if a² + b² = c²
    // Assuming c is the largest
    const sorted = [a, b, c].sort((x, y) => x - y);
    const [small, medium, large] = sorted;
    
    return (small * small + medium * medium) === (large * large);
  },

  // ============================================
  // ABSOLUTE VALUE
  // ============================================
  abs(number) {
    return Math.abs(number);
  },

  // ============================================
  // FLOOR (round down)
  // ============================================
  floor(number) {
    return Math.floor(number);
  },

  // ============================================
  // CEILING (round up)
  // ============================================
  ceil(number) {
    return Math.ceil(number);
  },

  // ============================================
  // CHECK IF NUMBER IS INTEGER
  // ============================================
  isInteger(number) {
    return Number.isInteger(number);
  },

  // ============================================
  // CHECK IF NUMBER IS EVEN
  // ============================================
  isEven(number) {
    return number % 2 === 0;
  },

  // ============================================
  // CHECK IF NUMBER IS ODD
  // ============================================
  isOdd(number) {
    return number % 2 !== 0;
  },

  // ============================================
  // GREATEST COMMON DIVISOR (GCD)
  // ============================================
  gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    
    return a;
  },

  // ============================================
  // LEAST COMMON MULTIPLE (LCM)
  // ============================================
  lcm(a, b) {
    return Math.abs(a * b) / this.gcd(a, b);
  }
};

module.exports = mathHelpers;