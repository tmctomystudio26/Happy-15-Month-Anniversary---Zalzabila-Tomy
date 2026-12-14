import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SliderQuestion, TextPromptQuestion } from '../data/anniversaryContent';
import { getRangeMoodLabel } from '../utils/anniversary';
import { KineticHeading, MorphingStickerOrb } from './KineticTypography';

const STAGE_MOTION = {
  initial: { opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' },
  transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
};

interface SliderQuestionViewProps {
  question: SliderQuestion;
  value: number;
  stepNumber: number;
  totalQuestions: number;
  onChange: (val: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SliderQuestionView({
  question,
  value,
  stepNumber,
  totalQuestions,
  onChange,
  onNext,
  onBack,
}: SliderQuestionViewProps) {
  const mood = getRangeMoodLabel(value);

  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/85 p-5 sm:p-8 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src={question.stickerUrl}
        fallbackEmoji={question.fallbackEmoji}
        alt={`Stiker pertanyaan ${stepNumber}`}
      />

      <p className="mt-4 text-xs font-semibold text-[#256bb8]">
        Pertanyaan Hati {stepNumber} dari {totalQuestions}
      </p>

      <KineticHeading
        text={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
        highlightWords={question.questionHighlight.split(' ')}
        className="font-display mt-2 text-2xl sm:text-[28px] font-bold leading-snug text-[#1d2b53]"
      />

      <div className="mt-6 rounded-2xl border border-[#7cc0f8]/40 bg-gradient-to-br from-[#eef6ff] to-[#fff1f8] p-4 sm:p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <span className="text-xs font-medium text-[#4f628f]">Geser sepuas hatimu</span>
          <motion.span
            key={value}
            initial={{ scale: 0.85, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-mono-num text-2xl font-bold text-[#d93d87]"
          >
            {value}%
          </motion.span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={value}
          aria-label={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ '--range-pct': `${value}%` } as React.CSSProperties}
          className="love-range"
        />

        <motion.p
          key={mood}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-xs sm:text-sm font-semibold text-[#1d2b53]"
        >
          “{mood}”
        </motion.p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196]"
        >
          <span>Lanjut</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}

interface TextQuestionViewProps {
  question: TextPromptQuestion;
  value: string;
  stepNumber: number;
  totalQuestions: number;
  isLastQuestion: boolean;
  onChange: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function TextQuestionView({
  question,
  value,
  stepNumber,
  totalQuestions,
  isLastQuestion,
  onChange,
  onNext,
  onBack,
}: TextQuestionViewProps) {
  return (
    <motion.div
      {...STAGE_MOTION}
      className="mx-auto w-full max-w-lg rounded-3xl border border-white/85 bg-white/85 p-5 sm:p-8 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
    >
      <MorphingStickerOrb
        src={question.stickerUrl}
        fallbackEmoji={question.fallbackEmoji}
        alt={`Stiker isian ${stepNumber}`}
      />

      <p className="mt-4 text-xs font-semibold text-[#256bb8]">
        Catatan Hati {stepNumber} dari {totalQuestions}
      </p>

      <KineticHeading
        text={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
        highlightWords={question.questionHighlight.split(' ')}
        className="font-display mt-2 text-2xl sm:text-[26px] font-bold leading-snug text-[#1d2b53]"
      />

      <div className="mt-5 text-left">
        {question.multiline ? (
          <textarea
            rows={4}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            aria-label={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
            className="w-full rounded-2xl border border-[#7cc0f8]/55 bg-white/95 px-4 py-3 text-sm sm:text-[15px] text-[#1d2b53] placeholder-[#687aa8] transition focus:border-[#e45196] focus:outline-none focus:ring-2 focus:ring-[#e45196]/25"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            aria-label={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
            className="min-h-[48px] w-full rounded-2xl border border-[#7cc0f8]/55 bg-white/95 px-4 py-3 text-sm sm:text-[15px] text-[#1d2b53] placeholder-[#687aa8] transition focus:border-[#e45196] focus:outline-none focus:ring-2 focus:ring-[#e45196]/25"
          />
        )}
        <p className="mt-2 text-[11px] font-medium text-[#4f628f]">
          Tulis langsung dari isi hatimu sendiri ya sayang.
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7cc0f8]/50 bg-white/80 px-4 py-2 text-sm font-medium text-[#1d2b53] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#2e7dd7] to-[#e45196] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(228,81,150,0.3)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e45196]"
        >
          <span>{isLastQuestion ? 'Main 5 Game Romantis' : 'Lanjut'}</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
