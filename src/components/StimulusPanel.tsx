import { useEffect, useState } from 'react';
import { BookOpenText, Table2 } from 'lucide-react';
import { FontScale, ForumEntry, PassageBlock, StimulusGroup } from '../types/exam';
import { NarratorControls } from './NarratorControls';
import { NarratorSegment } from '../utils/narrator';

interface StimulusPanelProps {
  group: StimulusGroup;
  fontScale: FontScale;
}

function getScaleClass(fontScale: FontScale): string {
  if (fontScale === 'ifp') return 'text-[19px] leading-[1.78]';
  if (fontScale === 'large') return 'text-[16.5px] leading-[1.72]';
  return 'text-[15px] leading-[1.68]';
}

function renderMessageWithHighlight(entry: ForumEntry) {
  if (!entry.highlightedTerm) return entry.message;
  const idx = entry.message.toLowerCase().indexOf(entry.highlightedTerm.toLowerCase());
  if (idx === -1) return entry.message;
  const before = entry.message.slice(0, idx);
  const match = entry.message.slice(idx, idx + entry.highlightedTerm.length);
  const after = entry.message.slice(idx + entry.highlightedTerm.length);
  return (
    <>
      {before}
      <mark className="rounded px-1 py-0.5 bg-amber-400/20 text-amber-200 underline decoration-amber-400/70 underline-offset-2 font-medium">
        {match}
      </mark>
      {after}
    </>
  );
}

function renderParagraphWithHighlight(text: string, highlightQuote?: string) {
  if (!highlightQuote) return text;
  const idx = text.indexOf(highlightQuote);
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const after = text.slice(idx + highlightQuote.length);
  return (
    <>
      {before}
      <mark className="rounded px-1 py-0.5 bg-sky-400/18 text-sky-100 underline decoration-sky-400/70 underline-offset-2 italic">
        {highlightQuote}
      </mark>
      {after}
    </>
  );
}

export function StimulusPanel({ group, fontScale }: StimulusPanelProps) {
  const [activePassageTab, setActivePassageTab] = useState<'all' | 'Text 1' | 'Text 2'>('all');

  useEffect(() => {
    setActivePassageTab('all');
  }, [group.id]);

  const textScale = getScaleClass(fontScale);

  const buildStimulusSegments = (): NarratorSegment[] => {
    if (group.type === 'forum_table' && group.forumEntries) {
      return [
        { lang: 'en', text: group.contextTitle },
        ...group.forumEntries.map((e) => ({
          lang: 'en' as const,
          text: `${e.author} says: ${e.message}`
        }))
      ];
    }
    const passages = group.passages ?? [];
    const targetPassages =
      group.type === 'dual_passage' && activePassageTab !== 'all'
        ? passages.filter((p) => p.label === activePassageTab)
        : passages;

    const segments: NarratorSegment[] = [];
    for (const p of targetPassages) {
      segments.push({ lang: 'en', text: `${p.label}. ${p.title}.` });
      for (const para of p.paragraphs) {
        segments.push({ lang: 'en', text: para });
      }
    }
    return segments;
  };

  const visiblePassages: PassageBlock[] =
    group.type === 'dual_passage' && activePassageTab !== 'all'
      ? (group.passages ?? []).filter((p) => p.label === activePassageTab)
      : group.passages ?? [];

  return (
    <section
      aria-label={`Stimulus ${group.label}`}
      className="rounded-2xl border border-slate-700/75 bg-[#091428] flex flex-col overflow-hidden lg:max-h-[calc(100vh-12.25rem)]"
    >
      {/* Stimulus Header */}
      <div className="px-5 py-4 border-b border-slate-800/90 bg-[#0c1a34] flex flex-col gap-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {group.type === 'forum_table' ? (
              <Table2 className="h-4.5 w-4.5 text-amber-300 shrink-0" aria-hidden="true" />
            ) : (
              <BookOpenText className="h-4.5 w-4.5 text-sky-300 shrink-0" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                <span className="font-semibold text-sky-300">{group.label}</span>
                <span aria-hidden="true">·</span>
                <span>{group.typeDisplay}</span>
              </div>
              <h2 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                {group.contextTitle}
              </h2>
            </div>
          </div>

          {group.type === 'dual_passage' && (
            <div
              className="flex items-center rounded-lg border border-slate-700/80 bg-slate-900/90 p-0.5 shrink-0"
              role="tablist"
              aria-label="Pilih teks bacaan"
            >
              {(['all', 'Text 1', 'Text 2'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activePassageTab === tab}
                  onClick={() => setActivePassageTab(tab)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition whitespace-nowrap cursor-pointer ${
                    activePassageTab === tab
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'Keduanya' : tab}
                </button>
              ))}
            </div>
          )}
        </div>

        <NarratorControls
          controlId={`stimulus-${group.id}-${activePassageTab}`}
          label="Putar Narator Stimulus"
          langBadge="Suara: English (en-US)"
          segments={buildStimulusSegments()}
          compact
        />
      </div>

      {/* Stimulus Content */}
      <div className="p-4 sm:p-5 overflow-y-auto custom-scroll flex-1">
        {group.type === 'forum_table' && group.forumEntries ? (
          <div className="rounded-xl border border-slate-700/80 overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead className="hidden sm:table-header-group">
                <tr className="bg-[#0e1f3e] border-b border-slate-700/80">
                  <th className="py-3 px-4 text-xs font-bold tracking-wide text-sky-300 w-[124px] align-top">
                    Participant
                  </th>
                  <th className="py-3 px-4 text-xs font-bold tracking-wide text-sky-300">
                    Forum Message
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/90">
                {group.forumEntries.map((entry, index) => (
                  <tr
                    key={entry.author}
                    className={`flex flex-col sm:table-row ${
                      index === 0
                        ? 'bg-sky-950/30 hover:bg-sky-950/45 transition-colors'
                        : index % 2 === 1
                          ? 'bg-[#081225] hover:bg-[#0c1b36] transition-colors'
                          : 'bg-[#0a162c] hover:bg-[#0d1e3b] transition-colors'
                    }`}
                  >
                    <td className="pt-3.5 pb-1 px-4 sm:py-3.5 align-top flex items-baseline gap-2 sm:table-cell">
                      <p className="font-display font-bold text-white text-sm sm:text-base">
                        {entry.author}
                      </p>
                      {entry.role && (
                        <p className="text-[11px] font-medium text-amber-300 sm:mt-0.5">
                          {entry.role}
                        </p>
                      )}
                    </td>
                    <td className={`pb-3.5 pt-0.5 px-4 sm:py-3.5 text-slate-200 align-top ${textScale}`}>
                      {renderMessageWithHighlight(entry)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-7">
            {visiblePassages.map((passage, pIdx) => (
              <article
                key={passage.label}
                className={pIdx > 0 ? 'pt-6 border-t border-slate-700/75' : ''}
              >
                <div className="mb-3">
                  <p className="font-mono text-xs font-semibold text-amber-300 tracking-wide">
                    {passage.label}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5 leading-snug">
                    {passage.title}
                  </h3>
                </div>
                <div className={`space-y-4 text-slate-200 ${textScale}`}>
                  {passage.paragraphs.map((para, idx) => (
                    <p key={idx} className="text-pretty">
                      <span className="font-mono text-[11px] text-slate-500 mr-2 select-none">
                        [{idx + 1}]
                      </span>
                      {renderParagraphWithHighlight(para, passage.highlightQuote)}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
