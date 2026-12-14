import { useState } from 'react';
import { motion } from 'motion/react';

interface KineticHeadingProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  delay?: number;
}

export function KineticHeading({
  text,
  className = '',
  highlightWords = [],
  delay = 0.04,
}: KineticHeadingProps) {
  const words = text.split(' ');

  return (
    <h1 className={`text-balance ${className}`}>
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?;:—]/g, '').toLowerCase();
        const isHighlighted = highlightWords.some((h) => clean.includes(h.toLowerCase()));
        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
            <motion.span
              className={`inline-block ${isHighlighted ? 'text-[#d93d87] italic' : ''}`}
              initial={{ y: '110%', opacity: 0, filter: 'blur(5px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              transition={{
                duration: 0.55,
                delay: delay + index * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}

interface KineticParagraphProps {
  text: string;
  className?: string;
  delay?: number;
}

export function KineticParagraph({ text, className = '', delay = 0.14 }: KineticParagraphProps) {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {text}
    </motion.p>
  );
}

interface MorphingStickerOrbProps {
  src?: string;
  fallbackEmoji: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

export function MorphingStickerOrb({
  src,
  fallbackEmoji,
  alt,
  size = 'md',
}: MorphingStickerOrbProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'lg'
      ? 'h-20 w-20 sm:h-24 sm:w-24'
      : size === 'sm'
      ? 'h-14 w-14'
      : 'h-16 w-16 sm:h-[74px] sm:w-[74px]';

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto flex shrink-0 items-center justify-center rounded-full border-2 border-[#f47db3]/55 bg-white/90 p-1.5 shadow-[0_10px_28px_rgba(46,125,215,0.22)] ${dims}`}
    >
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#eaf4ff] to-[#ffeaf4]"
      >
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <span className="text-2xl sm:text-3xl" role="img" aria-label={alt}>
            {fallbackEmoji}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
