import React from 'react';
import { StudentInfo, IdCardTemplate } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { parseMatchingExpiryDate } from './NewReferenceTemplates';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface AsiaPacificTemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  template: Extract<IdCardTemplate, 'nthu' | 'ntu' | 'nccu' | 'nus'>;
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const getSchoolAcronym = (uniName: string, fallback: string): string => {
  const clean = uniName.trim();
  if (!clean) return fallback;
  const skipWords = new Set(['of', 'the', 'and', 'in', 'at', 'for', 'de', 'du', 'des', 'la', 'le', 'et']);
  const words = clean.split(/[\s\-&,]+/).filter((w) => w.length > 0);
  const significant = words.filter((w) => !skipWords.has(w.toLowerCase()));
  const pool = significant.length >= 2 ? significant : words;
  if (pool.length === 1) return pool[0].slice(0, 4).toUpperCase();
  return pool
    .slice(0, 4)
    .map((w) => w[0].toUpperCase())
    .join('');
};

const splitSchoolTwoLines = (uniName: string): [string, string] => {
  const words = uniName.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) return [uniName.trim(), ''];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
};

// =========================================================================
// CUSTOM BESPOKE EMBLEMS & ARTWORK SVGs (100% Vector, Crisp at 4x Export)
// =========================================================================

// 1. NTHU Purple Winged Bell-Crest Emblem
const NthuWingedCrestSvg: React.FC<{ className?: string }> = ({ className = 'w-11 h-7' }) => (
  <svg viewBox="0 0 88 52" fill="none" className={className} aria-hidden="true">
    {/* Symmetrical Stylized Wings */}
    <path
      d="M4 17 L24 10 L36 16 L36 22 L23 16 L8 22 Z"
      fill="#6A2B8F"
    />
    <path
      d="M11 25 L24 20 L35 25 L35 30 L24 25 L15 29 Z"
      fill="#7B3AA3"
    />
    <path
      d="M84 17 L64 10 L52 16 L52 22 L65 16 L80 22 Z"
      fill="#6A2B8F"
    />
    <path
      d="M77 25 L64 20 L53 25 L53 30 L64 25 L73 29 Z"
      fill="#7B3AA3"
    />
    {/* Central Academic Shield / Bell */}
    <path
      d="M32 10 C38 7, 50 7, 56 10 L56 31 C56 40, 44 48, 44 48 C44 48, 32 40, 32 31 Z"
      fill="#662483"
    />
    {/* Geometric Seal Strokes Inside Shield */}
    <g stroke="#F8F5FC" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="38" y1="15" x2="50" y2="15" />
      <line x1="44" y1="12" x2="44" y2="38" />
      <line x1="37" y1="21" x2="51" y2="21" />
      <rect x="38.5" y="25" width="11" height="6" rx="0.8" fill="none" />
      <line x1="39.5" y1="35" x2="48.5" y2="35" />
    </g>
  </svg>
);

// 2. NTHU Scalloped Sunburst Academic Watermark Seal
const NthuSunburstSealSvg: React.FC<{ className?: string }> = ({ className = 'w-[106px] h-[106px]' }) => {
  const spikes = 36;
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 49 : 43.5;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(angle)).toFixed(2)},${(50 + r * Math.sin(angle)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <polygon points={pts.join(' ')} stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="rgba(255,255,255,0.14)" />
      <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.78)" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="28" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="19" stroke="rgba(255,255,255,0.68)" strokeWidth="1" />
      <circle cx="50" cy="50" r="10.5" stroke="rgba(255,255,255,0.75)" strokeWidth="1.1" />
      {/* 8 Radial Academic Quadrant Spokes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 50 + 10.5 * Math.cos(rad);
        const y1 = 50 + 10.5 * Math.sin(rad);
        const x2 = 50 + 28 * Math.cos(rad);
        const y2 = 50 + 28 * Math.sin(rad);
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.58)" strokeWidth="0.9" />;
      })}
      {/* Center 5-Point Star */}
      <polygon
        points="50,42 52.1,47.2 57.6,47.5 53.3,51 54.7,56.4 50,53.3 45.3,56.4 46.7,51 42.4,47.5 47.9,47.2"
        fill="rgba(255,255,255,0.78)"
      />
      {/* Ring Decorative Dots */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={`d-${deg}`}
            cx={50 + 33 * Math.cos(rad)}
            cy={50 + 33 * Math.sin(rad)}
            r="1.35"
            fill="rgba(255,255,255,0.75)"
          />
        );
      })}
    </svg>
  );
};

// 3. NTU Heraldic Shield Crest (Crimson Chief + Stars + Gold/Navy Lion)
const NtuHeraldicShieldSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-9' }) => (
  <svg viewBox="0 0 64 74" fill="none" className={className} aria-hidden="true">
    {/* Shield Base */}
    <path
      d="M5 4 H59 V35 C59 53 45 65 32 70 C19 65 5 53 5 35 Z"
      fill="#FFFFFF"
      stroke="#8C96A8"
      strokeWidth="2.2"
    />
    {/* Crimson Chief Band */}
    <path d="M6.2 5.2 H57.8 V24 H6.2 Z" fill="#C22737" />
    {/* Three Golden Stars / Atoms in Chief */}
    {[17, 32, 47].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="14.5" r="2.2" fill="#F4C753" />
        <ellipse cx={cx} cy="14.5" rx="5.2" ry="2.2" stroke="#F8DF95" strokeWidth="0.9" transform={`rotate(30 ${cx} 14.5)`} />
        <ellipse cx={cx} cy="14.5" rx="5.2" ry="2.2" stroke="#F8DF95" strokeWidth="0.9" transform={`rotate(-30 ${cx} 14.5)`} />
      </g>
    ))}
    {/* Navy Accent Crest & Stylized Gold Lion Rampant */}
    <path
      d="M21 50 C20 42 23 33 30 31 C35 29.5 41 31 44 36 C46 40 44 46 39 48 L45 55 L38 56 L33 49 L27 56 L21 55 Z"
      fill="#D7A134"
      stroke="#1A2B5C"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="29" cy="36.5" r="5" fill="#1A2B5C" />
    <circle cx="29" cy="36.5" r="2.2" fill="#F4C753" />
    {/* Base Ribbon Wave */}
    <path d="M16 58 Q32 64 48 58" stroke="#1A2B5C" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

// 4. NTU Signature Low-Poly Geometric Lion & Mountain Horizon Artwork
const NtuLowPolyLionArtSvg: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => (
  <svg
    viewBox="0 0 324 204"
    fill="none"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full pointer-events-none z-0"
    style={{ transform: mirrored ? 'scaleX(-1)' : undefined }}
    aria-hidden="true"
  >
    {/* Bottom Low-Poly Mountain Horizon Strip */}
    <polygon points="0,204 22,168 46,204" fill="#B52B27" />
    <polygon points="22,168 62,188 46,204" fill="#8E2228" />
    <polygon points="46,204 62,188 94,204" fill="#D45735" />
    <polygon points="62,188 106,196 94,204" fill="#A22C34" />
    <polygon points="94,204 126,184 148,204" fill="#3B82B6" />
    <polygon points="126,184 156,193 148,204" fill="#C97E53" />
    <polygon points="148,204 156,193 184,204" fill="#1D5A96" />
    <polygon points="184,204 208,191 226,204" fill="#9BB5CF" />
    <polygon points="208,191 240,180 232,204" fill="#C49A6C" />

    {/* Iconic Low-Poly Seated Lion on Right Edge */}
    {/* Lion Crown / Mane Top */}
    <polygon points="264,72 280,62 292,72" fill="#8C4B3B" />
    <polygon points="280,62 296,65 292,72" fill="#B24A2E" />
    <polygon points="252,82 264,72 271,86" fill="#A62B2A" />
    <polygon points="264,72 292,72 278,86" fill="#C85B32" />
    <polygon points="292,72 306,84 290,89" fill="#8C2A2B" />

    {/* Lion Face Facets */}
    <polygon points="271,86 278,86 274,97" fill="#D87D44" />
    <polygon points="278,86 290,89 283,99" fill="#E69D52" />
    <polygon points="271,86 274,97 262,96" fill="#63262A" />
    <polygon points="274,97 283,99 278,108" fill="#1E2538" />
    <polygon points="262,96 274,97 266,108" fill="#C1482D" />
    <polygon points="283,99 294,97 290,108" fill="#B33B2E" />
    <polygon points="266,108 278,108 275,116" fill="#2A2633" />
    <polygon points="278,108 290,108 286,116" fill="#5D2A2C" />

    {/* Lion Flowing Mane & Shoulders */}
    <polygon points="252,82 262,96 247,104" fill="#D96B38" />
    <polygon points="247,104 262,96 258,118" fill="#B9402B" />
    <polygon points="258,118 266,108 275,116" fill="#D98B45" />
    <polygon points="290,89 306,84 303,104" fill="#512A36" />
    <polygon points="294,97 303,104 290,108" fill="#D57D40" />
    <polygon points="290,108 303,104 301,126" fill="#A62A2D" />
    <polygon points="275,116 286,116 281,134" fill="#C46A3B" />

    {/* Lion Geometric Chest & Body (Cobalt Blue, Sky Cyan, Crimson & Warm Cream) */}
    <polygon points="247,104 258,118 244,132" fill="#D6DEE8" />
    <polygon points="244,132 258,118 262,146" fill="#2D78B4" />
    <polygon points="258,118 275,116 268,144" fill="#D48B4A" />
    <polygon points="268,144 275,116 281,134" fill="#B94B30" />
    <polygon points="281,134 301,126 289,154" fill="#1C5293" />
    <polygon points="301,126 316,136 306,158" fill="#B52B27" />
    <polygon points="244,132 262,146 248,164" fill="#1F5E9C" />
    <polygon points="262,146 278,154 264,174" fill="#E4E9F0" />
    <polygon points="268,144 281,134 289,154" fill="#D99B56" />
    <polygon points="289,154 306,158 294,178" fill="#2CA0CE" />
    <polygon points="306,158 318,162 311,188" fill="#16305E" />

    {/* Lion Lower Paws & Base Anchor */}
    <polygon points="232,204 248,164 264,174" fill="#C8D6E5" />
    <polygon points="232,204 264,174 266,204" fill="#467EB4" />
    <polygon points="264,174 278,154 284,186" fill="#B72B2E" />
    <polygon points="264,174 284,186 266,204" fill="#183364" />
    <polygon points="278,154 294,178 284,186" fill="#D86F3A" />
    <polygon points="284,186 294,178 302,204" fill="#1F4D8C" />
    <polygon points="266,204 284,186 302,204" fill="#14284E" />
    <polygon points="294,178 311,188 302,204" fill="#3294C5" />
    <polygon points="302,204 311,188 320,204" fill="#8C232B" />
  </svg>
);

// 5. NCCU Indigo Plum-Blossom 5-Petal Academic Emblem
const NccuPlumEmblemSvg: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* 5 Overlapping Plum Blossom Petals */}
    {[0, 72, 144, 216, 288].map((deg) => {
      const rad = ((deg - 90) * Math.PI) / 180;
      const cx = 32 + 12.5 * Math.cos(rad);
      const cy = 32 + 12.5 * Math.sin(rad);
      return (
        <circle
          key={deg}
          cx={cx}
          cy={cy}
          r="15"
          fill="#32388F"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
      );
    })}
    {/* Inner Concentric Blossom Core */}
    <circle cx="32" cy="32" r="16.5" fill="#32388F" />
    <circle cx="32" cy="32" r="13.5" fill="#FFFFFF" />
    <circle cx="32" cy="32" r="11" fill="#C43B3E" />
    {/* Geometric Seal Strokes Inside Crimson Core */}
    <g stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round">
      <line x1="26" y1="27" x2="38" y2="27" />
      <line x1="32" y1="24" x2="32" y2="39" />
      <line x1="27" y1="32" x2="37" y2="32" />
      <line x1="28" y1="27" x2="28" y2="37" />
      <line x1="36" y1="27" x2="36" y2="37" />
      <line x1="26" y1="37" x2="38" y2="37" />
    </g>
  </svg>
);

// 6. NUS Heraldic Shield Crest (Open Book + Interlocking Rings + Lion)
const NusHeraldicCrestSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-9' }) => (
  <svg viewBox="0 0 64 74" fill="none" className={className} aria-hidden="true">
    {/* Shield Outer Frame */}
    <path
      d="M5 4 H59 V35 C59 53 45 65 32 70 C19 65 5 53 5 35 Z"
      fill="#FFFFFF"
      stroke="#0C2340"
      strokeWidth="2.4"
    />
    {/* Navy Chief */}
    <path d="M6.2 5.2 H57.8 V25 H6.2 Z" fill="#0C2340" />
    {/* Open Book (Top Left of Chief) */}
    <path d="M12 10 L21 11.5 V20.5 L12 19 Z" fill="#FFFFFF" />
    <path d="M30 10 L21 11.5 V20.5 L30 19 Z" fill="#E8EEF5" />
    <line x1="14.5" y1="13.5" x2="19" y2="14.2" stroke="#0C2340" strokeWidth="1.2" />
    <line x1="14.5" y1="16.5" x2="19" y2="17.2" stroke="#0C2340" strokeWidth="1.2" />
    <line x1="23" y1="14.2" x2="27.5" y2="13.5" stroke="#0C2340" strokeWidth="1.2" />
    <line x1="23" y1="17.2" x2="27.5" y2="16.5" stroke="#0C2340" strokeWidth="1.2" />
    {/* Three Interlocking Golden Rings (Top Right of Chief) */}
    <circle cx="44" cy="13" r="4" stroke="#E88B28" strokeWidth="1.7" />
    <circle cx="40.5" cy="18" r="4" stroke="#E88B28" strokeWidth="1.7" />
    <circle cx="47.5" cy="18" r="4" stroke="#E88B28" strokeWidth="1.7" />
    {/* Heraldic Orange & Navy Lion Passant */}
    <path
      d="M17 44 C19 36 25 32 33 34 C40 35.5 46 39 49 44 L45 55 H39 L37 47 L28 47 L26 55 H20 Z"
      fill="#D95E18"
      stroke="#0C2340"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="39" r="5" fill="#0C2340" />
    <circle cx="24" cy="39" r="2.1" fill="#F4B254" />
  </svg>
);

export const AsiaPacificTemplates: React.FC<AsiaPacificTemplateProps> = ({
  studentInfo,
  side,
  template,
  avatarSide = 'right',
  forwardedRef
}) => {
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'National University');
  const fullName = (studentInfo.studentName || 'ALEXANDER CHEN').trim();
  const displayId = (studentInfo.studentId || 'U2435017K').trim();
  const barcodeValue = displayId.replace(/[^A-Za-z0-9-]/g, '') || '02101068412';
  const photoUrl = studentInfo.photo || '/assets/avatars/male_1.webp';
  const courseLabel = (studentInfo.course || 'Department of Electrical Engineering').trim();

  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 30, 7);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const expiryMonthYear = `${String(exp.monthIndex + 1).padStart(2, '0')}/${exp.year}`;
  const rawAcademicYear = (studentInfo.academicYear || `${exp.year - 1}/${exp.year}`).trim();
  const yearMatches = rawAcademicYear.match(/\d{4}/g);
  const termRange =
    yearMatches && yearMatches.length >= 2
      ? `${yearMatches[0]}/${yearMatches[1]}`
      : `${exp.year - 1}/${exp.year}`;

  const signatureName = fullName
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const handlePhotoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = '1';
      img.src = '/assets/avatars/male_1.webp';
    }
  };

  // =========================================================================
  // 1. NTHU — Lavender Academic Seal + Winged Purple Crest + Wide Barcode
  // =========================================================================
  if (template === 'nthu') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#F5F1FA] overflow-hidden relative rounded-xl border border-purple-200 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1F1A2C]"
        >
          {/* Deep Royal Purple Magnetic Stripe */}
          <div className="w-full h-[27px] bg-[#2D1742] border-b-[3px] border-[#6A2B8F] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-purple-100/95">
              Official Student Identification
            </span>
            <span className="font-serif italic text-[8px] font-bold text-purple-200">
              Student ID Card
            </span>
          </div>

          {/* Faint Sunburst Seal Watermark */}
          <div className="absolute right-4 top-9 opacity-45 pointer-events-none">
            <NthuSunburstSealSvg className="w-[96px] h-[96px]" />
          </div>

          <div className="relative z-10 px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-[#6A2B8F]/25 pb-1.5 gap-2">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-5 h-5 object-contain flex-shrink-0" />
                ) : (
                  <NthuWingedCrestSvg className="w-7 h-4 flex-shrink-0" />
                )}
                <SingleLineText fontSize={10.5} minFontSize={7.8} className="font-serif italic font-bold text-[#3B1858] leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1 flex-shrink-0">
                <span className="text-[6.2px] font-extrabold uppercase tracking-[0.1em] text-[#5B2C82]">VALID THRU</span>
                <span className="font-mono text-[9.5px] font-black text-[#1F1A2C] tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            <p className="text-[7.2px] text-slate-700 leading-[1.35]">
              This card is the official property of <span className="font-bold text-[#4C1D70]">{cleanUniName}</span> and is non-transferable. Present upon request for library privileges, laboratory entry, and campus transit services.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-white/90 border border-[#6A2B8F]/20 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.12em] text-[#6A2B8F] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={7.2} minFontSize={5.8} className="text-slate-700 font-medium leading-snug text-left">
                  {studentInfo.address || 'Office of Academic Affairs & Registrar'}
                </SingleLineText>
                <SingleLineText fontSize={6.6} minFontSize={5.5} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+886-3-5715131'} • ${studentInfo.website || 'www.nthu.edu.tw'}`}
                </SingleLineText>
              </div>
              <div className="w-[104px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[25px] bg-white border border-purple-200 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={10} minFontSize={7.5} className="font-serif italic text-slate-800 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.8px] uppercase tracking-[0.12em] text-[#5B2C82] mt-0.5 font-bold">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-4 py-1.5 bg-white border-t border-purple-200 flex items-center justify-between gap-2.5 flex-shrink-0">
            <ScannableBarcode value={barcodeValue} className="h-[22px] w-44 flex-shrink-0" fill="#1A1523" showValue={false} />
            <span className="font-mono text-[9.5px] font-black tracking-[0.08em] text-[#4C1D70] tabular-nums">{displayId}</span>
          </div>
        </div>
      );
    }

    // NTHU FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-purple-300/70 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1A1622]"
        style={{
          background: 'linear-gradient(150deg, #E2D8EE 0%, #EDE7F5 46%, #DAD0E8 100%)',
        }}
      >
        {/* Iconic White Scalloped Sunburst Academic Seal Watermark */}
        <div
          className={`absolute top-[52px] pointer-events-none z-0 ${
            isAvatarLeft ? 'left-[82px]' : 'right-[82px]'
          }`}
        >
          <NthuSunburstSealSvg className="w-[116px] h-[116px]" />
        </div>

        {/* Main Card Frame */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-3.5 pt-2.5 pb-2 min-h-0">
          {/* Top Institutional Header: Purple Winged Crest + Calligraphic Italic Serif Title */}
          <div className="flex items-center gap-2.5 pb-1.5 border-b border-[#6A2B8F]/20 flex-shrink-0 min-w-0">
            {studentInfo.logo ? (
              <img
                src={studentInfo.logo}
                alt={cleanUniName}
                className="w-8 h-8 object-contain flex-shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <NthuWingedCrestSvg className="w-11 h-7 flex-shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <SingleLineText
                fontSize={17.5}
                minFontSize={11}
                className="font-serif italic font-bold text-[#1C1726] tracking-[0.01em] leading-snug text-left"
              >
                {cleanUniName}
              </SingleLineText>
            </div>
          </div>

          {/* Body Row: Structured Details + Barcode Column | Framed Portrait + Label Column */}
          <div className={`flex-1 flex items-stretch justify-between gap-2.5 pt-2 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Details + Wide Bottom Barcode Column */}
            <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
              {/* Name & Student ID Row */}
              <div className="flex items-start justify-between gap-2 min-w-0">
                <div className="flex-1 min-w-0">
                  <span className="block text-[6.8px] font-bold uppercase tracking-[0.08em] text-[#4C3864] leading-none">
                    Name
                  </span>
                  <SingleLineText
                    fontSize={15}
                    minFontSize={10}
                    className="font-sans font-black text-[#120F18] leading-snug text-left mt-0.5"
                  >
                    {fullName}
                  </SingleLineText>
                </div>
                <div className="flex-shrink-0 text-right max-w-[96px]">
                  <span className="block text-[6.8px] font-bold uppercase tracking-[0.08em] text-[#4C3864] leading-none">
                    Student ID
                  </span>
                  <SingleLineText
                    fontSize={11.5}
                    minFontSize={8.5}
                    className="font-mono font-extrabold text-[#120F18] tabular-nums leading-snug text-right mt-0.5"
                  >
                    {displayId}
                  </SingleLineText>
                </div>
              </div>

              {/* Department / Institute */}
              <div className="min-w-0">
                <span className="block text-[6.8px] font-bold uppercase tracking-[0.08em] text-[#4C3864] leading-none">
                  Institute / Department
                </span>
                <SingleLineText
                  fontSize={10.8}
                  minFontSize={8}
                  className="font-sans font-bold text-[#1A1622] leading-snug text-left mt-0.5"
                >
                  {courseLabel}
                </SingleLineText>
              </div>

              {/* Program / Seamless Native VALID THRU Row */}
              <div className="flex items-baseline justify-between gap-2 min-w-0">
                <span className="text-[7.2px] font-extrabold uppercase tracking-[0.12em] text-[#5B2C82]">
                  VALID THRU
                </span>
                <span className="font-mono text-[10.8px] font-black text-[#1A1622] tabular-nums leading-snug">
                  {expiryFormatted}
                </span>
              </div>

              {/* Signature Wide Crisp Code 128 Barcode + Digits */}
              <div className="pt-0.5 min-w-0">
                <ScannableBarcode
                  value={barcodeValue}
                  className="h-[24px] w-full"
                  fill="#0D0B12"
                  showValue={false}
                />
                <SingleLineText
                  fontSize={9.5}
                  minFontSize={7.8}
                  className="font-mono font-extrabold tracking-[0.14em] text-[#1A1622] tabular-nums leading-snug text-center mt-0.5"
                >
                  {displayId}
                </SingleLineText>
              </div>
            </div>

            {/* Right/Left Crisp White-Framed Portrait + Clean Institutional Caption */}
            <div className="w-[86px] flex-shrink-0 flex flex-col items-center justify-between">
              <div className="w-[86px] h-[108px] bg-white p-[2.5px] rounded-[2px] shadow-xs border border-purple-200/80">
                <div className="w-full h-full overflow-hidden bg-slate-100">
                  <img
                    src={photoUrl}
                    alt={fullName}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={handlePhotoError}
                  />
                </div>
              </div>
              <div className="w-full text-center pt-1">
                <span className="block text-[10.5px] font-serif font-black tracking-[0.12em] text-[#3B1858] leading-snug">
                  STUDENT
                </span>
                <span className="block text-[7px] font-semibold tracking-[0.04em] text-[#4C3864] leading-snug">
                  Student ID Card
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. NTU — Crisp Pearl Canvas + Heraldic Shield + Low-Poly Geometric Lion
  // =========================================================================
  if (template === 'ntu') {
    const [uniLine1, uniLine2] = splitSchoolTwoLines(cleanUniName);
    const locationSubtitle = (studentInfo.location || 'SINGAPORE').split(',').pop()?.trim().toUpperCase() || 'SINGAPORE';

    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#F7F8FA] overflow-hidden relative rounded-xl border border-slate-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#182442]"
        >
          {/* Deep Navy Magnetic Stripe with Crimson Accent */}
          <div className="w-full h-[27px] bg-[#182442] border-b-[3px] border-[#C22737] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-white/95">
              Official Campus Matriculation Card
            </span>
            <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
              STUDENT
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 gap-2">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-5 h-5 object-contain flex-shrink-0" />
                ) : (
                  <NtuHeraldicShieldSvg className="w-5 h-6 flex-shrink-0" />
                )}
                <SingleLineText fontSize={10.5} minFontSize={7.8} className="font-sans font-extrabold uppercase tracking-wide text-[#182442] leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1 flex-shrink-0">
                <span className="text-[6.2px] font-extrabold uppercase tracking-[0.1em] text-[#C22737]">VALID THRU</span>
                <span className="font-mono text-[9.5px] font-black text-[#182442] tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            <p className="text-[7.2px] text-slate-600 leading-[1.35]">
              This matriculation card remains the property of <span className="font-bold text-[#182442]">{cleanUniName}</span>. It must be carried at all times on campus for examination verification, library loans, and facility access.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-white border border-slate-200 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.12em] text-[#C22737] leading-none mb-0.5">
                  Return if found:
                </p>
                <SingleLineText fontSize={7.2} minFontSize={5.8} className="text-slate-700 font-medium leading-snug text-left">
                  {studentInfo.address || 'Office of Academic Services & Student Life'}
                </SingleLineText>
                <SingleLineText fontSize={6.6} minFontSize={5.5} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+65 6791 1744'} • ${studentInfo.website || 'www.ntu.edu.sg'}`}
                </SingleLineText>
              </div>
              <div className="w-[104px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[25px] bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={10} minFontSize={7.5} className="font-serif italic text-slate-800 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.8px] uppercase tracking-[0.12em] text-slate-500 mt-0.5 font-bold">
                  Holder Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2.5 flex-shrink-0">
            <ScannableBarcode value={barcodeValue} className="h-[22px] w-44 flex-shrink-0" fill="#182442" showValue={false} />
            <span className="font-mono text-[9.5px] font-black tracking-[0.08em] text-[#182442] tabular-nums">{displayId}</span>
          </div>
        </div>
      );
    }

    // NTU FRONT (Reference places portrait on left & geometric lion on right; mirrors cleanly on avatarSide toggle)
    // When isAvatarLeft is true: portrait is LEFT, low-poly lion is RIGHT (exact reference layout)
    // When isAvatarLeft is false: portrait is RIGHT, low-poly lion is LEFT (mirrored cleanly!)
    const showPortraitOnLeft = isAvatarLeft;

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-slate-300/90 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1A2647]"
        style={{
          background: 'linear-gradient(180deg, #FAFAFB 0%, #F4F5F7 100%)',
        }}
      >
        {/* Signature Low-Poly Geometric Lion & Mountain Horizon */}
        <NtuLowPolyLionArtSvg mirrored={!showPortraitOnLeft} />

        {/* Foreground Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-3.5 pt-2.5 pb-4 min-h-0">
          {/* Top Row: Heraldic Shield + Stacked Navy Wordmark | Bold Navy STUDENT */}
          <div className={`flex items-start justify-between gap-2 min-w-0 ${showPortraitOnLeft ? 'flex-row' : 'flex-row-reverse'}`}>
            <div className={`flex items-center gap-2 min-w-0 flex-1 ${showPortraitOnLeft ? 'flex-row' : 'flex-row-reverse'}`}>
              {studentInfo.logo ? (
                <img
                  src={studentInfo.logo}
                  alt={cleanUniName}
                  className="w-8 h-9 object-contain flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <NtuHeraldicShieldSvg className="w-8 h-9 flex-shrink-0" />
              )}
              <div className={`flex-1 min-w-0 ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}>
                <SingleLineText
                  fontSize={uniLine2 ? 12.5 : 14.5}
                  minFontSize={8.5}
                  className={`font-sans font-extrabold uppercase tracking-[0.04em] text-[#1D294D] leading-tight ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                >
                  {uniLine1}
                </SingleLineText>
                {uniLine2 && (
                  <SingleLineText
                    fontSize={12.5}
                    minFontSize={8.5}
                    className={`font-sans font-extrabold uppercase tracking-[0.04em] text-[#1D294D] leading-tight ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                  >
                    {uniLine2}
                  </SingleLineText>
                )}
                <div className={`mt-0.5 pt-0.5 border-t border-[#C22737]/55 inline-block max-w-full`}>
                  <SingleLineText
                    fontSize={7.8}
                    minFontSize={6.5}
                    className={`font-sans font-bold uppercase tracking-[0.22em] text-[#C22737] leading-none ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                  >
                    {locationSubtitle}
                  </SingleLineText>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 pt-0.5">
              <span className="block font-sans font-black text-[13.5px] uppercase tracking-[0.06em] text-[#1D294D] leading-none">
                STUDENT
              </span>
            </div>
          </div>

          {/* Main Identity Zone (Keeps generous clear space from the low-poly lion sculpture) */}
          <div
            className={`flex-1 flex items-center gap-3 pt-1.5 min-h-0 ${
              showPortraitOnLeft ? 'flex-row pr-[62px]' : 'flex-row-reverse pl-[62px]'
            }`}
          >
            {/* Clean Framed Studio Portrait */}
            <div className="w-[82px] h-[102px] flex-shrink-0 bg-white p-[1.5px] rounded-[2px] shadow-xs border border-slate-300/80 overflow-hidden">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={handlePhotoError}
              />
            </div>

            {/* Bold Structured Cardholder Identity Block */}
            <div className={`flex-1 min-w-0 h-[102px] flex flex-col justify-between py-0.5 ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}>
              <div>
                <SingleLineText
                  fontSize={13.5}
                  minFontSize={9.5}
                  className={`font-mono font-black text-[#1D294D] tracking-[0.03em] tabular-nums leading-snug ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                >
                  {displayId}
                </SingleLineText>
                <SingleLineText
                  fontSize={15}
                  minFontSize={10}
                  className={`font-sans font-black text-[#0F172A] leading-snug mt-0.5 ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                >
                  {fullName}
                </SingleLineText>
              </div>

              <div className="min-w-0">
                <span className="block text-[6.5px] font-bold uppercase tracking-[0.12em] text-slate-500 leading-none">
                  Programme
                </span>
                <SingleLineText
                  fontSize={10.2}
                  minFontSize={7.8}
                  className={`font-sans font-bold text-[#273659] leading-snug mt-0.5 ${showPortraitOnLeft ? 'text-left' : 'text-right'}`}
                >
                  {courseLabel}
                </SingleLineText>
              </div>

              {/* Seamless Native Crimson/Navy VALID THRU Lockup */}
              <div className={`flex items-baseline gap-1.5 ${showPortraitOnLeft ? 'justify-start' : 'justify-end'}`}>
                <span className="text-[6.8px] font-extrabold uppercase tracking-[0.12em] text-[#C22737]">
                  VALID THRU
                </span>
                <span className="font-mono text-[10.8px] font-black text-[#1D294D] tabular-nums leading-snug">
                  {expiryFormatted}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. NCCU — Botanical Apple-Lime Gradient + Watercolor Campus Hall + Plum Crest
  // =========================================================================
  if (template === 'nccu') {
    if (side === 'back') {
      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#F6FBF0] overflow-hidden relative rounded-xl border border-lime-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#1A2C16]"
        >
          {/* Deep Forest-Olive Magnetic Stripe with Apple-Lime Accent */}
          <div className="w-full h-[27px] bg-[#1E3317] border-b-[3px] border-[#76B835] flex items-center justify-between px-4 flex-shrink-0">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-lime-100/95">
              Official Student Identification
            </span>
            <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-lime-300">
              STUDENT
            </span>
          </div>

          <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
            <div className="flex items-center justify-between border-b border-[#76B835]/35 pb-1.5 gap-2">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                {studentInfo.logo ? (
                  <img src={studentInfo.logo} alt={cleanUniName} className="w-5 h-5 object-contain flex-shrink-0" />
                ) : (
                  <NccuPlumEmblemSvg className="w-5 h-5 flex-shrink-0" />
                )}
                <SingleLineText fontSize={10.5} minFontSize={7.8} className="font-serif font-bold text-[#1D3517] leading-snug text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1 flex-shrink-0">
                <span className="text-[6.2px] font-extrabold uppercase tracking-[0.1em] text-[#356318]">VALID THRU</span>
                <span className="font-mono text-[9.5px] font-black text-[#1A2C16] tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            <p className="text-[7.2px] text-slate-700 leading-[1.35]">
              This card is issued by <span className="font-bold text-[#254B14]">{cleanUniName}</span> for personal academic identification, library borrowing, campus shuttle access, and student facility entry.
            </p>

            <div className="flex items-end justify-between gap-2.5">
              <div className="flex-1 bg-white border border-[#76B835]/30 rounded-[4px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.12em] text-[#3B6D1A] leading-none mb-0.5">
                  Return if found:
                </p>
                <SingleLineText fontSize={7.2} minFontSize={5.8} className="text-slate-700 font-medium leading-snug text-left">
                  {studentInfo.address || 'Office of Academic Affairs, Registration Division'}
                </SingleLineText>
                <SingleLineText fontSize={6.6} minFontSize={5.5} className="text-slate-500 leading-snug text-left">
                  {`${studentInfo.phone || '+886-2-29393091'} • ${studentInfo.website || 'www.nccu.edu.tw'}`}
                </SingleLineText>
              </div>
              <div className="w-[104px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[25px] bg-white border border-lime-300 rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={10} minFontSize={7.5} className="font-serif italic text-slate-800 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.8px] uppercase tracking-[0.12em] text-[#356318] mt-0.5 font-bold">
                  Authorized Signature
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 py-1.5 bg-white border-t border-lime-200 flex items-center justify-between gap-2.5 flex-shrink-0">
            <ScannableBarcode value={barcodeValue} className="h-[22px] w-44 flex-shrink-0" fill="#132210" showValue={false} />
            <span className="font-mono text-[9.5px] font-black tracking-[0.08em] text-[#254B14] tabular-nums">{displayId}</span>
          </div>
        </div>
      );
    }

    // NCCU FRONT
    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-lime-400/70 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#132210]"
        style={{
          background:
            'linear-gradient(180deg, #74B536 0%, #A9D472 13%, #F3F9EB 29%, #FFFFFF 52%, #EDF6E0 72%, #82BF41 90%, #6DAA30 100%)',
        }}
      >
        {/* Signature Watercolor Architectural Campus Hall Illustration */}
        <div
          className={`absolute top-[42px] bottom-[34px] w-[66%] pointer-events-none z-0 overflow-hidden ${
            isAvatarLeft ? 'right-1' : 'left-1'
          }`}
        >
          <img
            src="/assets/card_bg/nccu_watercolor_hall.jpg"
            alt="Campus Architecture Watercolor"
            className="w-full h-full object-cover object-center mix-blend-multiply opacity-90"
            style={{
              maskImage: 'radial-gradient(ellipse 88% 84% at 48% 52%, black 58%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 88% 84% at 48% 52%, black 58%, transparent 100%)',
            }}
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-3 pt-2 pb-2 min-h-0">
          {/* Top Botanical Header: Indigo Plum-Blossom Crest + Serif School Title + STUDENT */}
          <div className="flex items-center justify-between gap-2 flex-shrink-0 min-w-0">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {studentInfo.logo ? (
                <img
                  src={studentInfo.logo}
                  alt={cleanUniName}
                  className="w-8 h-8 object-contain flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <NccuPlumEmblemSvg className="w-8 h-8 flex-shrink-0 drop-shadow-2xs" />
              )}
              <div className="flex-1 min-w-0">
                <SingleLineText
                  fontSize={16.5}
                  minFontSize={10.5}
                  className="font-serif font-black text-[#182914] tracking-[0.01em] leading-snug text-left"
                >
                  {cleanUniName}
                </SingleLineText>
              </div>
            </div>
            <span className="text-[11px] font-serif font-black uppercase tracking-[0.14em] text-[#1D3516] flex-shrink-0">
              STUDENT
            </span>
          </div>

          {/* Middle Section: Open Watercolor Campus Scene + Soft-Framed Portrait */}
          <div className={`flex-1 flex items-center justify-end min-h-0 py-0.5 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Spacer keeps the watercolor hall completely open and unobstructed */}
            <div className="flex-1 min-w-0" />
            <div className="w-[86px] flex-shrink-0 flex flex-col items-center">
              <div className="w-[84px] h-[96px] rounded-[3px] overflow-hidden bg-white/90 p-[2px] shadow-sm border border-white/90">
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-full h-full object-cover object-top rounded-[1.5px]"
                  referrerPolicy="no-referrer"
                  onError={handlePhotoError}
                />
              </div>
            </div>
          </div>

          {/* Bottom Botanical Band: Left Identity Details + Right Nameplate & Barcode */}
          <div className={`flex items-end justify-between gap-2.5 flex-shrink-0 min-w-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Left Bold ID, Department & Seamless VALID THRU */}
            <div className="flex-1 min-w-0 text-left">
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-[7px] font-extrabold uppercase tracking-[0.08em] text-[#1A3412] flex-shrink-0">
                  ID
                </span>
                <SingleLineText
                  fontSize={12.5}
                  minFontSize={9}
                  className="font-mono font-black text-[#0B1709] tabular-nums leading-snug text-left"
                >
                  {displayId}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-[7px] font-extrabold uppercase tracking-[0.08em] text-[#1A3412] flex-shrink-0">
                  DEPT
                </span>
                <SingleLineText
                  fontSize={10}
                  minFontSize={7.8}
                  className="font-sans font-bold text-[#10240C] leading-snug text-left"
                >
                  {courseLabel}
                </SingleLineText>
              </div>
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-[6.8px] font-extrabold uppercase tracking-[0.1em] text-[#1A3412] flex-shrink-0">
                  VALID THRU
                </span>
                <span className="font-mono text-[10px] font-black text-[#0B1709] tabular-nums leading-snug">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            {/* Right Bold Nameplate + Crisp Scannable Barcode Directly Below Portrait */}
            <div className="w-[106px] flex-shrink-0 flex flex-col items-stretch">
              <SingleLineText
                fontSize={12.5}
                minFontSize={9}
                className="font-sans font-black text-[#0B1709] leading-snug text-center mb-0.5"
              >
                {fullName}
              </SingleLineText>
              <ScannableBarcode
                value={barcodeValue}
                className="h-[22px] w-full"
                fill="#0B1709"
                showValue={false}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. NUS — Bold Burnt-Orange Full-Bleed Header + Ultra-Clean White Modernist Body
  // =========================================================================
  const nusAcronym = getSchoolAcronym(cleanUniName, 'NUS');

  if (side === 'back') {
    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-slate-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
      >
        {/* Deep Navy Magnetic Stripe with Burnt-Orange Accent Trim */}
        <div className="w-full h-[27px] bg-[#0C2340] border-b-[3px] border-[#C94A0F] flex items-center justify-between px-4 flex-shrink-0">
          <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-white/95">
            Official University Student Card
          </span>
          <span className="font-sans text-[8px] font-black uppercase tracking-[0.12em] text-orange-300">
            {nusAcronym}
          </span>
        </div>

        <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left min-h-0">
          <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 gap-2">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              {studentInfo.logo ? (
                <img src={studentInfo.logo} alt={cleanUniName} className="w-5 h-5 object-contain flex-shrink-0" />
              ) : (
                <NusHeraldicCrestSvg className="w-5 h-6 flex-shrink-0" />
              )}
              <SingleLineText fontSize={10.5} minFontSize={7.8} className="font-sans font-extrabold text-[#0C2340] leading-snug text-left">
                {cleanUniName}
              </SingleLineText>
            </div>
            <div className="flex items-baseline gap-1 flex-shrink-0">
              <span className="text-[6.2px] font-extrabold uppercase tracking-[0.1em] text-[#C94A0F]">VALID THRU</span>
              <span className="font-mono text-[9.5px] font-black text-[#0F172A] tabular-nums">{expiryFormatted}</span>
            </div>
          </div>

          <p className="text-[7.2px] text-slate-600 leading-[1.35]">
            This Student Card is the property of <span className="font-bold text-[#0C2340]">{cleanUniName}</span> and is strictly non-transferable. It serves as your official campus credential for examinations, libraries, and access control.
          </p>

          <div className="flex items-end justify-between gap-2.5">
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-[4px] px-2 py-1.5 min-w-0">
              <p className="text-[6px] font-extrabold uppercase tracking-[0.12em] text-[#C94A0F] leading-none mb-0.5">
                If found, please return to:
              </p>
              <SingleLineText fontSize={7.2} minFontSize={5.8} className="text-slate-700 font-medium leading-snug text-left">
                {studentInfo.address || 'Student Service Centre, Yusof Ishak House'}
              </SingleLineText>
              <SingleLineText fontSize={6.6} minFontSize={5.5} className="text-slate-500 leading-snug text-left">
                {`${studentInfo.phone || '+65 6516 1177'} • ${studentInfo.website || 'www.nus.edu.sg'}`}
              </SingleLineText>
            </div>
            <div className="w-[104px] flex flex-col items-center flex-shrink-0">
              <div className="w-full h-[25px] bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1.5">
                <SingleLineText fontSize={10} minFontSize={7.5} className="font-serif italic text-slate-800 leading-snug text-center">
                  {signatureName}
                </SingleLineText>
              </div>
              <span className="text-[5.8px] uppercase tracking-[0.12em] text-slate-500 mt-0.5 font-bold">
                Cardholder Signature
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 py-1.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2.5 flex-shrink-0">
          <ScannableBarcode value={barcodeValue} className="h-[22px] w-44 flex-shrink-0" fill="#0F172A" showValue={false} />
          <span className="font-mono text-[9.5px] font-black tracking-[0.08em] text-[#0C2340] tabular-nums">{displayId}</span>
        </div>
      </div>
    );
  }

  // NUS FRONT
  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-slate-300 bg-white font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
    >
      {/* Iconic Full-Bleed Burnt-Orange Top Header Band */}
      <div
        className="w-full h-[54px] px-4 flex items-center justify-between gap-3 flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, #C74308 0%, #D4500F 65%, #BA3D07 100%)',
        }}
      >
        <span className="text-[13.5px] font-normal tracking-[0.02em] text-white/95 flex-shrink-0">
          Student Card
        </span>

        {/* Right Crest + Bold White Acronym & Full University Name */}
        <div className="flex items-center gap-2 min-w-0 max-w-[200px]">
          {studentInfo.logo ? (
            <img
              src={studentInfo.logo}
              alt={cleanUniName}
              className="w-8 h-9 object-contain flex-shrink-0 bg-white/95 rounded-[2px] p-0.5"
              referrerPolicy="no-referrer"
            />
          ) : (
            <NusHeraldicCrestSvg className="w-8 h-9 flex-shrink-0 drop-shadow-xs" />
          )}
          <div className="flex-1 min-w-0 text-left">
            <div className="font-sans font-black text-[18px] text-white leading-none tracking-[0.02em]">
              {nusAcronym}
            </div>
            <SingleLineText
              fontSize={8.5}
              minFontSize={6.8}
              className="font-sans font-medium text-white/95 leading-snug text-left mt-0.5"
            >
              {cleanUniName}
            </SingleLineText>
          </div>
        </div>
      </div>

      {/* Ultra-Clean Crisp White Body */}
      <div className={`flex-1 flex items-stretch justify-between gap-3 px-4 py-3 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Left/Main Structured Modernist Details Column */}
        <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
          {/* Top Split Row: Name + Bold Student ID */}
          <div className="flex items-start justify-between gap-2.5 min-w-0">
            <div className="flex-1 min-w-0">
              <span className="block text-[7.5px] font-bold text-[#334155] leading-none">
                Name
              </span>
              <SingleLineText
                fontSize={15}
                minFontSize={10}
                className="font-sans font-black uppercase text-[#1E293B] tracking-[0.01em] leading-snug text-left mt-0.5"
              >
                {fullName}
              </SingleLineText>
            </div>
            <div className="flex-shrink-0 text-right max-w-[96px]">
              <span className="block text-[7.5px] font-bold text-[#0F172A] leading-none">
                Student ID:
              </span>
              <SingleLineText
                fontSize={13}
                minFontSize={9.2}
                className="font-mono font-black text-[#0F172A] tabular-nums leading-snug text-right mt-0.5"
              >
                {displayId}
              </SingleLineText>
            </div>
          </div>

          {/* Admit Term & Seamless Valid Thru */}
          <div className="flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="block text-[7.5px] font-bold text-[#0F172A] leading-none">
                Admit Term:
              </span>
              <SingleLineText
                fontSize={11.2}
                minFontSize={8.5}
                className="font-sans font-extrabold text-[#0F172A] tabular-nums leading-snug text-left mt-0.5"
              >
                {`${termRange} Semester 1`}
              </SingleLineText>
            </div>
            <div className="flex-shrink-0 text-right">
              <span className="block text-[6.8px] font-extrabold uppercase tracking-[0.1em] text-[#C94A0F] leading-none">
                Valid Thru
              </span>
              <span className="block font-mono text-[10.8px] font-black text-[#0F172A] tabular-nums leading-snug mt-0.5">
                {expiryMonthYear}
              </span>
            </div>
          </div>

          {/* Programme / Career */}
          <div className="pt-1 border-t border-slate-100 min-w-0">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="text-[7.8px] font-bold text-[#0F172A] flex-shrink-0">
                Program:
              </span>
              <SingleLineText
                fontSize={11}
                minFontSize={8.2}
                className="font-sans font-extrabold text-[#0F172A] leading-snug text-left"
              >
                {courseLabel}
              </SingleLineText>
            </div>
          </div>
        </div>

        {/* Crisp Portrait Column */}
        <div className="w-[86px] flex-shrink-0 flex flex-col items-center justify-center">
          <div className="w-[86px] h-[112px] overflow-hidden bg-slate-100 border border-slate-200/90 rounded-[1.5px]">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={handlePhotoError}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
