"use client";

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  brightness: number;
}

const StarfieldTransition = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setup = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const numStars = Math.floor((rect.width * rect.height) / 3000);
      starsRef.current = [];
      
      for (let i = 0; i < numStars; i++) {
        starsRef.current.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          radius: Math.random() * 1.2 + 0.1,
          vx: (Math.random() - 0.5) * 0.08,
          vy: Math.random() * 0.12 + 0.05,
          brightness: Math.random() * 0.8 + 0.2
        });
      }
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if(ctx) {
        ctx.clearRect(0, 0, rect.width, rect.height);

        // Background nebula effect
        const gradient = ctx.createRadialGradient(
          rect.width / 2, rect.height / 2, 0,
          rect.width / 2, rect.height / 2, Math.max(rect.width, rect.height) / 2
        );
        gradient.addColorStop(0, 'rgba(20, 20, 20, 0)');
        gradient.addColorStop(1, 'rgba(10, 10, 10, 0.8)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, rect.width, rect.height);

        starsRef.current.forEach((star, index) => {
          // Twinkling effect
          const twinkle = Math.sin(Date.now() * 0.003 + index) * 0.3 + 0.7;
          ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness * twinkle})`;
          
          // Soft glow
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness * 0.1 * twinkle})`;
          ctx.fill();
          
          // Star core
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness * twinkle})`;
          ctx.fill();

          star.x += star.vx;
          star.y += star.vy;

          if (star.y > rect.height + 10) {
            star.x = Math.random() * rect.width;
            star.y = -star.radius;
          }
          if (star.x > rect.width + 10) star.x = -star.radius;
          else if (star.x < -star.radius - 10) star.x = rect.width + star.radius;
        });
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setup();
      draw();
    };

    setup();
    draw();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <section 
      aria-hidden="true" 
      className="relative h-[100vh] bg-black overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, rgba(26, 26, 26, 0.3) 0%, rgba(0, 0, 0, 1) 100%)'
      }}
    >
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.9 }}
      />
    </section>
  );
};

export default StarfieldTransition;