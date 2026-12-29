export type NarratorLang = 'en' | 'id';

export interface NarratorSegment {
  text: string;
  lang: NarratorLang;
}

export type NarratorStatus = 'idle' | 'playing' | 'paused';

/**
 * Strip UI symbols, decorative punctuation, arrows, and excess whitespace
 * so Web Speech API never reads technical symbols aloud.
 */
export function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/[•·→←↔✓✗★☆▪▫▸▹▸♦►]/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[_`#*~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Pick the most natural available SpeechSynthesisVoice matching a language prefix.
 */
export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: NarratorLang
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const preferredTags =
    lang === 'en' ? ['en-US', 'en-GB', 'en-AU', 'en'] : ['id-ID', 'in-ID', 'id'];

  // Score candidate voices so natural / Google / Microsoft neural voices win
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const vLang = (voice.lang || '').toLowerCase();
    const matchIndex = preferredTags.findIndex((tag) =>
      vLang.startsWith(tag.toLowerCase())
    );
    if (matchIndex === -1) continue;

    let score = (preferredTags.length - matchIndex) * 20;
    const name = voice.name.toLowerCase();
    if (name.includes('natural') || name.includes('neural') || name.includes('online')) {
      score += 30;
    } else if (name.includes('google')) {
      score += 22;
    } else if (name.includes('microsoft') || name.includes('samantha') || name.includes('daniel')) {
      score += 15;
    }
    if (voice.default) score += 5;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

class BilingualNarratorController {
  private queue: NarratorSegment[] = [];
  private activeId: string | null = null;
  private status: NarratorStatus = 'idle';
  private listeners = new Set<
    (state: { status: NarratorStatus; activeId: string | null; error: string | null }) => void
  >();
  private error: string | null = null;
  private sessionToken = 0;

  private emit() {
    const payload = { status: this.status, activeId: this.activeId, error: this.error };
    for (const listener of this.listeners) {
      listener(payload);
    }
  }

  subscribe(
    listener: (state: { status: NarratorStatus; activeId: string | null; error: string | null }) => void
  ): () => void {
    this.listeners.add(listener);
    listener({ status: this.status, activeId: this.activeId, error: this.error });
    return () => {
      this.listeners.delete(listener);
    };
  }

  speakSegments(activeId: string, segments: NarratorSegment[]): void {
    if (!isSpeechSupported()) {
      this.error = 'Browser Anda belum mendukung fitur narator suara (Web Speech API).';
      this.status = 'idle';
      this.activeId = null;
      this.emit();
      return;
    }

    const cleaned = segments
      .map((s) => ({ lang: s.lang, text: sanitizeForSpeech(s.text) }))
      .filter((s) => s.text.length > 0);

    if (cleaned.length === 0) return;

    this.stop();
    const myToken = ++this.sessionToken;
    this.error = null;
    this.activeId = activeId;
    this.queue = cleaned;
    this.status = 'playing';
    this.emit();

    this.playNext(myToken);
  }

  private playNext(token: number): void {
    if (token !== this.sessionToken) return;
    const next = this.queue.shift();
    if (!next) {
      this.status = 'idle';
      this.activeId = null;
      this.emit();
      return;
    }

    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const utterance = new SpeechSynthesisUtterance(next.text);
      utterance.lang = next.lang === 'en' ? 'en-US' : 'id-ID';
      utterance.rate = next.lang === 'en' ? 0.96 : 1.02;
      utterance.pitch = 1.0;

      const voice = pickBestVoice(voices, next.lang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => {
        if (token === this.sessionToken) {
          this.playNext(token);
        }
      };

      utterance.onerror = (event) => {
        if (token !== this.sessionToken) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        this.error = 'Suara narator tidak dapat diputar di perangkat ini.';
        this.status = 'idle';
        this.activeId = null;
        this.emit();
      };

      synth.speak(utterance);
    } catch {
      if (token === this.sessionToken) {
        this.error = 'Terjadi kendala saat memulai narator suara.';
        this.status = 'idle';
        this.activeId = null;
        this.emit();
      }
    }
  }

  pause(): void {
    if (!isSpeechSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  resume(): void {
    if (!isSpeechSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  stop(): void {
    this.sessionToken++;
    this.queue = [];
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors on idle queue
      }
    }
    this.status = 'idle';
    this.activeId = null;
    this.error = null;
    this.emit();
  }
}

export const narrator = new BilingualNarratorController();
