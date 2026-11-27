import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableQRCode } from '../ScannableQRCode';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { formatCardSchoolTitle } from '../../lib/sampleData';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';

interface SainikTemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const getCleanRoleLabel = (status?: string, fallback = 'CADET STUDENT'): string => {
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

const getSchoolMonogram = (schoolName: string): string => {
  const stopWords = new Set(['OF', 'THE', 'AND', 'FOR', 'IN', 'AT', 'DE', 'LA']);
  const words = (schoolName || 'SAINIK SCHOOL')
    .replace(/[^a-zA-Z\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stopWords.has(w.toUpperCase()));
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return 'SS';
};

// Refined Heraldic Academy Crest Logo (Navy, Antique Gold & Emerald — No Flag, Crisp Vector Geometry)
const AcademyCrestEmblem = ({
  monogram = 'SS',
  className = 'w-9 h-9',
  idSuffix = 'front',
}: {
  monogram?: string;
  className?: string;
  idSuffix?: string;
}) => {
  const goldGradId = `academyGold-${idSuffix}`;
  const navyGradId = `academyNavy-${idSuffix}`;
  return (
    <svg className={className} viewBox="0 0 100 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBE29A" />
          <stop offset="50%" stopColor="#D4A438" />
          <stop offset="100%" stopColor="#A67617" />
        </linearGradient>
        <linearGradient id={navyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E3F72" />
          <stop offset="100%" stopColor="#0D2242" />
        </linearGradient>
      </defs>

      {/* Outer Laurel Wreath Arcs (Left & Right) */}
      <path
        d="M 18 76 C 8 62 7 40 16 24"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 82 76 C 92 62 93 40 84 24"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Stylized Laurel Leaves */}
      <g fill={`url(#${goldGradId})`}>
        <ellipse cx="12" cy="36" rx="3.4" ry="1.8" transform="rotate(-30 12 36)" />
        <ellipse cx="10" cy="48" rx="3.6" ry="1.8" transform="rotate(-12 10 48)" />
        <ellipse cx="11.5" cy="60" rx="3.5" ry="1.8" transform="rotate(14 11.5 60)" />
        <ellipse cx="16.5" cy="71" rx="3.4" ry="1.8" transform="rotate(34 16.5 71)" />
        <ellipse cx="88" cy="36" rx="3.4" ry="1.8" transform="rotate(30 88 36)" />
        <ellipse cx="90" cy="48" rx="3.6" ry="1.8" transform="rotate(12 90 48)" />
        <ellipse cx="88.5" cy="60" rx="3.5" ry="1.8" transform="rotate(-14 88.5 60)" />
        <ellipse cx="83.5" cy="71" rx="3.4" ry="1.8" transform="rotate(-34 83.5 71)" />
      </g>

      {/* Apex Five-Pointed Leadership Star */}
      <polygon
        points="50,3 52.3,9.6 59.3,9.8 53.7,14 55.7,20.6 50,16.7 44.3,20.6 46.3,14 40.7,9.8 47.7,9.6"
        fill={`url(#${goldGradId})`}
      />

      {/* Primary Heraldic Shield */}
      <path
        d="M 22 22 H 78 V 52 C 78 73 50 92 50 92 C 50 92 22 73 22 52 Z"
        fill={`url(#${navyGradId})`}
        stroke={`url(#${goldGradId})`}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Crisp Inner Gold Trim */}
      <path
        d="M 27 27 H 73 V 51 C 73 68.5 50 85 50 85 C 50 85 27 68.5 27 51 Z"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />

      {/* Emerald Academic Chevron Band Across Top of Shield */}
      <path d="M 28.2 28.2 H 71.8 V 39 H 28.2 Z" fill="#2E8B57" fillOpacity="0.92" />
      <line x1="28" y1="39" x2="72" y2="39" stroke={`url(#${goldGradId})`} strokeWidth="1.3" />

      {/* Crisp Open Book Emblem Inside Upper Band */}
      <path
        d="M 50 31.5 C 46.5 30 42.5 30.2 39.5 31.4 V 36.8 C 42.5 35.8 46.5 35.8 50 37.2 C 53.5 35.8 57.5 35.8 60.5 36.8 V 31.4 C 57.5 30.2 53.5 30 50 31.5 Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <line x1="50" y1="31.5" x2="50" y2="37.2" stroke="#162F56" strokeWidth="1" />

      {/* Dynamic Institutional Monogram */}
      <text
        x="50"
        y="64"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="800"
        letterSpacing="1"
      >
        {monogram}
      </text>

      {/* Bottom Gold Heraldic Scroll Ribbon */}
      <path
        d="M 24 85 Q 50 93 76 85 L 79 93 Q 50 101 21 93 Z"
        fill={`url(#${goldGradId})`}
        stroke="#78500D"
        strokeWidth="0.9"
      />
      <line x1="34" y1="90.5" x2="66" y2="90.5" stroke="#162F56" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" />
    </svg>
  );
};

export const SainikTemplate: React.FC<SainikTemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'left',
  forwardedRef,
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const schoolName = formatCardSchoolTitle(studentInfo.universityName, 'Sainik School');
  const schoolUpper = schoolName.toUpperCase();
  const monogram = getSchoolMonogram(schoolName);
  const studentName = (studentInfo.studentName || 'Aditya Singh').trim();
  const studentId = (studentInfo.studentId || 'SS/2025/0456').trim();
  const barcodeClean = studentId.replace(/[^a-zA-Z0-9]/g, '') || 'SS20250456';

  const expiry = parseMatchingExpiryDate(
    studentInfo.validUntil,
    studentInfo.issueDate,
    studentInfo.academicYear,
    31,
    2
  );
  const expiryFormatted = `${String(expiry.monthIndex + 1).padStart(2, '0')}/${String(expiry.day).padStart(2, '0')}/${expiry.year}`;

  const dob = (studentInfo.dob || '14-07-2010').trim();
  const bloodGroup = (studentInfo.bloodGroup || 'O+').trim();
  const roleLabel = getCleanRoleLabel(studentInfo.status, 'STUDENT CADET');
  const courseLabel = (studentInfo.course || 'Class VIII • Science').trim();
  const locationLabel = (studentInfo.location || 'Academic & Leadership Academy').trim();
  const photoSrc = studentInfo.photo || '/assets/avatars/male_1.webp';

  const handlePhotoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = 'true';
      img.src = '/assets/avatars/male_1.webp';
    }
  };

  // ===================== BACK SIDE =====================
  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-[#162F56] overflow-hidden relative rounded-xl border border-[#2A4A7C] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-white"
      >
        {/* Subtle Architectural Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none z-0" />

        {/* Top & Middle Deep Navy Section */}
        <div className="px-3.5 pt-3 pb-2 flex-1 flex flex-row justify-between gap-2.5 relative z-10 min-h-0">
          {/* Left Instructions Column */}
          <div className="flex-1 flex flex-col justify-between min-w-0 pr-1 text-left">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="bg-[#D4A438] w-1.5 h-3.5 rounded-[1px] flex-shrink-0" />
                <h4 className="font-sans font-black text-[9.5px] uppercase tracking-[0.1em] text-white leading-none">
                  INSTRUCTIONS
                </h4>
              </div>
              <ul className="text-[7px] leading-[1.34] text-white/92 space-y-0.5 font-normal list-none">
                <li>• Official property of {schoolName}.</li>
                <li>• Must be carried at all times on campus.</li>
                <li>• Strictly non-transferable.</li>
                <li>• Report loss immediately to administration.</li>
              </ul>
            </div>

            <div className="pt-1.5 border-t border-white/20 flex items-center justify-between gap-2">
              <span className="font-mono text-[8px] font-bold text-[#F5D37A] tabular-nums truncate">
                ID: {studentId}
              </span>
              <span className="font-mono text-[8px] font-bold text-emerald-200 tabular-nums flex-shrink-0">
                VALID {expiryFormatted}
              </span>
            </div>
          </div>

          {/* Right Crest Emblem & School Identity */}
          <div className="w-[106px] flex flex-col items-center justify-center text-center pl-2.5 border-l border-white/15 flex-shrink-0">
            {studentInfo.logo ? (
              <div className="w-11 h-11 rounded-md bg-white/95 p-1 flex items-center justify-center mb-1 shadow-xs">
                <img src={studentInfo.logo} alt={schoolName} className="w-full h-full object-contain" />
              </div>
            ) : (
              <AcademyCrestEmblem monogram={monogram} className="w-11 h-11 mb-1" idSuffix="back" />
            )}
            <SingleLineText
              fontSize={9.5}
              minFontSize={7}
              className="font-serif font-extrabold uppercase tracking-[0.04em] text-white leading-snug text-center"
            >
              {schoolUpper}
            </SingleLineText>
            <span className="text-[6.2px] tracking-[0.14em] text-[#F5D37A] font-bold uppercase mt-0.5 leading-none">
              DISCIPLINE • HONOR
            </span>
          </div>
        </div>

        {/* Bottom Emerald-Green Contact & Verification Strip */}
        <div className="relative z-10 bg-[#2E8B57] px-3.5 py-2 flex items-center justify-between gap-2 text-white border-t-2 border-[#D4A438] flex-shrink-0">
          <div className="flex-1 min-w-0 space-y-0.5 text-left">
            <SingleLineText fontSize={7.2} minFontSize={5.8} className="font-sans font-semibold text-white leading-snug text-left">
              {studentInfo.address || `${schoolName}, Main Campus Administration`}
            </SingleLineText>
            <SingleLineText fontSize={6.8} minFontSize={5.5} className="font-mono text-emerald-50 leading-snug text-left">
              {`${studentInfo.phone || '+91 07662-297700'} • ${studentInfo.website || `www.${schoolName.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`}`}
            </SingleLineText>
          </div>

          <ScannableQRCode
            website={studentInfo.website}
            schoolName={schoolName}
            className="w-9 h-9 flex-shrink-0"
            showLabel={false}
            paddingClass="p-0.5"
          />
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F2445]"
    >
      {/* Top Deep Navy Header Banner with Antique-Gold Trim (46px) */}
      <div className="h-[46px] w-full bg-[#162F56] px-3 flex items-center gap-2.5 relative z-20 flex-shrink-0 text-white border-b-[2.5px] border-[#D4A438]">
        {/* Refined Heraldic Academy Crest (or Uploaded Custom Logo) */}
        {studentInfo.logo ? (
          <div className="w-[34px] h-[34px] rounded-[4px] bg-white/95 border border-[#D4A438]/70 p-[2px] flex items-center justify-center flex-shrink-0 shadow-xs overflow-hidden">
            <img src={studentInfo.logo} alt={schoolName} className="w-full h-full object-contain" />
          </div>
        ) : (
          <AcademyCrestEmblem monogram={monogram} className="w-[36px] h-[36px] flex-shrink-0" idSuffix="front" />
        )}

        {/* Full-Width Bold Institutional Title & Clean Location Subtitle */}
        <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
          <SingleLineText
            fontSize={16}
            minFontSize={10.2}
            className="font-serif font-extrabold uppercase tracking-[0.04em] text-white leading-snug text-left"
          >
            {schoolUpper}
          </SingleLineText>
          <SingleLineText
            fontSize={7.8}
            minFontSize={6.2}
            className="font-sans font-bold uppercase tracking-[0.14em] text-[#F5D37A] leading-snug text-left -mt-[1px]"
          >
            {locationLabel}
          </SingleLineText>
        </div>
      </div>

      {/* Main Crisp White Identity Zone (124px) — Full CR80 Space Budget, Zero Wasted Gaps */}
      <div
        className={`flex-1 w-full flex items-center px-[12px] py-[8px] gap-[11px] relative overflow-hidden bg-white min-h-0 ${
          isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        {/* Subtle Repeating Institutional Watermark */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-around items-center opacity-[0.032] rotate-[-16deg] scale-125 select-none z-0">
          <span className="font-serif font-black text-xl tracking-[0.22em] text-[#162F56] whitespace-nowrap">{schoolUpper}</span>
          <span className="font-serif font-black text-xl tracking-[0.22em] text-[#162F56] whitespace-nowrap">{schoolUpper}</span>
          <span className="font-serif font-black text-xl tracking-[0.22em] text-[#162F56] whitespace-nowrap">{schoolUpper}</span>
        </div>

        {/* Tall Crisp Portrait Column (86x108px) */}
        <div className="w-[86px] h-[108px] bg-white p-[1.5px] rounded-[2px] border-[1.5px] border-[#162F56] shadow-xs flex-shrink-0 relative z-10">
          <div className="w-full h-full overflow-hidden bg-slate-100">
            <img
              src={photoSrc}
              alt={studentName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={handlePhotoError}
            />
          </div>
        </div>

        {/* High-Contrast Balanced Identity Details Column */}
        <div
          className={`flex-1 h-[108px] flex flex-col justify-between py-[1px] relative z-10 min-w-0 ${
            isAvatarLeft ? 'text-left' : 'text-right'
          }`}
        >
          {/* Prominent Student Name + Role */}
          <div className="min-w-0">
            <SingleLineText
              fontSize={15.2}
              minFontSize={10}
              className={`font-sans font-black uppercase tracking-[0.02em] text-[#0F2445] leading-snug ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {studentName}
            </SingleLineText>
            <SingleLineText
              fontSize={9.6}
              minFontSize={7.5}
              className={`font-sans font-extrabold uppercase tracking-[0.11em] text-[#2E8B57] leading-snug ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {roleLabel}
            </SingleLineText>
          </div>

          {/* Academic Program / Class */}
          <div className="min-w-0">
            <span className="block font-sans text-[6.4px] font-extrabold uppercase tracking-[0.12em] text-[#64748B] leading-none">
              CLASS / PROGRAM
            </span>
            <SingleLineText
              fontSize={10.2}
              minFontSize={7.8}
              className={`font-sans font-bold text-[#162F56] leading-snug mt-[1px] ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {courseLabel}
            </SingleLineText>
          </div>

          {/* Crisp Structured Credentials Strip: ID + DOB + Blood Group */}
          <div className="pt-[4px] border-t border-slate-200 flex items-end justify-between gap-2 min-w-0">
            <div className={`flex-1 min-w-0 ${isAvatarLeft ? 'text-left' : 'text-right'}`}>
              <span className="block font-sans text-[6.2px] font-extrabold uppercase tracking-[0.12em] text-[#64748B] leading-none">
                ADMN / ID NO.
              </span>
              <SingleLineText
                fontSize={10.8}
                minFontSize={8.2}
                className={`font-mono font-extrabold text-[#0F2445] tabular-nums leading-snug mt-[1px] ${
                  isAvatarLeft ? 'text-left' : 'text-right'
                }`}
              >
                {studentId}
              </SingleLineText>
            </div>

            <div className="flex items-end gap-2.5 flex-shrink-0">
              <div className="text-left">
                <span className="block font-sans text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#64748B] leading-none">
                  DOB
                </span>
                <span className="block font-mono font-bold text-[9px] text-[#1E293B] tabular-nums leading-tight mt-[1.5px]">
                  {dob}
                </span>
              </div>
              <div className="text-center">
                <span className="block font-sans text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#64748B] leading-none">
                  BLOOD
                </span>
                <span className="block font-sans font-black text-[9.5px] text-[#B91C1C] leading-tight mt-[1.5px]">
                  {bloodGroup}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip (34px): Scannable Barcode + Signature Angled Emerald VALID THRU Block */}
      <div
        className={`h-[34px] w-full bg-[#F4F7FA] border-t border-slate-300 flex items-center justify-between relative z-20 flex-shrink-0 overflow-hidden ${
          isAvatarLeft ? 'flex-row pl-3' : 'flex-row-reverse pr-3'
        }`}
      >
        {/* Scannable Code 128 Barcode */}
        <ScannableBarcode
          value={barcodeClean}
          className="h-[22px] w-[148px] flex-shrink-0"
          fill="#0F2445"
          showValue={false}
        />

        {/* Seamlessly Integrated Angled Emerald VALID THRU Block */}
        <div
          className={`h-full bg-[#2E8B57] text-white flex flex-col justify-center items-center flex-shrink-0 ${
            isAvatarLeft ? 'pl-6 pr-3.5' : 'pr-6 pl-3.5'
          }`}
          style={{
            clipPath: isAvatarLeft
              ? 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)'
              : 'polygon(0 0, 86% 0, 100% 100%, 0 100%)',
          }}
        >
          <span className="font-sans font-bold text-[6.4px] tracking-[0.14em] uppercase text-emerald-100 leading-none">
            VALID THRU
          </span>
          <span className="font-mono font-extrabold text-[10.8px] tracking-[0.02em] text-white tabular-nums leading-tight mt-[1px]">
            {expiryFormatted}
          </span>
        </div>
      </div>
    </div>
  );
};
