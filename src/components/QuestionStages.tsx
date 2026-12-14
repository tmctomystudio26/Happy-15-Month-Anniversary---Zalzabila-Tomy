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
      className="mx-auto w-full max-w-lg rounded-3xl border border-[#a8c8f0]/25 bg-[#121d38]/84 p-5 sm:p-8 text-center shadow-[0_24px_64px_rgba(7,12,26,0.65)]"
    >
      <MorphingStickerOrb
        src={question.stickerUrl}
        fallbackEmoji={question.fallbackEmoji}
        alt={`Stiker pertanyaan ${stepNumber}`}
      />

      <p className="mt-4 text-xs font-medium text-[#8ab4e8]">
        Pertanyaan Hati {stepNumber} dari {totalQuestions}
      </p>

      <KineticHeading
        text={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
        highlightWords={question.questionHighlight.split(' ')}
        className="font-display mt-2 text-2xl sm:text-[28px] font-semibold leading-snug text-[#f8f4fc]"
      />

      <div className="mt-6 rounded-2xl border border-white/10 bg-[#19274a]/65 p-4 sm:p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <span className="text-xs text-[#c3b3db]">Geser sepuas hatimu</span>
          <motion.span
            key={value}
            initial={{ scale: 0.85, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-mono-num text-2xl font-bold text-[#f0abc4]"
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
          className="mt-3 text-xs sm:text-sm font-medium text-[#d7e7fc]"
        >
          “{mood}”
        </motion.p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-[#d7e7fc] transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#f0abc4]/60 bg-gradient-to-r from-[#34548a] to-[#a9557b] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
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
      className="mx-auto w-full max-w-lg rounded-3xl border border-[#a8c8f0]/25 bg-[#121d38]/84 p-5 sm:p-8 text-center shadow-[0_24px_64px_rgba(7,12,26,0.65)]"
    >
      <MorphingStickerOrb
        src={question.stickerUrl}
        fallbackEmoji={question.fallbackEmoji}
        alt={`Stiker isian ${stepNumber}`}
      />

      <p className="mt-4 text-xs font-medium text-[#8ab4e8]">
        Catatan Hati {stepNumber} dari {totalQuestions}
      </p>

      <KineticHeading
        text={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
        highlightWords={question.questionHighlight.split(' ')}
        className="font-display mt-2 text-2xl sm:text-[26px] font-semibold leading-snug text-[#f8f4fc]"
      />

      <div className="mt-5 text-left">
        {question.multiline ? (
          <textarea
            rows={4}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            aria-label={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
            className="w-full rounded-2xl border border-[#a8c8f0]/35 bg-[#0f172d]/85 px-4 py-3 text-sm sm:text-[15px] text-[#f8f4fc] placeholder-[#c3b3db]/60 transition focus:border-[#f0abc4] focus:outline-none focus:ring-2 focus:ring-[#f0abc4]/30"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            aria-label={`${question.questionPrefix}${question.questionHighlight}${question.questionSuffix}`}
            className="min-h-[48px] w-full rounded-2xl border border-[#a8c8f0]/35 bg-[#0f172d]/85 px-4 py-3 text-sm sm:text-[15px] text-[#f8f4fc] placeholder-[#c3b3db]/60 transition focus:border-[#f0abc4] focus:outline-none focus:ring-2 focus:ring-[#f0abc4]/30"
          />
        )}
        <p className="mt-2 text-[11px] text-[#c3b3db]/80">
          Tulis langsung dari isi hatimu sendiri ya sayang.
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-[#d7e7fc] transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Kembali</span>
        </button>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#f0abc4]/60 bg-gradient-to-r from-[#34548a] to-[#a9557b] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
        >
          <span>{isLastQuestion ? 'Main 5 Game Romantis' : 'Lanjut'}</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
