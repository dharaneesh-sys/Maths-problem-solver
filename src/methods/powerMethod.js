/**
 * Power Method to find the dominant eigenvalue and eigenvector.
 * @param {number[][]} matrix - n x n matrix
 * @param {number[]} initialGuess - Initial vector (usually [1,1,...,1])
 * @param {number} tolerance - e.g., 0.001
 * @param {number} maxIterations - safety limit
 * @returns {Object} result - containing history of steps, dominant eigenvalue, and eigenvector
 */
export function powerMethod(matrix, initialGuess, tolerance = 0.0001, maxIterations = 50) {
  const n = matrix.length;
  let vector = [...initialGuess];
  let eigenvalue = 0;
  let prevEigenvalue = 0;
  const history = [];

  for (let iter = 1; iter <= maxIterations; iter++) {
    // 1. Multiply matrix by vector
    let newVector = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        newVector[i] += matrix[i][j] * vector[j];
      }
    }

    // 2. Find largest absolute value in newVector (the new eigenvalue estimate)
    let maxVal = Math.abs(newVector[0]);
    let sign = Math.sign(newVector[0]);
    for (let i = 1; i < n; i++) {
        if (Math.abs(newVector[i]) > maxVal) {
            maxVal = Math.abs(newVector[i]);
            sign = Math.sign(newVector[i]);
        }
    }
    
    // To keep the sign consistent
    eigenvalue = maxVal * (sign === 0 ? 1 : sign);

    // 3. Normalize vector
    if (eigenvalue !== 0) {
        for (let i = 0; i < n; i++) {
            newVector[i] = newVector[i] / eigenvalue;
        }
    }

    const error = Math.abs(eigenvalue - prevEigenvalue);
    
    // Record step
    history.push({
      iteration: iter,
      vector: [...newVector],
      eigenvalue: eigenvalue,
      error: error
    });

    if (error < tolerance) {
      return { eigenvalue, eigenvector: newVector, history, converged: true, iterations: iter };
    }

    vector = newVector;
    prevEigenvalue = eigenvalue;
  }

  return { eigenvalue, eigenvector: vector, history, converged: false, iterations: maxIterations };
}
