import React, { forwardRef } from 'react';
import type { IdCardTemplate, StudentInfo } from '../types';
import { formatCardSchoolTitle } from '../lib/sampleData';
import { ScannableBarcode } from './ScannableBarcode';
import { CardHeading, SingleLineText } from './SingleLineText';

const colors: Partial<Record<IdCardTemplate, [string, string]>> = {
  utas: ['#26252b', '#cbbd98'],
  brunel: ['#0b2043', '#ae1b3a'],
  curtin: ['#19191b', '#bd9131'],
  durham: ['#271969', '#cc2537'],
  seton: ['#232428', '#cf2633'],
  harvard: ['#631b2b', '#b99965'],
  usu: ['#102e50', '#79aad7'],
  nsu: ['#1a0e36', '#8263b1'],
  glasgow: ['#193677', '#b92829'],
  williampenn: ['#242632', '#cf302b'],
  stanford: ['#821818', '#c59b59'],
  elegant: ['#31233c', '#b67445'],
  westdale: ['#600d1c', '#8fc322'],
  northfield: ['#002b49', '#c59b27'],
};

interface ReverseProps {
  studentInfo: StudentInfo;
  template: IdCardTemplate;
  expiry: string;
}

/** A shared reverse for the designs without their own back artwork. */
export const CardReverse = forwardRef<HTMLDivElement, ReverseProps>(function CardReverse(
  { studentInfo, template, expiry }, ref
) {
  const [ink, accent] = colors[template] ?? ['#14263d', '#c59b27'];
  const school = formatCardSchoolTitle(studentInfo.universityName);
  const serif = ['elegant', 'utas', 'durham', 'harvard', 'nsu', 'northfield', 'stanford', 'glasgow'].includes(template);
  const { website, phone, studentId, studentName } = studentInfo;
  return (
    <div ref={ref} className="id-card-container id-card-back !flex-col rounded-xl border border-black/20 bg-white overflow-hidden shadow-xl font-sans text-left" style={{ color: ink }}>
      <div className="h-6 mt-2 shrink-0" style={{ backgroundColor: ink, borderBottom: `3px solid ${accent}` }} />
      <div className="px-3.5 flex flex-1 min-h-0 flex-col justify-evenly">
        <div className="flex gap-3 items-center">
          <CardHeading fontSize={11} splitAfter={27} className={`uppercase font-black ${serif ? 'font-serif' : ''}`}>{school}</CardHeading>
          <div className="pl-2.5 border-l-2 text-right shrink-0" style={{ borderColor: accent }}>
            <p className="text-[7px] font-bold uppercase tracking-widest leading-tight">Valid thru</p>
            <p className="text-[9.5px] tabular-nums font-extrabold leading-tight">{expiry}</p>
          </div>
        </div>
        <div className="border-t border-black/15 pt-1.5 text-[7.5px] leading-snug text-slate-800">
          <p>For use by the named student only. Please report a lost or stolen card to the student office. If found, please return it to the school.</p>
          <SingleLineText fontSize={7.5} minFontSize={7} className="font-semibold mt-1">{[website, phone].filter(Boolean).join('   •   ')}</SingleLineText>
        </div>
        <div className="flex gap-4 items-end">
          <div className="min-w-0 flex-1 text-center">
            <SingleLineText fontSize={10.5} minFontSize={9.5} className="font-serif italic pb-0.5 border-b border-current">{studentName}</SingleLineText>
            <p className="text-[6.5px] font-semibold uppercase tracking-widest pt-1">Cardholder</p>
          </div>
          <div className="w-[147px] shrink-0 text-center">
            <ScannableBarcode value={studentId} className="w-full h-[23px]" fill="#18181B" showValue={false} />
            <SingleLineText fontSize={9} minFontSize={8.5} className="font-mono font-semibold leading-tight mt-0.5">{studentId}</SingleLineText>
          </div>
        </div>
      </div>
      <div className="h-1.5 shrink-0" style={{ backgroundColor: ink, borderLeft: `88px solid ${accent}` }} />
    </div>
  );
});
