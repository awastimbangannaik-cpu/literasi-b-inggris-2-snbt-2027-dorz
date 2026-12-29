import { ArrowRight, BookOpen, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { FooterBar } from './FooterBar';

interface CoverScreenProps {
  onStart: () => void;
  hasSavedProgress: boolean;
  answeredCount: number;
  onReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function CoverScreen({
  onStart,
  hasSavedProgress,
  answeredCount,
  onReset,
  isFullscreen,
  onToggleFullscreen
}: CoverScreenProps) {
  return (
    <div className="min-h-screen flex flex-col academic-grid-bg text-[#edf3fc]">
      {/* Subtle utility top bar */}
      <header className="w-full max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/25 shrink-0">
            <BookOpen className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap truncate">
            GACOR MISTER JONAS 2
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
          ) : (
            <Maximize2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
        </button>
      </header>

      {/* Main Hero */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 py-8 lg:py-12 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              <span>PREPARATION FOR UTBK-SNBT 2027</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-sky-300">ENGLISH LITERACY PRACTICE &amp; TRY OUT</span>
            </div>

            <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.08] text-balance text-[clamp(2.2rem,4.7vw,4rem)]">
              LITERASI DALAM BAHASA INGGRIS
              <span className="block mt-2 bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-300 bg-clip-text text-transparent">
                GACOR MISTER JONAS 2
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Latihan dan try out interaktif berstandar SNBT 2027 lengkap dengan stimulus
              terpadu, dua pendekatan pembahasan (Formal &amp; Cara Gacor), narator suara
              bilingual otomatis, serta estimasi skor IRT 3PL skala 200–800.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStart}
                className="cta-wave-btn inline-flex items-center justify-center gap-3 rounded-xl px-8 sm:px-10 py-4 text-base sm:text-lg font-display font-bold tracking-wide text-white transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-4 text-sm font-semibold text-slate-200 transition hover:border-rose-400/60 hover:text-rose-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset ({answeredCount}/20)</span>
                </button>
              )}
            </div>

            {/* Clean unboxed spec strip */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">20</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Soal Pilihan Ganda A–E</p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-sky-300 tabular-nums">3</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Kelompok Stimulus Terpadu</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-amber-300 tabular-nums">
                  200–800
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Estimasi Skor IRT 3PL</p>
              </div>
            </div>
          </div>

          {/* Right Bespoke Academic Futuristic SVG Illustration */}
          <div className="lg:col-span-5">
            <div className="neon-wave-card max-w-md mx-auto lg:max-w-none">
              <div className="neon-wave-card-inner p-6 sm:p-8 flex flex-col gap-5">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#0d1f44] via-[#081530] to-[#0a1936] border border-sky-400/20 flex items-center justify-center relative">
                  <svg
                    viewBox="0 0 420 315"
                    className="w-full h-full"
                    role="img"
                    aria-label="Ilustrasi literasi bahasa Inggris, buku terbuka, grafik pengetahuan, dan gelombang cahaya akademik"
                  >
                    <defs>
                      <linearGradient id="covGradSky" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#1d4ed8" />
                      </linearGradient>
                      <linearGradient id="covGradGold" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                      <radialGradient id="covHalo" cx="50%" cy="46%" r="48%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#081530" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <rect width="420" height="315" fill="#071229" />
                    <circle cx="210" cy="148" r="138" fill="url(#covHalo)" />

                    {/* Orbital knowledge rings */}
                    <ellipse
                      cx="210"
                      cy="148"
                      rx="145"
                      ry="62"
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity="0.28"
                      strokeWidth="1.2"
                      transform="rotate(-14 210 148)"
                    />
                    <ellipse
                      cx="210"
                      cy="148"
                      rx="132"
                      ry="48"
                      fill="none"
                      stroke="#fbbf24"
                      strokeOpacity="0.32"
                      strokeWidth="1.1"
                      transform="rotate(18 210 148)"
                    />

                    {/* Subtle coordinate lines */}
                    <g stroke="#64748b" strokeOpacity="0.18" strokeWidth="1">
                      <line x1="40" y1="255" x2="380" y2="255" />
                      <line x1="65" y1="55" x2="65" y2="270" />
                      <line x1="355" y1="55" x2="355" y2="270" />
                    </g>

                    {/* Open Academic Book */}
                    <g transform="translate(88 122)">
                      {/* Base Glow */}
                      <path
                        d="M122 108 C76 92 26 98 0 112 L18 11 C54 -2 90 4 122 22 Z"
                        fill="#0f2552"
                        stroke="#38bdf8"
                        strokeWidth="2"
                      />
                      <path
                        d="M122 108 C168 92 218 98 244 112 L226 11 C190 -2 154 4 122 22 Z"
                        fill="#0c1f46"
                        stroke="#38bdf8"
                        strokeWidth="2"
                      />
                      {/* Spine */}
                      <line x1="122" y1="20" x2="122" y2="112" stroke="#fbbf24" strokeWidth="2.5" />
                      {/* Page text lines left */}
                      <g stroke="#bae6fd" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round">
                        <line x1="34" y1="30" x2="104" y2="38" />
                        <line x1="31" y1="45" x2="102" y2="53" />
                        <line x1="28" y1="60" x2="90" y2="67" />
                        <line x1="25" y1="75" x2="98" y2="83" />
                      </g>
                      {/* Page text lines right */}
                      <g stroke="#fde68a" strokeOpacity="0.72" strokeWidth="2" strokeLinecap="round">
                        <line x1="142" y1="38" x2="210" y2="30" />
                        <line x1="142" y1="53" x2="212" y2="45" />
                        <line x1="142" y1="68" x2="196" y2="61" />
                        <line x1="142" y1="83" x2="215" y2="75" />
                      </g>
                    </g>

                    {/* Rising comprehension node path above book */}
                    <path
                      d="M110 92 Q165 42 210 68 T310 56"
                      fill="none"
                      stroke="url(#covGradGold)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <circle cx="110" cy="92" r="5" fill="#38bdf8" />
                    <circle cx="210" cy="68" r="6" fill="#fbbf24" />
                    <circle cx="310" cy="56" r="5.5" fill="#38bdf8" />

                    {/* Clean emblem typography inside frame */}
                    <text
                      x="210"
                      y="283"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="2"
                    >
                      SNBT 2027 · ENGLISH LITERACY
                    </text>

                    {/* Subtle A-Z glyph blocks */}
                    <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="14">
                      <rect x="318" y="88" width="38" height="32" rx="7" fill="#10295a" stroke="#38bdf8" strokeOpacity="0.6" />
                      <text x="337" y="109" textAnchor="middle" fill="#e0f2fe">A–E</text>

                      <rect x="64" y="84" width="38" height="32" rx="7" fill="#10295a" stroke="#fbbf24" strokeOpacity="0.65" />
                      <text x="83" y="105" textAnchor="middle" fill="#fef3c7">EN</text>
                    </g>
                  </svg>
                </div>

                {/* Group Structure Summary */}
                <div className="space-y-3">
                  <h2 className="font-display text-sm font-bold text-slate-200 tracking-wide">
                    Struktur Paket Try Out
                  </h2>
                  <div className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                    <div className="py-2 flex items-center justify-between gap-3">
                      <span className="text-slate-300">Tabel Forum Diskusi</span>
                      <span className="font-mono text-sky-300 tabular-nums whitespace-nowrap">
                        No. 1–8
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-3">
                      <span className="text-slate-300">Dua Teks Bacaan (Text 1 &amp; 2)</span>
                      <span className="font-mono text-sky-300 tabular-nums whitespace-nowrap">
                        No. 9–14
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-3">
                      <span className="text-slate-300">Teks Ilmiah (Single Passage)</span>
                      <span className="font-mono text-sky-300 tabular-nums whitespace-nowrap">
                        No. 15–20
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterBar screen="cover" questionNumber={1} />
    </div>
  );
}
