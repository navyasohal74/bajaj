/**
 * Utility functions for mathematical operations
 * Chitkara University Qualifier 1
 */

/**
 * Generate Fibonacci series up to n numbers
 * @param {number} n - Number of fibonacci numbers to generate
 * @returns {number[]} - Fibonacci series
 */
function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const fibonacci = [0, 1];
  for (let i = 2; i < n; i++) {
    fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
  }
  return fibonacci;
}

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} - True if prime, false otherwise
 */
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Filter prime numbers from an array
 * @param {number[]} numbers - Array of numbers
 * @returns {number[]} - Array of prime numbers
 */
function filterPrimes(numbers) {
  if (!Array.isArray(numbers)) return [];
  return numbers.filter(num => isPrime(num));
}

/**
 * Calculate Greatest Common Divisor (GCD/HCF) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} - GCD
 */
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Calculate HCF (Highest Common Factor) of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} - HCF
 */
function calculateHCF(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Input must be a non-empty array of numbers');
  }

  return numbers.reduce((acc, num) => gcd(acc, num));
}

/**
 * Calculate Least Common Multiple (LCM) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} - LCM
 */
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Calculate LCM of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} - LCM
 */
function calculateLCM(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Input must be a non-empty array of numbers');
  }

  return numbers.reduce((acc, num) => lcm(acc, num));
}

/**
 * Validate if all elements in array are integers
 * @param {any[]} arr - Array to validate
 * @returns {boolean} - True if all elements are integers
 */
function areAllIntegers(arr) {
  if (!Array.isArray(arr)) return false;
  return arr.every(num => Number.isInteger(num));
}

module.exports = {
  generateFibonacci,
  isPrime,
  filterPrimes,
  calculateHCF,
  calculateLCM,
  areAllIntegers,
  gcd,
  lcm
};
