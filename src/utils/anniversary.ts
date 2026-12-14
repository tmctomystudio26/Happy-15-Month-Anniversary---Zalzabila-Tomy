export interface ElapsedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDaysRaw: number;
}

export interface CameraPose {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  glowShift: number;
}

export interface AnniversaryFormState {
  sliders: Record<string, number>;
  favoriteMoment: string;
  dreamDate: string;
  month15Wish: string;
  games: {
    catchScore: number;
    constellationDone: boolean;
    revealedCards: number;
    cardMood: string;
    selectedCoupon: string;
    customVow: string;
  };
}

export const RELATIONSHIP_START_ISO = '2025-09-15T00:00:00';
export const ANNIVERSARY_MONTH = 15;
export const ANNIVERSARY_DATE_LABEL = 'Selasa, 15 Desember 2026';
export const WHATSAPP_PHONE = '6285122936027';

export function calculateElapsedTime(
  startIso: string = RELATIONSHIP_START_ISO,
  now: Date = new Date()
): ElapsedTime {
  const startMs = new Date(startIso).getTime();
  const nowMs = now.getTime();
  const diffMs = Math.max(0, nowMs - startMs);
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalDaysRaw: diffMs / 86400000,
  };
}

export function getRangeMoodLabel(value: number): string {
  if (value >= 100) return 'Tak terhingga, selamanya milikmu';
  if (value >= 80) return 'Penuh sesak di dada, makin dalam';
  if (value >= 60) return 'Hangat dan selalu terjaga';
  if (value >= 40) return 'Pelan tapi pasti bertumbuh';
  return 'Masih malu-malu nih ngakuinnya';
}

export function getStageCameraPose(stageIndex: number, totalStages: number): CameraPose {
  const safeTotal = Math.max(1, totalStages - 1);
  const progress = Math.min(1, Math.max(0, stageIndex / safeTotal));
  const wave = Math.sin(progress * Math.PI * 2.2);
  const arc = Math.cos(progress * Math.PI * 1.5);

  return {
    x: Number((wave * 24).toFixed(2)),
    y: Number((arc * -16).toFixed(2)),
    scale: Number((1.05 + Math.sin(progress * Math.PI) * 0.06).toFixed(3)),
    rotate: Number((wave * 1.2).toFixed(2)),
    glowShift: Number((progress * 100).toFixed(1)),
  };
}

export function validateConstellationStep(
  clickedId: number,
  completedIds: number[],
  totalNodes: number
): { accepted: boolean; nextCompleted: number[]; finished: boolean } {
  const expectedNext = completedIds.length + 1;
  if (clickedId !== expectedNext || clickedId > totalNodes) {
    return {
      accepted: false,
      nextCompleted: completedIds,
      finished: completedIds.length >= totalNodes,
    };
  }
  const nextCompleted = [...completedIds, clickedId];
  return {
    accepted: true,
    nextCompleted,
    finished: nextCompleted.length >= totalNodes,
  };
}

export function toggleWordInVow(currentWords: string[], word: string, maxWords = 10): string[] {
  if (currentWords.length >= maxWords) return currentWords;
  return [...currentWords, word];
}

export function isScrolledToBottom(
  scrollTop: number,
  clientHeight: number,
  scrollHeight: number,
  threshold = 24
): boolean {
  if (scrollHeight <= clientHeight + threshold) return true;
  return scrollTop + clientHeight >= scrollHeight - threshold;
}

export function canAdvanceReading(typingDone: boolean, scrolledToBottom: boolean): boolean {
  return typingDone && scrolledToBottom;
}

export function formatWhatsAppSummary(state: AnniversaryFormState): string {
  const sliderLabels: Array<{ key: string; label: string }> = [
    { key: 'loveLevel', label: 'Rasa sayang di bulan ke-15' },
    { key: 'distanceFaith', label: 'Yakin kalahkan jarak Jawa-Sulawesi' },
    { key: 'comfortLevel', label: 'Nyaman jadi tempat pulang' },
    { key: 'readyTo2027', label: 'Siap melangkah ke 2027 sampai halal' },
  ];

  const lines: string[] = [
    `Aloo Cuamiiku Sayang, Ini Jawaban ${ANNIVERSARY_MONTH} Months Anniversary Dari Aku Ya 🥰💗😘`,
    '',
  ];

  for (const item of sliderLabels) {
    const val = state.sliders[item.key] ?? 90;
    lines.push(`• ${item.label}: ${val}%`);
  }

  lines.push('');
  lines.push(
    `• Hal kecil paling bikin senyum di 15 bulan: ${state.favoriteMoment.trim() || '(Belum diisi)'}`
  );
  lines.push(
    `• Rencana kencan tanpa jarak akhir 2026: ${state.dreamDate.trim() || '(Belum diisi)'}`
  );
  lines.push(
    `• Doa & janji menuju bulan ke-16 & 2027: ${state.month15Wish.trim() || '(Belum diisi)'}`
  );
  lines.push('');
  lines.push(`🎮 *Hasil 5 Game Romantis ${ANNIVERSARY_MONTH} Bulan:*`);
  lines.push(`1. Tangkap Rindu & Hati: ${state.games.catchScore} Poin Cinta`);
  lines.push(
    `2. Konstelasi Jawa–Sulawesi: ${state.games.constellationDone ? 'Terhubung Sempurna ✨' : 'Sedang dirangkai'}`
  );
  lines.push(
    `3. Kartu Rahasia Hati: ${state.games.revealedCards}/4 Terbuka (${state.games.cardMood || 'Gemes banget'})`
  );
  lines.push(`4. Kupon Reaktor Janji: ${state.games.selectedCoupon || 'Belum dipilih'}`);
  lines.push(`5. Sumpah Manis Billa: "${state.games.customVow.trim() || 'Aku pilih kamu selamanya 💗'}"`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(summaryText: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(summaryText)}`;
}
