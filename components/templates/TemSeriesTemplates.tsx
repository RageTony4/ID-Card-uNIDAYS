import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

export type TemSeriesId = 'tem1' | 'tem2' | 'tem3' | 'tem4' | 'tem5' | 'tem6' | 'tem7' | 'tem8';

interface TemSeriesTemplatesProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  template: TemSeriesId;
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const toTitleCase = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
    .join(' ');
};

const getDynamicSignature = (fullName: string): string => {
  const cleaned = (fullName || 'Alex Morgan').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return toTitleCase(parts[0]);
  return `${parts[0].charAt(0).toUpperCase()}. ${toTitleCase(parts[parts.length - 1])}`;
};

const STOP_WORDS = new Set(['of', 'the', 'and', 'at', 'in', 'for', 'de', 'di', 'la', 'le', 'du', 'des']);

const deriveAcronym = (uniName: string, fallback = 'UNI'): string => {
  const cleaned = (uniName || '').replace(/\*$/, '').trim();
  if (!cleaned) return fallback;
  const words = cleaned
    .replace(/[^A-Za-z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w.toLowerCase()));
  if (words.length === 0) return fallback;
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
};

const deriveTwoLetterMonogram = (uniName: string): [string, string] => {
  const cleaned = (uniName || 'Francis Marion University').replace(/\*$/, '').trim();
  const words = cleaned
    .replace(/[^A-Za-z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w.toLowerCase()));
  if (words.length >= 2) {
    return [words[0].charAt(0).toUpperCase(), words[1].charAt(0).toUpperCase()];
  }
  if (words.length === 1 && words[0].length >= 2) {
    return [words[0].charAt(0).toUpperCase(), words[0].charAt(1).toUpperCase()];
  }
  return ['U', 'S'];
};

const derivePrimaryInitial = (uniName: string): string => {
  const cleaned = (uniName || 'University').replace(/\*$/, '').trim();
  const genericPrefixes = new Set(['university', 'college', 'school', 'institute', 'academy', 'the', 'of']);
  const words = cleaned
    .replace(/[^A-Za-z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter(Boolean);
  const distinctive = words.find((w) => !genericPrefixes.has(w.toLowerCase()));
  return (distinctive || words[0] || 'U').charAt(0).toUpperCase();
};

const splitSchoolHeader = (uniName: string): { topLine: string; mainLine: string } => {
  const clean = (uniName || 'State University').trim();
  const ofMatch = clean.match(/^(the\s+)?(university|college|school|institute)\s+of\s+(.+)$/i);
  if (ofMatch) {
    return {
      topLine: `${ofMatch[2].toUpperCase()} OF`,
      mainLine: ofMatch[3].trim().toUpperCase(),
    };
  }
  const words = clean.split(/\s+/);
  if (words.length >= 3) {
    return {
      topLine: words.slice(0, -1).join(' ').toUpperCase(),
      mainLine: words[words.length - 1].toUpperCase(),
    };
  }
  if (words.length === 2) {
    return {
      topLine: words[0].toUpperCase(),
      mainLine: words[1].toUpperCase(),
    };
  }
  return {
    topLine: 'INSTITUTIONAL',
    mainLine: clean.toUpperCase(),
  };
};

const splitStudentName = (fullName: string): { firstLine: string; secondLine: string } => {
  const parts = (fullName || 'Jordan Ellis').trim().split(/\s+/);
  if (parts.length <= 1) {
    return { firstLine: parts[0] || 'JORDAN', secondLine: '' };
  }
  return {
    firstLine: parts.slice(0, -1).join(' '),
    secondLine: parts[parts.length - 1],
  };
};

const getCleanRoleLabel = (status?: string, fallback = 'STUDENT'): string => {
  const raw = (status || '').trim();
  const lower = raw.toLowerCase();
  if (
    !raw ||
    lower.includes('currently enrolled') ||
    lower.includes('active student') ||
    lower === 'enrolled' ||
    lower === 'active'
  ) {
    return fallback;
  }
  return raw.toUpperCase();
};

const getAcademicTermStamp = (academicYear?: string, expYear?: number): string => {
  const yrMatch = (academicYear || '').match(/(20\d{2})/);
  const startYr = yrMatch ? parseInt(yrMatch[1], 10) : Math.max(2025, (expYear || 2027) - 1);
  return `FALL ${startYr}`;
};

const getAcademicRange = (academicYear?: string, expYear?: number): string => {
  const cleaned = (academicYear || '').trim();
  if (/\d{4}\s*[-/]\s*\d{2,4}/.test(cleaned)) {
    const m = cleaned.match(/(\d{4})\s*[-/]\s*(\d{2,4})/);
    if (m) {
      const y1 = m[1];
      const y2 = m[2].length === 2 ? `${y1.slice(0, 2)}${m[2]}` : m[2];
      return `${y1} - ${y2}`;
    }
  }
  const endY = expYear || 2027;
  return `${endY - 1} - ${endY}`;
};

const getShortLevelCode = (course?: string, status?: string): string => {
  const combined = `${course || ''} ${status || ''}`.toLowerCase();
  if (combined.includes('phd') || combined.includes('doctor')) return 'DR';
  if (combined.includes('master') || combined.includes('m.sc') || combined.includes('mba') || combined.includes('postgrad') || combined.includes('graduate')) return 'PG';
  return 'UG';
};

// Reusable Heraldic Forest-Green Ring Seal for Tem3
const Tem3ForestSealSvg = ({
  className = 'w-10 h-10',
  schoolName = 'UNIVERSITY',
  idPrefix = 'tem3-seal',
}: {
  className?: string;
  schoolName?: string;
  idPrefix?: string;
}) => {
  const topId = `${idPrefix}-top`;
  const botId = `${idPrefix}-bot`;
  const archText = (schoolName || 'UNIVERSITY').toUpperCase().slice(0, 26);

  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#145338" strokeWidth="3.2" />
      <circle cx="60" cy="60" r="50.5" fill="none" stroke="#1F7A52" strokeWidth="1.2" strokeDasharray="2.5 2" />
      <circle cx="60" cy="60" r="35.5" fill="#114232" stroke="#1F7A52" strokeWidth="1.6" />

      {/* Arched Institutional Text */}
      <path id={topId} d="M 17,60 A 43,43 0 1,1 103,60" fill="none" />
      <path id={botId} d="M 103,63 A 43,43 0 1,1 17,63" fill="none" />
      <text fill="#114232" fontSize={archText.length > 20 ? '6.1' : '7.1'} fontFamily="serif" fontWeight="800" letterSpacing="0.08em">
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          {archText}
        </textPath>
      </text>
      <text fill="#1F7A52" fontSize="6" fontFamily="serif" fontWeight="700" letterSpacing="0.14em">
        <textPath href={`#${botId}`} startOffset="50%" textAnchor="middle">
          • LUCEM SEQUIMUR •
        </textPath>
      </text>

      {/* Center Heraldic Shield with Castle/Open Book Emblem */}
      <path
        d="M 41 37 H 79 V 64 C 79 79 60 88 60 88 C 60 88 41 79 41 64 Z"
        fill="#FFFFFF"
        stroke="#C9A84E"
        strokeWidth="1.8"
      />
      {/* Stylized Triple Turret / Crown */}
      <path d="M 47 52 V 44 H 51 V 47 H 56 V 42 H 64 V 47 H 69 V 44 H 73 V 52 Z" fill="#114232" />
      {/* Open Book */}
      <path d="M 47 57 C 52 55 56 56 60 59 C 64 56 68 55 73 57 V 68 C 68 66 64 67 60 70 C 56 67 52 66 47 68 Z" fill="#1F7A52" />
      <line x1="60" y1="59" x2="60" y2="70" stroke="#FFFFFF" strokeWidth="1.4" />
      <circle cx="60" cy="77" r="2.8" fill="#C9A84E" />
    </svg>
  );
};

// Reusable Classical Archway / Portico Emblem for Tem6
const Tem6PorticoSvg = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="54" width="52" height="4" rx="1" fill="#16325B" />
    <rect x="10" y="50" width="44" height="3.5" rx="0.8" fill="#1E4172" />
    {/* Columns */}
    <rect x="14" y="26" width="5" height="24" fill="#16325B" />
    <rect x="24" y="26" width="4.5" height="24" fill="#16325B" />
    <rect x="35.5" y="26" width="4.5" height="24" fill="#16325B" />
    <rect x="45" y="26" width="5" height="24" fill="#16325B" />
    {/* Archway Center Opening */}
    <path d="M 28.5 50 V 36 C 28.5 32.5 35.5 32.5 35.5 36 V 50 Z" fill="#FFFFFF" fillOpacity="0.65" />
    {/* Classical Pediment */}
    <polygon points="32,8 8,24 56,24" fill="#16325B" />
    <polygon points="32,12.5 16.5,22 47.5,22" fill="#9CB8DC" />
    <circle cx="32" cy="18.2" r="2.1" fill="#16325B" />
    <rect x="10" y="24" width="44" height="2.6" fill="#16325B" />
  </svg>
);

// Interlocking Two-Tone Serif Monogram for Tem7
const Tem7InterlockingMonogram = ({
  firstLetter,
  secondLetter,
  className = 'w-12 h-9',
}: {
  firstLetter: string;
  secondLetter: string;
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* First Initial: Deep Crimson Red */}
    <text
      x="6"
      y="50"
      fill="#D81E3B"
      fontSize="54"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="900"
      letterSpacing="-2"
    >
      {firstLetter}
    </text>
    {/* White Interlock Knockout Outline behind Second Initial */}
    <text
      x="34"
      y="54"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="4.5"
      strokeLinejoin="round"
      fontSize="50"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="900"
    >
      {secondLetter}
    </text>
    {/* Second Initial: Deep Collegiate Navy */}
    <text
      x="34"
      y="54"
      fill="#162647"
      fontSize="50"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="900"
    >
      {secondLetter}
    </text>
  </svg>
);

// Varsity Geometric Corner Shield Emblem for Tem8 (Clean Flat Crimson + White Architectural Cut)
const Tem8VarsityShieldSvg = ({
  initial = 'U',
  className = 'w-12 h-14',
}: {
  initial?: string;
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 80 92" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Clean Flat Crimson Varsity Shield */}
    <path
      d="M 6 6 H 74 V 46 C 74 69 40 87 40 87 C 40 87 6 69 6 46 Z"
      fill="#C81E2B"
    />
    {/* Crisp Architectural White Inner Chevron / Cutout Lines */}
    <path
      d="M 16 6 V 45 C 16 60 40 74.5 40 74.5 C 40 74.5 64 60 64 45 V 6"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="3.2"
    />
    {/* Bold Carved White Varsity Initial */}
    <text
      x="40"
      y="54"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="40"
      fontFamily="Impact, 'Arial Narrow', 'Helvetica Neue', sans-serif"
      fontWeight="900"
    >
      {initial}
    </text>
  </svg>
);

export const TemSeriesTemplates: React.FC<TemSeriesTemplatesProps> = ({
  studentInfo,
  side,
  template,
  avatarSide = 'right',
  forwardedRef,
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'Metropolitan University');
  const acronym = deriveAcronym(cleanUniName);
  const [mono1, mono2] = deriveTwoLetterMonogram(cleanUniName);
  const primaryInitial = derivePrimaryInitial(cleanUniName);
  const { topLine, mainLine } = splitSchoolHeader(cleanUniName);

  const rawName = (studentInfo.studentName || 'Jordan Ellis').trim();
  const formattedName = toTitleCase(rawName);
  const { firstLine, secondLine } = splitStudentName(rawName);
  const signatureName = getDynamicSignature(rawName);

  const displayId = (studentInfo.studentId || '80492715').trim();
  const barcodeClean = displayId.replace(/\s+/g, '') || '80492715';
  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const locationLabel = (studentInfo.location || 'Main Campus').trim();
  const courseLabel = (studentInfo.course || 'Arts & Sciences').trim();
  const roleLabel = getCleanRoleLabel(studentInfo.status, 'STUDENT');
  const termStamp = getAcademicTermStamp(studentInfo.academicYear, exp.year);
  const academicRange = getAcademicRange(studentInfo.academicYear, exp.year);
  const levelCode = getShortLevelCode(studentInfo.course, studentInfo.status);

  const photoSrc = studentInfo.photo || '/assets/avatars/female_1.webp';
  const handlePhotoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp';
  };

  // =========================================================================
  // TEM 1 — Coral-Red Split Header + Frosted Semester Stamp + Monogram Badge
  // =========================================================================
  if (template === 'tem1') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1F242B]"
        >
          {/* Charcoal Magnetic Stripe with Coral-Red Accent */}
          <div className="w-full h-[28px] bg-[#22262C] border-b-[3px] border-[#E44436] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[6px] font-extrabold uppercase tracking-[0.2em] text-white/90">
              Student Identification Card
            </span>
            <span className="font-mono text-[7px] font-bold text-[#FCA5A5] tabular-nums">{termStamp}</span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-1.5 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-6 h-6 object-contain rounded-full flex-shrink-0" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#686C73] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-[8px] tracking-tight">{acronym}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={9.5} minFontSize={7} className="font-extrabold uppercase tracking-wide text-[#1F242B] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-[5.5px] font-extrabold uppercase tracking-[0.08em] text-[#E44436]">VALID THRU</span>
                <span className="font-mono text-[8.2px] font-extrabold text-[#1F242B] tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            <p className="text-[6.5px] text-neutral-600 leading-[1.32] my-1">
              This card remains the property of <span className="font-bold text-[#1F242B]">{cleanUniName}</span> and is non-transferable. It grants access to academic buildings, campus studios, and library services when validated.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-[#FDF3F2] border border-[#E44436]/20 rounded-[4px] p-1.5 min-w-0">
                <p className="text-[5.5px] font-extrabold uppercase tracking-[0.12em] text-[#D4382A] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.2} minFontSize={5.2} className="text-neutral-700 font-medium leading-snug text-left">
                  {studentInfo.address || 'Office of Campus Safety & Card Services'}
                </SingleLineText>
                <SingleLineText fontSize={5.8} minFontSize={5} className="text-neutral-500 leading-snug text-left">
                  {`${studentInfo.phone || '+1 (800) 555-0148'} • ${studentInfo.website || 'www.campus.edu'}`}
                </SingleLineText>
              </div>
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-white border border-neutral-300 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={9} minFontSize={6.5} className="font-serif italic text-neutral-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5px] uppercase tracking-[0.12em] text-neutral-500 mt-0.5 font-bold">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between gap-2 flex-shrink-0">
            <ScannableBarcode value={barcodeClean} className="h-[18px] w-36 flex-shrink-0" fill="#1F242B" showValue={false} />
            <span className="font-mono text-[7.5px] font-extrabold text-[#1F242B] tabular-nums">ID: {displayId}</span>
          </div>
        </div>
      );
    }

    // TEM 1 FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1F242B]"
      >
        {/* Top Coral-Red Split Field (Signature ~48% Height) */}
        <div
          className="absolute top-0 left-0 right-0 h-[49%] z-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #F05242 0%, #E74234 58%, #DA362A 100%)',
          }}
        />
        {/* Subtle PVC Sheen */}
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-20"
          style={{
            background: 'linear-gradient(118deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.05) 42%, transparent 56%)',
          }}
        />

        {/* Main Content Grid */}
        <div className={`relative z-10 flex-1 flex px-4 py-3 gap-3 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Info & Institutional Branding Column */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            {/* Top Coral Zone: Charcoal Monogram Circle + School Lockup */}
            <div className="flex items-center gap-2.5 min-w-0 pt-0.5">
              {studentInfo.logo ? (
                <div className="w-[34px] h-[34px] rounded-full bg-white/95 border border-white/60 p-[2px] flex items-center justify-center flex-shrink-0 shadow-xs overflow-hidden">
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain rounded-full" />
                </div>
              ) : (
                <div className="w-[34px] h-[34px] rounded-full bg-[#6A6E75] border border-white/35 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <span className="font-sans font-black text-white text-[12px] tracking-tighter leading-none">
                    {acronym}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0 text-left">
                <SingleLineText fontSize={11.5} minFontSize={7.8} className="font-sans font-extrabold text-white tracking-tight leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
                <SingleLineText fontSize={6.8} minFontSize={5.5} className="font-sans font-semibold uppercase tracking-[0.14em] text-white/85 leading-snug text-left">
                  Student Identification Card
                </SingleLineText>
              </div>
            </div>

            {/* Horizon-Overlapping Signature Frosted Validation Stamp */}
            <div className="flex items-center gap-2 my-1">
              <div className="bg-white/95 border border-[#D4D8DF] rounded-[5px] px-2.5 py-[3px] shadow-xs flex items-center gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E44234]" />
                <span className="font-mono font-black text-[9.5px] tracking-[0.12em] text-[#2A2F37] tabular-nums leading-none">
                  {termStamp}
                </span>
              </div>
              <div className="bg-white/90 border border-neutral-200/90 rounded-[4px] px-1.5 py-[3px] flex items-center gap-1 flex-shrink-0">
                <span className="text-[5.2px] font-extrabold uppercase tracking-wider text-neutral-500">VALID THRU</span>
                <span className="font-mono font-bold text-[7.6px] text-[#1F242B] tabular-nums leading-none">{expiryFormatted}</span>
              </div>
            </div>

            {/* Bottom Crisp White Zone: Stacked Cardholder Name + Role + ID */}
            <div className="flex flex-col justify-end min-w-0 text-left pb-0.5">
              <SingleLineText fontSize={13.5} minFontSize={9.5} className="font-sans font-black uppercase tracking-[0.02em] text-[#1C2026] leading-snug text-left">
                {firstLine}
              </SingleLineText>
              {secondLine && (
                <SingleLineText fontSize={13.5} minFontSize={9.5} className="font-sans font-black uppercase tracking-[0.02em] text-[#1C2026] leading-snug text-left -mt-0.5">
                  {secondLine}
                </SingleLineText>
              )}
              <div className="flex items-center gap-2 mt-1 pt-1 border-t border-neutral-200 min-w-0">
                <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#E03D30] flex-shrink-0">
                  {roleLabel}
                </span>
                <span className="text-neutral-300 text-[8px]">•</span>
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={7.6} minFontSize={6} className="font-medium text-neutral-600 leading-snug text-left">
                    {courseLabel}
                  </SingleLineText>
                </div>
              </div>
            </div>
          </div>

          {/* Right/Left Portrait Column Spanning Across the Coral/White Horizon */}
          <div className="w-[82px] flex flex-col justify-between items-center flex-shrink-0 pt-1">
            <div className="w-[78px] h-[96px] bg-white p-[2.5px] rounded-[4px] shadow-md border border-neutral-200/90 flex-shrink-0">
              <div className="w-full h-full rounded-[2px] overflow-hidden bg-neutral-200">
                <img
                  src={photoSrc}
                  alt={formattedName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={handlePhotoError}
                />
              </div>
            </div>

            <div className="w-full flex flex-col items-center text-center mt-1">
              <span className="text-[5.5px] font-bold uppercase tracking-[0.14em] text-neutral-400 leading-none">
                ID NUMBER
              </span>
              <SingleLineText fontSize={8.8} minFontSize={6.8} className="font-mono font-extrabold text-[#1F242B] tabular-nums tracking-tight leading-snug text-center">
                {displayId}
              </SingleLineText>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 2 — Sunny California Campus Colonnade Scenery + Burgundy Serif + Barcode Strip
  // =========================================================================
  if (template === 'tem2') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#FAF8F7] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1E293B]"
        >
          {/* Deep Charcoal & Burgundy Magnetic Stripe */}
          <div className="w-full h-[27px] bg-[#1E191B] border-b-[3px] border-[#8C1D35] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-white/90">
              Official Campus Identification
            </span>
            <span className="font-serif text-[7.5px] font-bold uppercase tracking-[0.14em] text-rose-200">
              {roleLabel}
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-[#8C1D35]/20 pb-1.5 gap-2">
              <div className="flex-1 min-w-0">
                <SingleLineText fontSize={11} minFontSize={8} className="font-serif font-bold uppercase tracking-wide text-[#8C1D35] leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1.5 flex-shrink-0">
                <span className="text-[6.5px] font-extrabold uppercase tracking-[0.1em] text-[#1E3A5F]">VALID THRU</span>
                <span className="font-mono text-[9.5px] font-black text-[#8C1D35] tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            <p className="text-[7.2px] text-slate-700 leading-[1.35]">
              This official identification card is the property of <span className="font-bold text-[#8C1D35]">{cleanUniName}</span>. Valid for library checkouts, campus transit, meal plans, and academic facility access while enrolled.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-white border border-[#8C1D35]/20 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6.2px] font-extrabold uppercase tracking-[0.12em] text-[#8C1D35] leading-none mb-0.5">
                  Return if found:
                </p>
                <SingleLineText fontSize={7.2} minFontSize={5.8} className="text-slate-700 font-medium leading-snug text-left">
                  {studentInfo.address || 'University Student Services & Card Office'}
                </SingleLineText>
                <SingleLineText fontSize={6.8} minFontSize={5.5} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+1 (800) 555-0192'} • ${studentInfo.website || 'www.university.edu'}`}
                </SingleLineText>
              </div>
              <div className="w-[104px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[26px] bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.8px] uppercase tracking-[0.12em] text-slate-500 mt-0.5 font-bold">
                  Authorized Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2.5 flex-shrink-0">
            <ScannableBarcode value={barcodeClean} className="h-[22px] w-40 flex-shrink-0" fill="#0F172A" showValue={false} />
            <span className="font-mono text-[9.5px] font-black tracking-[0.06em] text-[#8C1D35] tabular-nums">{displayId}</span>
          </div>
        </div>
      );
    }

    // TEM 2 FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-sky-300/70 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
        style={{
          background: 'linear-gradient(160deg, #5AA9E6 0%, #89C8F5 45%, #CBE6F8 100%)',
        }}
      >
        {/* Realistic California Colonnade Campus Background Photo */}
        <img
          src="/assets/card_bg/tem2_campus_colonnade.jpg"
          alt="Campus Scenery"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        {/* Cohesive Directional Daylight Scrim: Crisp Legibility Behind Editorial Text, Vivid Scenery Behind Portrait */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: isAvatarLeft
              ? 'linear-gradient(258deg, rgba(255,255,255,0.93) 0%, rgba(255,255,255,0.87) 58%, rgba(255,255,255,0.28) 80%, rgba(255,255,255,0.08) 100%)'
              : 'linear-gradient(102deg, rgba(255,255,255,0.93) 0%, rgba(255,255,255,0.87) 58%, rgba(255,255,255,0.28) 80%, rgba(255,255,255,0.08) 100%)',
          }}
        />

        {/* Top Burgundy Architectural Accent Band */}
        <div className="relative z-10 w-full h-[3.5px] bg-[#8C1D35] flex-shrink-0" />

        {/* Foreground Content — Full-Canvas Balanced 2-Column Body + Anchored Signature Barcode Strip */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-3 pt-2 pb-2 min-h-0">
          {/* Main Body Row */}
          <div className={`flex-1 flex items-stretch justify-between gap-2.5 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Institutional Masthead + Bold Cardholder Identity Column */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 text-left">
              {/* Editorial Burgundy & Navy Serif School Masthead */}
              <div>
                <div className="flex items-center gap-2 min-w-0">
                  {studentInfo.logo && (
                    <img
                      src={studentInfo.logo}
                      alt={cleanUniName}
                      className="w-8 h-8 object-contain flex-shrink-0 rounded-sm"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <SingleLineText
                      fontSize={10}
                      minFontSize={7.5}
                      className="font-serif font-bold uppercase tracking-[0.12em] text-[#1E3A5F] leading-snug text-left"
                    >
                      {topLine}
                    </SingleLineText>
                    <SingleLineText
                      fontSize={20}
                      minFontSize={12.5}
                      className="font-serif font-black uppercase tracking-[0.02em] text-[#8C1D35] leading-snug text-left -mt-0.5"
                    >
                      {mainLine}
                    </SingleLineText>
                  </div>
                </div>
                <div className="mt-1 h-[1.5px] w-full bg-gradient-to-r from-[#8C1D35] via-[#8C1D35]/40 to-transparent" />
              </div>

              {/* Prominent Cardholder Name & Program */}
              <div className="min-w-0">
                <SingleLineText
                  fontSize={16.5}
                  minFontSize={11}
                  className="font-sans font-black text-[#0F172A] tracking-[-0.01em] leading-snug text-left"
                >
                  {formattedName}
                </SingleLineText>
                <SingleLineText
                  fontSize={11}
                  minFontSize={8.5}
                  className="font-sans font-bold text-[#1E3A5F] leading-snug text-left mt-0.5"
                >
                  {courseLabel}
                </SingleLineText>
              </div>

              {/* Seamless Blended Validity Lockup (Synchronized with Back Side) */}
              <div className="pt-1 border-t border-[#1E3A5F]/15 flex items-baseline gap-2 min-w-0">
                <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#1E3A5F] flex-shrink-0">
                  VALID THRU
                </span>
                <span className="font-mono text-[11.5px] font-black text-[#8C1D35] tabular-nums leading-snug">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            {/* Generous White-Framed Portrait + Bold Burgundy Serif Role Caption */}
            <div className="w-[88px] flex-shrink-0 flex flex-col items-center justify-between">
              <div className="w-[88px] h-[112px] bg-white p-[2.5px] rounded-[3px] shadow-md border border-white">
                <div className="w-full h-full rounded-[1.5px] overflow-hidden bg-sky-100">
                  <img
                    src={photoSrc}
                    alt={formattedName}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={handlePhotoError}
                  />
                </div>
              </div>
              <div className="w-full mt-1 bg-white/95 rounded-[2.5px] px-1.5 py-[2px] shadow-xs border border-[#8C1D35]/25">
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={8}
                  className="font-serif font-black uppercase tracking-[0.14em] text-[#8C1D35] leading-snug text-center"
                >
                  {roleLabel}
                </SingleLineText>
              </div>
            </div>
          </div>

          {/* Anchored Full-Width Signature White Barcode Strip + Spaced Burgundy ID Digits */}
          <div className="mt-1.5 bg-white/96 rounded-[3px] px-2.5 pt-1.5 pb-1 shadow-sm border border-white flex-shrink-0">
            <ScannableBarcode
              value={barcodeClean}
              className="h-[21px] w-full"
              fill="#0F172A"
              showValue={false}
            />
            <SingleLineText
              fontSize={10}
              minFontSize={8}
              className="font-mono font-black tracking-[0.22em] text-[#8C1D35] tabular-nums leading-snug text-center mt-0.5"
            >
              {displayId}
            </SingleLineText>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 3 — Exeter Forest-Green Ring Seal + Students' Guild Clean White + Emerald Bottom Bar
  // =========================================================================
  if (template === 'tem3') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1E293B]"
        >
          {/* Deep Forest-Emerald Magnetic Stripe */}
          <div className="w-full h-[27px] bg-[#0D382B] border-b-[2px] border-[#C9A84E]/75 flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-emerald-100/95">
              University Student Card
            </span>
            <span className="font-mono text-[7px] font-bold text-amber-200 tabular-nums">VALID THRU {expiryFormatted}</span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-emerald-900/15 pb-1.5 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-6 h-6 object-contain rounded-full flex-shrink-0" />
                ) : (
                  <Tem3ForestSealSvg className="w-6 h-6 flex-shrink-0" schoolName={cleanUniName} idPrefix="tem3-back-seal" />
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif font-bold uppercase tracking-wide text-[#114232] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <span className="font-mono text-[8px] font-extrabold text-[#114232] tabular-nums flex-shrink-0">
                {levelCode} • {displayId}
              </span>
            </div>

            <p className="text-[6.4px] text-slate-700 leading-[1.32]">
              This card is the property of <span className="font-bold text-[#114232]">{cleanUniName}</span>. It must be produced for university examinations, library borrowing, and Students&apos; Guild entry. Misuse or transfer is strictly prohibited.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-[#F2F8F5] border border-[#114232]/20 rounded-[4px] p-1.5 min-w-0">
                <p className="text-[5.5px] font-extrabold uppercase tracking-[0.12em] text-[#114232] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.2} minFontSize={5.2} className="text-slate-700 leading-snug text-left">
                  {studentInfo.address || 'University Student Information Desk, Main Campus'}
                </SingleLineText>
                <SingleLineText fontSize={5.8} minFontSize={5} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+44 (0) 1392 555019'} • ${studentInfo.website || 'www.university.ac.uk'}`}
                </SingleLineText>
              </div>
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={9} minFontSize={6.5} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5px] uppercase tracking-[0.12em] text-slate-500 mt-0.5 font-bold">
                  Holder&apos;s Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-[#0D382B] flex items-center justify-between gap-2 flex-shrink-0">
            <span className="text-[6.2px] font-bold uppercase tracking-[0.16em] text-emerald-100/90">
              Students&apos; Guild Member
            </span>
            <span className="font-mono text-[7.5px] font-bold text-white tabular-nums">
              VALID THRU {expiryFormatted}
            </span>
          </div>
        </div>
      );
    }

    // TEM 3 FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1E293B]"
      >
        {/* Top Institutional Header Row */}
        <div className="px-3.5 pt-2.5 pb-1.5 flex items-center justify-between gap-2 border-b border-emerald-900/10 flex-shrink-0">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {studentInfo.logo ? (
              <div className="w-[34px] h-[34px] rounded-full bg-white border border-[#114232]/30 p-[2px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain rounded-full" />
              </div>
            ) : (
              <Tem3ForestSealSvg className="w-[36px] h-[36px] flex-shrink-0" schoolName={cleanUniName} idPrefix="tem3-front-seal" />
            )}
            <div className="flex-1 min-w-0 text-left">
              <SingleLineText fontSize={7.2} minFontSize={5.8} className="font-serif font-bold uppercase tracking-[0.14em] text-[#1F6A47] leading-snug text-left">
                {topLine}
              </SingleLineText>
              <SingleLineText fontSize={12.8} minFontSize={8.5} className="font-serif font-black uppercase tracking-[0.04em] text-[#114232] leading-snug text-left -mt-0.5">
                {mainLine}
              </SingleLineText>
            </div>
          </div>

          {/* Signature Right Condensed Students' Guild Block */}
          <div className="flex flex-col items-end flex-shrink-0 pl-2 border-l border-emerald-900/15 text-right">
            <span className="font-sans font-black text-[7.8px] uppercase tracking-[0.08em] text-[#114232] leading-[1.08]">
              STUDENTS&apos;
            </span>
            <span className="font-sans font-black text-[9.5px] uppercase tracking-[0.06em] text-[#1B6644] leading-[1.05]">
              GUILD
            </span>
            <span className="text-[5.2px] font-bold uppercase tracking-[0.14em] text-slate-400 mt-0.5">
              STUDENT ID
            </span>
          </div>
        </div>

        {/* Middle Identity + Barcode + Portrait Row */}
        <div className={`px-3.5 py-1.5 flex-1 flex items-center justify-between gap-3 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Identity + Full-Width Barcode Column */}
          <div className="flex-1 flex flex-col justify-between h-full min-w-0 text-left py-0.5">
            <div className="min-w-0">
              <SingleLineText fontSize={12} minFontSize={8.5} className="font-sans font-extrabold text-[#114232] leading-snug text-left">
                {formattedName}
              </SingleLineText>
              <SingleLineText fontSize={7.4} minFontSize={6} className="font-sans font-semibold text-slate-600 leading-snug text-left">
                {courseLabel}
              </SingleLineText>

              <div className="flex items-baseline justify-between gap-2 mt-1">
                <div className="flex items-baseline gap-1 min-w-0">
                  <span className="text-[6.8px] font-bold text-slate-500 flex-shrink-0">Student ID:</span>
                  <span className="font-mono font-extrabold text-[8.8px] text-[#0F172A] tabular-nums truncate">
                    {displayId}
                  </span>
                </div>
                <span className="font-sans font-black text-[9px] tracking-wider text-[#114232] bg-[#E8F4EE] border border-[#114232]/20 px-1.5 py-[0.5px] rounded-[2px] flex-shrink-0">
                  {levelCode}
                </span>
              </div>
            </div>

            {/* Bold Code 128 Barcode + Metadata Row */}
            <div className="w-full pt-1">
              <ScannableBarcode value={barcodeClean} className="h-[22px] w-full" fill="#0F172A" showValue={false} />
              <div className="flex items-center justify-between mt-0.5 text-[6.4px] font-mono font-bold text-slate-600 tabular-nums">
                <span>{roleLabel}</span>
                <span className="text-[#114232]">VALID THRU {expiryFormatted}</span>
              </div>
            </div>
          </div>

          {/* Crisp Emerald-Framed Portrait */}
          <div className="w-[74px] h-[90px] bg-white p-[2px] rounded-[3px] border border-[#114232]/40 shadow-xs flex-shrink-0">
            <div className="w-full h-full rounded-[1.5px] overflow-hidden bg-slate-100">
              <img
                src={photoSrc}
                alt={formattedName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>
          </div>
        </div>

        {/* Signature Solid Deep Forest-Emerald Bottom Edge Strip */}
        <div className="w-full h-[13px] bg-gradient-to-r from-[#0D382B] via-[#134D3A] to-[#0D382B] border-t border-[#C9A84E]/55 flex items-center justify-between px-3.5 flex-shrink-0">
          <span className="text-[5.2px] font-bold uppercase tracking-[0.2em] text-emerald-100/90">
            Official Student Identification Card
          </span>
          <span className="font-mono text-[5.8px] font-bold text-emerald-100/90 tabular-nums">
            {academicRange}
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 4 — Oxford Classic Pewter-Silver Metallic + Deep Slate-Navy Top Band
  // =========================================================================
  if (template === 'tem4') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl overflow-hidden relative rounded-xl border border-[#9AA6B2] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#142331]"
          style={{
            background:
              'linear-gradient(128deg, #E3E8EC 0%, #CDD4DC 42%, #DCE2E7 68%, #BFC8D1 100%)',
          }}
        >
          {/* Deep Oxford Slate-Navy Magnetic Stripe */}
          <div className="w-full h-[30px] bg-gradient-to-r from-[#1A2F42] via-[#233C52] to-[#1A2F42] border-b border-white/45 flex items-center justify-between px-3.5 flex-shrink-0">
            <span className="font-serif text-[7.5px] font-bold uppercase tracking-[0.2em] text-[#D8E1E8]">
              University Card
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-[6px] font-bold uppercase tracking-[0.12em] text-slate-300">
                VALID THRU
              </span>
              <span className="font-mono text-[8.8px] font-extrabold text-white tabular-nums">
                {expiryFormatted}
              </span>
            </div>
          </div>

          {/* Back Institutional Content */}
          <div className="px-3.5 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-[#1E3346]/25 pb-1 gap-2">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                {studentInfo.logo && (
                  <img
                    src={studentInfo.logo}
                    alt={cleanUniName}
                    className="w-5 h-5 object-contain rounded-xs bg-white/95 p-[1px] flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText
                    fontSize={11.5}
                    minFontSize={8.5}
                    className="font-serif font-bold uppercase tracking-[0.08em] text-[#1A2F42] leading-snug text-left"
                  >
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <span className="font-mono text-[9.2px] font-extrabold text-[#0E1720] tabular-nums flex-shrink-0">
                {displayId}
              </span>
            </div>

            <p className="text-[7.4px] font-medium text-[#1D2F40] leading-[1.35]">
              This University Card remains the property of{' '}
              <span className="font-bold text-[#0E1720]">{cleanUniName}</span>. It authorizes access
              to libraries, faculties, and collegiate premises and is strictly non-transferable.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-white/60 border border-[#1E3346]/20 rounded-[3px] px-2 py-1.5 min-w-0">
                <p className="text-[6.2px] font-extrabold uppercase tracking-[0.1em] text-[#1A2F42] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText
                  fontSize={7.2}
                  minFontSize={5.8}
                  className="font-semibold text-[#182838] leading-snug text-left"
                >
                  {studentInfo.address || 'University Card Office, Central Administration'}
                </SingleLineText>
                <SingleLineText
                  fontSize={6.8}
                  minFontSize={5.4}
                  className="text-[#33485C] leading-snug text-left"
                >
                  {`${studentInfo.phone || '+44 (0) 1865 270000'} • ${studentInfo.website || 'www.university.ac.uk'}`}
                </SingleLineText>
              </div>
              <div className="w-[100px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-7 bg-white/90 border border-[#1E3346]/30 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText
                    fontSize={10.5}
                    minFontSize={7.5}
                    className="font-serif italic text-[#1E2E3E] leading-snug text-center"
                  >
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.8px] uppercase tracking-[0.1em] text-[#1E3346] mt-0.5 font-bold">
                  Holder Signature
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Direct-Printed Barcode Strip */}
          <div className="px-3.5 py-1.5 border-t border-[#1E3346]/20 flex items-center justify-between gap-2.5 flex-shrink-0">
            <ScannableBarcode
              value={barcodeClean}
              className="h-[22px] w-[162px] flex-shrink-0"
              fill="#0A1118"
              showValue={false}
            />
            <div className="text-right flex-shrink-0">
              <span className="block font-mono text-[8.4px] font-extrabold text-[#0E1720] tabular-nums leading-none">
                ID: {displayId}
              </span>
              <span className="block font-mono text-[6.8px] font-bold text-[#243B4E] tabular-nums leading-snug mt-0.5">
                VALID THRU {expiryFormatted}
              </span>
            </div>
          </div>
        </div>
      );
    }

    // TEM 4 FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-[#9BA7B4] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0E1720]"
        style={{
          background:
            'linear-gradient(128deg, #E2E7EB 0%, #CCD3DA 40%, #DAE0E5 66%, #BDC6CF 100%)',
        }}
      >
        {/* Subtle Warm-Gold Architectural Spire & Collegiate Watermark Behind Details Column */}
        <svg
          className={`absolute top-[42px] ${isAvatarLeft ? 'right-3' : 'left-3'} w-[124px] h-[118px] opacity-[0.16] pointer-events-none z-0 text-[#B69B52]`}
          viewBox="0 0 120 120"
          fill="currentColor"
        >
          {/* Classical Gothic Spires / Pinnacles Silhouette */}
          <path d="M 18 96 V 52 L 24 22 L 30 52 V 96 Z" />
          <path d="M 38 96 V 42 L 46 12 L 54 42 V 96 Z" />
          <path d="M 62 96 V 42 L 70 12 L 78 42 V 96 Z" />
          <path d="M 86 96 V 52 L 92 22 L 98 52 V 96 Z" />
          {/* Collegiate Arched Facade & Base */}
          <rect x="12" y="88" width="96" height="8" rx="1" />
          <rect x="16" y="72" width="88" height="4" />
          <path d="M 28 88 V 68 A 8 8 0 0 1 44 68 V 88 Z" fill="#D4DBE1" />
          <path d="M 52 88 V 66 A 8 8 0 0 1 68 66 V 88 Z" fill="#D4DBE1" />
          <path d="M 76 88 V 68 A 8 8 0 0 1 92 68 V 88 Z" fill="#D4DBE1" />
        </svg>

        {/* Full-Width Clean Oxford Slate-Navy Top Header Band (University Name Only) */}
        <div className="w-full h-[38px] bg-gradient-to-r from-[#1A2E40] via-[#243C51] to-[#1A2E40] border-b border-white/55 px-3 flex items-center justify-center gap-2 flex-shrink-0 relative z-10">
          {studentInfo.logo && (
            <img
              src={studentInfo.logo}
              alt={cleanUniName}
              className="w-6 h-6 object-contain rounded-xs bg-white/95 p-[1.5px] flex-shrink-0"
            />
          )}
          <div className="flex-1 min-w-0">
            <SingleLineText
              fontSize={19}
              minFontSize={11.5}
              className="font-sans font-semibold uppercase tracking-[0.07em] text-[#D8E1E8] leading-snug text-center"
            >
              {cleanUniName}
            </SingleLineText>
          </div>
        </div>

        {/* Main Pewter-Silver High-Density Content Body */}
        <div
          className={`relative z-10 flex-1 flex px-2.5 py-2 gap-2.5 min-h-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Large Flush Portrait + Bold Numeric VALID THRU Directly Beneath */}
          <div className="w-[96px] flex flex-col justify-between flex-shrink-0">
            <div className="w-[96px] h-[114px] bg-white/85 p-[1.5px] rounded-[2px] border border-[#243B4E]/35 shadow-xs flex-shrink-0">
              <div className="w-full h-full overflow-hidden bg-slate-200">
                <img
                  src={photoSrc}
                  alt={formattedName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={handlePhotoError}
                />
              </div>
            </div>

            <div className="w-full text-left pt-1">
              <span className="block text-[6.8px] font-semibold uppercase tracking-[0.08em] text-[#2A3E50] leading-none">
                Valid Thru
              </span>
              <SingleLineText
                fontSize={12.5}
                minFontSize={9.5}
                className="font-mono font-extrabold text-[#0B131B] tabular-nums tracking-tight leading-snug text-left mt-[1px]"
              >
                {expiryFormatted}
              </SingleLineText>
            </div>
          </div>

          {/* Enlarged Multi-Line Collegiate Details + Direct-Printed Barcode */}
          <div className="flex-1 flex flex-col justify-between min-w-0 text-left">
            <div className="min-w-0 flex flex-col">
              {/* Prominent Cardholder Name */}
              <SingleLineText
                fontSize={13.5}
                minFontSize={10}
                className="font-sans font-extrabold text-[#0B131B] leading-snug text-left"
              >
                {formattedName}
              </SingleLineText>

              {/* Academic Status & Program Reading Block */}
              <div className="mt-1 min-w-0">
                <SingleLineText
                  fontSize={10.2}
                  minFontSize={8.2}
                  className="font-sans font-bold text-[#142331] leading-snug text-left"
                >
                  {`${roleLabel} reading for`}
                </SingleLineText>
                <p className="font-sans font-bold text-[10.4px] text-[#0E1720] leading-[1.2] line-clamp-2 break-words">
                  {courseLabel}
                </p>
              </div>

              {/* College / Location + Raw Bold Student ID */}
              <div className="mt-1 min-w-0">
                <SingleLineText
                  fontSize={10.4}
                  minFontSize={8.4}
                  className="font-sans font-bold text-[#142331] leading-snug text-left"
                >
                  {locationLabel}
                </SingleLineText>
                <SingleLineText
                  fontSize={11.8}
                  minFontSize={9.2}
                  className="font-mono font-extrabold text-[#0B131B] tabular-nums tracking-[0.03em] leading-snug text-left"
                >
                  {displayId}
                </SingleLineText>
              </div>
            </div>

            {/* Bottom Direct-Printed Barcode with Bold Unboxed Access Class Letter */}
            <div className="w-full pt-0.5 flex flex-col">
              <span className="font-sans font-black text-[12px] text-[#0B131B] leading-none pl-[15%] mb-[2px]">
                A
              </span>
              <ScannableBarcode
                value={barcodeClean}
                className="h-[26px] w-full"
                fill="#0A1118"
                showValue={false}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 5 — Northwestern Royal-Purple Low-Poly Geometric Facets + Slanted Ribbons
  // =========================================================================
  if (template === 'tem5') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-purple-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#2A1748]"
        >
          {/* Deep Royal-Purple Magnetic Stripe */}
          <div className="w-full h-[28px] bg-[#2D1454] border-b-[3px] border-[#6D3FB3] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[6.8px] font-extrabold uppercase tracking-[0.18em] text-purple-100">
              Student Identification Card
            </span>
            <span className="font-mono text-[7.5px] font-bold text-purple-200 tabular-nums">
              EXPIRES {expiryFormatted}
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-purple-900/15 pb-1.5 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-5.5 h-5.5 object-contain flex-shrink-0" />
                ) : (
                  <div className="w-5.5 h-5.5 rounded-[3px] bg-[#4E2A84] flex items-center justify-center flex-shrink-0">
                    <span className="font-serif font-black text-white text-[12px] leading-none">{primaryInitial}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={10.8} minFontSize={7.8} className="font-serif font-bold uppercase tracking-wide text-[#4E2A84] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <span className="font-mono text-[9px] font-extrabold text-[#4E2A84] tabular-nums flex-shrink-0">{displayId}</span>
            </div>

            <p className="text-[7.2px] text-slate-700 leading-[1.34]">
              This card is the official identification of <span className="font-bold text-[#4E2A84]">{cleanUniName}</span>. It must be carried on campus for dining, library access, building entry, and student services.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-[#F6F2FC] border border-[#4E2A84]/20 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#4E2A84] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={7} minFontSize={5.6} className="text-slate-700 leading-snug text-left">
                  {studentInfo.address || 'University WildCARD & Campus Services Office'}
                </SingleLineText>
                <SingleLineText fontSize={6.5} minFontSize={5.2} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+1 (847) 555-0190'} • ${studentInfo.website || 'www.university.edu'}`}
                </SingleLineText>
              </div>
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6.5 bg-white border border-purple-300 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={7} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] uppercase tracking-[0.1em] text-slate-500 mt-0.5 font-bold">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-[#FAF8FD] border-t border-purple-200 flex items-center justify-between gap-2 flex-shrink-0">
            <ScannableBarcode value={barcodeClean} className="h-[20px] w-40 flex-shrink-0" fill="#2A1748" showValue={false} />
            <span className="font-mono text-[8.2px] font-extrabold text-[#4E2A84] tabular-nums">VALID {expiryFormatted}</span>
          </div>
        </div>
      );
    }

    // Split university name cleanly into 1 or 2 balanced editorial serif lines
    // matching the bold stacked "Northwestern / University" hierarchy
    const uniWords = cleanUniName.split(/\s+/).filter(Boolean);
    let uniLine1 = cleanUniName;
    let uniLine2 = '';
    if (uniWords.length === 2) {
      uniLine1 = uniWords[0];
      uniLine2 = uniWords[1];
    } else if (uniWords.length > 2) {
      let bestIdx = 1;
      let bestDiff = Infinity;
      for (let i = 1; i < uniWords.length; i++) {
        const l1 = uniWords.slice(0, i).join(' ');
        const l2 = uniWords.slice(i).join(' ');
        const diff = Math.abs(l1.length - l2.length);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestIdx = i;
        }
      }
      uniLine1 = uniWords.slice(0, bestIdx).join(' ');
      uniLine2 = uniWords.slice(bestIdx).join(' ');
    }

    // TEM 5 FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-[#3E1F6D] font-sans select-none animate-in fade-in duration-300 !flex-col justify-start text-white"
        style={{
          background: 'linear-gradient(135deg, #4E2786 0%, #60369E 52%, #432075 100%)',
        }}
      >
        {/* Signature Low-Poly Geometric Polygonal Purple Facets SVG */}
        <svg
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          viewBox="0 0 340 214"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="0,0 135,0 88,80 0,58" fill="#633AA3" opacity="0.62" />
          <polygon points="135,0 250,0 194,70 88,80" fill="#4B2482" opacity="0.72" />
          <polygon points="250,0 340,0 340,74 194,70" fill="#6F44B2" opacity="0.58" />
          <polygon points="0,58 88,80 62,158 0,148" fill="#401D72" opacity="0.6" />
          <polygon points="88,80 194,70 160,150 62,158" fill="#693EA9" opacity="0.52" />
          <polygon points="194,70 340,74 288,156 160,150" fill="#522A8D" opacity="0.68" />
          <polygon points="340,74 340,214 288,156" fill="#3B1969" opacity="0.72" />
          <polygon points="0,148 62,158 122,214 0,214" fill="#532B8D" opacity="0.68" />
          <polygon points="62,158 160,150 212,214 122,214" fill="#3E1B6E" opacity="0.72" />
          <polygon points="160,150 288,156 340,214 212,214" fill="#5E359B" opacity="0.64" />
          {/* Crisp Subtle Facet Ridge Lines */}
          <polyline points="0,58 88,80 194,70 340,74" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="0.8" />
          <polyline points="88,80 62,158 160,150 288,156" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.8" />
          {/* Bold Diagonal White-Silver Corner Cut Behind Portrait */}
          {isAvatarLeft ? (
            <polygon points="0,0 132,0 0,128" fill="#E6EAEF" opacity="0.96" />
          ) : (
            <polygon points="340,0 208,0 340,128" fill="#E6EAEF" opacity="0.96" />
          )}
        </svg>

        {/* Giant Translucent Serif School Initial Watermark */}
        <div
          className={`absolute bottom-[6px] ${isAvatarLeft ? 'right-[8px]' : 'left-[8px]'} z-0 pointer-events-none select-none font-serif font-normal text-[134px] leading-[0.82] text-white/[0.16]`}
        >
          {primaryInitial}
        </div>

        {/* Main Content Stack — Engineered to Exact CR80 Proportions (204px total height) */}
        <div className="relative z-10 flex-1 flex flex-col pt-[13px] pb-[16px] min-h-0">
          {/* Upper Section: Tall Edge-Framed Portrait + Flush Editorial Info Column */}
          <div
            className={`flex items-stretch flex-shrink-0 ${
              isAvatarLeft ? 'flex-row pl-[15px] pr-[12px]' : 'flex-row-reverse pr-[15px] pl-[12px]'
            }`}
          >
            {/* Tall Edge-to-Edge Portrait Over Diagonal Wedge */}
            <div className="w-[92px] h-[122px] flex-shrink-0 border-[1.5px] border-[#1A102B] bg-[#D8DFEA] overflow-hidden shadow-sm">
              <img
                src={photoSrc}
                alt={formattedName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>

            {/* Info Column — Flush Against Portrait Border with Tight Vertical Rhythm */}
            <div
              className={`flex-1 min-w-0 flex flex-col justify-between py-[1px] ${
                isAvatarLeft ? 'items-start' : 'items-end'
              }`}
            >
              {/* Stacked Big Editorial Serif School Title */}
              <div
                className={`w-full flex items-center gap-1.5 min-w-0 ${
                  isAvatarLeft ? 'pl-[10px] flex-row' : 'pr-[10px] flex-row-reverse'
                }`}
              >
                {studentInfo.logo && (
                  <img
                    src={studentInfo.logo}
                    alt={cleanUniName}
                    className="w-7 h-7 object-contain rounded-[3px] bg-white/95 p-[1.5px] shadow-xs flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0 flex flex-col">
                  <SingleLineText
                    fontSize={uniLine2 ? 21.5 : 23}
                    minFontSize={12.5}
                    className={`font-serif font-normal tracking-[-0.01em] text-[#F2EFF8] leading-[1.08] drop-shadow-xs ${
                      isAvatarLeft ? 'text-left' : 'text-right'
                    }`}
                  >
                    {uniLine1}
                  </SingleLineText>
                  {uniLine2 && (
                    <SingleLineText
                      fontSize={21.5}
                      minFontSize={12.5}
                      className={`font-serif font-normal tracking-[-0.01em] text-[#F2EFF8] leading-[1.08] -mt-[1px] drop-shadow-xs ${
                        isAvatarLeft ? 'text-left' : 'text-right'
                      }`}
                    >
                      {uniLine2}
                    </SingleLineText>
                  )}
                </div>
              </div>

              {/* Tightly Stacked Slanted Ribbons + Crisp EXPIRES Box (Zero Dead Gap) */}
              <div className={`w-full flex flex-col mt-[7px] ${isAvatarLeft ? 'items-start' : 'items-end'}`}>
                {/* Ribbon 1: Prominent Role Strip ("STUDENT") Flush to Portrait Edge */}
                <div
                  className={`bg-[#E4E8EE] h-[19px] flex items-center w-[84%] ${
                    isAvatarLeft ? 'pl-[8px] pr-[14px]' : 'pr-[8px] pl-[14px]'
                  }`}
                  style={{
                    clipPath: isAvatarLeft
                      ? 'polygon(0 0, 91% 0, 100% 100%, 0 100%)'
                      : 'polygon(9% 0, 100% 0, 100% 100%, 0 100%)',
                  }}
                >
                  <SingleLineText
                    fontSize={12}
                    minFontSize={8.8}
                    className={`font-sans font-bold uppercase tracking-[0.04em] text-[#1A1328] leading-snug ${
                      isAvatarLeft ? 'text-left' : 'text-right'
                    }`}
                  >
                    {roleLabel}
                  </SingleLineText>
                </div>

                {/* Ribbon 2: Staggered Secondary Strip (Program / Course) Directly Beneath */}
                <div
                  className={`bg-[#EFF2F7] h-[18px] mt-[2px] flex items-center w-[76%] ${
                    isAvatarLeft ? 'pl-[8px] pr-[13px]' : 'pr-[8px] pl-[13px]'
                  }`}
                  style={{
                    clipPath: isAvatarLeft
                      ? 'polygon(0 0, 90% 0, 100% 100%, 0 100%)'
                      : 'polygon(10% 0, 100% 0, 100% 100%, 0 100%)',
                  }}
                >
                  <SingleLineText
                    fontSize={9.8}
                    minFontSize={7.2}
                    className={`font-sans font-bold text-[#221736] leading-snug ${
                      isAvatarLeft ? 'text-left' : 'text-right'
                    }`}
                  >
                    {courseLabel}
                  </SingleLineText>
                </div>

                {/* Row 3: Direct "EXPIRES" Label + Solid Crisp White Date Box */}
                <div
                  className={`mt-[7px] flex items-center gap-[6px] ${
                    isAvatarLeft ? 'pl-[9px] flex-row' : 'pr-[9px] flex-row-reverse'
                  }`}
                >
                  <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#E6E0F2] leading-none">
                    EXPIRES
                  </span>
                  <div className="bg-white px-[7px] py-[2.5px] shadow-xs flex items-center">
                    <span className="font-sans font-bold text-[10.5px] text-[#281645] tabular-nums leading-none">
                      {expiryFormatted}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Full-Bleed Edge-Anchored Slanted White-Silver Nameplate Bar */}
          <div
            className={`mt-auto h-[31px] w-[82%] bg-[#E6EAF0] shadow-xs flex items-center justify-between gap-2 flex-shrink-0 ${
              isAvatarLeft
                ? 'pl-[15px] pr-[20px] flex-row'
                : 'ml-auto pr-[15px] pl-[20px] flex-row-reverse'
            }`}
            style={{
              clipPath: isAvatarLeft
                ? 'polygon(0 0, 93% 0, 100% 100%, 0 100%)'
                : 'polygon(7% 0, 100% 0, 100% 100%, 0 100%)',
            }}
          >
            <div className="flex-1 min-w-0">
              <SingleLineText
                fontSize={13.5}
                minFontSize={9.2}
                className={`font-sans font-extrabold tracking-[0.01em] text-[#171024] leading-snug ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {formattedName}
              </SingleLineText>
            </div>
            <div
              className={`flex items-center flex-shrink-0 ${
                isAvatarLeft
                  ? 'border-l border-[#4E2A84]/25 pl-2'
                  : 'border-r border-[#4E2A84]/25 pr-2'
              }`}
            >
              <span className="font-mono font-extrabold text-[10px] text-[#3B1E6B] tabular-nums leading-none">
                {displayId}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 6 — Spelman Periwinkle-Blue Heritage Sky + Full-Bleed Brick Campus Archway
  // =========================================================================
  if (template === 'tem6') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#F8FAFD] overflow-hidden relative rounded-xl border border-[#8AA6CC] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#16325B]"
        >
          {/* Deep Heritage Navy Magnetic Stripe with Periwinkle Trim */}
          <div className="w-full h-[28px] bg-[#16325B] border-b-[3px] border-[#8FAAD0] flex items-center justify-between px-4 flex-shrink-0">
            <span className="font-serif text-[6.8px] font-bold uppercase tracking-[0.18em] text-blue-100">
              Student Identification Card
            </span>
            <span className="font-mono text-[7.8px] font-bold text-blue-100 tabular-nums">
              VALID THRU {expiryFormatted}
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-[#8FAAD0]/45 pb-1.5 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-6 h-6 object-contain flex-shrink-0" />
                ) : (
                  <Tem6PorticoSvg className="w-6 h-6 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={10.8} minFontSize={7.8} className="font-serif font-bold uppercase tracking-wide text-[#16325B] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <span className="font-mono text-[9.5px] font-extrabold text-[#16325B] tabular-nums flex-shrink-0">{displayId}</span>
            </div>

            <p className="text-[7.2px] text-slate-700 leading-[1.34]">
              This identification card is the official property of <span className="font-bold text-[#16325B]">{cleanUniName}</span>. It must be presented for residence hall entry, dining halls, library lending, and campus events.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-[#EEF4FB] border border-[#8FAAD0]/45 rounded-[3px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#16325B] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={7} minFontSize={5.6} className="text-slate-700 leading-snug text-left">
                  {studentInfo.address || 'Office of Public Safety & Campus Card Services'}
                </SingleLineText>
                <SingleLineText fontSize={6.5} minFontSize={5.2} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+1 (404) 555-0188'} • ${studentInfo.website || 'www.college.edu'}`}
                </SingleLineText>
              </div>
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6.5 bg-white border border-[#16325B]/35 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={7} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] uppercase tracking-[0.1em] text-slate-500 mt-0.5 font-bold">
                  Student Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-[#E6EFF9] border-t border-[#8FAAD0]/45 flex items-center justify-between gap-2 flex-shrink-0">
            <ScannableBarcode value={barcodeClean} className="h-[20px] w-40 flex-shrink-0" fill="#16325B" showValue={false} />
            <span className="font-mono text-[8.2px] font-extrabold text-[#16325B] tabular-nums">ID: {displayId}</span>
          </div>
        </div>
      );
    }

    const tem6Subtitle = (studentInfo.course || '').trim() || locationLabel;

    // TEM 6 FRONT — Faithful Full-Bleed Brick Campus Scene + Periwinkle Sky Header + Stepped White Plates
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-[#7292BD] font-sans select-none animate-in fade-in duration-300 !flex-col justify-start text-[#0E1E38]"
        style={{
          backgroundColor: '#91ACD5',
        }}
      >
        {/* Full-Bleed Heritage Red-Brick Campus Archway Background Covering Mid/Lower Card */}
        <div
          className="absolute inset-x-0 top-[36px] bottom-[26px] z-0 overflow-hidden pointer-events-none"
          style={{
            background: 'linear-gradient(155deg, #91ACD5 0%, #8E4A37 52%, #3D5238 100%)',
          }}
        >
          <img
            src="/assets/card_bg/tem6_brick_campus.jpg"
            alt="Heritage Brick Campus Archway"
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          {/* Soft Seamless Sky-to-Campus Top Blend so Building Photo Merges Into Periwinkle Header */}
          <div
            className="absolute inset-x-0 top-0 h-[44px]"
            style={{
              background:
                'linear-gradient(to bottom, #91ACD5 0%, rgba(145,172,213,0.92) 28%, rgba(145,172,213,0.42) 64%, rgba(145,172,213,0) 100%)',
            }}
          />
          {/* Subtle Bottom Vignette Along Scenic Edge */}
          <div
            className="absolute inset-x-0 bottom-0 h-[16px]"
            style={{
              background:
                'linear-gradient(to top, rgba(16,28,48,0.28) 0%, rgba(16,28,48,0) 100%)',
            }}
          />
        </div>

        {/* Crisp Periwinkle Bottom Frame Band (Matches Original Reference Bottom Margin & Hosts Valid Thru) */}
        <div className="absolute inset-x-0 bottom-0 h-[26px] bg-[#8FAAD3] z-0 pointer-events-none" />

        {/* Top Periwinkle Sky Header Band: Portico Emblem + Large Bold Serif Title + Italic Subtitle */}
        <div className="relative z-10 px-[18px] pt-[6px] pb-[2px] flex items-center justify-center gap-[9px] flex-shrink-0">
          {studentInfo.logo ? (
            <div className="w-[30px] h-[30px] rounded-[2px] bg-white/90 border border-[#16325B]/25 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain" />
            </div>
          ) : (
            <Tem6PorticoSvg className="w-[31px] h-[31px] flex-shrink-0" />
          )}

          <div className="min-w-0 flex-1 max-w-[242px] flex flex-col">
            <SingleLineText
              fontSize={19.5}
              minFontSize={11.5}
              className="font-serif font-extrabold tracking-[0.01em] text-[#0D1D36] leading-[1.12] text-left"
            >
              {cleanUniName}
            </SingleLineText>
            <SingleLineText
              fontSize={10.5}
              minFontSize={7.8}
              className="font-serif italic font-semibold tracking-[0.01em] text-[#142B4F] leading-snug -mt-[1px] text-left"
            >
              {tem6Subtitle}
            </SingleLineText>
          </div>
        </div>

        {/* Foreground Portrait + Overlapping STUDENT Plate + Seamless Periwinkle VALID THRU Lockup */}
        <div
          className={`absolute top-[47px] z-10 w-[88px] flex flex-col ${
            isAvatarLeft ? 'left-[13px]' : 'right-[13px]'
          }`}
        >
          {/* Tall Crisp Portrait Frame */}
          <div className="w-[88px] h-[100px] bg-white p-[1.5px] border-[1.2px] border-[#16325B] shadow-sm">
            <div className="w-full h-full overflow-hidden bg-slate-200">
              <img
                src={photoSrc}
                alt={formattedName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>
          </div>

          {/* Solid White Navy-Bordered STUDENT Plate Directly Under Portrait */}
          <div className="w-full h-[21px] mt-[2px] bg-white border-[1.2px] border-[#16325B] px-1 flex items-center justify-center shadow-xs">
            <SingleLineText
              fontSize={12.2}
              minFontSize={8.8}
              className="font-serif font-extrabold uppercase tracking-[0.08em] text-[#0D1E38] leading-snug text-center"
            >
              {roleLabel}
            </SingleLineText>
          </div>

          {/* Seamlessly Blended Heritage-Navy VALID THRU Date on Solid Periwinkle Band */}
          <div className="w-full pt-[4px] bg-[#8FAAD3] flex flex-col items-center justify-center">
            <span className="font-sans text-[6.2px] font-extrabold uppercase tracking-[0.14em] text-[#183561] leading-none">
              VALID THRU
            </span>
            <SingleLineText
              fontSize={10.8}
              minFontSize={8.2}
              className="font-serif font-extrabold text-[#0A1830] tabular-nums tracking-[0.02em] leading-snug text-center mt-[1px]"
            >
              {expiryFormatted}
            </SingleLineText>
          </div>
        </div>

        {/* Signature Stepped Bottom White Bordered Student Nameplate Box */}
        <div
          className={`absolute bottom-[7px] z-20 h-[27px] bg-white border-[1.2px] border-[#16325B] px-2.5 flex items-center justify-center shadow-xs ${
            isAvatarLeft ? 'left-[102px] right-[12px]' : 'right-[102px] left-[12px]'
          }`}
        >
          <SingleLineText
            fontSize={15.5}
            minFontSize={10}
            className="font-serif font-extrabold tracking-[0.01em] text-[#0D1E38] leading-snug text-center"
          >
            {formattedName}
          </SingleLineText>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 7 — Francis Marion Ultra-Clean Pure White + Interlocking Crimson & Navy Monogram
  // =========================================================================
  if (template === 'tem7') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#162647]"
        >
          {/* Deep Navy Magnetic Stripe + Crimson Accent Rule */}
          <div className="w-full h-[28px] bg-[#162647] border-b-[3px] border-[#D81E3B] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[6.8px] font-bold uppercase tracking-[0.18em] text-white/95">
              Student Identification Card
            </span>
            <span className="font-mono text-[7.8px] font-bold text-rose-200 tabular-nums">
              VALID THRU {expiryFormatted}
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-6.5 h-6.5 object-contain flex-shrink-0" />
                ) : (
                  <Tem7InterlockingMonogram firstLetter={mono1} secondLetter={mono2} className="w-9 h-6.5 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={10.8} minFontSize={7.8} className="font-sans font-black uppercase tracking-wide text-[#162647] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>
              <span className="font-mono text-[9.5px] font-extrabold text-[#162647] tabular-nums flex-shrink-0">ID# {displayId}</span>
            </div>

            <p className="text-[7.2px] text-slate-600 leading-[1.34]">
              Property of <span className="font-bold text-[#162647]">{cleanUniName}</span>. Must be carried at all times on campus and presented upon request for university services, dining, and library borrowing.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-slate-50 border border-slate-200 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#D81E3B] leading-none mb-0.5">
                  Return if found to:
                </p>
                <SingleLineText fontSize={7} minFontSize={5.6} className="text-slate-700 leading-snug text-left">
                  {studentInfo.address || 'University Campus Police & Student Card Office'}
                </SingleLineText>
                <SingleLineText fontSize={6.5} minFontSize={5.2} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+1 (843) 555-0140'} • ${studentInfo.website || 'www.university.edu'}`}
                </SingleLineText>
              </div>
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6.5 bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={7} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] uppercase tracking-[0.1em] text-slate-500 mt-0.5 font-bold">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2 flex-shrink-0">
            <ScannableBarcode value={barcodeClean} className="h-[20px] w-40 flex-shrink-0" fill="#162647" showValue={false} />
            <span className="font-mono text-[8.5px] font-extrabold text-[#D81E3B] tabular-nums">{expiryFormatted}</span>
          </div>
        </div>
      );
    }

    // TEM 7 FRONT — Crisp Pure White Collegiate Layout, Full CR80 Space Budget, Bold Typography
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#162647]"
      >
        {/* Crisp Top Crimson & Collegiate Navy Accent Rule */}
        <div className="w-full h-[4px] flex flex-shrink-0">
          <div className="w-[36%] bg-[#D81E3B]" />
          <div className="flex-1 bg-[#162647]" />
        </div>

        {/* Upper Identity Zone — Generous 92x112 Portrait + Bold Balanced Identity Stack */}
        <div
          className={`px-[14px] pt-[11px] pb-[9px] flex-1 flex items-center gap-[13px] min-h-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Tall Crisp Collegiate Portrait */}
          <div className="w-[92px] h-[112px] bg-white p-[1.5px] rounded-[2px] border-[1.5px] border-[#162647]/35 shadow-2xs flex-shrink-0">
            <div className="w-full h-full overflow-hidden bg-slate-100">
              <img
                src={photoSrc}
                alt={formattedName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>
          </div>

          {/* High-Contrast Navy & Crimson Collegiate Identity Stack */}
          <div className={`flex-1 flex flex-col justify-between h-[112px] py-[1px] min-w-0 ${isAvatarLeft ? 'text-left' : 'text-right'}`}>
            {/* Name & Student ID */}
            <div className="min-w-0">
              <SingleLineText
                fontSize={16}
                minFontSize={10.5}
                className={`font-sans font-black uppercase tracking-[0.02em] text-[#162647] leading-snug ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {formattedName}
              </SingleLineText>
              <SingleLineText
                fontSize={11.8}
                minFontSize={8.8}
                className={`font-mono font-extrabold text-[#1E293B] tabular-nums tracking-[0.03em] leading-snug mt-[1px] ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {`ID# ${displayId}`}
              </SingleLineText>
            </div>

            {/* Role Classification & Program */}
            <div className="min-w-0">
              <SingleLineText
                fontSize={11}
                minFontSize={8.5}
                className={`font-sans font-black uppercase tracking-[0.12em] text-[#D81E3B] leading-snug ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {roleLabel}
              </SingleLineText>
              <SingleLineText
                fontSize={10.2}
                minFontSize={7.8}
                className={`font-sans font-bold text-[#334155] leading-snug mt-[1px] ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {courseLabel}
              </SingleLineText>
            </div>

            {/* Seamlessly Blended Native Collegiate VALID THRU Row */}
            <div
              className={`pt-[4px] border-t border-slate-200 flex items-baseline gap-[6px] ${
                isAvatarLeft ? 'justify-start flex-row' : 'justify-end flex-row-reverse'
              }`}
            >
              <span className="font-sans text-[7.2px] font-extrabold uppercase tracking-[0.14em] text-[#64748B] leading-none flex-shrink-0">
                VALID THRU
              </span>
              <span className="font-mono font-extrabold text-[11px] text-[#162647] tabular-nums leading-none">
                {expiryFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Signature Interlocking Crimson & Navy Monogram + Bold Institutional Wordmark */}
        <div
          className={`px-[14px] pt-[7px] pb-[10px] border-t-[1.5px] border-[#162647]/15 flex items-center gap-[11px] flex-shrink-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {studentInfo.logo ? (
            <img src={studentInfo.logo} alt={cleanUniName} className="w-[48px] h-[44px] object-contain flex-shrink-0" />
          ) : (
            <Tem7InterlockingMonogram firstLetter={mono1} secondLetter={mono2} className="w-[66px] h-[46px] flex-shrink-0" />
          )}

          <div className={`flex-1 min-w-0 flex flex-col justify-center ${isAvatarLeft ? 'text-left' : 'text-right'}`}>
            <SingleLineText
              fontSize={16.5}
              minFontSize={10}
              className={`font-sans font-black uppercase tracking-[0.04em] text-[#162647] leading-snug ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {cleanUniName}
            </SingleLineText>
            <SingleLineText
              fontSize={8.8}
              minFontSize={6.8}
              className={`font-sans font-bold uppercase tracking-[0.14em] text-[#64748B] leading-snug mt-[1px] ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {locationLabel}
            </SingleLineText>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TEM 8 — University Liggett Stark White + Bold Condensed Rule + Vertical Year + Varsity Shield
  // =========================================================================
  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#111827]"
      >
        {/* Jet-Black Magnetic Stripe + Crimson Varsity Accent */}
        <div className="w-full h-[28px] bg-[#111827] border-b-[3px] border-[#C81E2B] flex items-center justify-between px-4 flex-shrink-0">
          <span className="text-[6.8px] font-black uppercase tracking-[0.18em] text-white">
            Student Identification Card
          </span>
          <span className="font-mono text-[7.8px] font-bold text-red-200 tabular-nums">{academicRange}</span>
        </div>

        <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
          <div className="flex items-center justify-between border-b-[1.5px] border-[#111827] pb-1.5 gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {studentInfo.logo ? (
                <img src={studentInfo.logo} alt={cleanUniName} className="w-6 h-6 object-contain flex-shrink-0" />
              ) : (
                <Tem8VarsityShieldSvg initial={primaryInitial} className="w-5.5 h-6.5 flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <SingleLineText fontSize={10.8} minFontSize={7.8} className="font-sans font-black uppercase tracking-tight text-[#111827] leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
            </div>
            <span className="font-mono text-[8.8px] font-extrabold text-[#C81E2B] tabular-nums flex-shrink-0">
              VALID {expiryFormatted}
            </span>
          </div>

          <p className="text-[7.2px] text-neutral-700 leading-[1.34]">
            This identification card is issued by <span className="font-bold text-[#111827]">{cleanUniName}</span> for campus admission, athletics, library privileges, and dining services. Non-transferable.
          </p>

          <div className="flex items-end justify-between gap-2.5">
            <div className="flex-1 bg-neutral-50 border border-neutral-300 rounded-[3px] px-2 py-1.5 min-w-0">
              <p className="text-[6px] font-black uppercase tracking-[0.1em] text-[#C81E2B] leading-none mb-0.5">
                If found, return to:
              </p>
              <SingleLineText fontSize={7} minFontSize={5.6} className="text-neutral-800 font-medium leading-snug text-left">
                {studentInfo.address || 'Main School Administration Office'}
              </SingleLineText>
              <SingleLineText fontSize={6.5} minFontSize={5.2} className="text-neutral-500 leading-snug text-left">
                {`${studentInfo.phone || '+1 (313) 555-0164'} • ${studentInfo.website || 'www.school.org'}`}
              </SingleLineText>
            </div>
            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6.5 bg-white border border-[#111827]/40 rounded-[2px] flex items-center justify-center px-1">
                <SingleLineText fontSize={10} minFontSize={7} className="font-serif italic text-neutral-700 leading-snug text-center">
                  {signatureName}
                </SingleLineText>
              </div>
              <span className="text-[5.5px] uppercase tracking-[0.1em] text-neutral-600 mt-0.5 font-bold">
                Student Signature
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 py-1.5 bg-neutral-100 border-t border-neutral-300 flex items-center justify-between gap-2 flex-shrink-0">
          <ScannableBarcode value={barcodeClean} className="h-[20px] w-40 flex-shrink-0" fill="#111827" showValue={false} />
          <span className="font-mono text-[8.5px] font-black text-[#111827] tabular-nums">ID: {displayId}</span>
        </div>
      </div>
    );
  }

  // TEM 8 FRONT — Faithful University Liggett Stark White Swiss-Editorial Layout
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-center text-[#111827]"
    >
      {/* Centered Architectural Content Frame (Clean Matte White Margins, Zero Clutter) */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-[16px] py-[14px] min-h-0">
        {/* Top Condensed Bold Institutional Header + Inset Crisp Black Horizontal Rule Aligned to Portrait Edge */}
        <div
          className={`flex items-end flex-shrink-0 ${
            isAvatarLeft ? 'pl-[24px]' : 'pr-[24px]'
          }`}
        >
          <div className="flex-1 min-w-0 border-b-[1.8px] border-[#111827] pb-[4px]">
            <SingleLineText
              fontSize={19.5}
              minFontSize={11.5}
              className={`font-sans font-black uppercase tracking-[-0.02em] text-[#111827] leading-[1.08] ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {cleanUniName}
            </SingleLineText>
          </div>
        </div>

        {/* Main Row: Vertical Academic Year + Portrait Flush to Horizontal Rule + Top-Aligned Stacked Bold Name */}
        <div
          className={`relative flex items-start flex-shrink-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Left/Right Vertical Academic Year Strip (Height-Matched to Portrait) */}
          <div className="w-[24px] h-[116px] flex items-center justify-center flex-shrink-0">
            <div
              className="font-sans font-extrabold text-[13px] tracking-[0.04em] text-[#111827] tabular-nums select-none leading-none whitespace-nowrap"
              style={{
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
              }}
            >
              {academicRange}
            </div>
          </div>

          {/* Crisp Black-Framed Portrait Attached Directly to Underside of Horizontal Rule */}
          <div className="w-[92px] h-[116px] -mt-[1.8px] bg-white border-[1.8px] border-[#111827] p-[3px] flex-shrink-0">
            <div className="w-full h-full overflow-hidden bg-neutral-100">
              <img
                src={photoSrc}
                alt={formattedName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>
          </div>

          {/* Top-Aligned Condensed Bold Student Name + Role/Program + Blended Native ID & VALID THRU */}
          <div
            className={`flex-1 min-w-0 h-[116px] pt-[5px] pb-[1px] flex flex-col justify-between ${
              isAvatarLeft ? 'pl-[11px] pr-[48px] text-left' : 'pr-[11px] pl-[48px] text-right'
            }`}
          >
            {/* Primary Stacked Name Block — Top Edge Lined Up Directly With Portrait */}
            <div className="min-w-0">
              <SingleLineText
                fontSize={18}
                minFontSize={11}
                className={`font-sans font-black uppercase tracking-[-0.02em] text-[#111827] leading-[1.08] ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {firstLine}
              </SingleLineText>
              {secondLine && (
                <SingleLineText
                  fontSize={18}
                  minFontSize={11}
                  className={`font-sans font-black uppercase tracking-[-0.02em] text-[#111827] leading-[1.08] -mt-[1px] ${
                    isAvatarLeft ? 'text-left' : 'text-right'
                  }`}
                >
                  {secondLine}
                </SingleLineText>
              )}

              {/* Role & Program Directly Below Name */}
              <SingleLineText
                fontSize={11}
                minFontSize={8.2}
                className={`font-sans font-bold uppercase tracking-[0.02em] text-[#1F2937] leading-snug mt-[4px] ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {roleLabel}
              </SingleLineText>
              <SingleLineText
                fontSize={9.6}
                minFontSize={7.4}
                className={`font-sans font-medium text-[#4B5563] leading-snug ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {courseLabel}
              </SingleLineText>
            </div>

            {/* Seamlessly Blended Minimalist Black-Ink ID & VALID THRU Lockup Aligned With Portrait Bottom */}
            <div className="min-w-0 flex flex-col gap-[1px]">
              <div
                className={`flex items-baseline gap-[4px] ${
                  isAvatarLeft ? 'justify-start flex-row' : 'justify-end flex-row-reverse'
                }`}
              >
                <span className="font-sans text-[7px] font-extrabold uppercase tracking-[0.08em] text-[#6B7280] leading-none flex-shrink-0">
                  ID
                </span>
                <span className="font-mono font-bold text-[9.5px] text-[#111827] tabular-nums leading-none truncate">
                  {displayId}
                </span>
              </div>
              <div
                className={`flex items-baseline gap-[4px] ${
                  isAvatarLeft ? 'justify-start flex-row' : 'justify-end flex-row-reverse'
                }`}
              >
                <span className="font-sans text-[7px] font-extrabold uppercase tracking-[0.08em] text-[#6B7280] leading-none flex-shrink-0">
                  VALID THRU
                </span>
                <span className="font-mono font-extrabold text-[9.8px] text-[#111827] tabular-nums leading-none">
                  {expiryFormatted}
                </span>
              </div>
            </div>
          </div>

          {/* Signature Corner Clean Crimson Varsity Shield */}
          <div
            className={`absolute bottom-[-2px] ${isAvatarLeft ? 'right-0' : 'left-0'} z-10 flex items-center justify-center pointer-events-none`}
          >
            {studentInfo.logo ? (
              <div className="w-[46px] h-[52px] bg-white border-[1.5px] border-[#111827]/20 rounded-b-xl p-1 flex items-center justify-center overflow-hidden">
                <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain" />
              </div>
            ) : (
              <Tem8VarsityShieldSvg initial={primaryInitial} className="w-[50px] h-[58px]" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
