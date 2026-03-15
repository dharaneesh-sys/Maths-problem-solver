import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { powerMethod } from '../methods/powerMethod';
import { CountUp } from './animations/CountUp';

export const PowerMethodPanel = () => {
  const [size, setSize] = useState(2);
  const [matrix, setMatrix] = useState([[2, 1], [1, 3]]);
  const [guess, setGuess] = useState([1, 1]);
  const [tolerance, setTolerance] = useState(0.001);
  const [result, setResult] = useState(null);

  const handleMatrixChange = (i, j, val) => {
    const newMatrix = [...matrix];
    newMatrix[i][j] = parseFloat(val) || 0;
    setMatrix(newMatrix);
  };

  const handleGuessChange = (i, val) => {
    const newGuess = [...guess];
    newGuess[i] = parseFloat(val) || 0;
    setGuess(newGuess);
  };

  const handleSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    if (newSize > 1 && newSize < 6) {
      setSize(newSize);
      setMatrix(Array(newSize).fill(0).map(() => Array(newSize).fill(0)));
      setGuess(Array(newSize).fill(1));
    }
  };

  const calculate = () => {
    const res = powerMethod(matrix, guess, tolerance);
    setResult(res);
  };

  return (
    <div className="calculation-panel">
      <div className="input-section">
        <label>
          Matrix Size (n x n):
          <input type="number" min="2" max="5" value={size} onChange={handleSizeChange} />
        </label>
        
        <div className="matrix-inputs">
          <p>A = </p>
          <div className="matrix-grid" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
            {matrix.map((row, i) => (
              row.map((val, j) => (
                <input 
                  key={`${i}-${j}`} 
                  type="number" 
                  step="any"
                  value={val} 
                  onChange={(e) => handleMatrixChange(i, j, e.target.value)} 
                />
              ))
            ))}
          </div>
        </div>

        <div className="vector-inputs">
          <p>Initial Guess X₀ = </p>
          <div className="vector-grid" style={{ gridTemplateRows: `repeat(${size}, 1fr)` }}>
            {guess.map((val, i) => (
              <input 
                key={`g-${i}`} 
                type="number" 
                step="any"
                value={val} 
                onChange={(e) => handleGuessChange(i, e.target.value)} 
              />
            ))}
          </div>
        </div>
        
        <label>
          Tolerance:
          <input type="number" step="0.0001" value={tolerance} onChange={e => setTolerance(parseFloat(e.target.value))} />
        </label>

        <button className="calc-btn" onClick={calculate}>Compute</button>
      </div>

      {result && (
        <motion.div 
          className="results-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>Final Result <span className="badge">{result.converged ? 'Converged' : 'Max iterations reached'}</span></h3>
          <div className="result-card">
            <p><strong>Dominant Eigenvalue (λ):</strong> <CountUp to={result.eigenvalue} decimals={4} /></p>
            <p><strong>Eigenvector (v):</strong> [{result.eigenvector.map(v => v.toFixed(4)).join(', ')}]</p>
            <p><strong>Iterations:</strong> {result.iterations}</p>
          </div>

          <h4>Iteration History</h4>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Iteration</th>
                  <th>Eigenvalue</th>
                  <th>Vector</th>
                  <th>Error</th>
                </tr>
              </thead>
              <tbody>
                {result.history.map((step) => (
                  <motion.tr 
                    key={step.iteration}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.iteration * 0.05 }}
                  >
                    <td>{step.iteration}</td>
                    <td>{step.eigenvalue.toFixed(4)}</td>
                    <td>[{step.vector.map(v => v.toFixed(4)).join(', ')}]</td>
                    <td>{step.error.toFixed(6)}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
};
