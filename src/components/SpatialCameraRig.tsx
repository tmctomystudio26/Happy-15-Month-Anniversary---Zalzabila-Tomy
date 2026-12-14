import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { getStageCameraPose } from '../utils/anniversary';

interface SpatialCameraRigProps {
  stageIndex: number;
  totalStages: number;
  intensityBoost?: number;
  children: React.ReactNode;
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

  const tiltY = useTransform(smoothX, [-1, 1], [-2.2, 2.2]);
  const tiltX = useTransform(smoothY, [-1, 1], [2.2, -2.2]);
  const bgParallaxX = useTransform(smoothX, [-1, 1], [22, -22]);
  const bgParallaxY = useTransform(smoothY, [-1, 1], [16, -16]);
  const midParallaxX = useTransform(smoothX, [-1, 1], [10, -10]);
  const midParallaxY = useTransform(smoothY, [-1, 1], [8, -8]);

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

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: (i % 3) * 0.85 + 1.0,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.34 + 0.14),
      alpha: Math.random() * 0.45 + 0.2,
      rose: i % 3 === 0,
    }));

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy - intensityBoost * 0.75;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.rose
          ? `rgba(240, 171, 196, ${p.alpha})`
          : `rgba(168, 200, 240, ${p.alpha})`;
        ctx.fill();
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
    <div className="relative h-dvh w-full overflow-hidden bg-[#0a1020] select-none">
      {/* Layer 1: Continuous Celestial Silk & Aurora Camera Plane */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-[-8%] z-0 will-change-transform"
        animate={{
          x: pose.x,
          y: pose.y,
          scale: pose.scale + intensityBoost * 0.08,
          rotate: pose.rotate,
        }}
        transition={{
          type: 'spring',
          stiffness: 40,
          damping: 20,
          mass: 1.15,
        }}
        style={{
          translateX: bgParallaxX,
          translateY: bgParallaxY,
          background: `radial-gradient(circle at ${22 + pose.glowShift * 0.55}% ${
            24 + (pose.glowShift % 38) * 0.75
          }%, rgba(118, 169, 230, 0.28), transparent 48%), radial-gradient(circle at ${
            80 - pose.glowShift * 0.48
          }% ${76 - (pose.glowShift % 32) * 0.65}%, rgba(240, 171, 196, 0.24), transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(42, 62, 108, 0.35), transparent 72%), linear-gradient(155deg, #090f1e 0%, #162344 48%, #25162a 100%)`,
        }}
      />

      {/* Layer 2: Mid-depth Ambient Constellation Rings */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-25 will-change-transform"
        animate={{
          x: pose.x * 0.65,
          y: pose.y * 0.65,
          scale: 1 + intensityBoost * 0.05,
        }}
        transition={{ type: 'spring', stiffness: 45, damping: 22 }}
        style={{
          translateX: midParallaxX,
          translateY: midParallaxY,
        }}
      >
        <circle cx="240" cy="180" r="180" fill="none" stroke="rgba(168,200,240,0.18)" strokeWidth="1" />
        <circle cx="960" cy="620" r="240" fill="none" stroke="rgba(240,171,196,0.16)" strokeWidth="1" />
        <path
          d="M 160 560 Q 460 320 620 420 T 1040 240"
          fill="none"
          stroke="rgba(240,171,196,0.22)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle cx="160" cy="560" r="3" fill="#8ab4e8" />
        <circle cx="620" cy="420" r="3.5" fill="#f0abc4" />
        <circle cx="1040" cy="240" r="3" fill="#f0abc4" />
      </motion.svg>

      {/* Layer 3: Subtle Floating Celestial Dust */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Layer 4: Interactive Perspective Stage */}
      <motion.div
        className="relative z-10 flex h-full w-full flex-col will-change-transform"
        style={{
          perspective: 1200,
          rotateX: tiltX,
          rotateY: tiltY,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
