import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { newtonDividedDifference } from '../methods/newtonDividedDifference';
import { CountUp } from './animations/CountUp';

export const NewtonDDPanel = () => {
  const [pointsContext, setPointsContext] = useState([
    { x: 1, y: 1 },
    { x: 2, y: 4 },
    { x: 3, y: 9 }
  ]);
  const [pointToInterpolate, setPointToInterpolate] = useState(2.5);
  const [result, setResult] = useState(null);

  const handlePointChange = (index, field, value) => {
    const newPoints = [...pointsContext];
    newPoints[index][field] = parseFloat(value) || 0;
    setPointsContext(newPoints);
  };

  const addPoint = () => {
    setPointsContext([...pointsContext, { x: 0, y: 0 }]);
  };

  const removePoint = (index) => {
    if (pointsContext.length > 2) {
      const newPoints = pointsContext.filter((_, i) => i !== index);
      setPointsContext(newPoints);
    }
  };

  const calculate = () => {
    const x = pointsContext.map(p => p.x);
    const y = pointsContext.map(p => p.y);
    const res = newtonDividedDifference(Object.values(x), Object.values(y), pointToInterpolate);
    setResult(res);
  };

  return (
    <div className="calculation-panel">
      <div className="input-section">
        <label>Data Points (x, y):</label>
        {pointsContext.map((point, i) => (
          <div key={i} className="point-row" style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
            <input 
              type="number" step="any" placeholder="x"
              value={point.x} 
              onChange={(e) => handlePointChange(i, 'x', e.target.value)} 
            />
            <input 
              type="number" step="any" placeholder="y"
              value={point.y} 
              onChange={(e) => handlePointChange(i, 'y', e.target.value)} 
            />
            {pointsContext.length > 2 && (
              <button className="icon-btn remove-btn" onClick={() => removePoint(i)}>✕</button>
            )}
          </div>
        ))}
        <button className="secondary-btn" onClick={addPoint}>+ Add Point</button>

        <label style={{ marginTop: '1.5rem', display: 'block' }}>
          Evaluate at point x =
          <input 
            type="number" step="any"
            value={pointToInterpolate} 
            onChange={(e) => setPointToInterpolate(parseFloat(e.target.value))} 
            style={{ marginLeft: '1rem' }}
          />
        </label>

        <button className="calc-btn" onClick={calculate}>Compute</button>
      </div>

      {result && (
        <motion.div 
          className="results-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>Interpolation Result</h3>
          <div className="result-card highlight">
            <p><strong>f({pointToInterpolate}) ≈</strong> <CountUp to={result.interpolatedValue} decimals={4} /></p>
          </div>
          
          <div className="result-card">
            <h4>Polynomial</h4>
            <p className="monospace">{result.polynomialString}</p>
          </div>

          <h4>Divided Difference Table</h4>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>x</th>
                  <th>f(x)</th>
                  {result.table[0].diffs.map((_, i) => (
                    <th key={i}>Δ^{i+1} f(x)</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.table.map((row, index) => (
                  <motion.tr 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td>{row.x}</td>
                    <td>{row.y}</td>
                    {row.diffs.map((d, j) => (
                      <td key={j}>{d.toFixed(4)}</td>
                    ))}
                    {/* Fill empty cells to maintain table structure */}
                    {Array.from({ length: result.table[0].diffs.length - row.diffs.length }).map((_, j) => (
                      <td key={`empty-${j}`}></td>
                    ))}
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
