import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Undo2,
} from 'lucide-react';
import {
  CONSTELLATION_NODES,
  LOVE_COUPONS,
  SECRET_CARDS,
  VOW_WORD_BANK,
} from '../data/anniversaryContent';
import { toggleWordInVow, validateConstellationStep } from '../utils/anniversary';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

const STAGE_MOTION = {
  initial: { opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' },
  transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
};

function playSoftChime(freq = 587.33) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
    setTimeout(() => ctx.close().catch(() => {}), 260);
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

/* =========================================================
   GAME 1: TANGKAP RINDU & HATI (ARCADE CATCHER)
========================================================= */
interface CatchHeartsGameProps {
  initialScore: number;
  onComplete: (score: number) => void;
  onNext: () => void;
  onBack: () => void;
}

interface FallingItem {
  x: number;
  y: number;
  vy: number;
  kind: 'heart' | 'gold' | 'cloud';
  phase: number;
}

interface FloatingPop {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

function drawGlowingHeart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, 2, x, y, r * 1.9);
  halo.addColorStop(0, 'rgba(255, 118, 178, 0.72)');
  halo.addColorStop(1, 'rgba(255, 118, 178, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x, y - r * 0.15);
  ctx.fillStyle = '#ff5c9e';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.72);
  ctx.bezierCurveTo(-r * 1.25, -r * 0.08, -r * 0.78, -r * 0.98, 0, -r * 0.36);
  ctx.bezierCurveTo(r * 0.78, -r * 0.98, r * 1.25, -r * 0.08, 0, r * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.beginPath();
  ctx.arc(-r * 0.36, -r * 0.34, r * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGlowingStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, 2, x, y, r * 2.1);
  halo.addColorStop(0, 'rgba(255, 224, 102, 0.8)');
  halo.addColorStop(1, 'rgba(255, 224, 102, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x, y);
  ctx.fillStyle = '#ffe052';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r * 0.95 : r * 0.38;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBrightStormCloud(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, 2, x, y, r * 1.75);
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.48)');
  halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.75, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x, y - 2);
  ctx.fillStyle = '#f1f5f9';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(-r * 0.45, r * 0.05, r * 0.42, 0, Math.PI * 2);
  ctx.arc(0, -r * 0.16, r * 0.52, 0, Math.PI * 2);
  ctx.arc(r * 0.48, r * 0.06, r * 0.4, 0, Math.PI * 2);
  ctx.roundRect(-r * 0.85, -r * 0.02, r * 1.7, r * 0.5, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(1, r * 0.25);
  ctx.lineTo(-4, r * 0.68);
  ctx.lineTo(1, r * 0.68);
  ctx.lineTo(-2, r * 1.05);
  ctx.lineTo(6, r * 0.56);
  ctx.lineTo(1, r * 0.56);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function CatchHeartsGame({
  initialScore,
  onComplete,
  onNext,
  onBack,
}: CatchHeartsGameProps) {
  const TARGET_SCORE = 8;
  const [score, setScore] = useState(initialScore);
  const [won, setWon] = useState(initialScore >= TARGET_SCORE);
  const [statusHint, setStatusHint] = useState(
    'Gerakkan keranjang hati pakai sentuhan, mouse, atau tombol panah!'
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const catcherXRef = useRef(0.5);
  const scoreRef = useRef(initialScore);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const wonRef = useRef(initialScore >= TARGET_SCORE);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keysRef.current.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keysRef.current.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 340;
    const height = 224;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bgStars = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 53 + 19) % 320) + 10,
      y: ((i * 37 + 13) % 190) + 12,
      r: (i % 2) * 0.7 + 0.9,
      phase: i * 0.6,
    }));

    const items: FallingItem[] = [];
    const pops: FloatingPop[] = [];
    let spawnTimer = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const spawn = () => {
      const roll = Math.random();
      const kind: FallingItem['kind'] = roll < 0.18 ? 'cloud' : roll < 0.36 ? 'gold' : 'heart';
      items.push({
        x: 26 + Math.random() * (width - 52),
        y: -16,
        vy: 74 + Math.random() * 42,
        kind,
        phase: Math.random() * Math.PI * 2,
      });
    };
    spawn();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (keysRef.current.left) {
        catcherXRef.current = Math.max(0.11, catcherXRef.current - dt * 0.95);
      }
      if (keysRef.current.right) {
        catcherXRef.current = Math.min(0.89, catcherXRef.current + dt * 0.95);
      }

      spawnTimer += dt;
      if (spawnTimer > 0.72) {
        spawnTimer = 0;
        spawn();
      }

      ctx.clearRect(0, 0, width, height);

      // Luminous sky-blue & lavender-rose twilight sky matched to website palette
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#315ea8');
      sky.addColorStop(0.55, '#4b7cc9');
      sky.addColorStop(1, '#8c69b5');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      for (const s of bgStars) {
        const a = 0.28 + 0.32 * Math.sin(now * 0.003 + s.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const catcherX = catcherXRef.current * width;
      const catcherY = height - 24;
      const catcherW = 68;

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.vy * dt;

        const hitY = it.y >= catcherY - 15 && it.y <= catcherY + 13;
        const hitX = Math.abs(it.x - catcherX) <= catcherW * 0.54;
        if (hitY && hitX) {
          items.splice(i, 1);
          if (it.kind === 'cloud') {
            scoreRef.current = Math.max(0, scoreRef.current - 1);
            setScore(scoreRef.current);
            setStatusHint('Ups kena awan overthinking (-1)! Fokus tangkap cintanya ya!');
            pops.push({ x: it.x, y: catcherY - 18, text: '-1', color: '#fef08a', life: 1 });
            playSoftChime(240);
          } else {
            const gain = it.kind === 'gold' ? 2 : 1;
            scoreRef.current = scoreRef.current + gain;
            setScore(scoreRef.current);
            setStatusHint(
              it.kind === 'gold'
                ? 'Dapat Bintang Peluk (+2 Poin Cinta)!'
                : 'Hati tertangkap (+1 Poin Cinta)!'
            );
            pops.push({
              x: it.x,
              y: catcherY - 18,
              text: `+${gain}`,
              color: it.kind === 'gold' ? '#fef08a' : '#ffd1e6',
              life: 1,
            });
            playSoftChime(it.kind === 'gold' ? 784 : 659);
            if (!wonRef.current && scoreRef.current >= TARGET_SCORE) {
              wonRef.current = true;
              setWon(true);
              onComplete(scoreRef.current);
            } else if (wonRef.current) {
              onComplete(scoreRef.current);
            }
          }
          continue;
        }

        if (it.y > height + 24) {
          items.splice(i, 1);
          continue;
        }

        const pulse = 1 + Math.sin(now * 0.006 + it.phase) * 0.08;
        if (it.kind === 'heart') {
          drawGlowingHeart(ctx, it.x, it.y, 13 * pulse);
        } else if (it.kind === 'gold') {
          drawGlowingStar(ctx, it.x, it.y, 14 * pulse);
        } else {
          drawBrightStormCloud(ctx, it.x, it.y, 13);
        }
      }

      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.y -= 28 * dt;
        p.life -= dt * 1.5;
        if (p.life <= 0) {
          pops.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
        ctx.restore();
      }

      // Luminous pearl-pink catcher basket
      ctx.save();
      const basketGlow = ctx.createRadialGradient(catcherX, catcherY, 4, catcherX, catcherY, 44);
      basketGlow.addColorStop(0, 'rgba(255, 194, 224, 0.42)');
      basketGlow.addColorStop(1, 'rgba(255, 194, 224, 0)');
      ctx.fillStyle = basketGlow;
      ctx.beginPath();
      ctx.arc(catcherX, catcherY, 44, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createLinearGradient(catcherX - 34, catcherY, catcherX + 34, catcherY);
      grad.addColorStop(0, '#9bd0ff');
      grad.addColorStop(1, '#ff8fc0');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(catcherX - catcherW / 2, catcherY - 9, catcherW, 18, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(catcherX, catcherY + 4);
      ctx.bezierCurveTo(catcherX - 7, catcherY - 1, catcherX - 5, catcherY - 6, catcherX, catcherY - 2);
      ctx.bezierCurveTo(catcherX + 5, catcherY - 6, catcherX + 7, catcherY - 1, catcherX, catcherY + 4);
      ctx.fill();
      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handlePointer = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const norm = Math.min(0.89, Math.max(0.11, (clientX - rect.left) / Math.max(1, rect.width)));
    catcherXRef.current = norm;
  };

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/terlope2.gif"
        fallbackEmoji="💗"
        alt="Game 1 Tangkap Rindu"
        size="sm"
      />
      <p className="mt-3 text-xs font-semibold text-[#256bb8]">Mini-Game 1 dari 5 · Arcade Romantis</p>
      <KineticHeading
        text="Tangkap Rindu & Hati Tomy"
        highlightWords={['Rindu', 'Hati']}
        className="font-display mt-1 text-2xl sm:text-3xl font-bold text-[#1d2b53]"
      />
      <p className="mt-1 text-xs sm:text-sm text-[#435582]">
        Kumpulkan minimal <b>8 Poin Cinta</b> &amp; hindari awan overthinking!
      </p>

      <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#7cc0f8]/40 bg-[#f2f8ff] px-4 py-2 text-xs">
        <span className="font-medium text-[#4f628f]">Skor Rindu:</span>
        <span className="font-mono-num text-sm font-bold text-[#d93d87]">
          {score} / {TARGET_SCORE} {won ? '· Terkumpul!' : ''}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border-2 border-[#7cc0f8]/45 bg-[#315ea8] shadow-inner">
        <canvas
          ref={canvasRef}
          data-testid="catch-canvas"
          onPointerDown={(e) => handlePointer(e.clientX)}
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === 'mouse') handlePointer(e.clientX);
          }}
          className="mx-auto block h-[224px] w-full max-w-[340px] cursor-pointer touch-none"
        />
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            catcherXRef.current = Math.max(0.11, catcherXRef.current - 0.16);
          }}
          aria-label="Geser Keranjang ke Kiri"
          className="min-h-[42px] flex-1 rounded-xl border border-[#7cc0f8]/50 bg-white/85 px-3 py-2 text-xs font-semibold text-[#1d2b53] shadow-sm active:scale-95"
        >
          ← Geser Kiri
        </button>
        <button
          type="button"
          onClick={() => {
            catcherXRef.current = Math.min(0.89, catcherXRef.current + 0.16);
          }}
          aria-label="Geser Keranjang ke Kanan"
          className="min-h-[42px] flex-1 rounded-xl border border-[#7cc0f8]/50 bg-white/85 px-3 py-2 text-xs font-semibold text-[#1d2b53] shadow-sm active:scale-95"
        >
          Geser Kanan →
        </button>
      </div>

      <p className="mt-2.5 min-h-[20px] text-xs font-medium text-[#d93d87]">{statusHint}</p>

      {won && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 rounded-xl border border-emerald-500/35 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
        >
          Yeay! Kamu jago banget menangkap semua rindu dari Jawa Tengah ke Sulawesi!
        </motion.div>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        {won ? (
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)]"
          >
            <span>Lanjut ke Game 2</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        ) : (
          <button
            type="button"
            onClick={() => {
              scoreRef.current = TARGET_SCORE;
              wonRef.current = true;
              setScore(TARGET_SCORE);
              setWon(true);
              onComplete(TARGET_SCORE);
            }}
            className="min-h-[42px] rounded-full border border-[#7cc0f8]/45 bg-white/80 px-4 py-2 text-xs font-medium text-[#435582] hover:bg-white"
          >
            Klaim Peluk &amp; Lanjut
          </button>
        )}
      </div>
    </motion.div>
  );
}

/* =========================================================
   GAME 2: KONSTELASI TAKDIR (JAWA - SULAWESI STAR BRIDGE)
========================================================= */
interface ConstellationBridgeGameProps {
  initialDone: boolean;
  onComplete: () => void;
  onNext: () => void;
  onBack: () => void;
}

export function ConstellationBridgeGame({
  initialDone,
  onComplete,
  onNext,
  onBack,
}: ConstellationBridgeGameProps) {
  const [completedIds, setCompletedIds] = useState<number[]>(
    initialDone ? CONSTELLATION_NODES.map((n) => n.id) : []
  );
  const [activeMemory, setActiveMemory] = useState<string>(
    initialDone
      ? CONSTELLATION_NODES[4].memory
      : 'Sentuh bintang #1 (Jawa Tengah) lalu sambungkan berurutan sampai bintang #5 (Sulawesi Selatan)!'
  );

  const finished = completedIds.length >= CONSTELLATION_NODES.length;

  const handleStarClick = (nodeId: number) => {
    const result = validateConstellationStep(nodeId, completedIds, CONSTELLATION_NODES.length);
    if (!result.accepted) {
      const nextNum = completedIds.length + 1;
      setActiveMemory(
        `Sentuh bintang nomor #${nextNum} dulu ya sayangku biar garis takdirnya nyambung!`
      );
      playSoftChime(280);
      return;
    }

    setCompletedIds(result.nextCompleted);
    const node = CONSTELLATION_NODES.find((n) => n.id === nodeId);
    if (node) setActiveMemory(`${node.label} (${node.dateNote}): ${node.memory}`);
    playSoftChime(440 + nodeId * 75);

    if (result.finished) {
      onComplete();
    }
  };

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/pusn.gif"
        fallbackEmoji="✨"
        alt="Game 2 Konstelasi Takdir"
        size="sm"
      />
      <p className="mt-3 text-xs font-semibold text-[#256bb8]">Mini-Game 2 dari 5 · Peta Bintang Kita</p>
      <KineticHeading
        text="Konstelasi Takdir Jawa–Sulawesi"
        highlightWords={['Takdir', 'Jawa–Sulawesi']}
        className="font-display mt-1 text-2xl sm:text-3xl font-bold text-[#1d2b53]"
      />

      <div className="relative mt-4 h-56 w-full overflow-hidden rounded-2xl border-2 border-[#7cc0f8]/45 bg-gradient-to-b from-[#234585] via-[#345ea8] to-[#634c8c]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {CONSTELLATION_NODES.slice(0, -1).map((node, idx) => {
            const nextNode = CONSTELLATION_NODES[idx + 1];
            const isLinked = completedIds.includes(nextNode.id);
            if (!isLinked) return null;
            return (
              <motion.line
                key={`line-${node.id}-${nextNode.id}`}
                x1={node.x}
                y1={node.y}
                x2={nextNode.x}
                y2={nextNode.y}
                stroke="#ffb3d5"
                strokeWidth="1.35"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            );
          })}
        </svg>

        {CONSTELLATION_NODES.map((node) => {
          const isDone = completedIds.includes(node.id);
          const isNext = completedIds.length + 1 === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleStarClick(node.id)}
              aria-label={`Bintang ${node.id}: ${node.label}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none"
            >
              <motion.span
                animate={isNext ? { scale: [1, 1.16, 1] } : {}}
                transition={{ duration: 1.4, repeat: Infinity }}
                className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition ${
                  isDone
                    ? 'border-white bg-[#ff8fc0] text-white'
                    : isNext
                    ? 'border-white bg-[#3b82d6] text-white ring-4 ring-white/35'
                    : 'border-white/50 bg-[#1d3464]/85 text-[#dbeafe]'
                }`}
              >
                {isDone ? <Star className="h-4 w-4 fill-current" /> : node.id}
              </motion.span>
              <span className="mt-1 whitespace-nowrap rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#1d2b53] shadow-sm">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeMemory}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 rounded-2xl border border-[#7cc0f8]/40 bg-gradient-to-br from-[#eef6ff] to-[#fff1f8] px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#1d2b53]"
      >
        {activeMemory}
      </motion.div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        {finished && (
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)]"
          >
            <span>Lanjut ke Game 3</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

/* =========================================================
   GAME 3: KARTU RAHASIA HATI (3D FLIP TRUTH CARDS)
========================================================= */
interface SecretCardsGameProps {
  initialRevealed: number;
  initialMood: string;
  onUpdate: (revealedCount: number, mood: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SecretCardsGame({
  initialRevealed,
  initialMood,
  onUpdate,
  onNext,
  onBack,
}: SecretCardsGameProps) {
  const [flippedIds, setFlippedIds] = useState<number[]>(
    initialRevealed >= 4 ? [1, 2, 3, 4] : []
  );
  const [selectedMood, setSelectedMood] = useState(initialMood);

  const allOpened = flippedIds.length >= SECRET_CARDS.length;

  const toggleCard = (id: number) => {
    playSoftChime(520 + id * 55);
    if (!flippedIds.includes(id)) {
      const next = [...flippedIds, id];
      setFlippedIds(next);
      onUpdate(next.length, selectedMood);
    }
  };

  const handleMood = (mood: string) => {
    setSelectedMood(mood);
    playSoftChime(740);
    onUpdate(flippedIds.length, mood);
  };

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-2xl rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/sinisini.gif"
        fallbackEmoji="🃏"
        alt="Game 3 Kartu Rahasia Hati"
        size="sm"
      />
      <p className="mt-2.5 text-xs font-semibold text-[#256bb8]">
        Mini-Game 3 dari 5 · Kartu Kejujuran ({flippedIds.length}/4 Terbuka)
      </p>
      <KineticHeading
        text="Kartu Rahasia Hati Bulan ke-15"
        highlightWords={['Rahasia', 'Hati']}
        className="font-display mt-1 text-2xl sm:text-3xl font-bold text-[#1d2b53]"
      />
      <p className="mt-1 text-xs sm:text-sm text-[#435582]">
        Sentuh keempat kartu di bawah untuk membuka pengakuan paling bucin dari Tomy!
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SECRET_CARDS.map((card) => {
          const isFlipped = flippedIds.includes(card.id);
          return (
            <div key={card.id} className="perspective-1000 min-h-[154px]">
              <button
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-label={`${card.frontTag}: ${isFlipped ? card.secretTruth : card.frontPrompt}`}
                className={`preserve-3d relative h-full min-h-[154px] w-full text-left transition-transform duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196] rounded-2xl ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#7cc0f8]/50 bg-gradient-to-br from-[#eef6ff] to-[#fff1f8] p-3.5 sm:p-4 shadow-sm">
                  <span className="text-[11px] font-bold text-[#d93d87]">{card.frontTag}</span>
                  <p className="font-display text-base sm:text-lg font-bold leading-snug text-[#1d2b53]">
                    {card.frontPrompt}
                  </p>
                  <span className="text-[11px] font-semibold text-[#256bb8]">Tap untuk buka rahasia →</span>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#f47db3]/70 bg-gradient-to-br from-[#fff5fa] to-[#edf6ff] p-3.5 sm:p-4 shadow-md">
                  <p className="text-xs sm:text-[13px] font-medium leading-relaxed text-[#1d2b53]">
                    {card.secretTruth}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {card.moods.map((m) => (
                      <span
                        key={m}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMood(m);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.stopPropagation();
                            handleMood(m);
                          }
                        }}
                        className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                          selectedMood === m
                            ? 'border-[#e45196] bg-[#e45196] text-white shadow-sm'
                            : 'border-[#7cc0f8]/50 bg-white/85 text-[#1d2b53]'
                        }`}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        {allOpened && (
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)]"
          >
            <span>Lanjut ke Game 4</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

/* =========================================================
   GAME 4: REAKTOR JANJI 15 BULAN (HOLD-TO-CHARGE + COUPON)
========================================================= */
interface PromiseReactorGameProps {
  initialCoupon: string;
  onBoostCamera: (boost: number) => void;
  onSelectCoupon: (title: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PromiseReactorGame({
  initialCoupon,
  onBoostCamera,
  onSelectCoupon,
  onNext,
  onBack,
}: PromiseReactorGameProps) {
  const [charge, setCharge] = useState(initialCoupon ? 100 : 0);
  const [holding, setHolding] = useState(false);
  const [selected, setSelected] = useState(initialCoupon);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const unlocked = charge >= 100;

  useEffect(() => {
    onBoostCamera(unlocked ? 0 : charge / 100);
    return () => onBoostCamera(0);
  }, [charge, unlocked, onBoostCamera]);

  const stopHold = useCallback(() => {
    setHolding(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startHold = () => {
    if (unlocked) return;
    setHolding(true);
    playSoftChime(460);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCharge((prev) => {
        const next = Math.min(100, prev + 8);
        if (next >= 100) {
          stopHold();
          playSoftChime(880);
        }
        return next;
      });
    }, 80);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/ciumin.gif"
        fallbackEmoji="💝"
        alt="Game 4 Reaktor Janji"
        size="sm"
      />
      <p className="mt-3 text-xs font-semibold text-[#256bb8]">Mini-Game 4 dari 5 · Isi Daya Cinta</p>
      <KineticHeading
        text="Reaktor Janji Bulan ke-15"
        highlightWords={['Janji', 'ke-15']}
        className="font-display mt-1 text-2xl sm:text-3xl font-bold text-[#1d2b53]"
      />

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="reactor-charge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.25 }}
            className="mt-5 flex flex-col items-center"
          >
            <p className="mb-4 text-xs sm:text-sm text-[#435582]">
              Tekan &amp; tahan tombol hati di bawah (atau tap berulang) sampai penuh 100% untuk membuka Kupon Cinta 15 Bulan!
            </p>

            <motion.button
              type="button"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              onClick={() => {
                if (charge < 100) {
                  const next = Math.min(100, charge + 25);
                  setCharge(next);
                  playSoftChime(440 + next * 3);
                }
              }}
              animate={{
                scale: holding ? 1.12 : 1,
                boxShadow: holding
                  ? '0 0 38px rgba(228,81,150,0.55)'
                  : '0 10px 26px rgba(46,125,215,0.28)',
              }}
              aria-label={`Isi Daya Reaktor Hati (${charge}%)`}
              className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#3b82d6] to-[#e45196] text-white select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f47db3]"
            >
              <Heart className="h-10 w-10 fill-current text-white" />
              <span className="font-mono-num mt-1 text-lg font-bold">{charge}%</span>
            </motion.button>

            <div className="mt-4 h-2.5 w-full max-w-xs overflow-hidden rounded-full bg-[#1d2b53]/12">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2e7dd7] to-[#e45196]"
                animate={{ width: `${charge}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="coupon-picker"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 space-y-2.5 text-left"
          >
            <p className="text-center text-xs sm:text-sm font-semibold text-[#d93d87]">
              Energi 100% Penuh! Pilih 1 Kupon Cinta prioritasmu:
            </p>
            {LOVE_COUPONS.map((c) => {
              const active = selected === c.title;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelected(c.title);
                    onSelectCoupon(c.title);
                    playSoftChime(784);
                  }}
                  className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196] ${
                    active
                      ? 'border-[#e45196] bg-gradient-to-r from-[#fff0f7] to-[#eef6ff] shadow-md'
                      : 'border-[#7cc0f8]/45 bg-white/85 hover:border-[#e45196]/60'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-[#1d2b53]">{c.title}</div>
                    <div className="mt-0.5 text-xs text-[#4f628f]">{c.subtitle}</div>
                  </div>
                  {active && <Check className="mt-1 h-5 w-5 shrink-0 text-[#e45196]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        {selected && (
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)]"
          >
            <span>Lanjut ke Game 5</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

/* =========================================================
   GAME 5: RANGKAI SUMPAH MANIS (MAGNETIC VOW BUILDER)
========================================================= */
interface SweetVowBuilderGameProps {
  initialVow: string;
  onSaveVow: (vow: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SweetVowBuilderGame({
  initialVow,
  onSaveVow,
  onNext,
  onBack,
}: SweetVowBuilderGameProps) {
  const [words, setWords] = useState<string[]>(
    initialVow ? initialVow.split(' ') : ['Aku', 'Memilih', 'Tomy']
  );

  const sentence = words.join(' ');
  const ready = words.length >= 3;

  const updateWords = (next: string[]) => {
    setWords(next);
    onSaveVow(next.join(' '));
  };

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/panah.gif"
        fallbackEmoji="🫶"
        alt="Game 5 Rangkai Sumpah Manis"
        size="sm"
      />
      <p className="mt-3 text-xs font-semibold text-[#256bb8]">Mini-Game 5 dari 5 · Sumpah 15 Bulan</p>
      <KineticHeading
        text="Rangkai Sumpah Manis Kamu"
        highlightWords={['Sumpah', 'Manis']}
        className="font-display mt-1 text-2xl sm:text-3xl font-bold text-[#1d2b53]"
      />
      <p className="mt-1 text-xs sm:text-sm text-[#435582]">
        Sentuh kata-kata magnet di bawah untuk merangkai kalimat sumpah cintamu!
      </p>

      <div className="mt-4 min-h-[76px] rounded-2xl border border-[#f47db3]/50 bg-gradient-to-br from-[#eef6ff] to-[#fff1f8] p-3.5 text-left">
        {words.length === 0 ? (
          <p className="text-center text-xs text-[#687aa8]">
            Sentuh minimal 3 kata di bawah untuk menyusun sumpahmu...
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {words.map((w, idx) => (
              <motion.span
                key={`${w}-${idx}`}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-[#f47db3]/55 bg-white px-3 py-1 text-sm font-semibold text-[#1d2b53] shadow-sm"
              >
                {w}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => updateWords(words.slice(0, -1))}
          disabled={words.length === 0}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#7cc0f8]/50 bg-white/85 px-3 py-1.5 font-medium text-[#1d2b53] disabled:opacity-40"
        >
          <Undo2 className="h-3.5 w-3.5" />
          <span>Hapus 1</span>
        </button>

        <button
          type="button"
          onClick={() =>
            updateWords(['Aku', 'Zalzabila', 'Memilih', 'Tomy', 'Sampai', 'Halal', 'Selamanya', '💗'])
          }
          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#f47db3]/50 bg-[#fff0f7] px-3 py-1.5 font-semibold text-[#d93d87]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Rangkai Manis</span>
        </button>

        <button
          type="button"
          onClick={() => updateWords([])}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#7cc0f8]/50 bg-white/85 px-3 py-1.5 font-medium text-[#1d2b53]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {VOW_WORD_BANK.map((word) => (
          <motion.button
            key={word}
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              playSoftChime(600);
              updateWords(toggleWordInVow(words, word, 10));
            }}
            className="min-h-[40px] rounded-xl border border-[#7cc0f8]/50 bg-white/90 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1d2b53] shadow-sm transition hover:border-[#e45196] hover:bg-[#fff0f7]"
          >
            + {word}
          </motion.button>
        ))}
      </div>

      <p className="mt-3 text-xs text-[#4f628f]">
        Sumpah tersimpan: “<span className="font-semibold text-[#d93d87]">{sentence || '...'}</span>”
      </p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        {ready && (
          <motion.button
            type="button"
            onClick={() => {
              onSaveVow(sentence);
              onNext();
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)]"
          >
            <span>Baca Surat Cinta 15 Bulan</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
