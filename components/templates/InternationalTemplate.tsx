import React from 'react';
import { StudentInfo } from '../../types';
import { formatCardSchoolTitle } from '../../lib/sampleData';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';

interface InternationalTemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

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

// Crisp Ice-Blue Guilloche Security Wave Pattern
const IntlGuillochePattern = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none opacity-45 mix-blend-multiply z-0"
    viewBox="0 0 324 204"
    preserveAspectRatio="none"
    fill="none"
  >
    <g stroke="#38BDF8" strokeWidth="0.55" strokeOpacity="0.62">
      <path d="M 0,24 Q 82,6 164,28 T 324,20" />
      <path d="M 0,46 Q 92,22 184,50 T 324,42" />
      <path d="M 0,68 Q 100,40 202,72 T 324,64" />
      <path d="M 0,90 Q 82,66 164,94 T 324,86" />
      <path d="M 0,112 Q 92,88 184,116 T 324,108" />
      <path d="M 0,134 Q 100,106 202,138 T 324,130" />
      <path d="M 0,156 Q 82,132 164,160 T 324,152" />
      <path d="M 0,178 Q 92,154 184,182 T 324,174" />
      <ellipse cx="235" cy="96" rx="78" ry="44" stroke="#0284C7" strokeWidth="0.45" strokeDasharray="2.5 1.8" />
      <ellipse cx="235" cy="96" rx="108" ry="62" stroke="#0284C7" strokeWidth="0.4" strokeDasharray="3.2 2.2" />
    </g>
  </svg>
);

// Refined International Globe & Meridian Crest Emblem (Fallback When No Custom Logo Uploaded)
const IntlGlobeCrestSvg = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="28" fill="#142B60" />
    <circle cx="32" cy="32" r="24.5" stroke="#7DD3FC" strokeWidth="1.5" strokeOpacity="0.85" />
    {/* Meridian & Latitude Arcs */}
    <ellipse cx="32" cy="32" rx="12" ry="24.5" stroke="#BAE6FD" strokeWidth="1.4" />
    <line x1="7.5" y1="32" x2="56.5" y2="32" stroke="#BAE6FD" strokeWidth="1.4" />
    <path d="M 11 21 Q 32 27 53 21" stroke="#BAE6FD" strokeWidth="1.3" fill="none" />
    <path d="M 11 43 Q 32 37 53 43" stroke="#BAE6FD" strokeWidth="1.3" fill="none" />
    <line x1="32" y1="7.5" x2="32" y2="56.5" stroke="#BAE6FD" strokeWidth="1.4" />
    {/* Subtle Gold Center Meridian Star */}
    <circle cx="32" cy="32" r="3.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);

export const InternationalTemplate: React.FC<InternationalTemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'right',
  forwardedRef,
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const university = formatCardSchoolTitle(studentInfo.universityName, 'International University');
  const universityUpper = university.toUpperCase();
  const fullName = (studentInfo.studentName || 'John Doe').trim();
  const rawId = (studentInfo.studentId || '012 345 678 9').trim();
  const barcodeClean = rawId.replace(/\s+/g, '') || '0123456789';

  // Preserve real user ID cleanly; group 10+ pure digits into spaced triplets for readability
  const isPureDigits = /^\d+$/.test(rawId);
  const displayId =
    isPureDigits && rawId.length >= 9
      ? rawId.replace(/(\d{3})(?=\d)/g, '$1 ').trim()
      : rawId;

  const courseLabel = (studentInfo.course || 'International Studies').trim();
  const roleLabel = getCleanRoleLabel(studentInfo.status, 'STUDENT');
  const locationLabel = (studentInfo.location || 'INTERNATIONAL STUDENT IDENTITY CARD').trim();
  const photoSrc = studentInfo.photo || '/assets/avatars/male_1.webp';

  const expiry = parseMatchingExpiryDate(
    studentInfo.validUntil,
    studentInfo.issueDate,
    studentInfo.academicYear,
    30,
    8
  );
  const expiryFormatted = `${String(expiry.monthIndex + 1).padStart(2, '0')}/${String(expiry.day).padStart(2, '0')}/${expiry.year}`;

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
        className="id-card-container id-card-back shadow-xl bg-[#E0F2FE] overflow-hidden relative rounded-xl border border-[#93C5FD] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
      >
        <IntlGuillochePattern />

        {/* Deep Navy Magnetic Stripe */}
        <div className="w-full h-[28px] bg-[#0F172A] border-b-[2.5px] border-[#0284C7] relative flex-shrink-0 flex items-center justify-between px-4 z-10 text-white">
          <span className="text-[6.8px] font-extrabold uppercase tracking-[0.18em] text-sky-100">
            International Student ID
          </span>
          <span className="font-mono text-[7.8px] font-bold text-sky-300 tabular-nums">
            VALID THRU {expiryFormatted}
          </span>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 w-full px-4 py-2 flex flex-col justify-between relative z-10 text-left min-h-0">
          <div className="flex items-center justify-between border-b border-[#0284C7]/25 pb-1.5 gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {studentInfo.logo ? (
                <img src={studentInfo.logo} alt={university} className="w-6 h-6 object-contain flex-shrink-0" />
              ) : (
                <IntlGlobeCrestSvg className="w-6 h-6 flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <SingleLineText fontSize={10.5} minFontSize={7.8} className="font-sans font-black uppercase tracking-[0.03em] text-[#142B60] leading-snug text-left">
                  {universityUpper}
                </SingleLineText>
              </div>
            </div>
            <span className="font-mono text-[9px] font-extrabold text-[#142B60] tabular-nums flex-shrink-0">
              {displayId}
            </span>
          </div>

          <p className="text-[7px] leading-[1.34] text-[#1E3A8A]">
            This credential confirms that the holder is a registered student of <span className="font-bold text-[#0F172A]">{university}</span>, eligible for campus services, library privileges, and student transit access.
          </p>

          <div className="flex items-end justify-between gap-2.5">
            <div className="flex-1 bg-white/80 border border-[#7DD3FC] rounded-[3px] px-2 py-1.5 min-w-0">
              <p className="text-[6px] font-extrabold uppercase tracking-[0.1em] text-[#0369A1] leading-none mb-0.5">
                If found, return to:
              </p>
              <SingleLineText fontSize={6.8} minFontSize={5.5} className="text-[#0F172A] font-medium leading-snug text-left">
                {studentInfo.address || `${university}, Office of the Registrar`}
              </SingleLineText>
              <SingleLineText fontSize={6.4} minFontSize={5.2} className="text-[#0369A1] leading-snug text-left">
                {`${studentInfo.phone || '+49 30 12345678'} • ${studentInfo.website || `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`}`}
              </SingleLineText>
            </div>

            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6.5 bg-white border border-[#38BDF8] rounded-[2px] flex items-center justify-center px-1">
                <SingleLineText fontSize={10} minFontSize={7} className="font-serif italic text-[#1E3A8A] leading-snug text-center">
                  {fullName}
                </SingleLineText>
              </div>
              <span className="text-[5.5px] font-bold text-[#0F172A] uppercase tracking-[0.1em] mt-0.5">
                Holder Signature
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Scannable Barcode Strip */}
        <div className="px-4 py-1.5 bg-white/85 border-t border-[#7DD3FC] flex items-center justify-between gap-2 relative z-10 flex-shrink-0">
          <ScannableBarcode value={barcodeClean} className="h-[20px] w-40 flex-shrink-0" fill="#142B60" showValue={false} />
          <span className="font-mono text-[8.2px] font-extrabold text-[#142B60] tabular-nums">
            VALID {expiryFormatted}
          </span>
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-[#7DD3FC] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
      style={{
        background: 'linear-gradient(135deg, #C7EAF8 0%, #DCF3FC 50%, #C2E8F8 100%)',
      }}
    >
      {/* Signature Ice-Blue Guilloche Security Pattern */}
      <IntlGuillochePattern />

      {/* Subtle Security Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-white/40 pointer-events-none z-0" />

      {/* Top Institutional Header Band (40px) — School Crest/Logo + Bold Royal-Blue Title */}
      <div className="h-[40px] px-3.5 flex items-center gap-2.5 border-b-[1.5px] border-[#0284C7]/35 bg-white/35 backdrop-blur-[1px] relative z-10 flex-shrink-0">
        {studentInfo.logo ? (
          <div className="w-[28px] h-[28px] rounded-[3px] bg-white/95 border border-[#0284C7]/30 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden shadow-2xs">
            <img src={studentInfo.logo} alt={university} className="w-full h-full object-contain" />
          </div>
        ) : (
          <IntlGlobeCrestSvg className="w-[28px] h-[28px] flex-shrink-0" />
        )}

        <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
          <SingleLineText
            fontSize={15}
            minFontSize={9.5}
            className="font-sans font-black uppercase tracking-[0.03em] text-[#142B60] leading-snug text-left"
          >
            {universityUpper}
          </SingleLineText>
          <SingleLineText
            fontSize={7.2}
            minFontSize={5.8}
            className="font-sans font-extrabold uppercase tracking-[0.16em] text-[#0369A1] leading-snug text-left -mt-[1px]"
          >
            {locationLabel}
          </SingleLineText>
        </div>
      </div>

      {/* Main Identity Body (124px) — Generous 86x106 Portrait + Crisp High-Contrast Details */}
      <div
        className={`flex-1 w-full flex items-center px-3.5 py-[7px] gap-3 relative z-10 min-h-0 ${
          isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        {/* Tall Crisp Portrait Box (86x106px) */}
        <div className="w-[86px] h-[106px] bg-white rounded-[3px] p-[2px] border-[1.5px] border-[#142B60]/45 shadow-sm overflow-hidden flex-shrink-0">
          <img
            src={photoSrc}
            alt={fullName}
            className="w-full h-full object-cover object-top rounded-[1.5px]"
            referrerPolicy="no-referrer"
            onError={handlePhotoError}
          />
        </div>

        {/* Clean High-Signal Student Details Column */}
        <div
          className={`flex-1 h-[106px] flex flex-col justify-between py-[1px] min-w-0 ${
            isAvatarLeft ? 'text-left' : 'text-right'
          }`}
        >
          {/* Cardholder Name */}
          <div className="min-w-0">
            <span className="font-sans text-[6.4px] font-extrabold uppercase tracking-[0.14em] text-[#0369A1] block leading-none">
              STUDENT NAME
            </span>
            <SingleLineText
              fontSize={15.5}
              minFontSize={10}
              className={`font-sans font-black uppercase tracking-[0.01em] text-[#0F172A] leading-snug mt-[1.5px] ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {fullName}
            </SingleLineText>
          </div>

          {/* Academic Program / Faculty */}
          <div className="min-w-0">
            <span className="font-sans text-[6.2px] font-extrabold uppercase tracking-[0.14em] text-[#0369A1] block leading-none">
              FACULTY / PROGRAM
            </span>
            <SingleLineText
              fontSize={10.4}
              minFontSize={7.8}
              className={`font-sans font-bold text-[#142B60] leading-snug mt-[1.5px] ${
                isAvatarLeft ? 'text-left' : 'text-right'
              }`}
            >
              {courseLabel}
            </SingleLineText>
          </div>

          {/* Seamlessly Blended Native VALID THRU + Role Strip Over Ice-Blue Guilloche */}
          <div className="pt-[5px] border-t border-[#0284C7]/25 flex items-end justify-between gap-2 min-w-0">
            <div className={`min-w-0 ${isAvatarLeft ? 'text-left' : 'text-right'}`}>
              <span className="font-sans text-[6.2px] font-extrabold uppercase tracking-[0.13em] text-[#0369A1] block leading-none">
                VALID THRU
              </span>
              <span className="font-mono font-extrabold text-[11px] text-[#0F172A] tabular-nums leading-tight block mt-[1.5px]">
                {expiryFormatted}
              </span>
            </div>

            <div className="text-right flex-shrink-0">
              <span className="font-sans text-[6px] font-extrabold uppercase tracking-[0.12em] text-[#0369A1] block leading-none">
                CLASSIFICATION
              </span>
              <span className="font-sans font-black text-[9.5px] uppercase tracking-[0.06em] text-[#142B60] leading-tight block mt-[1.5px]">
                {roleLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer (40px): Bold Spaced Student ID + Real Full-Width Scannable Barcode */}
      <div className="h-[40px] px-3.5 pb-[6px] pt-[3px] w-full flex flex-col justify-between relative z-10 border-t border-[#0284C7]/20 bg-white/30 flex-shrink-0">
        <div className="w-full flex items-baseline justify-between gap-2">
          <span className="font-sans text-[6.2px] font-extrabold uppercase tracking-[0.16em] text-[#0369A1] leading-none flex-shrink-0">
            IDENTITY NO.
          </span>
          <span className="font-mono font-black text-[10.5px] tracking-[0.12em] text-[#142B60] tabular-nums leading-none truncate">
            {displayId}
          </span>
        </div>
        <ScannableBarcode
          value={barcodeClean}
          className="h-[19px] w-full"
          fill="#142B60"
          showValue={false}
        />
      </div>
    </div>
  );
};
