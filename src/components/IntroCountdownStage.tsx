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
      layoutId="stage-card"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -16 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="mx-auto w-full max-w-xl rounded-3xl border border-[#a8c8f0]/25 bg-[#121d38]/80 p-6 sm:p-8 text-center shadow-[0_24px_64px_rgba(7,12,26,0.65)]"
    >
      <MorphingStickerOrb
        src="https://htmlku.com/0/panda/panah.gif"
        fallbackEmoji="💘"
        alt="Stiker Cinta 15 Bulan"
        size="lg"
      />

      <p className="mt-4 text-xs font-medium tracking-wide text-[#8ab4e8]">
        {ANNIVERSARY_DATE_LABEL} · Edisi Bulan ke-{ANNIVERSARY_MONTH}
      </p>

      <KineticHeading
        text="Happy 15 Months Anniversary, Zalzabila Sayangku"
        highlightWords={['15', 'Months', 'Zalzabila', 'Sayangku']}
        className="font-display mt-2 text-3xl sm:text-4xl font-bold leading-tight text-[#f8f4fc]"
      />

      <KineticParagraph
        text="Lima belas bulan sudah kita merangkai doa di antara Jawa Tengah dan Sulawesi Selatan. Lihat detak waktu perjalanan cinta kita sejak 15 September 2025 ini ya sayang."
        className="mx-auto mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#d7e7fc]/85"
      />

      <div
        aria-label="Penghitung waktu bersama sejak 15 September 2025"
        className="mt-6 rounded-2xl border border-white/10 bg-[#19274a]/70 p-4 sm:p-5"
      >
        <p className="mb-3 text-xs font-medium text-[#f0abc4]">
          Bersama Sejak 15 September 2025 · 15 Bulan Jatuh Cinta Lebih Dalam
        </p>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="flex flex-col items-center rounded-xl border border-[#a8c8f0]/20 bg-[#101932]/85 py-2.5 px-1"
            >
              <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#f8f4fc]">
                {u.value}
              </span>
              <span className="mt-1 text-[11px] font-medium text-[#c3b3db]">{u.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <motion.button
          layoutId="primary-cta"
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#f0abc4]/60 bg-gradient-to-r from-[#34548a] to-[#a9557b] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
        >
          <span>Mulai Jawab Pertanyaan Hati</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
