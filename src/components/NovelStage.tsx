import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronRight, FastForward } from 'lucide-react';
import { NOVEL_CHAPTERS } from '../data/anniversaryContent';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

interface NovelStageProps {
  onComplete: () => void;
}

export function NovelStage({ onComplete }: NovelStageProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [finished, setFinished] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const userScrolledUpRef = useRef(false);

  useEffect(() => {
    if (visibleCount >= NOVEL_CHAPTERS.length) {
      const doneTimer = setTimeout(() => setFinished(true), 600);
      return () => clearTimeout(doneTimer);
    }
    const timer = setTimeout(() => {
      setVisibleCount((prev) => Math.min(NOVEL_CHAPTERS.length, prev + 1));
    }, 2400);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || userScrolledUpRef.current) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [visibleCount, finished]);

  const handleSkip = () => {
    setVisibleCount(NOVEL_CHAPTERS.length);
    setFinished(true);
  };

  return (
    <motion.div
      layoutId="stage-card"
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -16 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="mx-auto flex max-h-[82dvh] w-full max-w-2xl flex-col rounded-3xl border border-[#a8c8f0]/25 bg-[#121d38]/82 p-5 sm:p-7 shadow-[0_24px_64px_rgba(7,12,26,0.65)]"
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3.5">
          <MorphingStickerOrb fallbackEmoji="📖" alt="Buku Kisah Cinta 15 Bulan" size="sm" />
          <div>
            <p className="text-xs font-medium tracking-wide text-[#f0abc4]">
              Edisi Khusus 15 Bulan · 15 Sep 2025 — 15 Des 2026
            </p>
            <KineticHeading
              text="Dua Pulau, Satu Arah Pulang"
              highlightWords={['Satu', 'Pulang']}
              className="font-display text-2xl sm:text-3xl font-bold text-[#f8f4fc] leading-tight"
            />
          </div>
        </div>

        {!finished && (
          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#d7e7fc] transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
          >
            <FastForward className="h-3.5 w-3.5" />
            <span>Tampilkan Semua</span>
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        onScroll={() => {
          const el = scrollRef.current;
          if (!el) return;
          const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 64;
          userScrolledUpRef.current = !nearBottom;
        }}
        className="subtle-scroll my-4 flex-1 space-y-5 overflow-y-auto pr-2"
      >
        <AnimatePresence initial={false}>
          {NOVEL_CHAPTERS.slice(0, visibleCount).map((chapter) => (
            <motion.article
              key={chapter.id}
              layout
              initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-white/10 pb-4 last:border-none last:pb-0"
            >
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#8ab4e8]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{chapter.tag}</span>
              </div>
              <h2 className="font-display mb-2 text-xl font-semibold text-[#f0abc4]">
                {chapter.title}
              </h2>
              <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#ece6f5]/90">
                {chapter.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {chapter.quote && (
                <blockquote className="mt-3 rounded-2xl border border-[#f0abc4]/25 bg-[#1b2a4a]/60 px-4 py-3 font-display text-base italic text-[#d7e7fc]">
                  “{chapter.quote}”
                </blockquote>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <span className="text-xs text-[#c3b3db]">
          Bab {visibleCount} dari {NOVEL_CHAPTERS.length} · Zalzabila Tahir &amp; Tomi Nur Diyana
        </span>

        <motion.button
          layoutId="primary-cta"
          type="button"
          onClick={onComplete}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#f0abc4]/60 bg-gradient-to-r from-[#34548a] to-[#a9557b] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
        >
          <span>{finished ? 'Lanjutkan Perjalanan Kita' : 'Masuk ke Bab Utama'}</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
