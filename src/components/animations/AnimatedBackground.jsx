import React, { useEffect, useRef } from 'react';

// A subtle animated gradient background inspired by ReactBits dynamic mesh
export const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Subtle gradient mesh nodes
    const nodes = [
      { x: 0.2 * canvas.width, y: 0.2 * canvas.height, vx: 0.5, vy: 0.3, radius: 400, color: 'rgba(67, 97, 238, 0.08)' },
      { x: 0.8 * canvas.width, y: 0.3 * canvas.height, vx: -0.4, vy: 0.5, radius: 500, color: 'rgba(114, 9, 183, 0.05)' },
      { x: 0.5 * canvas.width, y: 0.8 * canvas.height, vx: 0.6, vy: -0.4, radius: 450, color: 'rgba(76, 201, 240, 0.08)' },
    ];

    const render = () => {
      time += 0.01;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Move and draw nodes
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off edges smoothly
        if (node.x <= 0 || node.x >= canvas.width) node.vx *= -1;
        if (node.y <= 0 || node.y >= canvas.height) node.vy *= -1;

        // Draw radial gradient
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius);
        gradient.addColorStop(0, node.color);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="animated-bg-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none'
      }}
    />
  );
};
