import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface Ind2TemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const toTitleCase = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

const splitStackedName = (fullName: string): { firstName: string; lastName: string } => {
  const cleaned = (fullName || 'Lucy Bateman').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) {
    return { firstName: toTitleCase(parts[0]), lastName: '' };
  }
  return {
    firstName: toTitleCase(parts.slice(0, -1).join(' ')),
    lastName: toTitleCase(parts[parts.length - 1])
  };
};

const getDynamicSignature = (fullName: string): string => {
  const cleaned = (fullName || 'Lucy Bateman').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return toTitleCase(parts[0]);
  return `${parts[0].charAt(0).toUpperCase()}. ${toTitleCase(parts[parts.length - 1])}`;
};

/**
 * Splits any school name cleanly into 2-3 editorial lines for the signature dark square brand monolith
 * (e.g. "Kingston" / "University" / "London", or "University of" / "Law" / "Nantes").
 */
const splitMonolithLines = (
  uniName: string,
  location?: string
): { line1: string; line2: string; line3: string } => {
  const clean = (uniName || 'Kingston University London').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const city = (location || '').split(',')[0].trim();

  if (words.length === 1) {
    return {
      line1: words[0],
      line2: '',
      line3: city
    };
  }
  if (words.length === 2) {
    return {
      line1: words[0],
      line2: words[1],
      line3: city && !clean.toLowerCase().includes(city.toLowerCase()) ? city : ''
    };
  }
  if (words.length === 3) {
    return {
      line1: words[0],
      line2: words[1],
      line3: words[2]
    };
  }

  // 4+ words: balance first two lines and place trailing word or city on line 3
  const lastWord = words[words.length - 1];
  const rest = words.slice(0, -1);
  const mid = Math.ceil(rest.length / 2);
  return {
    line1: rest.slice(0, mid).join(' '),
    line2: rest.slice(mid).join(' '),
    line3: lastWord
  };
};

const deriveIssueNumber = (rawId: string): number => {
  let sum = 0;
  for (let i = 0; i < (rawId || '2').length; i++) {
    sum += (rawId || '2').charCodeAt(i);
  }
  return (sum % 3) + 1;
};

export const Ind2Template: React.FC<Ind2TemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'right',
  forwardedRef
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'Kingston University London');
  const { line1, line2, line3 } = splitMonolithLines(cleanUniName, studentInfo.location);
  const rawName = (studentInfo.studentName || 'Lucy Bateman').trim();
  const { firstName, lastName } = splitStackedName(rawName);
  const signatureName = getDynamicSignature(rawName);
  const displayId = (studentInfo.studentId || 'K2481904').trim();
  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 12, 5);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const courseLabel = (studentInfo.course || '').trim();
  const issueNo = deriveIssueNumber(displayId);

  const rawStatusLower = (studentInfo.status || '').trim().toLowerCase();
  const verticalRole =
    rawStatusLower.includes('staff')
      ? 'STAFF'
      : rawStatusLower.includes('faculty')
      ? 'FACULTY'
      : rawStatusLower.includes('postgrad') || rawStatusLower.includes('graduate')
      ? 'GRADUATE'
      : 'STUDENT';

  // ===================== BACK SIDE =====================
  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-[#FFFFFF] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1C1A22]"
      >
        {/* Top Obsidian Magnetic Stripe */}
        <div className="w-full h-[28px] bg-[#1F1C26] relative flex-shrink-0 flex items-center justify-between px-4 z-10">
          <span className="font-sans text-[6.2px] font-bold uppercase tracking-[0.22em] text-white/90">
            Student Identification Card
          </span>
          <div className="h-1.5 w-14 bg-white/15 rounded-full" />
        </div>

        {/* Back Body Content */}
        <div className="px-4 py-2 flex-1 min-h-0 flex flex-col justify-between text-left relative z-10">
          <div>
            <div className="flex items-center justify-between border-b border-neutral-200 pb-1.5 mb-1 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <div className="w-6 h-6 bg-white border border-neutral-300 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-6 h-6 bg-[#1F1C26] text-white flex items-center justify-center flex-shrink-0">
                    <span className="font-sans font-extrabold text-[8px] tracking-tight leading-none">
                      {cleanUniName
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map(w => w[0]?.toUpperCase())
                        .join('')}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={9.2} minFontSize={7} className="font-sans font-bold uppercase tracking-wide text-[#1C1A22] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-[5.2px] font-bold uppercase tracking-[0.08em] text-neutral-500">VALID THRU</span>
                <span className="font-mono text-[8px] font-extrabold text-[#1C1A22] tabular-nums">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            <p className="text-[6.4px] text-neutral-600 leading-[1.32]">
              This card remains the property of <span className="font-semibold text-[#1C1A22]">{cleanUniName}</span> and is non-transferable. It must be carried on campus and displayed at examinations upon request.
            </p>
            {courseLabel && (
              <SingleLineText fontSize={6.2} minFontSize={5.4} className="font-semibold text-neutral-800 mt-0.5 leading-snug text-left">
                {`Program: ${courseLabel}${studentInfo.academicYear ? ` • ${studentInfo.academicYear}` : ''}`}
              </SingleLineText>
            )}
          </div>

          <div className="flex items-end justify-between gap-2.5 my-1">
            <div className="flex-1 bg-neutral-50 border border-neutral-200 rounded-[3px] p-1.5 min-w-0">
              <p className="text-[5.6px] font-bold uppercase tracking-[0.12em] text-neutral-700 leading-none mb-0.5">
                If found, please return to:
              </p>
              <SingleLineText fontSize={6.1} minFontSize={5.2} className="text-neutral-700 leading-snug text-left">
                {studentInfo.address || 'Student Services & Campus Security Office'}
              </SingleLineText>
              <SingleLineText fontSize={5.8} minFontSize={5} className="text-neutral-500 leading-snug text-left">
                {`Tel: ${studentInfo.phone || '+44 20 8417 9000'} • ${studentInfo.website || 'www.university.ac.uk'}`}
              </SingleLineText>
            </div>

            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6 bg-white border border-neutral-300 rounded-[2px] flex items-center justify-center px-1">
                <SingleLineText fontSize={9} minFontSize={6.5} className="font-serif italic text-neutral-700 leading-snug text-center">
                  {signatureName}
                </SingleLineText>
              </div>
              <span className="text-[5.2px] uppercase tracking-[0.12em] text-neutral-500 mt-0.5 font-semibold">
                Cardholder Signature
              </span>
            </div>
          </div>

          {/* Bottom Scannable Barcode Row */}
          <div className="pt-1 border-t border-neutral-200 flex items-center justify-between gap-2">
            <ScannableBarcode
              value={displayId.replace(/\s+/g, '') || 'K2481904'}
              className="h-4 w-36 flex-shrink-0"
              fill="#09090B"
              showValue={false}
            />
            <div className="flex-1 min-w-0 text-right">
              <SingleLineText fontSize={6.9} minFontSize={5.6} className="font-mono font-bold text-[#1C1A22] tabular-nums leading-snug text-right">
                {`ID: ${displayId} • ISSUE ${issueNo}`}
              </SingleLineText>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-[#FFFFFF] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1C1A22]"
      style={{
        background: 'linear-gradient(160deg, #FFFFFF 0%, #FAFAFB 70%, #F4F4F6 100%)'
      }}
    >
      {/* Subtle Matte PVC Sheen */}
      <div
        className="absolute inset-0 pointer-events-none z-20 opacity-20"
        style={{
          background: 'linear-gradient(118deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.05) 40%, transparent 58%)'
        }}
      />

      {/* Main Split Canvas: Left Institutional/Identity Column + Right Portrait/Validity Column + Outer Vertical Role Anchor */}
      <div className={`relative z-10 flex-1 flex items-stretch justify-between min-h-0 px-3 py-2.5 gap-2.5 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* PRIMARY IDENTITY & BARCODE COLUMN */}
        <div className="flex-1 flex flex-col justify-between min-w-0 text-left">
          {/* Top Signature Obsidian Square Brand Monolith + Minimal Designation */}
          <div className="flex items-start justify-between gap-2 min-w-0">
            {studentInfo.logo ? (
              <div className="w-[62px] h-[54px] bg-[#1F1C26] p-1.5 flex items-center justify-center flex-shrink-0 shadow-2xs">
                <div className="w-full h-full bg-white flex items-center justify-center p-1 overflow-hidden">
                  <img
                    src={studentInfo.logo}
                    alt={cleanUniName}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ) : (
              <div className="w-[74px] h-[54px] bg-[#1F1C26] text-white px-2 py-1.5 flex flex-col justify-start flex-shrink-0 overflow-hidden shadow-2xs">
                <SingleLineText
                  fontSize={9.4}
                  minFontSize={6.5}
                  className="font-sans font-extrabold text-white tracking-tight leading-[1.16] text-left"
                >
                  {line1}
                </SingleLineText>
                {line2 && (
                  <SingleLineText
                    fontSize={9.2}
                    minFontSize={6.5}
                    className="font-sans font-extrabold text-white tracking-tight leading-[1.16] text-left"
                  >
                    {line2}
                  </SingleLineText>
                )}
                {line3 && (
                  <SingleLineText
                    fontSize={8.2}
                    minFontSize={6.2}
                    className="font-sans font-normal text-neutral-300 tracking-normal leading-[1.18] mt-0.5 text-left"
                  >
                    {line3}
                  </SingleLineText>
                )}
              </div>
            )}

            <div className="flex-1 min-w-0 pt-0.5 text-left">
              <div className="text-[5.5px] font-bold uppercase tracking-[0.16em] text-neutral-500 leading-snug">
                Student ID Card
              </div>
              <SingleLineText
                fontSize={7.8}
                minFontSize={6.2}
                className="font-sans font-bold text-[#1F1C26] leading-snug text-left mt-0.5"
              >
                {cleanUniName}
              </SingleLineText>
            </div>
          </div>

          {/* Stacked Neo-Grotesque Cardholder Name (First / Last) */}
          <div className="mt-1 min-w-0">
            <SingleLineText
              fontSize={13.2}
              minFontSize={9.5}
              className="font-sans font-semibold text-[#18181B] tracking-tight leading-[1.16] text-left"
            >
              {firstName}
            </SingleLineText>
            {lastName && (
              <SingleLineText
                fontSize={13.2}
                minFontSize={9.5}
                className="font-sans font-bold text-[#18181B] tracking-tight leading-[1.16] text-left"
              >
                {lastName}
              </SingleLineText>
            )}
          </div>

          {/* Clean Two-Column ID + Program Row */}
          <div className="flex items-start justify-between gap-2 mt-1 min-w-0">
            <div className="min-w-0 flex-shrink-0 max-w-[48%]">
              <div className="text-[6.2px] font-semibold text-neutral-500 leading-none mb-0.5">
                Student ID
              </div>
              <SingleLineText
                fontSize={9.5}
                minFontSize={7.2}
                className="font-mono font-bold text-[#18181B] tabular-nums leading-snug text-left"
              >
                {displayId}
              </SingleLineText>
            </div>

            {courseLabel && (
              <div className="flex-1 min-w-0">
                <div className="text-[6.2px] font-semibold text-neutral-500 leading-none mb-0.5">
                  Program
                </div>
                <SingleLineText
                  fontSize={8.8}
                  minFontSize={6.8}
                  className="font-sans font-semibold text-[#18181B] leading-snug text-left"
                >
                  {courseLabel}
                </SingleLineText>
              </div>
            )}
          </div>

          {/* Signature Examination Display Notice + High-Contrast Bottom Barcode */}
          <div className="mt-1 min-w-0 flex-shrink-0">
            <p className="text-[6.2px] font-medium text-neutral-700 leading-tight mb-1 whitespace-nowrap overflow-hidden text-ellipsis">
              This card must be displayed at examinations
            </p>
            <div className="w-full h-[22px] flex items-center justify-start overflow-hidden">
              <ScannableBarcode
                value={displayId.replace(/\s+/g, '') || 'K2481904'}
                className="h-full w-full"
                fill="#09090B"
                showValue={false}
              />
            </div>
          </div>
        </div>

        {/* PORTRAIT + VALID THRU + ISSUE NO COLUMN */}
        <div className="flex items-stretch gap-1.5 flex-shrink-0">
          <div className={`w-[82px] flex flex-col justify-between flex-shrink-0 ${isAvatarLeft ? 'text-left' : 'text-right'}`}>
            {/* Clean Crisp Portrait Photo */}
            <div className="w-full h-[98px] bg-white p-[1.5px] border border-neutral-300/90 shadow-2xs overflow-hidden flex-shrink-0">
              <div className="w-full h-full overflow-hidden bg-neutral-100">
                <img
                  src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                  alt={rawName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                />
              </div>
            </div>

            {/* Right-Aligned (or Mirrored) Valid Thru & Issue No */}
            <div className="flex flex-col justify-end pt-1">
              <div className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-neutral-500 leading-none mb-0.5">
                Valid Thru
              </div>
              <div className="font-mono font-bold text-[10px] text-[#18181B] tabular-nums leading-tight">
                {expiryFormatted}
              </div>
              <div className="font-sans font-semibold text-[8.5px] text-neutral-800 tabular-nums leading-snug mt-1">
                {`Issue No: ${issueNo}`}
              </div>
            </div>
          </div>

          {/* SIGNATURE VERTICAL ROTATED ROLE ANCHOR ("STUDENT") */}
          <div className={`w-[14px] flex items-end justify-center pb-1.5 flex-shrink-0 ${isAvatarLeft ? 'order-first' : ''}`}>
            <span
              className="font-sans font-medium text-[10.5px] tracking-[0.22em] text-[#18181B] uppercase whitespace-nowrap leading-none"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {verticalRole}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
