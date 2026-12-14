import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { NOVEL_CHAPTERS } from '../data/anniversaryContent';
import { canAdvanceReading, isScrolledToBottom } from '../utils/anniversary';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

interface NovelStageProps {
  onComplete: () => void;
}

interface ChapterRange {
  id: string;
  tag: string;
  title: string;
  start: number;
  paragraphs: Array<{ text: string; start: number; end: number }>;
  quote?: { text: string; start: number; end: number };
}

export function NovelStage({ onComplete }: NovelStageProps) {
  const { chaptersWithRanges, totalChars } = useMemo(() => {
    let cursor = 0;
    const mapped: ChapterRange[] = NOVEL_CHAPTERS.map((ch) => {
      const start = cursor;
      const paragraphs = ch.paragraphs.map((p) => {
        const pStart = cursor;
        cursor += p.length;
        return { text: p, start: pStart, end: cursor };
      });
      const quote = ch.quote
        ? (() => {
            const qStart = cursor;
            cursor += ch.quote.length;
            return { text: ch.quote, start: qStart, end: cursor };
          })()
        : undefined;
      return { id: ch.id, tag: ch.tag, title: ch.title, start, paragraphs, quote };
    });
    return { chaptersWithRanges: mapped, totalChars: cursor };
  }, []);

  const msPerChar =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('fast') === '1'
      ? 1
      : 15;

  const [typedChars, setTypedChars] = useState(0);
  const [readCompleted, setReadCompleted] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const typingDone = typedChars >= totalChars;

  useEffect(() => {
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
  }, [msPerChar, totalChars]);

  const checkBottom = useCallback(() => {
    if (!typingDone) return;
    const el = scrollRef.current;
    if (!el) return;
    if (isScrolledToBottom(el.scrollTop, el.clientHeight, el.scrollHeight, 28)) {
      setReadCompleted(true);
    }
  }, [typingDone]);

  // Passively re-check scroll position once typing completes — NEVER auto-scrolls.
  useEffect(() => {
    if (!typingDone) return;
    const id = requestAnimationFrame(checkBottom);
    return () => cancelAnimationFrame(id);
  }, [typingDone, checkBottom]);

  useEffect(() => {
    window.addEventListener('resize', checkBottom);
    return () => window.removeEventListener('resize', checkBottom);
  }, [checkBottom]);

  const canContinue = canAdvanceReading(typingDone, readCompleted);
  const visibleChapterCount = chaptersWithRanges.filter((ch) => typedChars >= ch.start).length;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex h-[calc(100dvh-7.5rem)] max-h-[680px] min-h-[380px] w-full max-w-2xl flex-col rounded-3xl border border-white/85 bg-white/86 p-4 sm:p-7 shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      {/* Responsive Header: centered stack on mobile, spacious row on desktop */}
      <div className="flex shrink-0 flex-col items-center gap-2.5 border-b border-[#1d2b53]/10 pb-3.5 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
        <MorphingStickerOrb fallbackEmoji="📖" alt="Buku Kisah Cinta 15 Bulan" size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#d93d87]">
            Edisi Khusus 15 Bulan · 15 Sep 2025 — 15 Des 2026
          </p>
          <KineticHeading
            text="Dua Pulau, Satu Arah Pulang"
            highlightWords={['Satu', 'Pulang']}
            className="font-display mt-0.5 text-2xl sm:text-3xl font-bold text-[#1d2b53] leading-tight"
          />
        </div>
      </div>

      {/* User-controlled scroll container — NO auto-scroll */}
      <div
        ref={scrollRef}
        onScroll={checkBottom}
        data-testid="novel-scroll-box"
        className="subtle-scroll my-3.5 min-h-0 flex-1 space-y-5 overflow-y-auto pr-2"
      >
        {chaptersWithRanges.map((chapter) => {
          if (typedChars < chapter.start) return null;
          return (
            <article
              key={chapter.id}
              className="border-b border-[#1d2b53]/10 pb-4 last:border-none last:pb-0"
            >
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#256bb8]">
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>{chapter.tag}</span>
              </div>
              <h2 className="font-display mb-2 text-lg sm:text-xl font-bold text-[#d93d87]">
                {chapter.title}
              </h2>
              <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2c3b66]">
                {chapter.paragraphs.map((p, i) => {
                  if (typedChars <= p.start) return null;
                  const count = Math.min(p.text.length, typedChars - p.start);
                  const isTypingHere = !typingDone && typedChars >= p.start && typedChars < p.end;
                  return (
                    <p key={i}>
                      {p.text.slice(0, count)}
                      {isTypingHere && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#e45196] align-middle"
                        />
                      )}
                    </p>
                  );
                })}
              </div>
              {chapter.quote && typedChars > chapter.quote.start && (
                <blockquote className="mt-3 rounded-2xl border border-[#f47db3]/35 bg-gradient-to-br from-[#eef6ff] to-[#fff0f7] px-4 py-3 font-display text-base italic font-medium text-[#1d2b53]">
                  “
                  {chapter.quote.text.slice(
                    0,
                    Math.min(chapter.quote.text.length, typedChars - chapter.quote.start)
                  )}
                  {!typingDone &&
                    typedChars >= chapter.quote.start &&
                    typedChars < chapter.quote.end && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#e45196] align-middle"
                      />
                    )}
                  ”
                </blockquote>
              )}
            </article>
          );
        })}
      </div>

      {/* Footer: CTA strictly appears ONLY after typing completes AND user scrolled to bottom */}
      <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#1d2b53]/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-center text-xs font-medium text-[#4f628f] sm:text-left">
          {!typingDone
            ? `Menulis Bab ${Math.max(1, visibleChapterCount)} dari ${NOVEL_CHAPTERS.length}... (gulir sendiri untuk membaca)`
            : !readCompleted
            ? 'Semua bab selesai diketik — gulir ke bawah sampai habis untuk lanjut ↓'
            : `Semua ${NOVEL_CHAPTERS.length} bab selesai dibaca · Zalzabila & Tomy`}
        </span>

        {canContinue && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            type="button"
            onClick={onComplete}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(228,81,150,0.34)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196] sm:w-auto"
          >
            <span>Lanjutkan Perjalanan Kita</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
