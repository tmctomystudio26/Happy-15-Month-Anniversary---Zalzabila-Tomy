import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Heart } from 'lucide-react';
import {
  ASSETS,
  SLIDER_QUESTIONS,
  TEXT_QUESTIONS,
} from './data/anniversaryContent';
import { ANNIVERSARY_MONTH, AnniversaryFormState } from './utils/anniversary';
import { SpatialCameraRig } from './components/SpatialCameraRig';
import { KineticHeading, KineticParagraph, MorphingStickerOrb } from './components/KineticTypography';
import { NovelStage } from './components/NovelStage';
import { IntroCountdownStage } from './components/IntroCountdownStage';
import { SliderQuestionView, TextQuestionView } from './components/QuestionStages';
import {
  CatchHeartsGame,
  ConstellationBridgeGame,
  PromiseReactorGame,
  SecretCardsGame,
  SweetVowBuilderGame,
} from './components/RomanticGames';
import { FinalLetterStage } from './components/FinalLetterStage';

type StageKey =
  | 'opening'
  | 'novel'
  | 'intro'
  | 'slider-0'
  | 'slider-1'
  | 'slider-2'
  | 'slider-3'
  | 'text-0'
  | 'text-1'
  | 'text-2'
  | 'game-1'
  | 'game-2'
  | 'game-3'
  | 'game-4'
  | 'game-5'
  | 'final';

const STAGE_ORDER: StageKey[] = [
  'opening',
  'novel',
  'intro',
  'slider-0',
  'slider-1',
  'slider-2',
  'slider-3',
  'text-0',
  'text-1',
  'text-2',
  'game-1',
  'game-2',
  'game-3',
  'game-4',
  'game-5',
  'final',
];

function forceFullscreen() {
  if (typeof document === 'undefined') return;
  const docEl = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
    msRequestFullscreen?: () => Promise<void> | void;
  };
  if (document.fullscreenElement) return;
  try {
    if (docEl.requestFullscreen) {
      Promise.resolve(docEl.requestFullscreen({ navigationUI: 'hide' })).catch(() => {});
    } else if (docEl.webkitRequestFullscreen) {
      Promise.resolve(docEl.webkitRequestFullscreen()).catch(() => {});
    } else if (docEl.msRequestFullscreen) {
      Promise.resolve(docEl.msRequestFullscreen()).catch(() => {});
    }
  } catch {
    // Ignore browsers that restrict fullscreen outside standalone/user gestures
  }
}

export default function App() {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [stage, setStage] = useState<StageKey>(autostart ? 'intro' : 'opening');
  const [audioStarted, setAudioStarted] = useState(false);
  const [cameraBoost, setCameraBoost] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [formState, setFormState] = useState<AnniversaryFormState>({
    sliders: {
      loveLevel: 90,
      distanceFaith: 100,
      comfortLevel: 90,
      readyTo2027: 100,
    },
    favoriteMoment: '',
    dreamDate: '',
    month15Wish: '',
    games: {
      catchScore: 0,
      constellationDone: false,
      revealedCards: 0,
      cardMood: '',
      selectedCoupon: '',
      customVow: '',
    },
  });

  useEffect(() => {
    const audio = new Audio(ASSETS.musicUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = useCallback(() => {
    if (audioRef.current && !audioStarted) {
      setAudioStarted(true);
      audioRef.current.play().catch(() => {});
    }
  }, [audioStarted]);

  const stageIndex = STAGE_ORDER.indexOf(stage);
  const progressPct = Math.round((stageIndex / Math.max(1, STAGE_ORDER.length - 1)) * 100);

  const goTo = (next: StageKey) => {
    forceFullscreen();
    startMusic();
    setStage(next);
  };

  const renderStage = () => {
    switch (stage) {
      case 'opening':
        return (
          <motion.div
            key="opening"
            initial={{ opacity: 0, scale: 0.96, y: 10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.015, y: -6, filter: 'blur(5px)' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md rounded-3xl border border-white/85 bg-white/84 p-6 sm:p-9 text-center shadow-[0_20px_54px_rgba(31,74,132,0.22)] backdrop-blur-xl"
          >
            <MorphingStickerOrb fallbackEmoji="💗" alt="Sentuh Love untuk Membuka" size="lg" />

            <p className="mt-5 text-xs font-semibold tracking-wide text-[#256bb8]">
              15 September 2025 — 15 Desember 2026
            </p>

            <KineticHeading
              text="Haloo Zalzabila Sayangku"
              highlightWords={['Zalzabila', 'Sayangku']}
              className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#1d2b53]"
            />

            <KineticParagraph
              text="Ada sebuah ruang kecil berisi kisah, permainan hati, dan surat cinta khusus untuk merayakan 15 bulan perjalanan kita."
              className="mt-3 text-sm leading-relaxed text-[#435582]"
            />

            <div className="mt-7 flex flex-col items-center gap-3">
              <motion.button
                type="button"
                data-start="true"
                onClick={() => {
                  forceFullscreen();
                  startMusic();
                  setStage('novel');
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Sentuh Love untuk Membuka Ucapan 15 Bulan"
                className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#3b82d6] to-[#e45196] text-white shadow-[0_12px_32px_rgba(228,81,150,0.38)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f47db3]"
              >
                <Heart className="h-9 w-9 fill-current" />
              </motion.button>
              <span className="text-xs font-semibold text-[#d93d87]">Sentuh Love ya sayang!</span>
            </div>
          </motion.div>
        );

      case 'novel':
        return <NovelStage key="novel" onComplete={() => goTo('intro')} />;

      case 'intro':
        return <IntroCountdownStage key="intro" onNext={() => goTo('slider-0')} />;

      case 'slider-0':
      case 'slider-1':
      case 'slider-2':
      case 'slider-3': {
        const sIdx = Number(stage.split('-')[1]);
        const q = SLIDER_QUESTIONS[sIdx];
        const prevStage: StageKey = sIdx === 0 ? 'intro' : (`slider-${sIdx - 1}` as StageKey);
        const nextStage: StageKey =
          sIdx === SLIDER_QUESTIONS.length - 1 ? 'text-0' : (`slider-${sIdx + 1}` as StageKey);
        return (
          <SliderQuestionView
            key={stage}
            question={q}
            value={formState.sliders[q.key] ?? q.defaultValue}
            stepNumber={sIdx + 1}
            totalQuestions={SLIDER_QUESTIONS.length + TEXT_QUESTIONS.length}
            onChange={(val) =>
              setFormState((prev) => ({
                ...prev,
                sliders: { ...prev.sliders, [q.key]: val },
              }))
            }
            onBack={() => goTo(prevStage)}
            onNext={() => goTo(nextStage)}
          />
        );
      }

      case 'text-0':
      case 'text-1':
      case 'text-2': {
        const tIdx = Number(stage.split('-')[1]);
        const tq = TEXT_QUESTIONS[tIdx];
        const prevStage: StageKey =
          tIdx === 0 ? 'slider-3' : (`text-${tIdx - 1}` as StageKey);
        const nextStage: StageKey =
          tIdx === TEXT_QUESTIONS.length - 1 ? 'game-1' : (`text-${tIdx + 1}` as StageKey);
        return (
          <TextQuestionView
            key={stage}
            question={tq}
            value={formState[tq.field]}
            stepNumber={SLIDER_QUESTIONS.length + tIdx + 1}
            totalQuestions={SLIDER_QUESTIONS.length + TEXT_QUESTIONS.length}
            isLastQuestion={tIdx === TEXT_QUESTIONS.length - 1}
            onChange={(val) =>
              setFormState((prev) => ({
                ...prev,
                [tq.field]: val,
              }))
            }
            onBack={() => goTo(prevStage)}
            onNext={() => goTo(nextStage)}
          />
        );
      }

      case 'game-1':
        return (
          <CatchHeartsGame
            key="game-1"
            initialScore={formState.games.catchScore}
            onComplete={(score) =>
              setFormState((prev) => ({
                ...prev,
                games: { ...prev.games, catchScore: score },
              }))
            }
            onBack={() => goTo('text-2')}
            onNext={() => goTo('game-2')}
          />
        );

      case 'game-2':
        return (
          <ConstellationBridgeGame
            key="game-2"
            initialDone={formState.games.constellationDone}
            onComplete={() =>
              setFormState((prev) => ({
                ...prev,
                games: { ...prev.games, constellationDone: true },
              }))
            }
            onBack={() => goTo('game-1')}
            onNext={() => goTo('game-3')}
          />
        );

      case 'game-3':
        return (
          <SecretCardsGame
            key="game-3"
            initialRevealed={formState.games.revealedCards}
            initialMood={formState.games.cardMood}
            onUpdate={(revealedCards, cardMood) =>
              setFormState((prev) => ({
                ...prev,
                games: { ...prev.games, revealedCards, cardMood },
              }))
            }
            onBack={() => goTo('game-2')}
            onNext={() => goTo('game-4')}
          />
        );

      case 'game-4':
        return (
          <PromiseReactorGame
            key="game-4"
            initialCoupon={formState.games.selectedCoupon}
            onBoostCamera={setCameraBoost}
            onSelectCoupon={(selectedCoupon) =>
              setFormState((prev) => ({
                ...prev,
                games: { ...prev.games, selectedCoupon },
              }))
            }
            onBack={() => goTo('game-3')}
            onNext={() => goTo('game-5')}
          />
        );

      case 'game-5':
        return (
          <SweetVowBuilderGame
            key="game-5"
            initialVow={formState.games.customVow}
            onSaveVow={(customVow) =>
              setFormState((prev) => ({
                ...prev,
                games: { ...prev.games, customVow },
              }))
            }
            onBack={() => goTo('game-4')}
            onNext={() => goTo('final')}
          />
        );

      case 'final':
        return <FinalLetterStage key="final" formState={formState} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <SpatialCameraRig
        stageIndex={stageIndex}
        totalStages={STAGE_ORDER.length}
        intensityBoost={cameraBoost}
      >
        {/* Minimal Compact Top Bar — no mute/stop button */}
        <header className="relative z-20 shrink-0 border-b border-white/60 bg-white/72 px-4 py-2.5 backdrop-blur-md shadow-[0_4px_20px_rgba(31,74,132,0.08)]">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <span className="font-display text-base sm:text-lg font-bold tracking-wide text-[#1d2b53] whitespace-nowrap">
              {ANNIVERSARY_MONTH} Bulan · Zalzabila &amp; Tomy
            </span>

            <span className="font-mono-num text-xs font-semibold text-[#3f588a]">
              {String(stageIndex + 1).padStart(2, '0')} / {STAGE_ORDER.length}
            </span>
          </div>

          <div className="mx-auto mt-2 h-[3px] max-w-3xl overflow-hidden rounded-full bg-[#1d2b53]/12">
            <motion.div
              className="h-full bg-gradient-to-r from-[#2e7dd7] to-[#e45196]"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        </header>

        {/* Scroll-safe stage container (centers short cards, scrolls tall cards cleanly without clipping) */}
        <main className="relative z-10 flex flex-1 flex-col items-center overflow-y-auto px-3.5 py-4 sm:px-6">
          <div className="my-auto w-full">
            <AnimatePresence mode="wait">{renderStage()}</AnimatePresence>
          </div>
        </main>
      </SpatialCameraRig>
    </MotionConfig>
  );
}
