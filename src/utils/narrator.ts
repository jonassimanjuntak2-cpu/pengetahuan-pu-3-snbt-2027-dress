import type { SpeechLang } from '../types';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export interface SpeakSegment {
  text: string;
  lang: SpeechLang;
}

class NarratorController {
  private queue: SpeakSegment[] = [];
  private activeQueue: SpeakSegment[] = [];
  private currentId: string | null = null;
  private status: NarratorStatus = 'idle';
  private rate = 0.94;
  private listeners = new Set<() => void>();

  constructor() {
    if (!this.isSupported()) {
      this.status = 'unsupported';
    }
  }

  public isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  }

  public getStatus(): NarratorStatus {
    return this.status;
  }

  public getCurrentId(): string | null {
    return this.currentId;
  }

  public getRate(): number {
    return this.rate;
  }

  public setRate(newRate: number): void {
    this.rate = Math.max(0.75, Math.min(1.25, newRate));
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private pickVoice(lang: SpeechLang): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const targetPrefix = lang.toLowerCase().split('-')[0];
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
    if (exactMatch) return exactMatch;

    const naturalMatch = voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith(targetPrefix) &&
        /google|natural|microsoft|gadis|ardi|damayanti|samantha|aria/i.test(v.name)
    );
    if (naturalMatch) return naturalMatch;

    const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
    return prefixMatch ?? null;
  }

  public speak(id: string, segments: SpeakSegment[]): void {
    if (!this.isSupported()) {
      this.status = 'unsupported';
      this.notify();
      return;
    }

    const validSegments = segments.filter((s) => s.text.trim().length > 0);
    if (!validSegments.length) return;

    this.stop(true);
    this.currentId = id;
    this.activeQueue = [...validSegments];
    this.queue = [...validSegments];
    this.status = 'playing';
    this.notify();
    this.speakNext();
  }

  private speakNext(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    const next = this.queue.shift();
    if (!next) {
      this.status = 'idle';
      this.notify();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(next.text);
    utterance.lang = next.lang;
    utterance.rate = this.rate;
    utterance.pitch = 1.0;
    const preferredVoice = this.pickVoice(next.lang);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => {
      if (this.status === 'playing') {
        this.speakNext();
      }
    };

    utterance.onerror = () => {
      if (this.status === 'playing') {
        this.status = 'idle';
        this.notify();
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  public pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.notify();
  }

  public resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.notify();
  }

  public stop(silent = false): void {
    if (!this.isSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors on uninitialized engines
    }
    this.queue = [];
    this.status = 'idle';
    if (!silent) {
      this.currentId = null;
      this.notify();
    }
  }

  public replay(): void {
    if (!this.currentId || !this.activeQueue.length) return;
    this.speak(this.currentId, this.activeQueue);
  }
}

export const narrator = new NarratorController();

/** Strips bracketed markers and cleans superscripts so TTS sounds natural like a teacher */
export function prepareSpeechText(raw: string): string {
  return raw
    .replace(/\[\.{3}\]/g, 'titik-titik')
    .replace(/[•·]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}
