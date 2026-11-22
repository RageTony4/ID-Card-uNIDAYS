import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface EastbridgeTemplateProps {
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

const getDynamicSignature = (fullName: string): string => {
  const cleaned = (fullName || 'Maya N. Okello').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return toTitleCase(parts[0]);
  return `${parts[0].charAt(0).toUpperCase()}. ${toTitleCase(parts[parts.length - 1])}`;
};

// Format student number with space separation if digits (e.g. "2026 0148")
const formatStudentNumber = (rawId: string): string => {
  if (!rawId) return '2026 0148';
  const trimmed = rawId.trim();
  if (trimmed.includes(' ')) return trimmed;
  if (/^\d{8}$/.test(trimmed)) {
    return `${trimmed.slice(0, 4)} ${trimmed.slice(4)}`;
  }
  return trimmed;
};

// Refined Vector SVG Crest for Eastbridge University (Shield, Laurel, Bridge Arch, Ribbon)
const EastbridgeCrestSvg = ({
  className = 'w-12 h-9',
  idPrefix = 'eb-crest'
}: {
  className?: string;
  idPrefix?: string;
}) => {
  const goldGradId = `${idPrefix}-gold`;
  const shieldGradId = `${idPrefix}-shield`;

  return (
    <svg className={className} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3DFA2" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E7B32" />
        </linearGradient>
        <linearGradient id={shieldGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A3140" />
          <stop offset="100%" stopColor="#141820" />
        </linearGradient>
      </defs>

      {/* Laurel Wreath Left */}
      <path d="M 38 72 C 26 62 24 40 32 24 C 36 28 34 38 40 44 C 34 50 36 62 42 70 Z" fill={`url(#${goldGradId})`} opacity="0.92" />
      <path d="M 28 48 C 22 40 24 28 32 20 C 32 26 30 36 34 42 Z" fill="#C5A059" />

      {/* Laurel Wreath Right */}
      <path d="M 102 72 C 114 62 116 40 108 24 C 104 28 106 38 100 44 C 106 50 104 62 98 70 Z" fill={`url(#${goldGradId})`} opacity="0.92" />
      <path d="M 112 48 C 118 40 116 28 108 20 C 108 26 110 36 106 42 Z" fill="#C5A059" />

      {/* Central Shield Outer */}
      <path d="M 44 18 L 96 18 C 96 18 98 56 70 78 C 42 56 44 18 44 18 Z" fill={`url(#${shieldGradId})`} stroke={`url(#${goldGradId})`} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Inner Shield Inset */}
      <path d="M 48.5 22.5 L 91.5 22.5 C 91.5 22.5 93 52.5 70 71.5 C 47 52.5 48.5 22.5 48.5 22.5 Z" fill="#202734" stroke="#E2C582" strokeWidth="0.9" opacity="0.9" />

      {/* Shield Emblems: Open Book at top */}
      <path d="M 57 33 C 63.5 31 68 32.5 70 35 C 72 32.5 76.5 31 83 33 L 83 45 C 76.5 43 72 44.5 70 46.5 C 68 44.5 63.5 43 57 45 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="0.8" />
      <line x1="70" y1="35" x2="70" y2="46.5" stroke="#475569" strokeWidth="1" />

      {/* Shield Emblems: Architectural Eastbridge Arch & Keystone Star */}
      <path d="M 53 58 Q 70 48.5 87 58 L 83 63.5 Q 70 55 57 63.5 Z" fill={`url(#${goldGradId})`} />
      <line x1="59" y1="59" x2="59" y2="63" stroke="#141820" strokeWidth="1.2" />
      <line x1="70" y1="55" x2="70" y2="60" stroke="#141820" strokeWidth="1.2" />
      <line x1="81" y1="59" x2="81" y2="63" stroke="#141820" strokeWidth="1.2" />
      <circle cx="70" cy="51.5" r="2" fill="#F8FAFC" />

      {/* Bottom Banner Ribbon */}
      <path d="M 28 80 L 46 74 L 94 74 L 112 80 L 102 88 L 92 84 L 48 84 L 38 88 Z" fill={`url(#${goldGradId})`} stroke="#F3DFA2" strokeWidth="0.8" />
      <text x="70" y="81.2" textAnchor="middle" fill="#0F172A" fontSize="5.4" fontWeight="900" fontFamily="serif" letterSpacing="0.08em">
        SCIENTIA COMMUNITAS
      </text>
    </svg>
  );
};

export const EastbridgeTemplate: React.FC<EastbridgeTemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'right',
  forwardedRef
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const university = formatCardSchoolTitle(studentInfo.universityName, 'EASTBRIDGE UNIVERSITY').toUpperCase();
  const rawName = (studentInfo.studentName || 'MAYA N. OKELLO').trim();
  const fullNameUpper = rawName.toUpperCase();
  const signatureName = getDynamicSignature(rawName);
  const rawId = studentInfo.studentId || '2026 0148';
  const formattedId = formatStudentNumber(rawId);
  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
  const validUntilFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const website = studentInfo.website || 'www.eastbridge.edu';
  const courseLabel = (studentInfo.course || '').trim();

  const rawStatusLower = (studentInfo.status || '').trim().toLowerCase();
  const roleLabel =
    rawStatusLower &&
    !rawStatusLower.includes('currently enrolled') &&
    !rawStatusLower.includes('active student') &&
    !rawStatusLower.includes('enrolled')
      ? studentInfo.status!.trim().toUpperCase()
      : 'STUDENT';

  // Split university into main name and secondary suffix without inventing 'UNIVERSITY'
  let mainUniTitle = 'EASTBRIDGE';
  let subUniTitle = '';
  if (university.includes('UNIVERSITY')) {
    mainUniTitle = university.replace('UNIVERSITY', '').trim() || 'EASTBRIDGE';
    subUniTitle = 'UNIVERSITY';
  } else if (university.includes('COLLEGE')) {
    mainUniTitle = university.replace('COLLEGE', '').trim() || 'EASTBRIDGE';
    subUniTitle = 'COLLEGE';
  } else if (university.includes(' ')) {
    const parts = university.split(' ');
    mainUniTitle = parts.slice(0, -1).join(' ');
    subUniTitle = parts[parts.length - 1];
  } else if (university.includes('-')) {
    const lastDash = university.lastIndexOf('-');
    mainUniTitle = university.slice(0, lastDash).trim() || university;
    subUniTitle = university.slice(lastDash + 1).trim();
  } else {
    mainUniTitle = university;
    subUniTitle = '';
  }

  // ===================== BACK SIDE =====================
  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-2xl bg-[#E7EAEF] overflow-hidden relative rounded-xl border border-slate-400/80 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      >
        {/* Subtle Watermark Guilloche */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.045]">
          <EastbridgeCrestSvg className="w-72 h-52" idPrefix="eb-back-wm" />
        </div>

        {/* Top Magnetic Stripe with Gold Metallic Hairline */}
        <div className="w-full h-[30px] bg-[#0F141C] border-b-[1.5px] border-[#C5A059]/75 relative flex-shrink-0 flex items-center justify-between px-4 z-10">
          <span className="font-sans text-[6px] font-bold uppercase tracking-[0.2em] text-[#E2C582]/90">
            Student Identification Card
          </span>
          <div className="h-1.5 w-14 bg-white/10 rounded-full" />
        </div>

        {/* Card Content */}
        <div className="flex-1 w-full px-4 py-2 flex flex-col justify-between relative z-10 text-left min-h-0">
          {/* Header Row: Crest/Logo + School Title + Synchronized Valid Thru */}
          <div>
            <div className="flex items-center justify-between border-b border-slate-300/90 pb-1 mb-1 gap-2">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <div className="w-6 h-6 rounded-md bg-white border border-[#C5A059]/80 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={studentInfo.logo} alt={university} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <EastbridgeCrestSvg className="w-8 h-6 flex-shrink-0" idPrefix="eb-back-crest" />
                )}
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={9} minFontSize={6.8} className="font-serif font-bold uppercase tracking-wider text-slate-900 leading-snug text-left">
                    {university}
                  </SingleLineText>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-[5.2px] font-bold uppercase tracking-[0.08em] text-[#8A6924]">VALID THRU</span>
                <span className="font-mono text-[8px] font-extrabold text-slate-900 tabular-nums">
                  {validUntilFormatted}
                </span>
              </div>
            </div>

            {/* Terms & Optional Course */}
            <p className="text-[6.3px] leading-[1.3] text-slate-700 font-medium">
              This card is the official property of <strong className="text-slate-900 font-bold">{university}</strong> and is non-transferable. Must be presented upon request.
            </p>
            {courseLabel && (
              <SingleLineText fontSize={6.2} minFontSize={5.4} className="font-semibold text-[#5C4618] mt-0.5 leading-snug text-left">
                {`Program: ${courseLabel}${studentInfo.academicYear ? ` • ${studentInfo.academicYear}` : ''}`}
              </SingleLineText>
            )}
          </div>

          {/* Return Address & Dynamic Cardholder Signature */}
          <div className="flex items-end justify-between gap-2.5 my-0.5">
            <div className="flex-1 bg-white/55 border border-slate-300/80 rounded-[3px] p-1.5 min-w-0">
              <p className="text-[5.6px] font-bold uppercase tracking-[0.12em] text-slate-600 leading-none mb-0.5">
                If found, please return to:
              </p>
              <SingleLineText fontSize={6.1} minFontSize={5.2} className="text-slate-700 leading-snug text-left">
                {studentInfo.address || 'Office of the University Registrar • 100 University Bridge Way'}
              </SingleLineText>
              <SingleLineText fontSize={5.8} minFontSize={5} className="text-slate-500 leading-snug text-left">
                {`Support: ${studentInfo.emergencyContact || studentInfo.phone || '+1 (555) 019-2831'}`}
              </SingleLineText>
            </div>

            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6 bg-white/80 border border-slate-300 rounded-[2px] flex items-center justify-center px-1.5">
                <SingleLineText fontSize={9.5} minFontSize={6.5} className="font-serif italic text-slate-800 leading-snug text-center">
                  {signatureName}
                </SingleLineText>
              </div>
              <span className="text-[5.2px] font-bold text-slate-500 uppercase tracking-[0.12em] mt-0.5">
                Cardholder Signature
              </span>
            </div>
          </div>

          {/* Scannable Code128 Barcode Strip */}
          <div className="w-full flex items-center justify-between gap-2 pt-1 border-t border-slate-300/90">
            <div className="bg-white/90 border border-slate-300/80 rounded-[2px] px-2 py-0.5 flex-shrink-0">
              <ScannableBarcode
                value={rawId.replace(/\s+/g, '')}
                className="h-4 w-36"
                fill="#111827"
                showValue={false}
              />
            </div>
            <div className="flex-1 min-w-0 text-right">
              <SingleLineText fontSize={7} minFontSize={5.6} className="font-mono font-bold text-slate-800 tabular-nums leading-snug text-right">
                {`ID: ${formattedId} • ${validUntilFormatted}`}
              </SingleLineText>
            </div>
          </div>
        </div>

        {/* Footer info line */}
        <div className="w-full bg-[#181B22] text-white px-4 py-1 flex items-center justify-between gap-3 text-[6.3px] tracking-wider font-medium z-10 border-t border-[#C5A059]/45 flex-shrink-0">
          <div className="flex-1 min-w-0">
            <SingleLineText fontSize={6.4} minFontSize={5.5} className="text-slate-300 uppercase tracking-wider leading-snug text-left">
              {university}
            </SingleLineText>
          </div>
          <span className="text-[#E2C582]/90 flex-shrink-0">{website}</span>
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-2xl bg-[#E6E9EE] overflow-hidden relative rounded-xl border border-slate-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      style={{
        boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.08)'
      }}
    >
      {/* Subtle Top Gloss / Specular Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/25 pointer-events-none z-30" />

      {/* ================= HEADER BAR (Crest + Cinzel Monumental Title) ================= */}
      <div
        className={`w-full px-3.5 py-2 flex items-center justify-between gap-2 relative z-20 border-b-[1.5px] border-[#C5A059]/75 flex-shrink-0 ${
          isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
        }`}
        style={{
          background: 'linear-gradient(180deg, #252933 0%, #171A21 100%)'
        }}
      >
        {/* Left/Right Institutional Crest or Uploaded Logo */}
        <div className="flex-shrink-0 flex items-center justify-center">
          {studentInfo.logo ? (
            <div className="w-8 h-8 rounded-md bg-white/95 border border-[#E2C582] p-[2px] flex items-center justify-center overflow-hidden shadow-xs">
              <img src={studentInfo.logo} alt={university} className="w-full h-full object-contain" />
            </div>
          ) : (
            <EastbridgeCrestSvg className="w-11 h-8 drop-shadow-sm" idPrefix="eb-front-crest" />
          )}
        </div>

        {/* Centered Monumental Wordmark */}
        <div className="flex flex-col items-center justify-center text-center leading-none flex-1 min-w-0">
          <div style={{ fontFamily: '"Cinzel", "Times New Roman", "Playfair Display", Georgia, serif' }} className="w-full min-w-0">
            <SingleLineText
              fontSize={mainUniTitle.length > 14 ? 14.5 : 17.5}
              minFontSize={9.5}
              className="font-serif font-extrabold tracking-[0.14em] text-white uppercase leading-tight drop-shadow-sm text-center"
            >
              {mainUniTitle}
            </SingleLineText>
          </div>
          {subUniTitle && (
            <div style={{ fontFamily: '"Cinzel", "Times New Roman", Georgia, serif' }} className="w-full min-w-0 mt-0.5">
              <SingleLineText
                fontSize={8.8}
                minFontSize={6.8}
                className="font-serif font-bold tracking-[0.3em] text-[#E2C582] uppercase leading-snug text-center"
              >
                {subUniTitle}
              </SingleLineText>
            </div>
          )}
        </div>

        {/* Balancing Spacer so Wordmark Stays Centered */}
        <div className="w-11 flex-shrink-0" aria-hidden="true" />
      </div>

      {/* ================= MAIN BODY ================= */}
      <div
        className={`flex-1 w-full flex ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'} items-center justify-between px-3.5 py-2 relative z-20 overflow-hidden gap-3 min-h-0`}
        style={{
          background: 'linear-gradient(180deg, #E8EBF0 0%, #DDE1E8 52%, #EDF0F5 100%)'
        }}
      >
        {/* Faint Brushed Background Seal Watermark */}
        <div className={`absolute ${isAvatarLeft ? 'left-20' : 'right-20'} top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.055]`}>
          <EastbridgeCrestSvg className="w-52 h-36" idPrefix="eb-front-wm" />
        </div>

        {/* Information Block */}
        <div className={`flex-1 flex flex-col justify-between h-full ${isAvatarLeft ? 'pl-1' : 'pr-1.5'} text-left z-10 min-w-0`}>
          {/* Top Tag & Role */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="font-sans font-bold text-[6.8px] tracking-[0.2em] text-[#475569] uppercase leading-none">
              STUDENT IDENTIFICATION
            </span>
            <span className="font-sans font-extrabold text-[6.2px] tracking-[0.12em] text-[#8A6924] uppercase leading-none flex-shrink-0">
              {roleLabel}
            </span>
          </div>

          {/* Student Full Name & Course */}
          <div className="my-auto py-0.5 min-w-0">
            <SingleLineText
              fontSize={16}
              minFontSize={10.5}
              className="font-sans font-black uppercase text-[#0F172A] tracking-tight leading-snug text-left"
            >
              {fullNameUpper}
            </SingleLineText>
            {courseLabel && (
              <SingleLineText
                fontSize={8.8}
                minFontSize={7}
                className="font-sans font-semibold text-[#334155] tracking-normal leading-snug mt-0.5 text-left"
              >
                {courseLabel}
              </SingleLineText>
            )}
          </div>

          {/* Hairline-Separated Student Number & Valid Thru Strip */}
          <div className="pt-1.5 border-t border-slate-400/45 flex items-end justify-between gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <span className="font-sans font-bold text-[5.8px] tracking-[0.14em] text-[#64748B] uppercase block leading-none mb-0.5">
                STUDENT NUMBER
              </span>
              <SingleLineText
                fontSize={11.5}
                minFontSize={8.5}
                className="font-mono font-extrabold tracking-wider text-[#0F172A] tabular-nums leading-snug text-left"
              >
                {formattedId}
              </SingleLineText>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0 pb-[1px]">
              <div className="flex flex-col text-[5.2px] font-sans font-bold text-[#8A6924] leading-[1.05] text-right uppercase tracking-[0.06em]">
                <span>VALID</span>
                <span>THRU</span>
              </div>
              <span className="font-mono font-extrabold text-[11px] text-[#0F172A] tabular-nums leading-none">
                {validUntilFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Double-Framed Student Photo */}
        <div className="w-[86px] h-[108px] rounded-[4px] p-[2px] bg-white border border-[#C5A059]/75 shadow-md relative overflow-hidden flex-shrink-0 z-10">
          <div className="w-full h-full rounded-[2px] overflow-hidden bg-slate-200">
            <img
              src={studentInfo.photo || '/assets/avatars/female_1.webp'}
              alt={fullNameUpper}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
            />
          </div>
        </div>
      </div>

      {/* ================= FOOTER BAR ================= */}
      <div
        className="w-full px-3.5 py-1.5 flex items-center justify-between relative z-20 flex-shrink-0 border-t border-[#2D333F]"
        style={{
          background: 'linear-gradient(180deg, #1C1F26 0%, #14161C 100%)'
        }}
      >
        {/* Left: STUDENT ID Label */}
        <div className="flex items-center gap-2">
          <span className="font-sans font-black text-[8px] tracking-[0.22em] text-white uppercase leading-none">
            STUDENT ID
          </span>
          {studentInfo.academicYear && (
            <span className="font-mono font-semibold text-[7px] text-[#E2C582]/90 tabular-nums leading-none">
              {studentInfo.academicYear}
            </span>
          )}
        </div>

        {/* Right: Golden Metallic Accent Rule & Security Dots */}
        <div className="flex items-center gap-2">
          <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-[#E2C582] to-[#B38F4D] rounded-full opacity-90 shadow-[0_0_4px_rgba(226,197,130,0.4)]" />
          <div className="flex gap-0.5 opacity-70">
            <span className="w-1 h-1 rounded-full bg-[#E2C582]" />
            <span className="w-1 h-1 rounded-full bg-[#E2C582]" />
            <span className="w-1 h-1 rounded-full bg-[#E2C582]" />
          </div>
        </div>
      </div>
    </div>
  );
};
