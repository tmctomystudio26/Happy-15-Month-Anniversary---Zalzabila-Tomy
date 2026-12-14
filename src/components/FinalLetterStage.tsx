import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Send, X } from 'lucide-react';
import { FINAL_LETTER_PARAGRAPHS } from '../data/anniversaryContent';
import {
  ANNIVERSARY_DATE_LABEL,
  ANNIVERSARY_MONTH,
  AnniversaryFormState,
  buildWhatsAppUrl,
  formatWhatsAppSummary,
} from '../utils/anniversary';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

interface FinalLetterStageProps {
  formState: AnniversaryFormState;
}

export function FinalLetterStage({ formState }: FinalLetterStageProps) {
  const [showCelebration, setShowCelebration] = useState(true);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [letterCompleted, setLetterCompleted] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const userScrolledUpRef = useRef(false);

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setShowCelebration(false);
      setVisibleParagraphs((prev) => Math.max(1, prev));
    }, 1800);
    return () => clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    if (showCelebration) return;
    if (visibleParagraphs >= FINAL_LETTER_PARAGRAPHS.length) {
      const doneTimer = setTimeout(() => setLetterCompleted(true), 400);
      return () => clearTimeout(doneTimer);
    }
    const stepTimer = setTimeout(() => {
      setVisibleParagraphs((prev) => Math.min(FINAL_LETTER_PARAGRAPHS.length, prev + 1));
    }, 1350);
    return () => clearTimeout(stepTimer);
  }, [showCelebration, visibleParagraphs]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || userScrolledUpRef.current) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [visibleParagraphs, letterCompleted, showCelebration]);

  const summaryText = formatWhatsAppSummary(formState);
  const whatsappUrl = buildWhatsAppUrl(summaryText);

  const revealAllNow = () => {
    setShowCelebration(false);
    setVisibleParagraphs(FINAL_LETTER_PARAGRAPHS.length);
    setLetterCompleted(true);
  };

  return (
    <motion.div
      layoutId="stage-card"
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 210, damping: 26 }}
      className="mx-auto flex h-[80dvh] max-h-[720px] w-full max-w-2xl flex-col rounded-3xl border border-[#f0abc4]/30 bg-[#121d38]/88 p-5 sm:p-7 shadow-[0_24px_64px_rgba(7,12,26,0.72)]"
    >
      <div className="flex shrink-0 items-center gap-4 border-b border-white/10 pb-4">
        <MorphingStickerOrb
          src="https://htmlku.com/0/panda/terlope2.gif"
          fallbackEmoji="💌"
          alt="Surat Cinta 15 Bulan"
          size="sm"
        />
        <div>
          <p className="text-xs font-medium text-[#f0abc4]">
            Surat Cinta Bulan ke-{ANNIVERSARY_MONTH} · {ANNIVERSARY_DATE_LABEL}
          </p>
          <KineticHeading
            text="Untuk Rumah Terbaikku, Zalzabila Tahir"
            highlightWords={['Rumah', 'Terbaikku,', 'Zalzabila', 'Tahir']}
            className="font-display text-2xl sm:text-3xl font-bold text-[#f8f4fc] leading-tight"
          />
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={() => {
          const el = scrollRef.current;
          if (!el) return;
          const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 64;
          userScrolledUpRef.current = !nearBottom;
        }}
        className="subtle-scroll my-4 min-h-[220px] flex-1 overflow-y-auto pr-2"
      >
        {showCelebration ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[220px] flex-col items-center justify-center py-8 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#f0abc4]/20 text-[#f0abc4]"
            >
              <Heart className="h-8 w-8 fill-current" />
            </motion.div>
            <p className="font-display text-3xl font-bold text-[#8ab4e8]">
              Happy {ANNIVERSARY_MONTH} Months Anniversary
            </p>
            <p className="mt-2 text-base font-medium text-[#f0abc4]">
              Zalzabila &amp; Tomy · 456 Hari Menuju Satu Atap
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#f3eef9]/95">
            {FINAL_LETTER_PARAGRAPHS.slice(0, visibleParagraphs).map((para, idx) => {
              const isHighlightBanner = para.startsWith('HAPPY 15 MONTHS');
              const isQuote = para.startsWith('Happy 15th Monthsary');
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    isHighlightBanner
                      ? 'font-display py-1 text-xl sm:text-2xl font-bold tracking-wide text-[#8ab4e8]'
                      : isQuote
                      ? 'font-display pt-2 text-lg sm:text-xl italic font-semibold text-[#f0abc4]'
                      : idx === 0
                      ? 'font-display text-lg sm:text-xl font-semibold text-[#f0abc4]'
                      : ''
                  }
                >
                  {para}
                </motion.p>
              );
            })}

            {letterCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t border-white/10 pt-4 text-xs sm:text-sm text-[#a8c8f0]"
              >
                <p>{ANNIVERSARY_DATE_LABEL} · Jawa Tengah — Sulawesi Selatan</p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Zalzabila Tahir &amp; Tomi Nur Diyana
                </p>
              </motion.div>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <span className="text-xs text-[#c3b3db]">
          {letterCompleted
            ? 'Semua surat 15 bulan telah selesai tertulis'
            : `Menulis surat cinta... (${visibleParagraphs}/${FINAL_LETTER_PARAGRAPHS.length})`}
        </span>

        {!letterCompleted ? (
          <button
            type="button"
            onClick={revealAllNow}
            className="min-h-[42px] rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#d7e7fc] transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
          >
            Tampilkan Seluruh Surat
          </button>
        ) : (
          <motion.button
            layoutId="primary-cta"
            type="button"
            onClick={() => setPreviewOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#f0abc4]/70 bg-gradient-to-r from-[#34548a] to-[#a9557b] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
          >
            <Send className="h-4 w-4" />
            <span>Kirim Jawaban ke WhatsApp</span>
          </motion.button>
        )}
      </div>

      {/* WhatsApp Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wa-modal-title"
              className="w-full max-w-md rounded-3xl border border-[#a8c8f0]/30 bg-[#131f3b] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 id="wa-modal-title" className="font-display text-xl font-bold text-[#f0abc4]">
                  Kirim Jawaban 15 Bulan ke Tomy
                </h3>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Tutup pratinjau WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#d7e7fc] hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <pre className="subtle-scroll my-4 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#0b1224] p-3.5 font-body text-xs leading-relaxed text-[#e6e0f0]">
                {summaryText}
              </pre>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="min-h-[42px] rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#d7e7fc] hover:bg-white/10"
                >
                  Cek Lagi
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#34548a] to-[#a9557b] px-5 py-2 text-sm font-semibold text-white shadow-md hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Buka WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
