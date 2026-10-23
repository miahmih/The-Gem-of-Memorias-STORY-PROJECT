import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  color: string;
  type: 'spark' | 'formula' | 'mist' | 'star';
  text?: string;
  pulseSpeed: number;
  pulsePhase: number;
}

const MATH_SYMBOLS = [
  '∫ f(x)dx',
  '√x',
  '∑ x²',
  'lim x→∞',
  'e^iπ + 1 = 0',
  'a² + b² = c²',
  'Δy/Δx',
  'sin²θ + cos²θ = 1',
  'π ≈ 3.14',
  'f\'(x)',
  'log(x)',
  'λ · v',
  'x = (-b±√D)/2a',
  '∞',
  'Ω',
];

export const PixelRpgBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize particles
    const particles: Particle[] = [];
    
    // 1. Math Rune Particles (Aliere's sketchbook math dissolving into magic)
    for (let i = 0; i < 18; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.3 - Math.random() * 0.45, // floating upwards
        size: 11 + Math.random() * 4,
        alpha: 0.2 + Math.random() * 0.6,
        maxAlpha: 0.4 + Math.random() * 0.45,
        color: Math.random() > 0.4 ? '#34d399' : '#a7f3d0', // Emerald green hues
        type: 'formula',
        text: MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)],
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // 2. Emerald Crystal Spores & Sparks (rising from portal & mountain gem)
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: width * 0.35 + (Math.random() - 0.5) * (width * 0.5),
        y: height * 0.3 + Math.random() * (height * 0.7),
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.4 - Math.random() * 0.6,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.3 + Math.random() * 0.7,
        maxAlpha: 0.8,
        color: Math.random() > 0.3 ? '#10b981' : '#6ee7b7',
        type: 'spark',
        pulseSpeed: 0.04 + Math.random() * 0.05,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Void / Shadow Mist (around the dark monsters on the right)
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: width * 0.6 + Math.random() * (width * 0.4),
        y: height * 0.6 + Math.random() * (height * 0.4),
        vx: -0.2 - Math.random() * 0.3,
        vy: (Math.random() - 0.5) * 0.15,
        size: 35 + Math.random() * 60,
        alpha: 0.08 + Math.random() * 0.14,
        maxAlpha: 0.2,
        color: Math.random() > 0.5 ? '#7c3aed' : '#4c1d95', // Deep purple void
        type: 'mist',
        pulseSpeed: 0.015 + Math.random() * 0.02,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // 4. Twinkling 8-bit Pixel Stars (across sky)
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.5),
        vx: 0,
        vy: 0,
        size: Math.random() > 0.7 ? 3 : 2,
        alpha: 0.3 + Math.random() * 0.7,
        maxAlpha: 1.0,
        color: '#e2e8f0',
        type: 'star',
        pulseSpeed: 0.03 + Math.random() * 0.05,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Animation Loop
    let tick = 0;
    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Render Mist first (background layer)
      for (const p of particles) {
        if (p.type === 'mist') {
          p.x += p.vx;
          p.y += p.vy;
          p.pulsePhase += p.pulseSpeed;
          const currentAlpha = p.alpha * (0.8 + 0.3 * Math.sin(p.pulsePhase));

          if (p.x < width * 0.5) p.x = width + p.size;
          if (p.y < height * 0.5) p.y = height;

          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, `rgba(124, 58, 237, ${currentAlpha})`);
          gradient.addColorStop(1, 'rgba(76, 29, 149, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render Stars
      for (const p of particles) {
        if (p.type === 'star') {
          p.pulsePhase += p.pulseSpeed;
          const currentAlpha = 0.3 + 0.7 * Math.abs(Math.sin(p.pulsePhase));
          ctx.fillStyle = `rgba(226, 232, 240, ${currentAlpha})`;
          // Draw pixelated cross or square
          const s = Math.round(p.size);
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), s, s);
          if (s >= 3 && currentAlpha > 0.7) {
            ctx.fillStyle = `rgba(52, 211, 153, ${currentAlpha * 0.6})`;
            ctx.fillRect(Math.floor(p.x) - 1, Math.floor(p.y), s + 2, 1);
            ctx.fillRect(Math.floor(p.x), Math.floor(p.y) - 1, 1, s + 2);
          }
        }
      }

      // Render Sparks (glowing pixel dust)
      for (const p of particles) {
        if (p.type === 'spark') {
          p.x += p.vx;
          p.y += p.vy;
          p.pulsePhase += p.pulseSpeed;

          // Wrap around
          if (p.y < 0) {
            p.y = height + 5;
            p.x = width * 0.35 + (Math.random() - 0.5) * (width * 0.5);
          }
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;

          const currentAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulsePhase));
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, currentAlpha);

          // Crisp pixel square
          const px = Math.floor(p.x);
          const py = Math.floor(p.y);
          const s = Math.max(2, Math.floor(p.size));
          ctx.fillRect(px, py, s, s);

          // Glow shadow
          ctx.fillStyle = '#6ee7b7';
          ctx.globalAlpha = Math.min(1, currentAlpha * 0.4);
          ctx.fillRect(px - 1, py - 1, s + 2, s + 2);
        }
      }

      // Render Floating Math Formulas
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const p of particles) {
        if (p.type === 'formula' && p.text) {
          p.x += p.vx;
          p.y += p.vy;
          p.pulsePhase += p.pulseSpeed;

          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
            p.text = MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)];
          }

          const currentAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulsePhase));
          ctx.save();
          ctx.font = `bold ${Math.floor(p.size)}px "Courier New", monospace`;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = currentAlpha;
          ctx.shadowColor = '#10b981';
          ctx.shadowBlur = 6;
          ctx.fillText(p.text, Math.floor(p.x), Math.floor(p.y));
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* High-fidelity 16-bit RPG Pixel Art Artwork */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-[1.01]"
        style={{
          backgroundImage: `url('/assets/images/pixel_title_bg.jpg')`,
          imageRendering: 'pixelated',
        }}
      />

      {/* Pulsing Dimensional Portal & Emerald Gem Glow Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-screen opacity-40 animate-pulse"
        style={{
          background: `
            radial-gradient(circle at 50% 68%, rgba(168, 85, 247, 0.45) 0%, rgba(16, 185, 129, 0.3) 30%, transparent 55%),
            radial-gradient(circle at 87% 55%, rgba(52, 211, 153, 0.5) 0%, transparent 35%)
          `,
          animationDuration: '3.5s',
        }}
      />

      {/* Creeping Void Shadows around Monsters (Omori / Vecna tentacles on mountain peak) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-multiply"
        style={{
          background: `radial-gradient(circle at 88% 45%, rgba(46, 16, 101, 0.7) 0%, transparent 55%)`,
        }}
      />

      {/* Interactive 60fps HTML5 Canvas: Floating Math Runes, Twinkling Stars, & Emerald Embers */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Animated Parallax Retro Mist / Cloud drifting horizontally */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-44 pointer-events-none opacity-25 mix-blend-screen overflow-hidden"
      >
        <div 
          className="w-[200%] h-full bg-repeat-x animate-mist-drift"
          style={{
            backgroundImage: `radial-gradient(ellipse at 50% 100%, rgba(52, 211, 153, 0.3) 0%, rgba(124, 58, 237, 0.15) 50%, transparent 80%)`,
            backgroundSize: '800px 100%',
          }}
        />
      </div>

      {/* Dark Vignette to keep UI text & buttons crystal clear */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06080d]/95 via-[#06080d]/40 to-[#06080d]/70 pointer-events-none" />

      {/* Classic Retro CRT Pixel Scanlines & Shadow Mask */}
      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />

      {/* Pixel Dither Grid Accent */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#10b981 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />
    </div>
  );
};
