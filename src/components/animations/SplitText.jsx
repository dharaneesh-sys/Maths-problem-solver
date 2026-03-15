import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

export const SplitText = ({ 
  text, 
  className = '', 
  delay = 0, 
  stagger = 0.03,
  yOffset = 20,
  ease = "easeOut"
}) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const words = text.split(" ");

  return (
    <div ref={ref} className={`split-text ${className}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25em' }}>
      {words.map((word, wordIndex) => {
        return (
          <div key={wordIndex} style={{ display: 'flex', overflow: 'hidden' }}>
            {word.split("").map((char, charIndex) => {
              const globalIndex = words.slice(0, wordIndex).join("").length + charIndex;
              return (
                <motion.span
                  key={`${wordIndex}-${charIndex}`}
                  initial={{ y: yOffset, opacity: 0 }}
                  animate={controls}
                  variants={{
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.6,
                        ease: ease,
                        delay: delay + globalIndex * stagger,
                      }
                    }
                  }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
