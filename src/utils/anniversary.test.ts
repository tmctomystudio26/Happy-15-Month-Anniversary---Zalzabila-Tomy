import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateElapsedTime,
  getRangeMoodLabel,
  getStageCameraPose,
  validateConstellationStep,
  toggleWordInVow,
  isScrolledToBottom,
  canAdvanceReading,
  formatWhatsAppSummary,
  buildWhatsAppUrl,
  ANNIVERSARY_MONTH,
} from './anniversary';

test('calculateElapsedTime computes exact 456 days for 15 months (2025-09-15 to 2026-12-15)', () => {
  const target = new Date('2026-12-15T00:00:00');
  const elapsed = calculateElapsedTime('2025-09-15T00:00:00', target);
  assert.equal(elapsed.days, 456);
  assert.equal(elapsed.hours, 0);
  assert.equal(elapsed.minutes, 0);
  assert.equal(elapsed.seconds, 0);
});

test('calculateElapsedTime clamps negative time differences to zero', () => {
  const past = new Date('2025-01-01T00:00:00');
  const elapsed = calculateElapsedTime('2025-09-15T00:00:00', past);
  assert.equal(elapsed.days, 0);
  assert.equal(elapsed.hours, 0);
  assert.equal(elapsed.minutes, 0);
  assert.equal(elapsed.seconds, 0);
});

test('getStageCameraPose returns smooth bounded spatial transforms', () => {
  const startPose = getStageCameraPose(0, 12);
  const midPose = getStageCameraPose(6, 12);
  const endPose = getStageCameraPose(11, 12);
  assert.ok(startPose.scale >= 1.0 && startPose.scale <= 1.2);
  assert.ok(midPose.scale >= 1.0 && midPose.scale <= 1.2);
  assert.equal(endPose.glowShift, 100);
});

test('validateConstellationStep enforces sequential star linking', () => {
  const badFirst = validateConstellationStep(3, [], 5);
  assert.equal(badFirst.accepted, false);
  assert.deepEqual(badFirst.nextCompleted, []);

  const step1 = validateConstellationStep(1, [], 5);
  assert.equal(step1.accepted, true);
  assert.deepEqual(step1.nextCompleted, [1]);
  assert.equal(step1.finished, false);

  const step5 = validateConstellationStep(5, [1, 2, 3, 4], 5);
  assert.equal(step5.accepted, true);
  assert.equal(step5.finished, true);
});

test('toggleWordInVow appends words up to max limit', () => {
  let words: string[] = [];
  words = toggleWordInVow(words, 'Aku', 2);
  words = toggleWordInVow(words, 'Sayang', 2);
  words = toggleWordInVow(words, 'Kamu', 2);
  assert.deepEqual(words, ['Aku', 'Sayang']);
});

test('getRangeMoodLabel maps percentage tiers accurately', () => {
  assert.match(getRangeMoodLabel(100), /selamanya/i);
  assert.match(getRangeMoodLabel(80), /dalam/i);
  assert.match(getRangeMoodLabel(20), /malu/i);
});

test('formatWhatsAppSummary includes 15 Months header and all 5 new game responses', () => {
  const summary = formatWhatsAppSummary({
    sliders: {
      loveLevel: 100,
      distanceFaith: 100,
      comfortLevel: 90,
      readyTo2027: 100,
    },
    favoriteMoment: 'Sleep call sambil ketawa',
    dreamDate: 'Peluk erat 10 menit',
    month15Wish: 'Semoga segera halal di 2027',
    games: {
      catchScore: 12,
      constellationDone: true,
      revealedCards: 4,
      cardMood: 'Aaa gemes banget 🥹',
      selectedCoupon: 'Kupon Peluk Pertama 15 Menit',
      customVow: 'Aku Memilih Tomy Selamanya 💗',
    },
  });

  assert.ok(summary.includes(`${ANNIVERSARY_MONTH} Months Anniversary`));
  assert.ok(summary.includes('12 Poin Cinta'));
  assert.ok(summary.includes('Terhubung Sempurna'));
  assert.ok(summary.includes('Kupon Peluk Pertama 15 Menit'));
  assert.ok(summary.includes('Aku Memilih Tomy Selamanya'));

  const url = buildWhatsAppUrl(summary);
  assert.ok(url.startsWith('https://api.whatsapp.com/send?phone=6285122936027&text='));
});

test('isScrolledToBottom detects both non-overflowing containers and scrolled-to-end containers', () => {
  // Content fits inside viewport without scrollbar
  assert.equal(isScrolledToBottom(0, 400, 410, 24), true);
  // Tall content not yet scrolled to bottom
  assert.equal(isScrolledToBottom(0, 400, 900, 24), false);
  assert.equal(isScrolledToBottom(400, 400, 900, 24), false);
  // Tall content scrolled within threshold of bottom
  assert.equal(isScrolledToBottom(480, 400, 900, 24), true);
  assert.equal(isScrolledToBottom(500, 400, 900, 24), true);
});

test('canAdvanceReading requires both typing completion and bottom scroll', () => {
  assert.equal(canAdvanceReading(false, false), false);
  assert.equal(canAdvanceReading(true, false), false);
  assert.equal(canAdvanceReading(false, true), false);
  assert.equal(canAdvanceReading(true, true), true);
});

