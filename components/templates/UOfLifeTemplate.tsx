import React from 'react';
import { StudentInfo } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { formatCardSchoolTitle } from '../../lib/sampleData';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';

interface UOfLifeTemplateProps {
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

// Crisp Contactless Wave Arc Vector Icon
const ContactlessIcon = ({ className = 'w-5 h-5 text-white' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
    <path d="M7 16a6 6 0 0 1 0-8" />
    <path d="M11 19a10 10 0 0 1 0-14" />
    <path d="M15 22a14 14 0 0 1 0-20" />
  </svg>
);

export const UOfLifeTemplate: React.FC<UOfLifeTemplateProps> = ({
  studentInfo,
  side,
  avatarSide = 'right',
  forwardedRef,
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const fullName = (studentInfo.studentName || 'Alex Anderson').trim();
  const university = formatCardSchoolTitle(studentInfo.universityName, 'University of Life');
  const universityUpper = university.toUpperCase();
  const studentId = (studentInfo.studentId || '100012345-12345').trim();
  const barcodeClean = studentId.replace(/\s+/g, '') || '10001234512345';
  const courseLabel = (studentInfo.course || 'B.A. Liberal Studies').trim();
  const roleLabel = getCleanRoleLabel(studentInfo.status, 'STUDENT');
  const photoSrc = studentInfo.photo || '/assets/avatars/male_1.webp';

  const expiry = parseMatchingExpiryDate(
    studentInfo.validUntil,
    studentInfo.issueDate,
    studentInfo.academicYear,
    31,
    7
  );
  const expiryFormatted = `${String(expiry.monthIndex + 1).padStart(2, '0')}/${String(expiry.day).padStart(2, '0')}/${expiry.year}`;

  // Derive crisp academic/expiry year for the royal-blue contactless badge header
  const issueYearMatch = (studentInfo.academicYear || '').match(/20\d{2}/) || (studentInfo.issueDate || '').match(/20\d{2}/);
  const displayYear = issueYearMatch ? issueYearMatch[0] : String(expiry.year);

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
        className="id-card-container id-card-back shadow-xl bg-[#111827] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-white"
      >
        {/* Top Magnetic Stripe with Deep Maroon Trim */}
        <div className="w-full h-[28px] bg-black relative flex-shrink-0 flex items-center justify-between px-4 border-b-[2.5px] border-[#8B1E2D]">
          <span className="text-[6.8px] font-extrabold uppercase tracking-[0.18em] text-white/85">
            Smart Campus Student ID
          </span>
          <span className="font-mono text-[7.8px] font-bold text-emerald-400 tabular-nums">
            VALID THRU {expiryFormatted}
          </span>
        </div>

        {/* Dual Column Back Content */}
        <div className="flex-1 w-full flex flex-row relative z-10 px-3.5 py-2 gap-3 min-h-0">
          {/* Left Side: Terms, Contact & Signature */}
          <div className="flex-1 h-full flex flex-col justify-between pr-2.5 border-r border-white/15 min-w-0 text-left">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="bg-[#8B1E2D] w-1.5 h-3.5 rounded-[1px] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <SingleLineText fontSize={9.8} minFontSize={7.2} className="font-sans font-black uppercase tracking-[0.04em] text-white leading-snug text-left">
                    {universityUpper}
                  </SingleLineText>
                </div>
              </div>
              <div className="text-[6.8px] leading-[1.34] text-neutral-300 space-y-0.5 font-normal">
                <p>1. Official student pass for campus access, library, and transit.</p>
                <p>2. Non-transferable. Property of {university}.</p>
                <p className="text-amber-300 font-semibold truncate">
                  {studentInfo.phone || '+353 1 496 0000'} • {studentInfo.website || `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`}
                </p>
              </div>
            </div>

            {/* Signature & Synchronized Valid Thru Row */}
            <div className="pt-1.5 border-t border-white/15 flex justify-between items-end gap-2">
              <div className="flex-1 min-w-0">
                <span className="text-[5.5px] text-neutral-400 font-bold uppercase tracking-wider block leading-none">
                  Cardholder Signature
                </span>
                <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif italic text-white/95 leading-snug text-left mt-0.5">
                  {fullName}
                </SingleLineText>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-[5.5px] text-neutral-400 font-bold uppercase tracking-wider block leading-none">
                  ID Number
                </span>
                <span className="font-mono font-bold text-[8.2px] text-emerald-400 tabular-nums leading-tight block mt-0.5">
                  {studentId}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Contactless Status & Scannable Barcode */}
          <div className="w-[120px] h-full flex flex-col items-center justify-between text-center flex-shrink-0 py-0.5">
            <div className="flex items-center gap-1.5">
              <ContactlessIcon className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div className="text-left">
                <span className="text-[7.5px] font-black uppercase text-white block leading-tight">Contactless</span>
                <span className="text-[6px] text-neutral-400 block leading-tight">Smart Pass</span>
              </div>
            </div>

            <div className="w-full flex flex-col items-center">
              <ScannableBarcode
                value={barcodeClean}
                className="h-[24px] w-full"
                fill="#FFFFFF"
                showValue={false}
              />
              <span className="font-mono text-[7px] tracking-wider text-white/90 font-bold mt-1 tabular-nums truncate max-w-full">
                {studentId}
              </span>
            </div>

            <span className="text-[5.8px] text-neutral-400 uppercase tracking-[0.12em] font-mono leading-none">
              OFFICIAL CREDENTIAL
            </span>
          </div>
        </div>

        {/* Bottom Deep Maroon Accent Footer */}
        <div className="h-[14px] w-full bg-[#8B1E2D] px-4 flex items-center justify-between flex-shrink-0">
          <span className="text-[5.8px] tracking-[0.14em] font-mono text-white/90 uppercase truncate">
            {studentInfo.address || `${university} • Student Card Services`}
          </span>
          <span className="text-[6px] font-mono font-bold text-white tabular-nums flex-shrink-0">
            {displayYear}
          </span>
        </div>
      </div>
    );
  }

  // ===================== FRONT SIDE =====================
  return (
    <div
      ref={forwardedRef}
      className={`id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 text-[#111827] ${
        isAvatarLeft ? '!flex-row-reverse' : '!flex-row'
      }`}
    >
      {/* CREDENTIALS PANEL (60% Width): Dusty Rose Body + Deep Maroon Institutional Header */}
      <div
        className={`w-[60%] h-full flex flex-col relative bg-[#FBF2F4] overflow-hidden ${
          isAvatarLeft ? 'border-l border-[#8B1E2D]/20' : 'border-r border-[#8B1E2D]/20'
        }`}
      >
        {/* Subtle Heritage Dot Micro-Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.045] bg-[radial-gradient(#8B1E2D_1px,transparent_1px)] [background-size:6px_6px] z-0" />

        {/* Top Deep Maroon Institutional Header Band (38px) */}
        <div className="h-[38px] w-full bg-[#8B1E2D] px-3 flex items-center gap-2 relative z-10 flex-shrink-0 shadow-xs">
          {studentInfo.logo && (
            <div className="w-[24px] h-[24px] rounded-[2px] bg-white/95 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img src={studentInfo.logo} alt={university} className="w-full h-full object-contain" />
            </div>
          )}
          <div className="flex-1 min-w-0 text-left">
            <SingleLineText
              fontSize={13.5}
              minFontSize={8.8}
              className="font-sans font-black uppercase tracking-[0.04em] text-white leading-snug text-left"
            >
              {universityUpper}
            </SingleLineText>
          </div>
        </div>

        {/* High-Signal Balanced Credentials Body (Zero Cramped Micro-Rows, Zero Dead Gaps) */}
        <div className="flex-1 px-3 py-2.5 flex flex-col justify-between relative z-10 text-left min-h-0">
          {/* Cardholder Full Name */}
          <div className="min-w-0">
            <span className="font-sans text-[6.2px] text-[#8B1E2D]/80 font-extrabold uppercase tracking-[0.11em] block leading-none">
              STUDENT NAME / AINM
            </span>
            <SingleLineText
              fontSize={15}
              minFontSize={9.8}
              className="font-sans font-black uppercase tracking-[0.01em] text-[#111827] leading-snug text-left mt-[2px]"
            >
              {fullName}
            </SingleLineText>
          </div>

          {/* Academic Program / Course */}
          <div className="min-w-0">
            <span className="font-sans text-[6.2px] text-[#8B1E2D]/80 font-extrabold uppercase tracking-[0.11em] block leading-none">
              PROGRAM / CÚRSA
            </span>
            <SingleLineText
              fontSize={10.5}
              minFontSize={7.8}
              className="font-sans font-bold text-[#1F2937] leading-snug text-left mt-[1.5px]"
            >
              {courseLabel}
            </SingleLineText>
          </div>

          {/* Student ID Number */}
          <div className="min-w-0">
            <span className="font-sans text-[6.2px] text-[#8B1E2D]/80 font-extrabold uppercase tracking-[0.11em] block leading-none">
              STUDENT ID / UIMHIR
            </span>
            <SingleLineText
              fontSize={11.8}
              minFontSize={8.8}
              className="font-mono font-black text-[#8B1E2D] tabular-nums tracking-[0.03em] leading-snug text-left mt-[1.5px]"
            >
              {studentId}
            </SingleLineText>
          </div>

          {/* Seamlessly Blended Native Footer Row: VALID THRU + Classification */}
          <div className="pt-[6px] border-t border-[#8B1E2D]/20 flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="font-sans text-[6px] text-[#6B7280] font-extrabold uppercase tracking-[0.11em] block leading-none">
                VALID THRU / DÁTA ÉAGA
              </span>
              <span className="font-mono font-extrabold text-[11px] text-[#111827] tabular-nums leading-tight block mt-[1.5px]">
                {expiryFormatted}
              </span>
            </div>

            <div className="text-right flex-shrink-0">
              <span className="font-sans text-[6px] text-[#6B7280] font-extrabold uppercase tracking-[0.1em] block leading-none">
                ROLE
              </span>
              <span className="font-sans font-black text-[9.5px] uppercase tracking-[0.06em] text-[#8B1E2D] leading-tight block mt-[1.5px]">
                {roleLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* PORTRAIT & CONTACTLESS PANEL (40% Width): Rich Royal Blue Smart-Card Gradient */}
      <div className="w-[40%] h-full flex flex-col justify-between px-2.5 py-2.5 relative bg-gradient-to-b from-[#0F1E3D] via-[#162E61] to-[#1D3B82] text-white overflow-hidden flex-shrink-0">
        {/* Subtle Architectural Diagonal Light Sheen */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.12]"
          style={{
            background:
              'linear-gradient(135deg, transparent 20%, rgba(255,255,255,0.45) 48%, transparent 52%, transparent 74%, rgba(34,197,94,0.35) 100%)',
          }}
        />

        {/* Top Academic Year Header */}
        <div className="flex items-center justify-between relative z-10 flex-shrink-0">
          <span className="font-sans text-[6.5px] font-extrabold uppercase tracking-[0.14em] text-blue-200/85">
            PASS
          </span>
          <span className="font-mono font-black text-[15.5px] tracking-[0.04em] text-white tabular-nums leading-none drop-shadow-xs">
            {displayYear}
          </span>
        </div>

        {/* Generous Tall Portrait (90x112px) with Signature Crisp Emerald Smart-Card Halo */}
        <div className="relative z-10 flex items-center justify-center my-auto">
          <div
            className="w-[90px] h-[112px] bg-white rounded-[3px] p-[2px] overflow-hidden"
            style={{
              border: '2px solid #22C55E',
              boxShadow: '0 0 12px rgba(34, 197, 94, 0.5), 0 0 4px rgba(34, 197, 94, 0.75)',
            }}
          >
            <img
              src={photoSrc}
              alt={fullName}
              className="w-full h-full object-cover object-top rounded-[1.5px]"
              referrerPolicy="no-referrer"
              onError={handlePhotoError}
            />
          </div>
        </div>

        {/* Bottom Contactless Symbol & Label */}
        <div className="flex items-center justify-center gap-1.5 relative z-10 flex-shrink-0">
          <ContactlessIcon className="w-4 h-4 text-emerald-300 flex-shrink-0" />
          <span className="font-sans font-bold text-[9.5px] text-white tracking-[0.03em] leading-none">
            Contactless
          </span>
        </div>
      </div>
    </div>
  );
};
