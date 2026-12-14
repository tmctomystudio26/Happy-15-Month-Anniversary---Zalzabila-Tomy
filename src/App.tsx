import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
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

export default function App() {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [stage, setStage] = useState<StageKey>(autostart ? 'intro' : 'opening');
  const [muted, setMuted] = useState(false);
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

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const startMusic = () => {
    if (audioRef.current && !audioStarted) {
      setAudioStarted(true);
      audioRef.current.play().catch(() => {});
    }
  };

  const stageIndex = STAGE_ORDER.indexOf(stage);
  const progressPct = Math.round((stageIndex / Math.max(1, STAGE_ORDER.length - 1)) * 100);

  const goTo = (next: StageKey) => {
    setStage(next);
  };

  const renderStage = () => {
    switch (stage) {
      case 'opening':
        return (
          <motion.div
            key="opening"
            layoutId="stage-card"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="mx-auto w-full max-w-md rounded-3xl border border-[#a8c8f0]/25 bg-[#121d38]/82 p-7 sm:p-9 text-center shadow-[0_24px_64px_rgba(7,12,26,0.7)]"
          >
            <MorphingStickerOrb fallbackEmoji="💗" alt="Sentuh Love untuk Membuka" size="lg" />

            <p className="mt-5 text-xs font-medium tracking-wide text-[#8ab4e8]">
              15 September 2025 — 15 Desember 2026
            </p>

            <KineticHeading
              text="Haloo Zalzabila Sayangku"
              highlightWords={['Zalzabila', 'Sayangku']}
              className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#f8f4fc]"
            />

            <KineticParagraph
              text="Ada sebuah ruang kecil berisi kisah, permainan hati, dan surat cinta khusus untuk merayakan 15 bulan perjalanan kita."
              className="mt-3 text-sm leading-relaxed text-[#d7e7fc]/85"
            />

            <div className="mt-7 flex flex-col items-center gap-3">
              <motion.button
                layoutId="primary-cta"
                type="button"
                data-start="true"
                onClick={() => {
                  startMusic();
                  goTo('novel');
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Sentuh Love untuk Membuka Ucapan 15 Bulan"
                className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/75 bg-gradient-to-br from-[#b8d4f5] to-[#f0abc4] text-[#15223d] shadow-[0_10px_34px_rgba(240,171,196,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f0abc4]"
              >
                <Heart className="h-9 w-9 fill-current" />
              </motion.button>
              <span className="text-xs font-medium text-[#f0abc4]">Sentuh Love ya sayang!</span>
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
            muted={muted}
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
            muted={muted}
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
            muted={muted}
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
            muted={muted}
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
            muted={muted}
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
        {/* Minimal Compact Top Bar */}
        <header className="relative z-20 shrink-0 border-b border-white/10 bg-[#0d1426]/45 px-4 py-2.5 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <span className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#f8f4fc] whitespace-nowrap">
              {ANNIVERSARY_MONTH} Bulan · Zalzabila &amp; Tomy
            </span>

            <div className="flex items-center gap-3">
              <span className="font-mono-num text-xs text-[#c3b3db]">
                {String(stageIndex + 1).padStart(2, '0')} / {STAGE_ORDER.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (!audioStarted) startMusic();
                  setMuted((m) => !m);
                }}
                aria-label={muted ? 'Nyalakan Musik Latar' : 'Matikan Musik Latar'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d7e7fc] transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abc4]"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Continuous Morphing Progress Thread */}
          <div className="mx-auto mt-2 h-[2px] max-w-3xl overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#8ab4e8] to-[#f0abc4]"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        </header>

        {/* Main Continuous Stage Viewport */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-5 sm:px-6">
          <AnimatePresence mode="popLayout">{renderStage()}</AnimatePresence>
        </main>
      </SpatialCameraRig>
    </MotionConfig>
  );
}
