import { compile } from 'mathjs';

/**
 * 4th order Runge-Kutta method for solving ODE: dy/dx = f(x, y)
 * @param {string} equation - Equation string, e.g., "x + y"
 * @param {number} x0 - Initial x
 * @param {number} y0 - Initial y
 * @param {number} stepSize - Step size (h)
 * @param {number} targetX - Target x to evaluate
 * @returns {Object} result - containing step history and final answer
 */
export function rungeKutta(equation, x0, y0, stepSize, targetX) {
  let x = x0;
  let y = y0;
  const h = stepSize;
  const steps = [];

  let compiledFn;
  try {
    compiledFn = compile(equation);
  } catch (err) {
    return { error: 'Invalid equation format. Use valid math expressions like "x + y" or "x^2 + sin(y)"' };
  }

  const f = (valX, valY) => {
    return compiledFn.evaluate({ x: valX, y: valY });
  };

  const numIter = Math.round((targetX - x0) / h);
  
  if (numIter <= 0 || numIter > 1000) {
    return { error: 'Invalid target X or step size. Make sure targetX > x0 and number of steps is reasonable (< 1000).' };
  }

  // Add initial state
  steps.push({
    iteration: 0,
    x: Number(x.toFixed(4)),
    y: Number(y.toFixed(6)),
    k1: 0, k2: 0, k3: 0, k4: 0, dy: 0
  });

  for (let i = 1; i <= numIter; i++) {
    try {
      const k1 = h * f(x, y);
      const k2 = h * f(x + h / 2, y + k1 / 2);
      const k3 = h * f(x + h / 2, y + k2 / 2);
      const k4 = h * f(x + h, y + k3);

      const dy = (1 / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      y = y + dy;
      x = x + h;

      steps.push({
        iteration: i,
        x: Number(x.toFixed(4)),
        y: Number(y.toFixed(6)),
        k1: Number(k1.toFixed(6)),
        k2: Number(k2.toFixed(6)),
        k3: Number(k3.toFixed(6)),
        k4: Number(k4.toFixed(6)),
        dy: Number(dy.toFixed(6))
      });
    } catch (err) {
      return { error: `Math evaluation failed at x=${x.toFixed(4)}. Ensure equation is computable.` };
    }
  }

  return {
    history: steps,
    finalX: Number(x.toFixed(4)),
    finalY: Number(y.toFixed(6))
  };
}
