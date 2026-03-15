/**
 * Newton's Divided Difference interpolation.
 * @param {number[]} x - Array of x coordinates
 * @param {number[]} y - Array of y coordinates
 * @param {number} pointToInterpolate - The x value to find f(x) for
 * @returns {Object} result - containing divided difference table, steps, and final interpolated value
 */
export function newtonDividedDifference(x, y, pointToInterpolate = null) {
  const n = x.length;
  const table = Array(n).fill().map(() => Array(n).fill(0));
  
  // First column is y
  for (let i = 0; i < n; i++) {
    table[i][0] = y[i];
  }

  // Calculate divided differences
  for (let j = 1; j < n; j++) {
    for (let i = 0; i < n - j; i++) {
      table[i][j] = (table[i + 1][j - 1] - table[i][j - 1]) / (x[i + j] - x[i]);
    }
  }

  // Format table for display
  const displayTable = [];
  for (let i = 0; i < n; i++) {
    const row = { x: x[i], y: y[i], diffs: [] };
    for (let j = 1; j < n - i; j++) {
      row.diffs.push(table[i][j]);
    }
    displayTable.push(row);
  }

  const polynomialTerms = [];
  let polynomialString = `f(x) = ${table[0][0]}`;
  
  // Build polynomial string
  for(let j=1; j<n; j++) {
    let term = `${table[0][j].toFixed(4)}`;
    for(let i=0; i<j; i++) {
      const sign = x[i] < 0 ? '+' : '-';
      const absX = Math.abs(x[i]);
      term += `(x ${sign} ${absX})`;
    }
    polynomialString += ` ${table[0][j] >= 0 ? '+' : ''} ${term}`;
    polynomialTerms.push({ coefficient: table[0][j], xTerms: x.slice(0, j) });
  }

  // Evaluate if point provided
  let result = null;
  const evaluationSteps = [];
  if (pointToInterpolate !== null) {
    result = table[0][0];
    let stepTerm = 1;
    evaluationSteps.push({ term: 'y0', value: result, currentSum: result });
    
    for (let j = 1; j < n; j++) {
      stepTerm *= (pointToInterpolate - x[j - 1]);
      const addedValue = table[0][j] * stepTerm;
      result += addedValue;
      evaluationSteps.push({ 
        term: `term ${j}`, 
        addedValue, 
        currentSum: result 
      });
    }
  }

  return {
    table: displayTable,
    coefficients: table[0].slice(0, n),
    polynomialString,
    interpolatedValue: result,
    evaluationSteps
  };
}
