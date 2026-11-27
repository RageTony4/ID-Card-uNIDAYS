import React from 'react';
import { StudentInfo, IdCardTemplate } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { UniversityCrest } from '../UniversityCrest';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface MSeriesTemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  template: Extract<IdCardTemplate, 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7'>;
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const toTitleCase = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

// M1 Architectural Belltower / Cupola Photograph (Bates College Hathorn Hall Cupola style)
const M1BelltowerStripSvg: React.FC = () => (
  <img
    src="/src/assets/images/m1_bates_cupola_tower_1794868857452.jpg"
    onError={(e) => {
      (e.target as HTMLImageElement).src = '/assets/images/m1_bates_cupola_tower_1794868857452.jpg';
    }}
    alt="Campus Belltower Cupola"
    className="w-full h-full object-cover object-center block"
    referrerPolicy="no-referrer"
  />
);

// Dynamic School Crest Helper
const DynamicCrestOrLogo: React.FC<{
  studentInfo: StudentInfo;
  className?: string;
  monochrome?: boolean;
}> = ({ studentInfo, className = 'w-8 h-8', monochrome = false }) => {
  if (studentInfo.logo) {
    return (
      <img
        src={studentInfo.logo}
        alt="School Crest"
        className={`${className} object-contain`}
        referrerPolicy="no-referrer"
      />
    );
  }
  return <UniversityCrest className={className} monochrome={monochrome} />;
};

export const MSeriesTemplates: React.FC<MSeriesTemplateProps> = ({
  studentInfo,
  side,
  template,
  avatarSide = 'right',
  forwardedRef
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const fullName = (studentInfo.studentName || 'ALEXANDER JOHNSON').trim();
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0] || 'Alexander';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : 'Johnson';
  const displayId = (studentInfo.studentId || '910251654').trim();
  const barcodeValue = displayId.replace(/[^A-Za-z0-9-]/g, '') || '910251654';
  const photoUrl = studentInfo.photo || '/assets/avatars/male_1.webp';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'Bates College');

  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 5);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const issuedYear = exp.year - 2;
  const issuedFormatted = studentInfo.issueDate && /\d/.test(studentInfo.issueDate)
    ? studentInfo.issueDate
    : `09/01/${issuedYear}`;

  // Cohesive Back Side for M1 - M7
  if (side === 'back') {
    if (template === 'm2') {
      const m2RawYear = (studentInfo.academicYear || `${exp.year - 1}/${exp.year}`).trim();
      const m2YearMatches = m2RawYear.match(/\d{4}/g);
      const m2FullYear =
        m2YearMatches && m2YearMatches.length >= 2
          ? `${m2YearMatches[0]} / ${m2YearMatches[1]}`
          : `${exp.year - 1} / ${exp.year}`;

      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0A0A0A]"
        >
          {/* Top Signature Lime-Green Stripe with Crisp Sky-Blue Accent Trim */}
          <div className="w-full h-[30px] bg-[#7AD655] border-b-[2.5px] border-[#3B82F6] relative flex-shrink-0 flex items-center justify-between px-3.5 mt-2">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <SingleLineText
                fontSize={10.5}
                minFontSize={7.8}
                className="font-sans font-extrabold lowercase tracking-tight text-[#0A0A0A] leading-snug text-left"
              >
                {cleanUniName.toLowerCase()}
              </SingleLineText>
            </div>
            <span className="text-[7.5px] font-mono font-extrabold text-[#0A0A0A]/90 flex-shrink-0 tabular-nums">
              {m2FullYear}
            </span>
          </div>

          {/* Body Content */}
          <div className="px-3.5 py-2 flex-1 min-h-0 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center justify-between border-b border-neutral-200 pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <DynamicCrestOrLogo studentInfo={studentInfo} className="w-5 h-5 flex-shrink-0" />
                  <SingleLineText fontSize={10} minFontSize={7.5} className="font-sans font-extrabold uppercase tracking-wide text-[#1E5E24] leading-snug text-left">
                    {cleanUniName}
                  </SingleLineText>
                </div>
                <div className="flex items-baseline gap-1 flex-shrink-0">
                  <span className="font-sans text-[5.8px] font-extrabold uppercase tracking-[0.1em] text-[#2E7D32]">
                    VALID THRU
                  </span>
                  <span className="font-mono text-[9px] font-black text-[#0A0A0A] tabular-nums">
                    {expiryFormatted}
                  </span>
                </div>
              </div>

              <p className="text-[7px] text-neutral-700 leading-[1.32]">
                This card remains the property of <span className="font-bold text-[#0A0A0A]">{cleanUniName}</span> and is non-transferable. It must be worn visibly on campus and presented to authorised staff upon request.
              </p>
              {studentInfo.course && (
                <SingleLineText fontSize={6.8} minFontSize={5.8} className="font-semibold text-[#1E5E24] mt-0.5 leading-snug text-left">
                  {`Programme: ${studentInfo.course}`}
                </SingleLineText>
              )}
            </div>

            <div className="flex items-end justify-between gap-2.5 my-1">
              <div className="flex-1 bg-[#F3FAF0] border border-[#7AD655]/50 rounded-[3px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.11em] text-[#1E5E24] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.6} minFontSize={5.6} className="text-neutral-800 font-medium leading-snug text-left">
                  {studentInfo.address || 'Student Services Reception, Main Campus'}
                </SingleLineText>
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="text-neutral-600 leading-snug text-left">
                  {`${studentInfo.phone || '+44 (0) 1392 400500'}${studentInfo.website ? ` • ${studentInfo.website}` : ''}`}
                </SingleLineText>
              </div>

              <div className="w-[92px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[26px] bg-white border border-neutral-300 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif italic text-neutral-800 leading-snug text-center">
                    {toTitleCase(fullName)}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] font-bold uppercase tracking-[0.12em] text-neutral-500 mt-0.5 leading-none">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom Scannable Barcode Strip */}
            <div className="pt-1 border-t border-neutral-200 flex items-center justify-between gap-2">
              <div className="w-[148px] h-[20px] overflow-hidden flex-shrink-0">
                <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#09090B" showValue={false} />
              </div>
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={8.2} minFontSize={6.5} className="font-mono font-extrabold text-[#0A0A0A] tabular-nums leading-snug text-right">
                  {`ID: ${displayId}`}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const backTheme = {
      m1: { bar: 'bg-[#9E1B32]', text: 'text-[#9E1B32]', border: 'border-[#9E1B32]/30' },
      m2: { bar: 'bg-[#56B847]', text: 'text-[#2E7D32]', border: 'border-[#56B847]/40' },
      m3: { bar: 'bg-[#1C2024]', text: 'text-[#1C2024]', border: 'border-[#B91C1C]/30' },
      m4: { bar: 'bg-[#0072B5]', text: 'text-[#1B5E3A]', border: 'border-[#0072B5]/30' },
      m5: { bar: 'bg-[#002D62]', text: 'text-[#002D62]', border: 'border-[#D9531E]/40' },
      m6: { bar: 'bg-[#1E293B]', text: 'text-[#1E293B]', border: 'border-[#D4AF37]/40' },
      m7: { bar: 'bg-[#7E3538]', text: 'text-[#7E3538]', border: 'border-[#7E3538]/30' }
    }[template];

    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      >
        {/* Top Magnetic Stripe */}
        <div className={`w-full h-8 ${backTheme.bar} relative flex-shrink-0 flex items-center justify-between px-4 mt-2.5`}>
          <span className="text-[7.5px] font-bold uppercase tracking-[0.16em] text-white/90 truncate max-w-[210px]">
            {cleanUniName}
          </span>
          <span className="text-[7px] font-mono font-bold text-white/80">
            {studentInfo.academicYear || `${exp.year - 1}-${exp.year}`}
          </span>
        </div>

        {/* Terms & Return Address */}
        <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-1 gap-2">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <DynamicCrestOrLogo studentInfo={studentInfo} className="w-5 h-5 flex-shrink-0" />
              <SingleLineText fontSize={9.5} className={`font-bold uppercase tracking-wide ${backTheme.text} text-left`}>
                {cleanUniName}
              </SingleLineText>
            </div>
            <span className="text-[7.5px] font-mono font-bold text-neutral-700 flex-shrink-0">
              EXP: {expiryFormatted}
            </span>
          </div>

          <p className="text-[6.6px] text-neutral-600 leading-[1.35] my-1">
            This identification card is the official property of <span className="font-bold text-neutral-900">{cleanUniName}</span>. It is non-transferable and must be presented upon request by authorized school officials.
          </p>

          <div className="flex items-end justify-between gap-3">
            <div className={`flex-1 bg-neutral-100 border ${backTheme.border} rounded p-1.5 min-w-0`}>
              <p className="text-[5.8px] font-bold uppercase tracking-wider text-neutral-700">
                If found, please return to:
              </p>
              <SingleLineText fontSize={6.2} className="text-neutral-700 font-medium text-left">
                {studentInfo.address || 'Office of the Registrar & Student Services'}
              </SingleLineText>
              <SingleLineText fontSize={6} className="text-neutral-500 text-left">
                {`${studentInfo.location || 'Main Campus'} • ${studentInfo.phone || '+1 (800) 555-0192'}`}
              </SingleLineText>
            </div>

            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6 bg-white border border-neutral-300 rounded-[2px] flex items-center justify-center px-1">
                <SingleLineText fontSize={7.5} className="font-serif italic text-neutral-800 text-center">
                  {fullName}
                </SingleLineText>
              </div>
              <span className="text-[5px] font-bold uppercase tracking-widest text-neutral-500 mt-0.5">
                Cardholder Signature
              </span>
            </div>
          </div>

          {/* Bottom Scannable Barcode */}
          <div className="pt-1 border-t border-neutral-200 flex items-center justify-between gap-2">
            <div className="w-36 h-4 overflow-hidden">
              <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#111827" showValue={false} />
            </div>
            <span className="font-mono font-bold text-[7.5px] text-neutral-700 tracking-wider">
              {displayId}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M1: Bates College Style (Vertical Belltower Strip + Crimson Serif Header)
  // ============================================================================
  if (template === 'm1') {
    const shortSchoolTitle = cleanUniName;

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#FAF9F5] overflow-hidden relative rounded-xl border border-neutral-300 flex flex-row font-sans select-none animate-in fade-in duration-300 text-neutral-900"
      >
        {/* Left Vertical Campus Belltower / Cupola Strip (~27% width) */}
        <div className="w-[27%] h-full relative overflow-hidden flex-shrink-0 border-r border-neutral-200">
          <M1BelltowerStripSvg />
        </div>

        {/* Right Main Off-White Content Area (~73% width) */}
        <div className="flex-1 h-full px-3.5 pt-2.5 pb-2 flex flex-col justify-between min-w-0 bg-[#FAF9F5]">
          {/* Top Crimson Serif School Header */}
          <div className="flex items-center justify-between gap-2">
            <SingleLineText
              fontSize={shortSchoolTitle.length > 18 ? 19 : 24}
              minFontSize={12}
              className="font-serif font-normal text-[#A6192E] tracking-tight leading-none text-left"
            >
              {shortSchoolTitle}
            </SingleLineText>
            <DynamicCrestOrLogo studentInfo={studentInfo} className="w-6 h-6 opacity-85 flex-shrink-0" />
          </div>

          {/* Middle Section: Student Details & Portrait (Flippable via avatarSide) */}
          <div
            className={`flex items-center justify-between gap-3 my-auto py-1 ${
              isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Stacked Student Name, Role, ID & Valid Thru */}
            <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
              <SingleLineText
                fontSize={12.5}
                minFontSize={9}
                className="font-sans font-extrabold text-neutral-950 leading-tight text-left"
              >
                {toTitleCase(firstName)}
              </SingleLineText>
              <SingleLineText
                fontSize={12.5}
                minFontSize={9}
                className="font-sans font-extrabold text-neutral-950 leading-tight text-left"
              >
                {toTitleCase(lastName)}
              </SingleLineText>

              <span className="font-sans font-bold text-[10px] text-neutral-800 leading-tight mt-1.5 block">
                Student
              </span>

              <SingleLineText
                fontSize={9.5}
                minFontSize={7.5}
                className="font-mono font-semibold text-neutral-800 tracking-tight leading-tight mt-1.5 text-left"
              >
                {displayId}
              </SingleLineText>

              <div className="mt-1.5 flex items-baseline gap-1 text-[8px] leading-tight">
                <span className="font-sans font-bold text-[#A6192E] uppercase tracking-wider">
                  Valid Thru:
                </span>
                <span className="font-mono font-bold text-neutral-900 tabular-nums">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            {/* Rectangular Student Portrait */}
            <div className="w-[74px] h-[90px] bg-[#E5E5E0] border border-neutral-300 overflow-hidden shadow-2xs flex-shrink-0">
              <img
                src={photoUrl}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                }}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bottom Wide Scannable 1D Barcode + Centered Number */}
          <div className="w-full pt-1 flex flex-col items-center">
            <div className="w-[92%] h-[22px] overflow-hidden">
              <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#111111" showValue={false} />
            </div>
            <span className="font-mono text-[7px] font-semibold text-neutral-700 tracking-widest leading-none mt-0.5">
              {displayId}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M2: Exeter College Style (Lime Green Top 72% + White Barcode & Valid Thru Bottom 28%)
  // ============================================================================
  if (template === 'm2') {
    const rawYear = (studentInfo.academicYear || `${exp.year - 1}/${exp.year}`).trim();
    const yearMatches = rawYear.match(/\d{4}/g);
    const fullAcYear =
      yearMatches && yearMatches.length >= 2
        ? `${yearMatches[0]} / ${yearMatches[1]}`
        : `${exp.year - 1} / ${exp.year}`;

    const roleLabel =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.toUpperCase()
        : 'STUDENT';

    const lowerSchoolName = cleanUniName.toLowerCase();

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 !flex-col justify-between font-sans select-none animate-in fade-in duration-300 text-[#0A0A0A]"
      >
        {/* Top ~72% Vibrant Lime-Apple Green Zone */}
        <div className="w-full h-[146px] bg-[#7AD655] px-3 pt-2.5 pb-2 relative flex flex-col justify-between overflow-hidden flex-shrink-0">
          <div
            className={`w-full h-full flex items-stretch justify-between gap-2.5 min-h-0 ${
              isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Left Identity Details + Lowercase Geometric Wordmark & Sky-Blue Sail Swoosh */}
            <div className="flex-1 h-full flex flex-col justify-between min-w-0 text-left relative">
              {/* Top Academic Year & Student Identity Stack */}
              <div className="space-y-[2px] min-w-0 relative z-10">
                <SingleLineText
                  fontSize={14.5}
                  minFontSize={10.5}
                  className="font-sans font-extrabold text-[#0A0A0A] tracking-[-0.015em] leading-tight text-left"
                >
                  {`${fullAcYear} Student Card`}
                </SingleLineText>

                <SingleLineText
                  fontSize={14}
                  minFontSize={9.5}
                  className="font-sans font-black text-[#0A0A0A] uppercase tracking-[0.01em] leading-snug text-left pt-[1px]"
                >
                  {fullName.toUpperCase()}
                </SingleLineText>

                <SingleLineText
                  fontSize={11.5}
                  minFontSize={8.8}
                  className="font-mono font-extrabold text-[#0A0A0A] leading-tight text-left tabular-nums"
                >
                  {displayId}
                </SingleLineText>

                {studentInfo.course && (
                  <SingleLineText
                    fontSize={9.8}
                    minFontSize={7.6}
                    className="font-sans font-semibold text-[#0F172A]/90 leading-snug text-left"
                  >
                    {studentInfo.course}
                  </SingleLineText>
                )}
              </div>

              {/* Iconic Lowercase Geometric Wordmark + Dynamic Sky-Blue Sail / Boomerang Swoosh */}
              <div className="relative pt-1 pb-0.5 flex items-end gap-1.5 min-w-0">
                {/* Signature Sweeping Sky-Blue Wing/Sail Motif Rising to Upper-Right */}
                <svg
                  className="absolute right-0 bottom-0 w-[96px] h-[56px] pointer-events-none z-0"
                  viewBox="0 0 110 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 34 C 44 28, 76 18, 106 3 C 96 24, 83 45, 65 62 C 74 44, 82 28, 86 16 C 63 26, 36 33, 6 34 Z"
                    fill="#3B82F6"
                  />
                </svg>

                {studentInfo.logo && (
                  <img
                    src={studentInfo.logo}
                    alt={cleanUniName}
                    className="w-6 h-6 object-contain flex-shrink-0 relative z-10 mb-0.5"
                    referrerPolicy="no-referrer"
                  />
                )}

                <div className="flex-1 min-w-0 relative z-10 pr-5">
                  <SingleLineText
                    fontSize={lowerSchoolName.length > 18 ? 16 : 20.5}
                    minFontSize={11}
                    className="font-sans font-medium tracking-[-0.03em] text-[#0A0A0A] leading-snug text-left"
                  >
                    {lowerSchoolName}
                  </SingleLineText>
                </div>
              </div>
            </div>

            {/* Right Clean Generous Portrait + Anchored Role Caption */}
            <div className="w-[92px] flex flex-col items-center justify-between flex-shrink-0">
              <div className="w-[92px] h-[112px] bg-[#E2E8F0] border border-black/15 shadow-xs overflow-hidden flex-shrink-0">
                <img
                  src={photoUrl}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                  }}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full mt-1">
                <SingleLineText
                  fontSize={9.2}
                  minFontSize={7.5}
                  className="font-sans font-extrabold text-[#0A0A0A]/85 uppercase tracking-[0.14em] leading-none text-center"
                >
                  {roleLabel}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom ~28% Crisp Pure White Barcode & Seamlessly Blended Valid Thru Zone */}
        <div
          className={`w-full flex-1 bg-white px-3 py-2 flex items-center justify-between gap-2.5 border-t border-black/10 ${
            isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          <div className="flex-1 max-w-[202px] h-[36px] overflow-hidden flex items-center">
            <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#09090B" showValue={false} />
          </div>
          <div
            className={`flex flex-col justify-center flex-shrink-0 ${
              isAvatarLeft
                ? 'items-start border-r border-neutral-200 pr-2.5'
                : 'items-end border-l border-neutral-200 pl-2.5'
            }`}
          >
            <span className="font-sans font-extrabold text-[6.8px] text-[#2E7D32] uppercase tracking-[0.12em] leading-none">
              VALID THRU
            </span>
            <span className="font-mono font-black text-[11.5px] text-[#0A0A0A] tracking-tight leading-none tabular-nums mt-1">
              {expiryFormatted}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M3: University of Cottonfest Style (Off-White + Full-Width Serif Header + Varsity Crest)
  // ============================================================================
  if (template === 'm3') {
    const initials = cleanUniName
      .split(/\s+/)
      .filter((w) => !/^(of|the|and|at|in)$/i.test(w))
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'UC';

    // Note: M3's reference image has the photo on the left by default; toggling avatarSide flips it
    const m3PhotoOnRight = avatarSide === 'left';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F4F5F0] overflow-hidden relative rounded-xl border border-neutral-300 flex flex-col justify-between p-3 font-sans select-none animate-in fade-in duration-300 text-neutral-900"
      >
        {/* Subtle Architectural Cupola & Clouds Watermark */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.14] z-0"
          viewBox="0 0 340 214"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="215" cy="52" rx="48" ry="14" fill="#94A3B8" />
          <ellipse cx="145" cy="68" rx="38" ry="11" fill="#CBD5E1" />
          <path d="M175 74 L190 48 L205 74 Z" fill="#64748B" />
          <rect x="177" y="74" width="26" height="44" fill="#94A3B8" />
          <rect x="145" y="118" width="90" height="55" fill="#CBD5E1" />
        </svg>

        {/* Top Full-Width Tracked Serif University Header */}
        <div className="w-full border-b border-neutral-300/80 pb-1 relative z-10 flex-shrink-0">
          <SingleLineText
            fontSize={cleanUniName.length > 24 ? 13.5 : 16.5}
            minFontSize={10}
            className="font-serif font-extrabold text-[#181C20] uppercase tracking-[0.06em] leading-none text-center"
          >
            {cleanUniName.toUpperCase()}
          </SingleLineText>
        </div>

        {/* Main Body Row */}
        <div
          className={`flex-1 flex items-stretch justify-between gap-3 pt-2 relative z-10 min-h-0 ${
            m3PhotoOnRight ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {/* Portrait + Compact Barcode Column */}
          <div className="w-[88px] flex flex-col items-center justify-between flex-shrink-0">
            <div className="w-[86px] h-[98px] bg-white border border-neutral-400 shadow-2xs overflow-hidden flex-shrink-0">
              <img
                src={photoUrl}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                }}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="w-full pt-1 flex flex-col items-center">
              <div className="w-full h-[18px] bg-white/80 px-1 overflow-hidden flex items-center">
                <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#111111" showValue={false} />
              </div>
              <span className="font-mono font-bold text-[6px] text-neutral-800 tracking-wider uppercase leading-none mt-0.5 truncate max-w-full">
                {`FHC ${lastName.toUpperCase()} ${displayId.slice(-2)}`}
              </span>
            </div>
          </div>

          {/* Student Credentials + Bottom-Right Varsity & Crest Lockup */}
          <div className="flex-1 flex flex-col justify-between min-w-0 text-left py-0.5">
            <div>
              <SingleLineText
                fontSize={16}
                minFontSize={11}
                className="font-sans font-black text-neutral-950 tracking-tight leading-tight text-left"
              >
                {toTitleCase(fullName)}
              </SingleLineText>
              <SingleLineText
                fontSize={11}
                minFontSize={8.5}
                className="font-sans font-semibold text-neutral-800 leading-tight mt-0.5 text-left"
              >
                {studentInfo.course || 'Fine Arts'}
              </SingleLineText>

              <div className="mt-2.5 flex items-center gap-2.5 text-[8.2px] font-sans font-bold text-neutral-900 whitespace-nowrap">
                <span>
                  Issued: <strong className="font-extrabold">{issuedFormatted}</strong>
                </span>
                <span>
                  Expires: <strong className="font-extrabold">{expiryFormatted}</strong>
                </span>
              </div>

              <div className="mt-1.5 text-[9.5px] font-sans font-bold text-neutral-900">
                Student ID: <span className="font-mono font-extrabold">{displayId}</span>
              </div>
            </div>

            {/* Bottom-Right Varsity Monogram + Dynamic School Crest */}
            <div className="flex items-end justify-end gap-2 pt-1">
              <DynamicCrestOrLogo studentInfo={studentInfo} className="w-7 h-7 opacity-90" />
              <div className="px-2 py-0.5 rounded bg-[#B91C1C] border border-[#F59E0B] shadow-2xs flex flex-col items-center">
                <span className="font-serif font-black text-[12px] text-[#FDE047] tracking-wider leading-none drop-shadow-xs">
                  {initials}
                </span>
                <span className="font-sans font-extrabold text-[4.5px] text-white uppercase tracking-widest leading-none mt-0.5">
                  UNIVERSITY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M4: Hazen Style (Diagonal Blue/Green Stripes + Circular Crest + Valid Thru + Bottom Barcode)
  // ============================================================================
  if (template === 'm4') {
    const acYear = studentInfo.academicYear || `${exp.year - 1}-${exp.year}`;
    const formattedLastFirst = `${toTitleCase(lastName)}, ${toTitleCase(firstName)}`;

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 !flex-col justify-between p-3 font-sans select-none animate-in fade-in duration-300 text-neutral-950"
      >
        {/* Top-Left Diagonal Blue & Forest-Green Corner Graphic */}
        <svg
          className={`absolute top-0 ${isAvatarLeft ? 'right-0 scale-x-[-1]' : 'left-0'} w-[210px] h-[112px] pointer-events-none z-0`}
          viewBox="0 0 210 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top-left green triangle */}
          <polygon points="0,0 56,0 0,44" fill="#1B5E3A" />
          {/* First diagonal blue band */}
          <polygon points="68,0 104,0 0,82 0,53" fill="#0072B5" />
          {/* Second diagonal blue band */}
          <polygon points="116,0 156,0 0,112 0,90" fill="#0072B5" />
        </svg>

        {/* Top & Middle Section (Flippable via avatarSide) */}
        <div
          className={`flex-1 flex items-start justify-between gap-2.5 relative z-10 min-h-0 ${
            isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {/* Left Column: Badges, Rotated Year, School Title & Geometric Wedge */}
          <div className="flex-1 h-full flex flex-col justify-between min-w-0">
            {/* Top Row: ID circle + School Crest Circle + Diagonal Academic Year */}
            <div className="flex items-center gap-2.5 pt-0.5 pl-0.5">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#1B5E3A] flex flex-col items-center justify-center shadow-2xs flex-shrink-0">
                <span className="font-sans font-black text-[7px] text-neutral-950 leading-none">ID</span>
                <span className="font-sans font-black text-[6px] text-[#1B5E3A] leading-none mt-0.5">CARD</span>
              </div>

              <div className="w-9 h-9 rounded-full bg-[#FACC15] border-2 border-[#0072B5] flex items-center justify-center p-1 shadow-xs flex-shrink-0">
                <DynamicCrestOrLogo studentInfo={studentInfo} className="w-full h-full" />
              </div>

              <span
                className="font-sans font-black text-[8.5px] text-white bg-[#0072B5] px-1.5 py-0.5 rounded-[2px] shadow-2xs tracking-wider whitespace-nowrap"
                style={{ transform: 'rotate(-24deg)' }}
              >
                {acYear}
              </span>
            </div>

            {/* Middle Row: Bold Forest-Green School Name + Course + Geometric Arrow Wedge */}
            <div className="flex items-center justify-between gap-1.5 my-auto pt-1.5 min-w-0">
              <div className="flex-1 min-w-0 text-left">
                <SingleLineText
                  fontSize={cleanUniName.length > 20 ? 13 : 15.5}
                  minFontSize={9}
                  className="font-sans font-black text-[#1B5E3A] uppercase tracking-tight leading-snug text-left"
                >
                  {cleanUniName.toUpperCase()}
                </SingleLineText>
                <SingleLineText
                  fontSize={8.5}
                  minFontSize={7}
                  className="font-sans font-extrabold text-[#0072B5] uppercase tracking-wider leading-snug mt-0.5 text-left"
                >
                  {studentInfo.course || 'STUDENT IDENTIFICATION'}
                </SingleLineText>
              </div>

              {/* Blue & Green Geometric Wedge */}
              <svg className="w-8 h-7 flex-shrink-0" viewBox="0 0 40 36" fill="none">
                <polygon points="0,18 26,4 26,32" fill="#0072B5" />
                <polygon points="16,18 38,6 38,30" fill="#1B5E3A" />
              </svg>
            </div>
          </div>

          {/* Right Column: Clean Double-Bordered Student Portrait + Valid Thru Badge */}
          <div className="w-[84px] flex flex-col items-center flex-shrink-0">
            <div className="w-[82px] h-[96px] bg-white p-[2px] border border-neutral-400 shadow-xs overflow-hidden rounded-[2px]">
              <img
                src={photoUrl}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                }}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-full mt-1 flex items-center justify-center gap-1 text-[7px] leading-none whitespace-nowrap">
              <span className="font-sans font-black text-[#1B5E3A] uppercase tracking-wider">EXP</span>
              <span className="font-mono font-extrabold text-neutral-950 tabular-nums">{expiryFormatted}</span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Centered Barcode + Last, First | ID | Valid Thru */}
        <div className="w-full pt-1 relative z-10 flex flex-col items-center flex-shrink-0 border-t border-neutral-200/80">
          <div className="w-[82%] h-[18px] overflow-hidden">
            <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#000000" showValue={false} />
          </div>
          <div className="w-full flex items-baseline justify-between gap-2 pt-1 min-w-0">
            <SingleLineText
              fontSize={12.5}
              minFontSize={9}
              className="font-sans font-extrabold text-neutral-950 leading-snug text-left flex-1"
            >
              {formattedLastFirst}
            </SingleLineText>
            <span className="font-mono font-bold text-[9.5px] text-neutral-900 tracking-tight flex-shrink-0 tabular-nums">
              {displayId}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M5: Morgan State BEARcard Style (Navy Header + Gold Middle Band + Orange Photo Column)
  // ============================================================================
  if (template === 'm5') {
    const firstWord = (cleanUniName.split(/\s+/)[0] || 'BEAR').toUpperCase();
    const cardBrandTitle = firstWord.length <= 6 ? firstWord : 'BEAR';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#002D62] overflow-hidden relative rounded-xl border border-neutral-400 !flex-col justify-between font-sans select-none animate-in fade-in duration-300 text-white"
      >
        {/* Top + Middle Section (~74% height) */}
        <div
          className={`w-full h-[74%] flex items-stretch min-h-0 overflow-hidden ${
            isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {/* Left 64%: Top Navy School Header + Middle Golden-Amber Student Band */}
          <div className="w-[64%] h-full flex flex-col justify-between min-w-0 overflow-hidden">
            {/* Top Deep Navy Header */}
            <div className="h-[52%] w-full bg-[#002D62] px-2.5 pt-1.5 pb-1 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="w-full flex items-center justify-center gap-1.5 min-w-0">
                <DynamicCrestOrLogo studentInfo={studentInfo} className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 min-w-0 overflow-hidden">
                  <SingleLineText
                    fontSize={cleanUniName.length > 20 ? 11 : 13.5}
                    minFontSize={7}
                    className="font-serif font-bold text-white uppercase tracking-wide leading-tight text-center"
                  >
                    {cleanUniName.toUpperCase()}
                  </SingleLineText>
                </div>
              </div>
              <div className="w-[88%] h-[1.5px] bg-[#D9531E] mt-1 flex-shrink-0" />
              <span className="font-serif font-semibold text-[7px] text-white/90 uppercase tracking-[0.2em] mt-0.5 leading-none truncate max-w-full">
                OFFICIAL UNIVERSITY CARD
              </span>
            </div>

            {/* Middle Golden-Amber Student Info Band */}
            <div className="h-[48%] w-full bg-[#EAA000] px-3 py-1.5 flex flex-col justify-center text-left text-neutral-950 border-t border-black/10 min-w-0 overflow-hidden">
              <SingleLineText
                fontSize={12.5}
                minFontSize={8.5}
                className="font-sans font-black text-neutral-950 uppercase tracking-tight leading-tight text-left"
              >
                {fullName.toUpperCase()}
              </SingleLineText>
              <SingleLineText
                fontSize={10.5}
                minFontSize={8}
                className="font-mono font-extrabold text-neutral-950 tracking-wide leading-tight mt-0.5 text-left"
              >
                {displayId}
              </SingleLineText>
              <div className="w-full flex items-baseline justify-between gap-2 mt-1 min-w-0">
                <span className="font-sans font-black text-[9.5px] text-neutral-950 uppercase tracking-wider leading-none flex-shrink-0">
                  STUDENT
                </span>
                <span className="font-sans font-extrabold text-[8px] text-neutral-950 uppercase tracking-tight leading-none tabular-nums whitespace-nowrap">
                  VALID THRU: <span className="font-mono font-black">{expiryFormatted}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right 36%: Burnt Orange Portrait Column + Outer Deep Navy Accent Strip */}
          <div
            className={`w-[36%] h-full flex items-stretch flex-shrink-0 relative z-10 ${
              isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div className="flex-1 min-w-0 bg-[#D9531E] p-2 flex items-center justify-center overflow-hidden">
              <div className="w-[76px] h-[84px] bg-white border-2 border-white shadow-sm overflow-hidden flex-shrink-0">
                <img
                  src={photoUrl}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                  }}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="w-[10px] h-full bg-[#002D62] flex-shrink-0" />
          </div>
        </div>

        {/* Bottom Deep Navy Band (~26% height) with BEARcard Wordmark + Mascot Crest */}
        <div className="w-full h-[26%] bg-[#002D62] px-3.5 flex items-center justify-between relative border-t border-white/15">
          {/* Bold Italic Orange BEARcard Typography */}
          <div className="flex items-baseline">
            <span className="font-sans font-black italic text-[20px] text-[#D9531E] tracking-tight leading-none drop-shadow-xs">
              {cardBrandTitle}
            </span>
            <span className="font-serif italic font-bold text-[17px] text-white tracking-tight leading-none ml-0.5">
              card
            </span>
          </div>

          {/* Center-Bottom Mascot / Crest Shield */}
          <div className="w-10 h-10 rounded-full bg-[#EAA000] border-2 border-white flex items-center justify-center p-1 shadow-md -mt-3">
            <DynamicCrestOrLogo studentInfo={studentInfo} className="w-full h-full" />
          </div>

          {/* Right Barcode / Session */}
          <div className="w-24 flex flex-col items-end">
            <div className="w-full h-3.5 bg-white/95 rounded-[1px] px-1 overflow-hidden flex items-center">
              <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#002D62" showValue={false} />
            </div>
            <span className="font-mono text-[6.5px] font-bold text-amber-300 tracking-wider mt-0.5 leading-none">
              {studentInfo.academicYear || `${exp.year - 1}-${exp.year}`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M6: Patriot Style (Top Barcode + Top-Right Info & Valid Thru + Large Photo & Crest)
  // ============================================================================
  if (template === 'm6') {
    const acYear = studentInfo.academicYear || `${exp.year - 1}-${exp.year}`;

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F8FAFC] overflow-hidden relative rounded-xl border border-neutral-300 !flex-col justify-between p-3 pt-2.5 font-sans select-none animate-in fade-in duration-300 text-neutral-950"
      >
        {/* Subtle Top Institutional Navy & Gold Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1E293B] via-[#B48327] to-[#1E293B] pointer-events-none" />

        {/* Top Row: Wide 1D Barcode (Left) + Student Name, ID & Valid Thru (Right) */}
        <div
          className={`w-full flex items-center justify-between gap-3 pb-1.5 border-b border-neutral-200 flex-shrink-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Wide Scannable 1D Barcode */}
          <div className="w-[50%] flex flex-col items-center">
            <div className="w-full h-[28px] overflow-hidden">
              <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#0F172A" showValue={false} />
            </div>
          </div>

          {/* Student Name, ID & Valid Thru */}
          <div className="w-[50%] flex flex-col text-left min-w-0">
            <SingleLineText
              fontSize={13}
              minFontSize={9}
              className="font-sans font-black text-neutral-950 leading-snug text-left"
            >
              {toTitleCase(fullName)}
            </SingleLineText>
            <SingleLineText
              fontSize={9.5}
              minFontSize={7.5}
              className="font-mono font-bold text-neutral-800 leading-snug text-left tabular-nums"
            >
              {`ID: ${displayId}`}
            </SingleLineText>
            <div className="flex items-baseline gap-1 mt-0.5 whitespace-nowrap">
              <span className="font-sans font-extrabold text-[6.5px] text-[#B48327] uppercase tracking-wider leading-none">
                VALID THRU:
              </span>
              <span className="font-mono font-black text-[9px] text-neutral-950 leading-none tabular-nums">
                {expiryFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Lower Main Section: Large Portrait + School Title, Crest, Course & Gold Accent Footer */}
        <div
          className={`flex-1 flex items-stretch justify-between gap-3 pt-2 min-h-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Double-Bordered Portrait Column */}
          <div className="w-[88px] h-full flex items-center justify-center flex-shrink-0">
            <div className="w-[86px] h-[104px] bg-white p-[2px] border border-neutral-300 shadow-xs overflow-hidden rounded-[2px]">
              <img
                src={photoUrl}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
                }}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* School Name, Prominent Centered Crest & Bottom Gold Student + Year Row */}
          <div className="flex-1 flex flex-col justify-between items-center text-center min-w-0 py-0.5">
            <div className="w-full min-w-0">
              <SingleLineText
                fontSize={cleanUniName.length > 22 ? 12.5 : 14.5}
                minFontSize={9}
                className="font-serif font-bold text-neutral-950 tracking-tight leading-snug text-center w-full"
              >
                {cleanUniName}
              </SingleLineText>
              {studentInfo.course && (
                <SingleLineText
                  fontSize={8.2}
                  minFontSize={6.8}
                  className="font-sans font-semibold text-neutral-600 leading-snug text-center w-full"
                >
                  {studentInfo.course}
                </SingleLineText>
              )}
            </div>

            {/* Prominent School Crest / Mascot */}
            <div className="my-auto flex items-center justify-center">
              <div className="w-12 h-12 flex items-center justify-center">
                <DynamicCrestOrLogo studentInfo={studentInfo} className="w-11 h-11" />
              </div>
            </div>

            {/* Bottom Row: Gold STUDENT + Bold Academic Year */}
            <div className="w-full flex items-baseline justify-between px-1 pt-0.5 border-t border-neutral-200/70">
              <span className="font-serif font-black text-[12px] text-[#B48327] tracking-wider leading-none uppercase">
                STUDENT
              </span>
              <span className="font-serif font-extrabold text-[12px] text-neutral-950 tracking-tight leading-none tabular-nums">
                {acYear}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // M7: Westside Style (Maroon L-Wrap + Split Year 26 [Crest Box] 27 + Valid Thru + Bottom Bold Name)
  // ============================================================================
  const rawAcYear = (studentInfo.academicYear || `${exp.year - 1}-${exp.year}`).trim();
  const yrParts = rawAcYear.match(/\d{2,4}/g);
  const yrLeft = yrParts && yrParts.length >= 1 ? yrParts[0].slice(-2) : '26';
  const yrRight = yrParts && yrParts.length >= 2 ? yrParts[1].slice(-2) : '27';

  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 !flex-col justify-between font-sans select-none animate-in fade-in duration-300 text-neutral-900"
    >
      {/* Top Maroon Background (~57% height across full width) */}
      <div className="absolute top-0 left-0 right-0 h-[57%] bg-[#7E3538] z-0" />

      {/* Extended Maroon Backdrop under Portrait Column (~80% height) */}
      <div
        className={`absolute top-0 ${
          isAvatarLeft ? 'left-0' : 'right-0'
        } w-[36%] h-[80%] bg-[#7E3538] z-0`}
      />

      {/* Realistic Slot Punch Graphic at Top Center */}
      <div className="w-full pt-1.5 flex justify-center relative z-20 pointer-events-none flex-shrink-0">
        <div className="w-11 h-1.5 rounded-full bg-white/90 border border-black/20 shadow-inner" />
      </div>

      {/* Main Upper & Middle Content Row (Flippable via avatarSide) */}
      <div
        className={`flex-1 flex items-stretch justify-between px-3 pt-1 pb-0.5 relative z-10 min-h-0 gap-2 ${
          isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        {/* Portrait Column + Role Label in Maroon Extension */}
        <div className="w-[33%] flex flex-col items-center justify-between flex-shrink-0">
          <div className="w-[78px] h-[94px] bg-white p-[2px] rounded-[2px] shadow-sm overflow-hidden flex-shrink-0">
            <img
              src={photoUrl}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp';
              }}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-sans font-black text-[8.5px] text-white/95 uppercase tracking-[0.18em] leading-none my-auto pt-1">
            STUDENT
          </span>
        </div>

        {/* Right Side: Split Year (26 [Crest Box] 27) on Maroon + ID/Valid Thru & Barcode on White */}
        <div className="flex-1 flex flex-col justify-between items-center min-w-0">
          {/* Split Year & Center Slate Crest Box on Maroon */}
          <div className="w-full flex items-center justify-center gap-2 pt-1 min-w-0">
            <span className="font-serif font-extrabold text-[20px] text-white tracking-tight leading-none flex-shrink-0 tabular-nums">
              {yrLeft}
            </span>

            <div className="flex-1 max-w-[118px] h-[64px] bg-[#55616E] border border-white/85 shadow-xs flex flex-col items-center justify-between px-1.5 py-1 min-w-0 rounded-[2px]">
              <DynamicCrestOrLogo studentInfo={studentInfo} className="w-7 h-7 flex-shrink-0" />
              <SingleLineText
                fontSize={cleanUniName.length > 18 ? 7.5 : 8.5}
                minFontSize={6.2}
                className="font-sans font-black text-white uppercase tracking-wide leading-tight text-center w-full"
              >
                {cleanUniName.toUpperCase()}
              </SingleLineText>
            </div>

            <span className="font-serif font-extrabold text-[20px] text-white tracking-tight leading-none flex-shrink-0 tabular-nums">
              {yrRight}
            </span>
          </div>

          {/* Lower White Zone: Student ID + Valid Thru + Scannable Barcode */}
          <div className="w-full flex flex-col items-center justify-end mt-auto pt-1 min-w-0">
            <div className="w-full flex items-baseline justify-between gap-1.5 px-1 pb-0.5 min-w-0">
              <SingleLineText
                fontSize={9}
                minFontSize={7}
                className="font-mono font-extrabold text-neutral-900 leading-tight text-left tabular-nums"
              >
                {displayId}
              </SingleLineText>
              <span className="font-mono font-extrabold text-[8px] text-[#7E3538] leading-tight whitespace-nowrap flex-shrink-0 tabular-nums">
                VALID THRU {expiryFormatted}
              </span>
            </div>
            <div className="w-[96%] h-[22px] bg-white flex items-center justify-center overflow-hidden">
              <ScannableBarcode value={barcodeValue} className="w-full h-full" fill="#111111" showValue={false} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width White Strip with Bold Centered Student Name */}
      <div className="w-full h-[20%] bg-white px-4 flex items-center justify-center relative z-10 border-t border-neutral-200/80 flex-shrink-0">
        <SingleLineText
          fontSize={15.5}
          minFontSize={10.5}
          className="font-sans font-black text-[#2B303A] tracking-tight leading-snug text-center"
        >
          {toTitleCase(fullName)}
        </SingleLineText>
      </div>
    </div>
  );
};
