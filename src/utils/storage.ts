import type { UserProgress } from '../types';

export const STORAGE_KEY = 'ppu_gacor_mister_jonas_3_progress_v1';
export const CURRENT_SCHEMA_VERSION = 1;

export function createInitialProgress(): UserProgress {
  return {
    version: CURRENT_SCHEMA_VERSION,
    answers: {},
    currentGroupIndex: 0,
    isSubmitted: false,
    submittedAt: null,
    startedAt: null,
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object') {
      return createInitialProgress();
    }
    const cleanAnswers: Record<number, string> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 20 && typeof v === 'string') {
          cleanAnswers[num] = v;
        }
      }
    }
    const idx =
      typeof parsed.currentGroupIndex === 'number' &&
      Number.isInteger(parsed.currentGroupIndex) &&
      parsed.currentGroupIndex >= 0 &&
      parsed.currentGroupIndex <= 4
        ? parsed.currentGroupIndex
        : 0;

    return {
      version: CURRENT_SCHEMA_VERSION,
      answers: cleanAnswers,
      currentGroupIndex: idx,
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : null,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
