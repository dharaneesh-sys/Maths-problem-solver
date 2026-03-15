import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

// A simple count up effect for numbers
export const CountUp = ({ to, duration = 1.5, decimals = 4, className = '', suffix = '' }) => {
  const [value, setValue] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function (easeOutQuad)
      const easeOut = progress * (2 - progress);
      
      setValue(to * easeOut);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    animationFrame = requestAnimationFrame(tick);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [to, duration, isInView]);

  return (
    <span ref={ref} className={className}>
      {value.toFixed(decimals)}{suffix}
    </span>
  );
};
