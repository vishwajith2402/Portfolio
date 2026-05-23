'use client';

import React, { useEffect, useRef } from 'react';

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || window.innerWidth;
      canvas.height = rect?.height || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // AI themed character vocabulary
    const chars = '01AIML∑πθλΩ√[]{}<>/\\_+=-*';
    const charArray = chars.split('');
    
    const fontSize = 10;
    let columns = Math.floor(canvas.width / fontSize);
    let drops: number[] = Array(columns).fill(1);

    const draw = () => {
      // Very high transparency black fill to create trailing effect
      ctx.fillStyle = 'rgba(3, 3, 11, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Determine active theme color variables
      const theme = document.documentElement.getAttribute('data-theme') || 'cyan';
      let accentColor = 'rgba(0, 242, 254, 0.06)';
      let highlightColor = 'rgba(0, 242, 254, 0.2)';

      if (theme === 'purple') {
        accentColor = 'rgba(189, 0, 255, 0.06)';
        highlightColor = 'rgba(189, 0, 255, 0.2)';
      } else if (theme === 'emerald') {
        accentColor = 'rgba(16, 185, 129, 0.06)';
        highlightColor = 'rgba(16, 185, 129, 0.2)';
      }

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Occasional highlighted character at the bottom
        if (Math.random() > 0.98) {
          ctx.fillStyle = highlightColor;
        } else {
          ctx.fillStyle = accentColor;
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop back to top after it exits container boundary
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-50 z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
