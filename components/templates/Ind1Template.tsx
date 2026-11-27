import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface Ind1TemplateProps {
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
  const cleaned = (fullName || 'Reekha Shanan Dolley').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return toTitleCase(parts[0]);
  return `${parts[0].charAt(0).toUpperCase()}. ${toTitleCase(parts[parts.length - 1])}`;
};

const deriveAcronym = (uniName: string): string => {
  const cleaned = (uniName || '').replace(/\*$/, '').trim();
  if (!cleaned) return 'IND';
  const stopWords = new Set(['of', 'the', 'and', 'at', 'in', 'for', 'de', 'di', 'la', 'le']);
  const words = cleaned
    .replace(/[^A-Za-z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter(w => w.length > 0 && !stopWords.has(w.toLowerCase()));
  if (words.length === 0) return 'IND';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 4)
    .map(w => w.charAt(0).toUpperCase())
    .join('');
};

// Realistic International Globe & Meridian Circular Institutional Seal SVG
const Ind1GlobeSealSvg = ({
  className = 'w-10 h-10',
  schoolName = 'UNIVERSAL AMERICAN SCHOOL',
  location = 'INTERNATIONAL CAMPUS',
  acronym = 'UAS',
  idPrefix = 'ind1-seal'
}: {
  className?: string;
  schoolName?: string;
  location?: string;
  acronym?: string;
  idPrefix?: string;
}) => {
  const topArcId = `${idPrefix}-top-arc`;
  const botArcId = `${idPrefix}-bot-arc`;
  const topText = (schoolName || 'INSTITUTIONAL SEAL').toUpperCase().slice(0, 30);
  const botText = `• ${(location || 'OFFICIAL CREDENTIAL').toUpperCase().slice(0, 22)} •`;
  const code = (acronym || 'IND').toUpperCase().slice(0, 4);

  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer Seal Ring */}
      <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#244C80" strokeWidth="2.4" />
      <circle cx="60" cy="60" r="51.5" fill="none" stroke="#3B6291" strokeWidth="0.9" strokeDasharray="2 1.8" />
      {/* Inner Globe Circle */}
      <circle cx="60" cy="60" r="36" fill="#F2F6FB" stroke="#244C80" strokeWidth="1.8" />

      {/* Globe Latitude & Longitude Meridians */}
      <ellipse cx="60" cy="60" rx="22" ry="36" stroke="#3B6291" strokeWidth="1" opacity="0.55" />
      <ellipse cx="60" cy="60" rx="10" ry="36" stroke="#3B6291" strokeWidth="0.9" opacity="0.45" />
      <line x1="24" y1="60" x2="96" y2="60" stroke="#3B6291" strokeWidth="1" opacity="0.55" />
      <path d="M 30 43 Q 60 50 90 43" stroke="#3B6291" strokeWidth="0.9" fill="none" opacity="0.5" />
      <path d="M 30 77 Q 60 70 90 77" stroke="#3B6291" strokeWidth="0.9" fill="none" opacity="0.5" />

      {/* Arched Ring Text Paths */}
      <path id={topArcId} d="M 18,60 A 42,42 0 1,1 102,60" fill="none" />
      <path id={botArcId} d="M 102,62 A 42,42 0 1,1 18,62" fill="none" />
      <text
        fill="#1D4273"
        fontSize={topText.length > 22 ? '6.1' : '7.1'}
        fontFamily="sans-serif"
        fontWeight="800"
        letterSpacing="0.08em"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {topText}
        </textPath>
      </text>
      <text
        fill="#365B8C"
        fontSize="6.1"
        fontFamily="sans-serif"
        fontWeight="700"
        letterSpacing="0.1em"
      >
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          {botText}
        </textPath>
      </text>

      {/* Center Acronym Banner Cutout for Crisp Readability */}
      <rect x="27" y="48" width="66" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
      <text
        x="60"
        y="67"
        textAnchor="middle"
        fill="#193B68"
        fontSize={code.length > 3 ? '17.5' : '22'}
        fontFamily="serif"
        fontWeight="900"
        letterSpacing="0.05em"
      >
        {code}
      </text>
    </svg>
  );
};

export const Ind1Template: React.FC<Ind1TemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'right',
  forwardedRef
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'Universal American School');
  const acronym = deriveAcronym(cleanUniName);
  const rawName = (studentInfo.studentName || 'Reekha Shanan Dolley').trim();
  const formattedName = toTitleCase(rawName);
  const signatureName = getDynamicSignature(rawName);
  const displayId = (studentInfo.studentId || 'UT-024').trim();
  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const locationLabel = (studentInfo.location || 'International Campus').trim();
  const courseLabel = (studentInfo.course || '').trim();

  const rawStatusLower = (studentInfo.status || '').trim().toLowerCase();
  const roleLabel =
    rawStatusLower &&
    !rawStatusLower.includes('currently enrolled') &&
    !rawStatusLower.includes('active student') &&
    !rawStatusLower.includes('enrolled')
      ? toTitleCase(studentInfo.status!.trim())
      : 'Student Member';

  const titleValue = courseLabel || roleLabel;
  const academicYearLabel = (studentInfo.academicYear || `${exp.year - 1}/${exp.year}`).trim();

  // ===================== BACK SIDE =====================
  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-[#CBD5E1] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#102A4C]"
      >
        {/* Subtle Globe Seal Watermark */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.045]">
          <Ind1GlobeSealSvg
            className="w-36 h-36"
            schoolName={cleanUniName}
            location={locationLabel}
            acronym={acronym}
            idPrefix="ind1-back-wm"
          />
        </div>

        {/* Top Deep Steel-Navy Magnetic Stripe */}
        <div className="w-full h-[28px] bg-[#193B68] border-b-[2px] border-[#3B6291] relative flex-shrink-0 flex items-center justify-between px-4 z-10">
          <span className="font-sans text-[6.2px] font-bold uppercase tracking-[0.2em] text-white/95">
            Student Identification Card
          </span>
          <div className="h-1.5 w-14 bg-white/15 rounded-full" />
        </div>

        {/* Back Body Content with Signature Vertical Steel-Blue Edge Strip */}
        <div className="relative z-10 flex-1 flex flex-row min-h-0">
          <div className="flex-1 px-4 py-2 flex flex-col justify-between text-left min-w-0">
            <div>
              <div className="flex items-center justify-between border-b border-[#3B6291]/25 pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  {studentInfo.logo ? (
                    <div className="w-6 h-6 rounded-full bg-white border border-[#3B6291]/40 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain rounded-full" />
                    </div>
                  ) : (
                    <Ind1GlobeSealSvg
                      className="w-6 h-6 flex-shrink-0"
                      schoolName={cleanUniName}
                      location={locationLabel}
                      acronym={acronym}
                      idPrefix="ind1-back-seal"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <SingleLineText fontSize={9.2} minFontSize={7} className="font-sans font-extrabold uppercase tracking-wide text-[#193B68] leading-snug text-left">
                      {cleanUniName}
                    </SingleLineText>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-[5.2px] font-bold uppercase tracking-[0.08em] text-[#3B6291]">VALID THRU</span>
                  <span className="font-mono text-[8px] font-extrabold text-[#102A4C] tabular-nums">
                    {expiryFormatted}
                  </span>
                </div>
              </div>

              <p className="text-[6.4px] text-slate-700 leading-[1.3]">
                This card is the property of <span className="font-bold text-[#193B68]">{cleanUniName}</span> and is non-transferable. It must be carried on campus and presented to authorized personnel upon request.
              </p>
              {courseLabel && (
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="font-semibold text-[#244C80] mt-0.5 leading-snug text-left">
                  {`Program: ${courseLabel} • ${academicYearLabel}`}
                </SingleLineText>
              )}
            </div>

            <div className="flex items-end justify-between gap-2.5 my-1">
              <div className="flex-1 bg-[#F1F5FA] border border-[#3B6291]/20 rounded-[4px] p-1.5 min-w-0">
                <p className="text-[5.6px] font-bold uppercase tracking-[0.12em] text-[#244C80] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.1} minFontSize={5.2} className="text-slate-700 leading-snug text-left">
                  {studentInfo.address || 'Campus Administration & Student Affairs Office'}
                </SingleLineText>
                <SingleLineText fontSize={5.8} minFontSize={5} className="text-slate-500 leading-snug text-left">
                  {`Tel: ${studentInfo.phone || '+1 (800) 555-0199'} • ${studentInfo.website || 'www.school.edu'}`}
                </SingleLineText>
              </div>

              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-white border border-[#3B6291]/30 rounded-[3px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={9} minFontSize={6.5} className="font-serif italic text-slate-700 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.2px] uppercase tracking-[0.12em] text-slate-500 mt-0.5 font-semibold">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom Scannable Barcode Row */}
            <div className="pt-1 border-t border-[#3B6291]/20 flex items-center justify-between gap-2">
              <ScannableBarcode
                value={displayId.replace(/\s+/g, '') || 'UT024'}
                className="h-4 w-36 flex-shrink-0"
                fill="#0F172A"
                showValue={false}
              />
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={6.9} minFontSize={5.6} className="font-mono font-bold text-[#102A4C] tabular-nums leading-snug text-right">
                  {`ID: ${displayId} • ${expiryFormatted}`}
                </SingleLineText>
              </div>
            </div>
          </div>

          {/* Signature Steel-Blue Right Edge Bar */}
          <div className="w-[14px] h-full bg-gradient-to-b from-[#3B6291] via-[#2F5382] to-[#23416B] flex-shrink-0" />
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-[#CBD5E1] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#102A4C]"
      style={{
        background: 'linear-gradient(155deg, #FFFFFF 0%, #F7FAFC 65%, #EEF3F9 100%)'
      }}
    >
      {/* Subtle PVC Specular Highlight */}
      <div
        className="absolute inset-0 pointer-events-none z-20 opacity-25"
        style={{
          background: 'linear-gradient(122deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.06) 38%, transparent 56%)'
        }}
      />

      {/* Full-Height Split: Main Content Canvas + Signature Vertical Steel-Blue Edge Stripe */}
      <div className={`relative z-10 flex-1 flex min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Main White Institutional Content Area */}
        <div className="flex-1 flex flex-col justify-between px-3.5 pt-2.5 pb-2 min-w-0">
          {/* TOP HEADER: Circular Globe Seal / Custom Logo + Institutional Title */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex-shrink-0">
              {studentInfo.logo ? (
                <div className="w-[38px] h-[38px] rounded-full bg-white border border-[#244C80]/40 p-[2px] flex items-center justify-center overflow-hidden shadow-2xs">
                  <img
                    src={studentInfo.logo}
                    alt={cleanUniName}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              ) : (
                <Ind1GlobeSealSvg
                  className="w-[38px] h-[38px]"
                  schoolName={cleanUniName}
                  location={locationLabel}
                  acronym={acronym}
                  idPrefix="ind1-front-seal"
                />
              )}
            </div>

            <div className="flex-1 flex flex-col justify-center min-w-0 text-left">
              <SingleLineText
                fontSize={12.8}
                minFontSize={8.2}
                className="font-sans font-black uppercase tracking-[0.04em] text-[#1D4273] leading-snug text-left"
              >
                {cleanUniName}
              </SingleLineText>
              <SingleLineText
                fontSize={7.2}
                minFontSize={5.8}
                className="font-sans font-semibold uppercase tracking-[0.14em] text-[#4A6B94] leading-snug text-left"
              >
                {locationLabel}
              </SingleLineText>
            </div>
          </div>

          {/* SIGNATURE CENTERED UNDERLINED CLASSIFICATION HEADING */}
          <div className="w-full flex justify-center my-0.5">
            <span className="font-sans font-extrabold text-[11.2px] tracking-[0.03em] text-[#193B68] leading-snug pb-[1.5px] border-b-[1.5px] border-[#193B68]">
              Student Identification
            </span>
          </div>

          {/* MIDDLE ROW: Aligned Label-Value Identity Fields + Crisp Portrait (Flippable via avatarSide) */}
          <div className={`flex items-center justify-between gap-2.5 my-auto min-w-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Left/Right Structured Key-Value Fields */}
            <div className="flex-1 flex flex-col gap-[3.5px] min-w-0 text-left">
              {/* Name Row */}
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="w-[46px] flex-shrink-0 font-sans font-bold text-[8.5px] text-[#365B8C] leading-snug">
                  Name:
                </span>
                <div className="flex-1 min-w-0">
                  <SingleLineText
                    fontSize={11.5}
                    minFontSize={8.5}
                    className="font-sans font-extrabold text-[#0F2747] leading-snug text-left"
                  >
                    {formattedName}
                  </SingleLineText>
                </div>
              </div>

              {/* Title / Program Row */}
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="w-[46px] flex-shrink-0 font-sans font-bold text-[8.5px] text-[#365B8C] leading-snug">
                  {courseLabel ? 'Program:' : 'Title:'}
                </span>
                <div className="flex-1 min-w-0">
                  <SingleLineText
                    fontSize={9.4}
                    minFontSize={7.4}
                    className="font-sans font-semibold text-[#1E3F6E] leading-snug text-left"
                  >
                    {titleValue}
                  </SingleLineText>
                </div>
              </div>

              {/* ID No Row */}
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="w-[46px] flex-shrink-0 font-sans font-bold text-[8.5px] text-[#365B8C] leading-snug">
                  ID No:
                </span>
                <div className="flex-1 min-w-0">
                  <SingleLineText
                    fontSize={10.2}
                    minFontSize={8}
                    className="font-mono font-extrabold text-[#0F2747] tabular-nums tracking-wide leading-snug text-left"
                  >
                    {displayId}
                  </SingleLineText>
                </div>
              </div>

              {/* Valid Thru Row (Harvard-style synchronized date + session) */}
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="w-[46px] flex-shrink-0 font-sans font-bold text-[8.2px] text-[#365B8C] leading-snug">
                  Valid Thru:
                </span>
                <div className="flex-1 min-w-0">
                  <SingleLineText
                    fontSize={9.6}
                    minFontSize={7.6}
                    className="font-mono font-bold text-[#193B68] tabular-nums leading-snug text-left"
                  >
                    {`${expiryFormatted}  •  ${academicYearLabel}`}
                  </SingleLineText>
                </div>
              </div>
            </div>

            {/* Crisp Double-Framed Portrait Photo */}
            <div className="w-[70px] h-[84px] flex-shrink-0 bg-white p-[2px] rounded-[3px] border border-[#3B6291]/40 shadow-xs">
              <div className="w-full h-full rounded-[2px] overflow-hidden bg-slate-200">
                <img
                  src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                  alt={formattedName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                />
              </div>
            </div>
          </div>

          {/* BOTTOM SIGNATURE HIGH-DENSITY BARCODE */}
          <div className="w-full pt-1 flex items-center justify-center flex-shrink-0">
            <ScannableBarcode
              value={displayId.replace(/\s+/g, '') || 'UT024'}
              className="h-[25px] w-[186px]"
              fill="#0F172A"
              showValue={false}
            />
          </div>
        </div>

        {/* SIGNATURE VERTICAL STEEL-SLATE BLUE EDGE STRIPE */}
        <div className="w-[18px] h-full bg-gradient-to-b from-[#3E6799] via-[#34598A] to-[#264672] flex-shrink-0 border-l border-[#1E3A63]/20" />
      </div>
    </div>
  );
};
