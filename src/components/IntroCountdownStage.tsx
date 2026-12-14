import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import {
  ANNIVERSARY_DATE_LABEL,
  ANNIVERSARY_MONTH,
  calculateElapsedTime,
  RELATIONSHIP_START_ISO,
} from '../utils/anniversary';
import { KineticHeading, KineticParagraph, MorphingStickerOrb } from './KineticTypography';

interface IntroCountdownStageProps {
  onNext: () => void;
}

export function IntroCountdownStage({ onNext }: IntroCountdownStageProps) {
  const [elapsed, setElapsed] = useState(() => calculateElapsedTime(RELATIONSHIP_START_ISO));

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(calculateElapsedTime(RELATIONSHIP_START_ISO));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Hari', value: String(elapsed.days).padStart(3, '0') },
    { label: 'Jam', value: String(elapsed.hours).padStart(2, '0') },
    { label: 'Menit', value: String(elapsed.minutes).padStart(2, '0') },
    { label: 'Detik', value: String(elapsed.seconds).padStart(2, '0') },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-xl rounded-3xl border border-white/85 bg-white/85 p-5 sm:p-8 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/panah.gif"
        fallbackEmoji="💘"
        alt="Stiker Cinta 15 Bulan"
        size="lg"
      />

      <p className="mt-4 text-xs font-semibold tracking-wide text-[#256bb8]">
        {ANNIVERSARY_DATE_LABEL} · Edisi Bulan ke-{ANNIVERSARY_MONTH}
      </p>

      <KineticHeading
        text="Happy 15 Months Anniversary, Zalzabila Sayangku"
        highlightWords={['15', 'Months', 'Zalzabila', 'Sayangku']}
        className="font-display mt-2 text-3xl sm:text-4xl font-bold leading-tight text-[#1d2b53]"
      />

      <KineticParagraph
        text="Lima belas bulan sudah kita merangkai doa di antara Jawa Tengah dan Sulawesi Selatan. Lihat detak waktu perjalanan cinta kita sejak 15 September 2025 ini ya sayang."
        className="mx-auto mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#435582]"
      />

      <div
        aria-label="Penghitung waktu bersama sejak 15 September 2025"
        className="mt-6 rounded-2xl border border-[#7cc0f8]/40 bg-gradient-to-br from-[#eef6ff] to-[#fff1f8] p-4 sm:p-5"
      >
        <p className="mb-3 text-xs font-semibold text-[#d93d87]">
          Bersama Sejak 15 September 2025 · 15 Bulan Jatuh Cinta Lebih Dalam
        </p>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="flex flex-col items-center rounded-xl border border-[#7cc0f8]/35 bg-white/90 py-2.5 px-1 shadow-sm"
            >
              <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#1d2b53]">
                {u.value}
              </span>
              <span className="mt-1 text-[11px] font-medium text-[#4f628f]">{u.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(228,81,150,0.34)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196]"
        >
          <span>Mulai Jawab Pertanyaan Hati</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
