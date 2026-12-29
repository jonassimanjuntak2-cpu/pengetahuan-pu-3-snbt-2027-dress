import type { GroupStimulus } from '../types';
import { prepareSpeechText, type SpeakSegment } from '../utils/narrator';
import { NarratorBar } from './NarratorBar';

interface StimulusPanelProps {
  groupId: string;
  rangeLabel: string;
  stimulus: GroupStimulus;
}

export function StimulusPanel({ groupId, rangeLabel, stimulus }: StimulusPanelProps) {
  const speechSegments: SpeakSegment[] =
    stimulus.kind === 'passage'
      ? [
          {
            text: prepareSpeechText(`${stimulus.title}. ${stimulus.instruction}`),
            lang: 'id-ID',
          },
          ...stimulus.paragraphs.flatMap((para, pIdx) => [
            {
              text:
                stimulus.paragraphs.length > 1
                  ? `Paragraf ${pIdx + 1}. ` +
                    para.sentences.map((s) => `Kalimat ${s.num}. ${prepareSpeechText(s.text)}`).join(' ')
                  : para.sentences.map((s) => `Kalimat ${s.num}. ${prepareSpeechText(s.text)}`).join(' '),
              lang: 'id-ID' as const,
            },
          ]),
        ]
      : [
          {
            text: prepareSpeechText(`${stimulus.title}. ${stimulus.instruction}`),
            lang: 'id-ID',
          },
          ...stimulus.entries.map((e) => ({
            text: `Kode ${e.code.split('').join(' ')} berarti: ${e.meaning}.`,
            lang: 'id-ID' as const,
          })),
        ];

  return (
    <aside
      className="rounded-2xl border border-slate-800/90 bg-[#0c1426] p-5 sm:p-6 lg:sticky lg:top-[4.75rem] lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto sleek-scroll"
      aria-label={`Stimulus ${stimulus.title}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800/80">
        <div>
          <p className="text-xs font-medium text-cyan-300 tabular-nums">{rangeLabel}</p>
          <h2 className="mt-0.5 text-lg font-bold tracking-tight text-white">{stimulus.title}</h2>
        </div>
      </div>

      <div className="mt-4">
        <NarratorBar
          id={`stimulus-${groupId}`}
          label="Bacakan Stimulus"
          segments={speechSegments}
        />
      </div>

      <p className="mt-4 text-xs sm:text-sm italic text-slate-400 leading-relaxed">
        {stimulus.instruction}
      </p>

      {stimulus.kind === 'passage' ? (
        <div className="mt-5 space-y-5 font-reading text-[15.5px] sm:text-[16.5px] leading-[1.82] text-slate-200">
          {stimulus.paragraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className="indent-6">
              {paragraph.sentences.map((sentence) => (
                <span key={sentence.num} className="inline">
                  <sup className="mr-1 font-mono text-[10.5px] font-semibold text-cyan-300/95 tabular-nums select-none">
                    ({sentence.num})
                  </sup>
                  {sentence.text}{' '}
                </span>
              ))}
            </p>
          ))}
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-700/80 bg-[#080e1d]">
          <table className="w-full min-w-[280px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-700/80 bg-slate-900/80 text-xs font-semibold text-slate-300">
                <th className="px-4 py-3 font-mono tracking-wide">Kode</th>
                <th className="px-4 py-3">Padanan Kalimat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm sm:text-base">
              {stimulus.entries.map((entry) => (
                <tr key={entry.code} className="transition-colors hover:bg-slate-800/35">
                  <td className="px-4 py-3.5 font-mono text-base font-bold tracking-[0.22em] text-cyan-300 tabular-nums whitespace-nowrap">
                    {entry.code}
                  </td>
                  <td className="px-4 py-3.5 text-slate-100 font-medium">{entry.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 pt-3 border-t border-slate-800/60 text-[11px] leading-relaxed text-slate-500">
        {stimulus.sourceNote}
      </p>
    </aside>
  );
}
