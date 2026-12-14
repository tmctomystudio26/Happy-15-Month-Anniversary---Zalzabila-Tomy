import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ASSETS } from '../data/anniversaryContent';
import { getStageCameraPose } from '../utils/anniversary';

interface SpatialCameraRigProps {
  stageIndex: number;
  totalStages: number;
  intensityBoost?: number;
  children: React.ReactNode;
}

interface FloatingDecor {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rot: number;
  vRot: number;
  alpha: number;
  kind: 'star' | 'flower';
  tint: 'pink' | 'white' | 'sky';
}

function drawTinyStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);

  // Subtle soft halo without slow shadowBlur
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.36;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTinyFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  petalColor: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = petalColor;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 0.7;

  // 5 neat delicate petals
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.56, r * 0.34, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Warm soft center
  ctx.fillStyle = '#ffd56b';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function SpatialCameraRig({
  stageIndex,
  totalStages,
  intensityBoost = 0,
  children,
}: SpatialCameraRigProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pose = getStageCameraPose(stageIndex, totalStages);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 20, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 20, mass: 0.8 });

  const bgParallaxX = useTransform(smoothX, [-1, 1], [14, -14]);
  const bgParallaxY = useTransform(smoothY, [-1, 1], [10, -10]);
  const midParallaxX = useTransform(smoothX, [-1, 1], [6, -6]);
  const midParallaxY = useTransform(smoothY, [-1, 1], [4, -4]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [pointerX, pointerY]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Tidy, well-spaced small stars & blossoms that float cleanly behind the cards
    const count = 24;
    const items: FloatingDecor[] = Array.from({ length: count }, (_, i) => {
      const isFlower = i % 3 === 0;
      return {
        x: ((i + 0.5) / count) * window.innerWidth + (Math.random() - 0.5) * 28,
        y: Math.random() * window.innerHeight,
        size: isFlower ? 5.8 + (i % 3) * 1.1 : 3.8 + (i % 3) * 1.1,
        vy: -(0.22 + (i % 4) * 0.05),
        vx: (i % 2 === 0 ? 1 : -1) * (0.05 + (i % 3) * 0.03),
        swayAmp: 0.2 + (i % 3) * 0.08,
        swayFreq: 0.001 + (i % 4) * 0.00025,
        phase: i * 0.85,
        rot: Math.random() * Math.PI * 2,
        vRot: (i % 2 === 0 ? 1 : -1) * (isFlower ? 0.005 : 0.004),
        alpha: isFlower ? 0.68 + (i % 3) * 0.07 : 0.62 + (i % 3) * 0.1,
        kind: isFlower ? 'flower' : 'star',
        tint: i % 5 === 0 ? 'white' : i % 2 === 0 ? 'pink' : 'sky',
      };
    });

    let lastTime = performance.now();

    const render = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(render);
        return;
      }
      const elapsed = now - lastTime;
      if (elapsed < 28) {
        rafId = requestAnimationFrame(render);
        return;
      }
      const dtScale = Math.min(2.4, elapsed / 16.67);
      lastTime = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of items) {
        p.x += (p.vx + Math.sin(now * p.swayFreq + p.phase) * p.swayAmp) * dtScale;
        p.y += (p.vy - intensityBoost * 0.55) * dtScale;
        p.rot += p.vRot * dtScale;

        if (p.y < -18) {
          p.y = h + 18;
          p.x = Math.random() * w;
        }
        if (p.x < -18) p.x = w + 18;
        if (p.x > w + 18) p.x = -18;

        const twinkle =
          p.kind === 'star'
            ? p.alpha * (0.74 + 0.26 * Math.sin(now * 0.003 + p.phase))
            : p.alpha;

        if (p.kind === 'star') {
          const starColor =
            p.tint === 'pink' ? '#f78ec0' : p.tint === 'sky' ? '#fff4b8' : '#ffffff';
          drawTinyStar(ctx, p.x, p.y, p.size, p.rot, starColor, twinkle);
        } else {
          const petalColor = p.tint === 'white' ? '#ffffff' : '#ff96c5';
          drawTinyFlower(ctx, p.x, p.y, p.size, p.rot, petalColor, twinkle);
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [intensityBoost]);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-gradient-to-br from-[#7dc0f7] via-[#b8dcff] to-[#f7bfd9] select-none">
      {/* Layer 1: Custom User Background Image with Parallax Motion & Soft Harmonizing Scrim */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-[-4%] z-0"
        animate={{
          x: pose.x * 0.4,
          y: pose.y * 0.4,
          scale: pose.scale + intensityBoost * 0.04,
        }}
        transition={{
          type: 'spring',
          stiffness: 42,
          damping: 22,
          mass: 1.1,
        }}
        style={{
          translateX: bgParallaxX,
          translateY: bgParallaxY,
        }}
      >
        <img
          src={ASSETS.bgImageUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-95"
        />
        {/* Soft pastel sky-blush wash so frosted glass cards remain super readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(155deg, rgba(162, 212, 255, 0.28) 0%, rgba(255, 255, 255, 0.22) 48%, rgba(249, 198, 224, 0.30) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Soft Ambient Sky Ribbons */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-45"
        animate={{
          x: pose.x * 0.35,
          y: pose.y * 0.35,
        }}
        transition={{ type: 'spring', stiffness: 45, damping: 22 }}
        style={{
          translateX: midParallaxX,
          translateY: midParallaxY,
        }}
      >
        <circle cx="220" cy="180" r="170" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        <circle cx="980" cy="610" r="220" fill="none" stroke="rgba(244,125,179,0.28)" strokeWidth="1" />
        <path
          d="M 140 560 Q 460 320 620 420 T 1060 240"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
      </motion.svg>

      {/* Layer 3: Tidy Floating Small Stars & Sakura Flowers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Layer 4: Interactive Stage */}
      <div className="relative z-10 flex h-full w-full flex-col">
        {children}
      </div>
    </div>
  );
}
