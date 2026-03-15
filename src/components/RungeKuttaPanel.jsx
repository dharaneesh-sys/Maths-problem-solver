import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { rungeKutta } from '../methods/rungeKutta';
import { CountUp } from './animations/CountUp';

export const RungeKuttaPanel = () => {
  const [equation, setEquation] = useState('x + y');
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(1);
  const [stepSize, setStepSize] = useState(0.1);
  const [targetX, setTargetX] = useState(0.2);
  const [result, setResult] = useState(null);

  const calculate = () => {
    const res = rungeKutta(equation, parseFloat(x0), parseFloat(y0), parseFloat(stepSize), parseFloat(targetX));
    setResult(res);
  };

  return (
    <div className="calculation-panel">
      <div className="input-section">
        <label>
          Equation: dy/dx = f(x, y) =
          <input 
            type="text" 
            value={equation} 
            onChange={(e) => setEquation(e.target.value)} 
            placeholder="e.g. x + y"
          />
        </label>
        
        <div className="grid-inputs">
          <label>
            Initial x₀:
            <input type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} />
          </label>
          <label>
            Initial y₀:
            <input type="number" step="any" value={y0} onChange={(e) => setY0(e.target.value)} />
          </label>
          <label>
            Step size h:
            <input type="number" step="any" value={stepSize} onChange={(e) => setStepSize(e.target.value)} />
          </label>
          <label>
            Target x:
            <input type="number" step="any" value={targetX} onChange={(e) => setTargetX(e.target.value)} />
          </label>
        </div>

        <button className="calc-btn" onClick={calculate}>Compute</button>
      </div>

      {result && result.error && (
        <div className="error-message">
          <p>{result.error}</p>
        </div>
      )}

      {result && !result.error && (
        <motion.div 
          className="results-section"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <h3>Solution</h3>
          <div className="result-card">
            <p><strong>y({result.finalX}) ≈</strong> <CountUp to={result.finalY} decimals={6} /></p>
          </div>

          <h4>Step-by-Step Values (k₁, k₂, k₃, k₄)</h4>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>i</th>
                  <th>xᵢ</th>
                  <th>yᵢ</th>
                  <th>k₁</th>
                  <th>k₂</th>
                  <th>k₃</th>
                  <th>k₄</th>
                  <th>Δy</th>
                </tr>
              </thead>
              <tbody>
                {result.history.map((step) => (
                  <motion.tr 
                    key={step.iteration}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.iteration * 0.1, type: "spring" }}
                  >
                    <td>{step.iteration}</td>
                    <td>{step.x.toFixed(4)}</td>
                    <td><strong>{step.y.toFixed(6)}</strong></td>
                    <td>{step.k1.toFixed(6)}</td>
                    <td>{step.k2.toFixed(6)}</td>
                    <td>{step.k3.toFixed(6)}</td>
                    <td>{step.k4.toFixed(6)}</td>
                    <td>{step.dy.toFixed(6)}</td>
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
