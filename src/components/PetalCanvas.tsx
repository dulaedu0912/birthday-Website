import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  shape: number; // 0=circle, 1=ellipse, 2=heart-like
  wobble: number;
  wobbleSpeed: number;
  wobbleAngle: number;
}

const COLORS = [
  'rgba(244, 198, 208, ',
  'rgba(248, 168, 184, ',
  'rgba(232, 132, 154, ',
  'rgba(247, 232, 208, ',
  'rgba(201, 128, 142, ',
  'rgba(253, 220, 225, ',
];

function createPetal(canvasWidth: number): Petal {
  return {
    x: Math.random() * canvasWidth,
    y: -20 - Math.random() * 100,
    size: 4 + Math.random() * 8,
    speedY: 0.5 + Math.random() * 1.2,
    speedX: (Math.random() - 0.5) * 0.6,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.04,
    opacity: 0.4 + Math.random() * 0.5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: Math.floor(Math.random() * 3),
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.01 + Math.random() * 0.02,
    wobbleAngle: 0,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rotation);
  ctx.globalAlpha = petal.opacity;

  const color = petal.color;

  if (petal.shape === 0) {
    // Simple ellipse petal
    ctx.beginPath();
    ctx.ellipse(0, 0, petal.size * 0.6, petal.size, 0, 0, Math.PI * 2);
    ctx.fillStyle = `${color}0.9)`;
    ctx.fill();
    // Highlight
    ctx.beginPath();
    ctx.ellipse(-petal.size * 0.1, -petal.size * 0.2, petal.size * 0.25, petal.size * 0.4, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,0.3)`;
    ctx.fill();
  } else if (petal.shape === 1) {
    // Rounded petal shape
    const s = petal.size;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.7, -s * 0.5, s * 0.7, s * 0.5, 0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.7, s * 0.5, -s * 0.7, -s * 0.5, 0, -s);
    ctx.fillStyle = `${color}0.85)`;
    ctx.fill();
  } else {
    // Circular petal
    ctx.beginPath();
    ctx.arc(0, 0, petal.size * 0.65, 0, Math.PI * 2);
    ctx.fillStyle = `${color}0.7)`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-petal.size * 0.15, -petal.size * 0.15, petal.size * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,0.25)`;
    ctx.fill();
  }

  ctx.restore();
}

export default function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const COUNT = window.innerWidth < 768 ? 28 : 45;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // Seed initial petals at various heights
    petalsRef.current = Array.from({ length: COUNT }, (_, i) => {
      const p = createPetal(canvas.width);
      p.y = (i / COUNT) * canvas.height;
      return p;
    });

    const animate = (time: number) => {
      const delta = Math.min((time - lastTimeRef.current) / 16.67, 3);
      lastTimeRef.current = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petalsRef.current.forEach((petal) => {
        petal.wobbleAngle += petal.wobbleSpeed * delta;
        petal.x += (Math.sin(petal.wobbleAngle) * 0.8 + petal.speedX) * delta;
        petal.y += petal.speedY * delta;
        petal.rotation += petal.rotationSpeed * delta;

        if (petal.y > canvas.height + 30) {
          Object.assign(petal, createPetal(canvas.width));
        }

        drawPetal(ctx, petal);
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      resize();
      petalsRef.current.forEach((p) => {
        if (p.x > canvas.width) p.x = Math.random() * canvas.width;
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="petal-canvas" aria-hidden="true" />;
}
