import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Send, X } from 'lucide-react';
import { FINAL_LETTER_PARAGRAPHS } from '../data/anniversaryContent';
import {
  ANNIVERSARY_DATE_LABEL,
  ANNIVERSARY_MONTH,
  AnniversaryFormState,
  buildWhatsAppUrl,
  canAdvanceReading,
  formatWhatsAppSummary,
  isScrolledToBottom,
} from '../utils/anniversary';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

interface FinalLetterStageProps {
  formState: AnniversaryFormState;
}

export function FinalLetterStage({ formState }: FinalLetterStageProps) {
  const { paragraphRanges, totalChars } = useMemo(() => {
    let cursor = 0;
    const ranges = FINAL_LETTER_PARAGRAPHS.map((text, idx) => {
      const start = cursor;
      cursor += text.length;
      return { idx, text, start, end: cursor };
    });
    return { paragraphRanges: ranges, totalChars: cursor };
  }, []);

  const isFast =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('fast') === '1';

  const msPerChar = isFast ? 1 : 15;
  const celebrationMs = isFast ? 120 : 1600;

  const [showCelebration, setShowCelebration] = useState(true);
  const [typedChars, setTypedChars] = useState(0);
  const [readCompleted, setReadCompleted] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const typingDone = !showCelebration && typedChars >= totalChars;

  useEffect(() => {
    const introTimer = window.setTimeout(() => {
      setShowCelebration(false);
    }, celebrationMs);
    return () => window.clearTimeout(introTimer);
  }, [celebrationMs]);

  useEffect(() => {
    if (showCelebration) return;
    const startTime = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const next = Math.min(totalChars, Math.floor(elapsed / msPerChar));
      setTypedChars(next);
      if (next >= totalChars) {
        window.clearInterval(timer);
      }
    }, 32);
    return () => window.clearInterval(timer);
  }, [showCelebration, msPerChar, totalChars]);

  const checkBottom = useCallback(() => {
    if (!typingDone) return;
    const el = scrollRef.current;
    if (!el) return;
    if (isScrolledToBottom(el.scrollTop, el.clientHeight, el.scrollHeight, 28)) {
      setReadCompleted(true);
    }
  }, [typingDone]);

  // Passively re-check scroll state when typing ends — NEVER auto-scrolls.
  useEffect(() => {
    if (!typingDone) return;
    const id = requestAnimationFrame(checkBottom);
    return () => cancelAnimationFrame(id);
  }, [typingDone, checkBottom]);

  useEffect(() => {
    window.addEventListener('resize', checkBottom);
    return () => window.removeEventListener('resize', checkBottom);
  }, [checkBottom]);

  const canSendWhatsApp = canAdvanceReading(typingDone, readCompleted);
  const summaryText = formatWhatsAppSummary(formState);
  const whatsappUrl = buildWhatsAppUrl(summaryText);

  const typedPct = totalChars > 0 ? Math.min(100, Math.round((typedChars / totalChars) * 100)) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex h-[calc(100dvh-7.5rem)] max-h-[680px] min-h-[380px] w-full max-w-2xl flex-col rounded-3xl border border-white/85 bg-white/88 p-4 sm:p-7 shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      {/* Responsive Header: centered stack on mobile so title never squishes */}
      <div className="flex shrink-0 flex-col items-center gap-2.5 border-b border-[#1d2b53]/10 pb-3.5 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
        <MorphingStickerOrb
          src="https://htmlku.com/0/panda/terlope2.gif"
          fallbackEmoji="💌"
          alt="Surat Cinta 15 Bulan"
          size="sm"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-semibold text-[#d93d87]">
            Surat Cinta Bulan ke-{ANNIVERSARY_MONTH} · {ANNIVERSARY_DATE_LABEL}
          </p>
          <KineticHeading
            text="Untuk Rumah Terbaikku, Zalzabila Tahir"
            highlightWords={['Rumah', 'Terbaikku,', 'Zalzabila', 'Tahir']}
            className="font-display mt-0.5 text-2xl sm:text-3xl font-bold text-[#1d2b53] leading-tight"
          />
        </div>
      </div>

      {/* User-controlled scroll container — NO auto-scroll */}
      <div
        ref={scrollRef}
        onScroll={checkBottom}
        data-testid="letter-scroll-box"
        className="subtle-scroll my-3.5 min-h-0 flex-1 overflow-y-auto pr-2"
      >
        {showCelebration ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[220px] flex-col items-center justify-center py-8 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#eaf4ff] to-[#ffeaf4] text-[#e45196] shadow-md"
            >
              <Heart className="h-8 w-8 fill-current" />
            </motion.div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#256bb8]">
              Happy {ANNIVERSARY_MONTH} Months Anniversary
            </p>
            <p className="mt-2 text-sm sm:text-base font-semibold text-[#d93d87]">
              Zalzabila &amp; Tomy · 456 Hari Menuju Satu Atap
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#2c3b66]">
            {paragraphRanges.map(({ idx, text, start, end }) => {
              if (typedChars <= start) return null;
              const visibleCount = Math.min(text.length, typedChars - start);
              const isTypingHere = !typingDone && typedChars >= start && typedChars < end;
              const isHighlightBanner = text.startsWith('HAPPY 15 MONTHS');
              const isQuote = text.startsWith('Happy 15th Monthsary');
              return (
                <p
                  key={idx}
                  className={
                    isHighlightBanner
                      ? 'font-display py-1 text-xl sm:text-2xl font-bold tracking-wide text-[#256bb8]'
                      : isQuote
                      ? 'font-display pt-2 text-lg sm:text-xl italic font-bold text-[#d93d87]'
                      : idx === 0
                      ? 'font-display text-lg sm:text-xl font-bold text-[#d93d87]'
                      : ''
                  }
                >
                  {text.slice(0, visibleCount)}
                  {isTypingHere && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#e45196] align-middle"
                    />
                  )}
                </p>
              );
            })}

            {typingDone && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t border-[#1d2b53]/10 pt-4 text-xs sm:text-sm text-[#256bb8]"
              >
                <p className="font-medium">{ANNIVERSARY_DATE_LABEL} · Jawa Tengah — Sulawesi Selatan</p>
                <p className="mt-1 font-display text-lg font-bold text-[#1d2b53]">
                  Zalzabila Tahir &amp; Tomi Nur Diyana
                </p>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Footer: WhatsApp CTA strictly hidden until typing finished AND user scrolled to bottom */}
      <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#1d2b53]/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-center text-xs font-medium text-[#4f628f] sm:text-left">
          {showCelebration
            ? 'Menyiapkan surat cinta bulan ke-15...'
            : !typingDone
            ? `Menulis surat cinta... ${typedPct}% (gulir sendiri untuk membaca)`
            : !readCompleted
            ? 'Surat selesai ditulis — gulir sampai akhir halaman surat untuk kirim ↓'
            : 'Semua surat 15 bulan telah selesai dibaca'}
        </span>

        {canSendWhatsApp && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            type="button"
            onClick={() => setPreviewOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(228,81,150,0.34)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196] sm:w-auto"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1d2b53]/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wa-modal-title"
              className="w-full max-w-md rounded-3xl border border-white bg-[#f8fbff] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1d2b53]/10 pb-3">
                <h3 id="wa-modal-title" className="font-display text-xl font-bold text-[#d93d87]">
                  Kirim Jawaban 15 Bulan ke Tomy
                </h3>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Tutup pratinjau WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef5ff] text-[#1d2b53] hover:bg-[#dcebff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <pre className="subtle-scroll my-4 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#7cc0f8]/40 bg-white p-3.5 font-body text-xs leading-relaxed text-[#2c3b66]">
                {summaryText}
              </pre>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="min-h-[42px] rounded-full border border-[#7cc0f8]/50 bg-white px-4 py-2 text-xs font-semibold text-[#1d2b53] hover:bg-[#eef5ff]"
                >
                  Cek Lagi
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-5 py-2 text-sm font-semibold text-white shadow-md hover:brightness-105"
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
