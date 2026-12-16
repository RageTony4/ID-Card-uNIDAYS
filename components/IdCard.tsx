
import React, { forwardRef } from 'react';
import { StudentInfo, IdCardTemplate } from '../types';
import { SainikTemplate } from './templates/SainikTemplate';
import { UOfLifeTemplate } from './templates/UOfLifeTemplate';
import { InternationalTemplate } from './templates/InternationalTemplate';
import { EastbridgeTemplate } from './templates/EastbridgeTemplate';
import { Ind1Template } from './templates/Ind1Template';
import { Ind2Template } from './templates/Ind2Template';
import { TemSeriesTemplates } from './templates/TemSeriesTemplates';
import { NewReferenceTemplates } from './templates/NewReferenceTemplates';
import { GSeriesTemplates } from './templates/GSeriesTemplates';
import { MSeriesTemplates } from './templates/MSeriesTemplates';
import { AsiaPacificTemplates } from './templates/AsiaPacificTemplates';
import { ScannableQRCode } from './ScannableQRCode';
import { ScannableBarcode } from './ScannableBarcode';
import { UniversityCrest } from './UniversityCrest';
import { CardHeading, SingleLineText } from './SingleLineText';
import { formatCardSchoolTitle } from '../lib/sampleData';
import { cardExpiry } from '../lib/cardDate';
import { CardReverse } from './CardReverse';

interface IdCardProps {
  studentInfo: StudentInfo;
  side?: 'front' | 'back';
  template?: IdCardTemplate;
  t1Variant?: 'white' | 'dark';
  avatarSide?: 'left' | 'right';
}

const IdCard = forwardRef<HTMLDivElement, IdCardProps>(({ studentInfo, side = 'front', template = 'elegant', t1Variant = 'white', avatarSide = studentInfo.avatarSide ?? 'right' }, ref) => {
  if (
    template === 'nthu' ||
    template === 'ntu' ||
    template === 'nccu' ||
    template === 'nus'
  ) {
    return <AsiaPacificTemplates studentInfo={studentInfo} side={side} template={template} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (
    template === 'm1' ||
    template === 'm2' ||
    template === 'm3' ||
    template === 'm4' ||
    template === 'm5' ||
    template === 'm6' ||
    template === 'm7'
  ) {
    return <MSeriesTemplates studentInfo={studentInfo} side={side} template={template} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'g1' || template === 'g2' || template === 'g3' || template === 'g4') {
    return <GSeriesTemplates studentInfo={studentInfo} side={side} template={template} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (
    template === 'utas' ||
    template === 'brunel' ||
    template === 'curtin' ||
    template === 'durham' ||
    template === 'seton' ||
    template === 'harvard' ||
    template === 'byu' ||
    template === 'usu' ||
    template === 'hws' ||
    template === 'hcu' ||
    template === 'nsu' ||
    template === 'glasgow' ||
    template === 'williampenn' ||
    template === 'stanford'
  ) {
    return <NewReferenceTemplates studentInfo={studentInfo} side={side} template={template} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'sainik') {
    return <SainikTemplate studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'uoflife') {
    return <UOfLifeTemplate studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'international') {
    return <InternationalTemplate studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'eastbridge') {
    return <EastbridgeTemplate studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'ind1') {
    return <Ind1Template studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (template === 'ind2') {
    return <Ind2Template studentInfo={studentInfo} side={side} avatarSide={avatarSide} forwardedRef={ref} />;
  }
  if (
    template === 'tem1' ||
    template === 'tem2' ||
    template === 'tem3' ||
    template === 'tem4' ||
    template === 'tem5' ||
    template === 'tem6' ||
    template === 'tem7' ||
    template === 'tem8'
  ) {
    return <TemSeriesTemplates studentInfo={studentInfo} side={side} template={template} avatarSide={avatarSide} forwardedRef={ref} />;
  }

  const exp = cardExpiry(studentInfo);
  const expiryFormatted = exp.full;
  const isAvatarLeft = avatarSide === 'left';
  const displayUniversityName = formatCardSchoolTitle(studentInfo.universityName);


  // Helper to dynamically derive Faculty name based on Course
  const getFacultyName = (courseName: string) => {
    const c = courseName.toLowerCase();
    if (c.includes('computer') || c.includes('engineer') || c.includes('software') || c.includes('tech') || c.includes('web') || c.includes('data') || c.includes('program')) {
      return 'School of Engineering';
    }
    if (c.includes('business') || c.includes('management') || c.includes('administr') || c.includes('econom') || c.includes('finance') || c.includes('market')) {
      return 'School of Business';
    }
    if (c.includes('art') || c.includes('design') || c.includes('music') || c.includes('theater') || c.includes('creative')) {
      return 'Faculty of Fine Arts';
    }
    if (c.includes('medic') || c.includes('nurs') || c.includes('health') || c.includes('pharm') || c.includes('clini') || c.includes('dent')) {
      return 'School of Health Sciences';
    }
    if (c.includes('law') || c.includes('legal') || c.includes('justice')) {
      return 'School of Law';
    }
    return 'School of Arts & Sciences';
  };

  const QRPlaceholder = ({ size = 40, className = "" }: { size?: number, className?: string }) => (
    <ScannableQRCode
      website={studentInfo.website}
      schoolName={studentInfo.universityName}
      size={size}
      className={className}
      paddingClass="p-0.5"
    />
  );

  const HologramBackground = () => (
    <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.12]">
      <img 
        src="/background hologram/logo-no-text.png" 
        alt="Hologram" 
        className="w-40 h-40 object-contain"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback if image doesn't exist
          (e.target as HTMLElement).style.display = 'none';
        }}
      />
    </div>
  );

  const ShepherdShieldLogo = ({ className = "w-11 h-13" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 4 L10 20 V65 C10 92 50 114 50 114 C50 114 90 92 90 65 V20 L50 4 Z" fill="#2B5842" stroke="#1E4030" strokeWidth="3" />
      <path d="M50 8 L14 23 V64 C14 88 50 108 50 108 C50 108 86 88 86 64 V23 L50 8 Z" stroke="#F8F6ED" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6" />
      <path d="M50 15 V90" stroke="#F8F6ED" strokeWidth="1.5" opacity="0.3" />
      <path d="M20 52 H80" stroke="#F8F6ED" strokeWidth="1.5" opacity="0.3" />
      <g transform="translate(20, 22) scale(0.55)">
        <path d="M12 28 C10 24 14 18 20 18 C22 14 28 12 34 15 C38 12 44 14 46 18 C52 18 56 24 54 28 C58 32 56 38 50 40 C48 44 42 46 36 44 C32 46 26 44 24 40 C18 38 16 32 12 28 Z" fill="#F8F6ED" />
        <circle cx="22" cy="22" r="6" fill="#F8F6ED" />
        <circle cx="20" cy="21" r="1" fill="#2B5842" />
        <path d="M18 25 C20 27 24 27 26 25" stroke="#2B5842" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="22" y="42" width="3" height="8" rx="1.5" fill="#F8F6ED" />
        <rect x="42" y="42" width="3" height="8" rx="1.5" fill="#F8F6ED" />
      </g>
      <path d="M50 22 C43 22 40 28 40 33 C40 37 43 40 46 39 C48 38 48 35 46 34 C44 33 43 35 43 33 C43 30 45 25 50 25 C55 25 57 30 57 33 V82" stroke="#F8F6ED" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <g transform="translate(56, 26) scale(0.6)">
        <path d="M4 8 C12 5 20 8 24 12 C28 8 36 5 44 8 V32 C36 29 28 32 24 35 C20 32 12 29 4 32 Z" fill="#F8F6ED" />
        <path d="M24 12 V35" stroke="#2B5842" strokeWidth="1.5" />
        <path d="M8 14 H18 M8 19 H18 M8 24 H16" stroke="#2B5842" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M30 14 H40 M30 19 H40 M30 24 H38" stroke="#2B5842" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <path d="M12 88 L25 82 H75 L88 88 L82 98 L75 94 H25 L18 98 Z" fill="#F8F6ED" stroke="#2B5842" strokeWidth="1" />
      <text x="50" y="91" textAnchor="middle" fill="#2B5842" fontSize="6.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8">VERITAS • CARITAS</text>
    </svg>
  );

  const D1ShieldLogo = ({ className = "w-11 h-13" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 70 C8 50 15 28 32 18 C30 25 32 35 40 40 C32 45 22 55 25 68 C18 64 14 74 12 70 Z" fill="#D4AF37" opacity="0.9" />
      <path d="M88 70 C92 50 85 28 68 18 C70 25 68 35 60 40 C68 45 78 55 75 68 C82 64 86 74 88 70 Z" fill="#D4AF37" opacity="0.9" />
      <path d="M50 8 L16 22 V65 C16 90 50 112 50 112 C50 112 84 90 84 65 V22 L50 8 Z" fill="#0B2545" stroke="#D4AF37" strokeWidth="3.5" />
      <path d="M50 12 L20 25 V63 C20 85 50 106 50 106 C50 106 80 85 80 63 V25 L50 12 Z" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.7" />
      <path d="M50 15 V95" stroke="#D4AF37" strokeWidth="1.5" opacity="0.3" />
      <path d="M22 52 H78" stroke="#D4AF37" strokeWidth="1.5" opacity="0.3" />
      <g transform="translate(25, 22) scale(0.5)">
        <circle cx="50" cy="30" r="16" fill="#D4AF37" opacity="0.8" />
        <path d="M30 45 C28 40 32 32 40 32 C43 28 50 26 58 30 C62 26 70 28 72 32 C80 32 84 40 82 45 C86 50 84 58 78 60 C75 65 68 68 60 65 C55 68 46 65 42 60 C32 58 30 50 30 45 Z" fill="#FFFFFF" />
        <path d="M50 20 V75 M50 28 H65 V42 H50" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="2" />
        <path d="M55 33 H60 M57.5 30 V36" stroke="#0B2545" strokeWidth="1.5" />
        <path d="M25 65 L50 60 L75 65 L75 75 L50 70 L25 75 Z" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1.5" />
      </g>
      <path d="M10 90 L22 84 H78 L90 90 L84 100 L78 96 H22 L16 100 Z" fill="#0B2545" stroke="#D4AF37" strokeWidth="1.5" />
      <text x="50" y="93.5" textAnchor="middle" fill="#D4AF37" fontSize="5.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.6">VERITAS • FIDES • CARITAS</text>
    </svg>
  );

  const WestdaleTopographicSVG = () => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-35 mix-blend-overlay" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" preserveAspectRatio="none">
      <path d="M-20 40 C60 10, 140 70, 220 30 C300 -10, 360 50, 420 20" fill="none" stroke="#000000" strokeWidth="1.4" />
      <path d="M-20 70 C70 40, 130 110, 210 65 C290 20, 350 80, 420 50" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />
      <path d="M-20 100 C80 60, 120 140, 200 90 C280 40, 340 120, 420 80" fill="none" stroke="#000000" strokeWidth="1.6" />
      <path d="M-20 130 C90 80, 110 170, 190 120 C270 70, 330 150, 420 110" fill="none" stroke="#ffffff" strokeWidth="0.7" opacity="0.5" />
      <path d="M-20 160 C100 110, 130 200, 210 150 C290 100, 350 180, 420 140" fill="none" stroke="#000000" strokeWidth="1.4" />
      <path d="M-20 190 C110 140, 150 230, 230 180 C310 130, 370 210, 420 170" fill="none" stroke="#000000" strokeWidth="1.2" />
      <path d="M-20 220 C120 170, 170 250, 250 210 C330 160, 380 230, 420 200" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />
      <path d="M-20 10 C80 30, 160 -10, 240 20 C320 50, 380 0, 420 10" fill="none" stroke="#000000" strokeWidth="1.2" />
    </svg>
  );

  const WestdaleWatermarkSVG = () => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08] flex items-center justify-center text-white" viewBox="0 0 300 200" fill="currentColor">
      <path d="M40 160 V90 L70 70 L100 90 V160 H85 V120 H55 V160 Z M110 160 V60 L150 30 L190 60 V160 H170 V100 H130 V160 Z M200 160 V90 L230 70 L260 90 V160 H245 V120 H215 V160 Z" />
      <circle cx="150" cy="70" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="150" y1="20" x2="150" y2="30" stroke="currentColor" strokeWidth="3" />
    </svg>
  );

  const WestdaleBarcodeGraphic = () => {
    return (
      <div className="w-full h-full flex items-center justify-center overflow-hidden px-1">
        <ScannableBarcode
          value={studentInfo.studentId || "0123456789"}
          className="h-full w-full"
          fill="#000000"
          showValue={false}
        />
      </div>
    );
  };

  const getWestdaleGrade = () => {
    if (studentInfo.status && /\b(9|10|11|12)\b/.test(studentInfo.status)) {
      const match = studentInfo.status.match(/\b(9|10|11|12)\b/);
      if (match) return match[1];
    }
    if (studentInfo.academicYear && /\b(9|10|11|12)\b/.test(studentInfo.academicYear)) {
      const match = studentInfo.academicYear.match(/\b(9|10|11|12)\b/);
      if (match) return match[1];
    }
    return '12';
  };

  const getWestdaleHomeroom = () => {
    if (studentInfo.location) {
      const clean = studentInfo.location.split(',')[0].trim().replace(/\s+/g, '_').toUpperCase();
      if (clean) return clean;
    }
    return 'WALD_LGYM';
  };

  const getWestdaleAcademicYear = () => {
    if (studentInfo.academicYear) {
      if (studentInfo.academicYear.includes('/') || studentInfo.academicYear.includes('-')) {
        return studentInfo.academicYear.replace('/', ' - ');
      }
      return studentInfo.academicYear;
    }
    return '2024 - 2025';
  };

  const getD2Grade = () => {
    if (studentInfo.status && /\b(9|10|11|12)\b/.test(studentInfo.status)) {
      const match = studentInfo.status.match(/\b(9|10|11|12)\b/);
      if (match) return match[1];
    }
    if (studentInfo.course) {
      const match = studentInfo.course.match(/\b(9|10|11|12)\b/);
      if (match) return match[1];
      if (/grade\s*(\d+)/i.test(studentInfo.course)) {
        const match = studentInfo.course.match(/grade\s*(\d+)/i);
        if (match) return match[1];
      }
    }
    if (studentInfo.academicYear && /\b(9|10|11|12)\b/.test(studentInfo.academicYear)) {
      const match = studentInfo.academicYear.match(/\b(9|10|11|12)\b/);
      if (match) return match[1];
    }
    return '10';
  };

  const D2FalconLogo = ({ className = "h-11 w-auto" }: { className?: string }) => {
    const [hasError, setHasError] = React.useState(false);

    if (hasError) {
      return (
        <svg className={`object-contain ${className}`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 65 C25 45, 45 25, 75 20 C60 30, 52 42, 50 50 C62 46, 75 48, 88 56 C75 60, 65 68, 60 78 C52 70, 40 70, 28 78 C32 72, 28 68, 15 65 Z" fill="#24304A" stroke="#1E283D" strokeWidth="2" />
          <path d="M62 46 C72 45, 84 50, 92 58 C82 62, 74 62, 68 58 Z" fill="#D4A232" />
          <polygon points="50,38 56,44 48,44" fill="#D4A232" />
          <circle cx="58" cy="38" r="3.5" fill="#FFFFFF" />
          <circle cx="58" cy="38" r="1.8" fill="#1E283D" />
        </svg>
      );
    }

    return (
      <img
        src="/templates/d2_logo.png"
        alt="School Mascot"
        className={`object-contain ${className}`}
        onError={() => setHasError(true)}
      />
    );
  };

  const UTAustinSealSVG = ({
    className = "w-9 h-9",
    isDark = false,
    idPrefix = "t1-seal"
  }: {
    className?: string;
    isDark?: boolean;
    idPrefix?: string;
  }) => {
    const sealColor = isDark ? "#FF7A00" : "#BF5700";
    const shieldBg = isDark ? "#1E293B" : "#FAF8F5";
    const spineBg = isDark ? "#1E293B" : "#FAF8F5";
    const topPathId = `${idPrefix}-path-top`;
    const botPathId = `${idPrefix}-path-bot`;

    return (
      <svg className={`object-contain flex-shrink-0 ${className}`} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer Circular Ring */}
        <circle cx="60" cy="60" r="56" stroke={sealColor} strokeWidth="2.5" />
        <circle cx="60" cy="60" r="48" stroke={sealColor} strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx="60" cy="60" r="44" stroke={sealColor} strokeWidth="0.8" />
        
        {/* Decorative ring stars */}
        <polygon points="15,60 17,56 21,58 18,61 19,65 16,62" fill={sealColor} />
        <polygon points="105,60 103,56 99,58 102,61 101,65 104,62" fill={sealColor} />
        
        {/* Center Heraldic Shield */}
        <path
          d="M 32,26 L 88,26 L 88,68 C 88,96 60,110 60,110 C 60,110 32,96 32,68 Z"
          fill={shieldBg}
          stroke={sealColor}
          strokeWidth="3"
        />
        {/* Horizontal dividing line */}
        <line x1="33" y1="56" x2="87" y2="56" stroke={sealColor} strokeWidth="2" />

        {/* Top Half: Open Book */}
        <g transform="translate(38, 30)">
          <path d="M 22,7 C 14,7 7,9 1,12 L 1,22 C 7,19 14,17 22,17 Z" fill={sealColor} />
          <path d="M 22,7 C 30,7 37,9 43,12 L 43,22 C 37,19 30,17 22,17 Z" fill={sealColor} />
          <line x1="22" y1="7" x2="22" y2="23" stroke={spineBg} strokeWidth="1.5" />
          <polygon points="22,18 20,24 22,22 24,24" fill={sealColor} />
        </g>

        {/* Bottom Half: Lone Star & Laurel Wreath */}
        <g transform="translate(35, 58)">
          <polygon
            points="25,5 28,14 38,14 30,20 33,29 25,23 17,29 20,20 12,14 22,14"
            fill={sealColor}
          />
          <path d="M 10,12 C 8,24 15,34 25,37" fill="none" stroke={sealColor} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 40,12 C 42,24 35,34 25,37" fill="none" stroke={sealColor} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="16" r="1.5" fill={sealColor} />
          <circle cx="11" cy="23" r="1.5" fill={sealColor} />
          <circle cx="17" cy="30" r="1.5" fill={sealColor} />
          <circle cx="41" cy="16" r="1.5" fill={sealColor} />
          <circle cx="39" cy="23" r="1.5" fill={sealColor} />
          <circle cx="33" cy="30" r="1.5" fill={sealColor} />
        </g>

        {/* Arced Latin Motto: DISCIPLINA PRAESIDIUM CIVITATIS */}
        <path id={topPathId} d="M 18,58 A 42,42 0 0,1 102,58" fill="none" />
        <path id={botPathId} d="M 102,62 A 42,42 0 0,1 18,62" fill="none" />
        <text fill={sealColor} fontSize="6.2" fontFamily="serif" fontWeight="bold" letterSpacing="0.12em">
          <textPath href={`#${topPathId}`} startOffset="50%" textAnchor="middle">
            DISCIPLINA PRAESIDIUM
          </textPath>
        </text>
        <text fill={sealColor} fontSize="6" fontFamily="serif" fontWeight="bold" letterSpacing="0.14em">
          <textPath href={`#${botPathId}`} startOffset="50%" textAnchor="middle">
            CIVITATIS
          </textPath>
        </text>
      </svg>
    );
  };

  // Derive a distinguished primary serif wordmark for T1 from any institution name
  const getT1PrimaryWordmark = (fullName: string): string => {
    const clean = (fullName || 'The University of Texas at Austin').trim();
    if (clean.toLowerCase().includes('texas')) return 'TEXAS';

    const ofMatch = clean.match(/^(?:the\s+)?(?:university|college|school|institute)\s+of\s+(?:the\s+)?(.+)$/i);
    if (ofMatch && ofMatch[1]) {
      const target = ofMatch[1].replace(/\s+at\s+.+$/i, '').trim();
      const words = target.split(/\s+/);
      if (target.length <= 14) return target.toUpperCase();
      return (words[0] || target).toUpperCase();
    }

    const withoutThe = clean.replace(/^the\s+/i, '').trim();
    const beforeType = withoutThe.split(/\s+(?:university|college|school|academy|institute|polytechnic|community|trust)\b/i)[0]?.trim();
    if (beforeType && beforeType.length >= 2) {
      if (beforeType.length <= 14) return beforeType.toUpperCase();
      return beforeType.split(/\s+/)[0].toUpperCase();
    }

    const firstWord = withoutThe.split(/\s+/)[0] || 'UNIVERSITY';
    return firstWord.toUpperCase();
  };

  const T1Barcode = ({ value, className = "h-4 w-full", fill = "#1F2421" }: { value: string; className?: string; fill?: string }) => {
    return (
      <ScannableBarcode
        value={value || studentInfo.studentId || "TX-2026-8812"}
        className={className}
        fill={fill}
        showValue={false}
      />
    );
  };

  const T2AcademicCrest = ({
    className = "w-9 h-10",
    idPrefix = "t2-crest"
  }: {
    className?: string;
    idPrefix?: string;
  }) => {
    const goldRimId = `${idPrefix}-gold-rim`;
    const shieldBgId = `${idPrefix}-shield-bg`;
    const flameId = `${idPrefix}-flame`;
    return (
      <svg className={`object-contain flex-shrink-0 ${className}`} viewBox="0 0 100 114" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={goldRimId} x1="12" y1="6" x2="88" y2="106" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="38%" stopColor="#EAB308" />
            <stop offset="72%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>
          <linearGradient id={shieldBgId} x1="50" y1="8" x2="50" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#172A54" />
            <stop offset="55%" stopColor="#0E1C38" />
            <stop offset="100%" stopColor="#070E1F" />
          </linearGradient>
          <linearGradient id={flameId} x1="50" y1="34" x2="50" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* Outer Heraldic Shield Rim (Metallic Gold) */}
        <path
          d="M 50 4 L 91 15 C 91 15 92 54 84 74 C 77 91 63 102 50 110 C 37 102 23 91 16 74 C 8 54 9 15 9 15 L 50 4 Z"
          fill={`url(#${goldRimId})`}
        />

        {/* Inner Dark Navy Shield Field */}
        <path
          d="M 50 9 L 86 18.8 C 86 18.8 87 53 79.8 71.5 C 73.5 87 61 97 50 104.2 C 39 97 26.5 87 20.2 71.5 C 13 53 14 18.8 14 18.8 L 50 9 Z"
          fill={`url(#${shieldBgId})`}
          stroke="#070D1A"
          strokeWidth="1.2"
        />

        {/* Upper Royal Chief Band */}
        <path
          d="M 14.3 19.2 L 50 9.4 L 85.7 19.2 C 85.8 24 85.8 28.5 85.4 33 L 14.6 33 C 14.2 28.5 14.2 24 14.3 19.2 Z"
          fill="#1D3A73"
        />
        {/* Crisp Gold & Cyan Divider Bar */}
        <line x1="14.5" y1="33" x2="85.5" y2="33" stroke={`url(#${goldRimId})`} strokeWidth="2.2" />
        <line x1="14.8" y1="35.3" x2="85.2" y2="35.3" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.85" />

        {/* Three 5-Pointed Scholastic Gold Stars in Chief */}
        <polygon points="50,14 51.6,18.6 56.5,18.6 52.5,21.5 54,26 50,23.2 46,26 47.5,21.5 43.5,18.6 48.4,18.6" fill="#FDE047" />
        <polygon points="31,19.5 32.1,22.8 35.6,22.8 32.8,24.8 33.8,28 31,26 28.2,28 29.2,24.8 26.4,22.8 29.9,22.8" fill="#E2E8F0" />
        <polygon points="69,19.5 70.1,22.8 73.6,22.8 70.8,24.8 71.8,28 69,26 66.2,28 67.2,24.8 64.4,22.8 67.9,22.8" fill="#E2E8F0" />

        {/* Subtle Architectural Sky-Cyan Chevron Accent in Lower Field */}
        <path
          d="M 22 68 L 50 48 L 78 68 L 74.5 74 L 50 56.5 L 25.5 74 Z"
          fill="#38BDF8"
          fillOpacity="0.16"
        />

        {/* Academic Torch Flame Behind Open Book */}
        <path
          d="M 50 38 C 54.5 43 56.5 48.5 53.5 53.5 C 52 55.8 50 57 50 57 C 50 57 48 55.8 46.5 53.5 C 43.5 48.5 45.5 43 50 38 Z"
          fill={`url(#${flameId})`}
        />
        <path
          d="M 50 44 C 52 47 52.8 50.2 51.3 52.8 C 50.7 53.8 50 54.4 50 54.4 C 50 54.4 49.3 53.8 48.7 52.8 C 47.2 50.2 48 47 50 44 Z"
          fill="#FFFBEB"
        />

        {/* Realistic Open Book with Shaded Pages */}
        <path
          d="M 26 60 C 34 57 42 57.5 50 61.5 L 50 78.5 C 42 74.5 34 74 26 77 Z"
          fill="#F8FAFC"
          stroke={`url(#${goldRimId})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M 74 60 C 66 57 58 57.5 50 61.5 L 50 78.5 C 58 74.5 66 74 74 77 Z"
          fill="#E2E8F0"
          stroke={`url(#${goldRimId})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Book Center Spine & Page Lines */}
        <line x1="50" y1="61.5" x2="50" y2="79.5" stroke="#0F172A" strokeWidth="1.6" />
        <path d="M 30.5 64 C 36 62.5 41.5 63 46 65" stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 30.5 68.5 C 36 67 41.5 67.5 46 69.5" stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 30.5 73 C 36 71.5 41.5 72 46 74" stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 69.5 64 C 64 62.5 58.5 63 54 65" stroke="#64748B" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 69.5 68.5 C 64 67 58.5 67.5 54 69.5" stroke="#64748B" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 69.5 73 C 64 71.5 58.5 72 54 74" stroke="#64748B" strokeWidth="1.1" strokeLinecap="round" />

        {/* Flanking Gold Laurel Sprigs at Shield Base */}
        <path d="M 27 81 C 33 88 41 93 48 96" stroke={`url(#${goldRimId})`} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 73 81 C 67 88 59 93 52 96" stroke={`url(#${goldRimId})`} strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="32" cy="87" rx="3.2" ry="1.4" transform="rotate(-28 32 87)" fill="#FACC15" />
        <ellipse cx="39" cy="92" rx="3.2" ry="1.4" transform="rotate(-18 39 92)" fill="#FACC15" />
        <ellipse cx="68" cy="87" rx="3.2" ry="1.4" transform="rotate(28 68 87)" fill="#FACC15" />
        <ellipse cx="61" cy="92" rx="3.2" ry="1.4" transform="rotate(18 61 92)" fill="#FACC15" />
        <circle cx="50" cy="96.5" r="2.2" fill="#38BDF8" />
      </svg>
    );
  };

  const T2Barcode = ({ className = "h-4 w-full", fill = "#0B1324" }: { className?: string; fill?: string }) => {
    return (
      <ScannableBarcode
        value={studentInfo.studentId || "CRN-2026-9042"}
        className={className}
        fill={fill}
        showValue={false}
      />
    );
  };

  const T3BracLogo = ({
    className = "w-6 h-6",
    schoolName = "UNIVERSITY",
    idPrefix = "t3-seal"
  }: {
    className?: string;
    schoolName?: string;
    idPrefix?: string;
  }) => {
    const archLabel = (schoolName || 'UNIVERSITY').toUpperCase().slice(0, 24);
    const topId = `${idPrefix}-arch-top`;
    const botId = `${idPrefix}-arch-bot`;
    return (
      <svg className={`object-contain flex-shrink-0 ${className}`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle rings */}
        <circle cx="50" cy="50" r="47" stroke="#0F172A" strokeWidth="2.8" />
        <circle cx="50" cy="50" r="43" stroke="#0284C7" strokeWidth="0.9" strokeDasharray="2 1.5" />
        <circle cx="50" cy="50" r="39" stroke="#1E293B" strokeWidth="1.2" />

        {/* Arced Institution Text */}
        <path id={topId} d="M 18,50 A 32,32 0 0,1 82,50" fill="none" />
        <text fill="#0F172A" fontSize={archLabel.length > 18 ? "6.2" : "7.4"} fontFamily="sans-serif" fontWeight="800" letterSpacing="0.07em">
          <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
            {archLabel}
          </textPath>
        </text>

        {/* Central Emblem: Open Book & Stylized Chevrons / Torch */}
        <g transform="translate(50, 55)">
          <path d="M -16,4 C -10,1 -4,1 0,3 C 4,1 10,1 16,4 L 16,7 C 10,4 4,4 0,6 C -4,4 -10,4 -16,7 Z" fill="#1E293B" />
          <line x1="0" y1="3" x2="0" y2="7" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M -10,-3 L 0,-10 L 10,-3 L 0,-6 Z" fill="#0369A1" />
          <path d="M -8,-9 L 0,-16 L 8,-9 L 0,-12 Z" fill="#1E293B" />
          <path d="M -5,-15 L 0,-21 L 5,-15 L 0,-18 Z" fill="#0369A1" />
        </g>

        {/* Bottom Motto micro text */}
        <path id={botId} d="M 82,53 A 32,32 0 0,1 18,53" fill="none" />
        <text fill="#475569" fontSize="5" fontFamily="sans-serif" fontWeight="700" letterSpacing="0.06em">
          <textPath href={`#${botId}`} startOffset="50%" textAnchor="middle">
            INSPIRING EXCELLENCE
          </textPath>
        </text>
      </svg>
    );
  };

  const T3GuillochePattern = () => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 mix-blend-multiply" viewBox="0 0 300 160" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#0284C7" strokeWidth="0.45" strokeOpacity="0.48">
        <path d="M 0,20 Q 50,5 100,22 T 200,20 T 300,18" />
        <path d="M 0,35 Q 60,15 120,38 T 240,32 T 300,34" />
        <path d="M 0,50 Q 70,30 140,55 T 280,48 T 300,50" />
        <path d="M 0,65 Q 50,45 100,70 T 200,62 T 300,66" />
        <path d="M 0,80 Q 80,60 160,85 T 300,78" />
        <path d="M 0,95 Q 60,80 120,102 T 240,94 T 300,98" />
        <path d="M 0,110 Q 70,95 140,118 T 280,110 T 300,112" />
        <path d="M 0,125 Q 50,110 100,132 T 200,126 T 300,130" />
        <path d="M 0,140 Q 80,125 160,145 T 300,140" />
        <ellipse cx="140" cy="80" rx="90" ry="50" strokeDasharray="1 1" />
        <ellipse cx="140" cy="80" rx="120" ry="70" strokeDasharray="1 1.5" />
        <ellipse cx="140" cy="80" rx="60" ry="35" strokeDasharray="1 1" />
      </g>
    </svg>
  );

  const T3HologramOverlay = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Iridescent circular diffraction gradient sheen */}
      <div 
        className="absolute -left-8 -bottom-10 w-60 h-60 rounded-full opacity-40 mix-blend-color-dodge pointer-events-none"
        style={{
          background: 'conic-gradient(from 215deg at 50% 50%, rgba(255,180,180,0.45) 0deg, rgba(255,245,170,0.55) 60deg, rgba(160,255,210,0.55) 120deg, rgba(160,225,255,0.65) 180deg, rgba(225,170,255,0.55) 240deg, rgba(255,185,215,0.45) 300deg, rgba(255,180,180,0.45) 360deg)'
        }}
      />
      
      {/* Concentric diffraction interference rings & radial sheen */}
      <svg className="absolute -left-6 -bottom-8 w-68 h-68 opacity-35 pointer-events-none" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="28" stroke="#FFFFFF" strokeWidth="0.6" strokeDasharray="2 2" />
        <circle cx="100" cy="100" r="42" stroke="#FFFFFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="58" stroke="#FFFFFF" strokeWidth="0.6" strokeDasharray="3 1" />
        <circle cx="100" cy="100" r="74" stroke="#FFFFFF" strokeWidth="0.9" />
        <circle cx="100" cy="100" r="88" stroke="#FFFFFF" strokeWidth="0.7" strokeDasharray="4 2" />
        {[...Array(24)].map((_, i) => (
          <line
            key={i}
            x1="100"
            y1="100"
            x2={100 + 92 * Math.cos((i * 15 * Math.PI) / 180)}
            y2={100 + 92 * Math.sin((i * 15 * Math.PI) / 180)}
            stroke="#FFFFFF"
            strokeWidth="0.35"
            strokeOpacity="0.5"
          />
        ))}
      </svg>
    </div>
  );

  const T3Barcode = ({ className = "h-4 w-full" }: { className?: string }) => {
    return (
      <ScannableBarcode
        value={studentInfo.studentId || "02123456"}
        className={className}
        fill="#0F172A"
        showValue={false}
      />
    );
  };

  const renderT3Course = (courseStr: string) => {
    if (!courseStr) {
      return (
        <div className="w-full min-w-0">
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-medium text-slate-700 leading-snug text-left">
            Bachelor of Science in
          </SingleLineText>
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold text-[#0F172A] leading-snug text-left">
            Computer Science and Engineering
          </SingleLineText>
        </div>
      );
    }
    const c = courseStr.trim();
    const inIndex = c.indexOf(' in ');
    if (inIndex !== -1) {
      const part1 = c.substring(0, inIndex + 3);
      const part2 = c.substring(inIndex + 4);
      return (
        <div className="w-full min-w-0">
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-medium text-slate-700 leading-snug text-left">
            {part1}
          </SingleLineText>
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold text-[#0F172A] leading-snug text-left">
            {part2}
          </SingleLineText>
        </div>
      );
    }
    const words = c.split(/\s+/);
    if (words.length > 3) {
      const mid = Math.ceil(words.length / 2);
      return (
        <div className="w-full min-w-0">
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-medium text-slate-700 leading-snug text-left">
            {words.slice(0, mid).join(' ')}
          </SingleLineText>
          <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold text-[#0F172A] leading-snug text-left">
            {words.slice(mid).join(' ')}
          </SingleLineText>
        </div>
      );
    }
    return (
      <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold text-[#0F172A] leading-snug text-left">
        {c}
      </SingleLineText>
    );
  };

  // Common Back Side for Classic/Elegant/Modern/Official/Northfield/Shepherd/D1/Westdale/D2/T1/T2/T3
  if (side === 'back') {
    if (template === 't3') {
      const uFull = formatCardSchoolTitle(studentInfo.universityName, 'BRAC University');
      const isBrac = uFull.toLowerCase().includes('brac');
      const studentId = (studentInfo.studentId || '19101164').trim();
    const validityFormatted = exp.full;

      return (
        <div 
          ref={ref} 
          className="id-card-container id-card-back shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
        >
          {/* Subtle Sheen Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/[0.015] via-transparent to-white/40 pointer-events-none z-20" />

          {/* Top Header Strip with T3 Signature Sky-Blue Accent Rule */}
          <div className="px-3.5 py-2 bg-white border-b-2 border-[#7CC4F8] flex items-center justify-between gap-2 flex-shrink-0 relative z-10">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {studentInfo.logo ? (
                <img
                  src={studentInfo.logo}
                  alt="School Seal"
                  className="w-5 h-5 object-contain flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <T3BracLogo className="w-5 h-5 flex-shrink-0" schoolName={uFull} idPrefix="t3-back-seal" />
              )}
              <div className="flex-1 min-w-0">
                <CardHeading fontSize={11} splitAfter={27} className="font-sans font-black uppercase tracking-wide text-[#0F172A] text-left">{uFull}</CardHeading>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0 pl-1.5 border-l border-slate-200">
              <div className="flex flex-col text-[7px] font-sans font-extrabold text-[#0369A1] leading-[1.05] text-right uppercase">
                <span>VALID</span>
                <span>THRU</span>
              </div>
              <span className="font-mono font-extrabold text-[9.5px] text-[#0F172A] tabular-nums leading-none">
                {validityFormatted}
              </span>
            </div>
          </div>

          {/* Cardholder notice & return address */}
          <div className="px-3.5 py-2 flex-1 flex flex-col justify-between text-[7px] text-slate-700 leading-[1.36] relative z-10 min-h-0">
            <p className="text-left">
              This card is the official property of <span className="font-bold text-[#0F172A]">{uFull}</span>. It is issued for identification, library privileges, and campus access. It is non-transferable and must be presented upon request by authorized personnel.
            </p>

            <div className="flex justify-between items-end gap-2.5 mt-1 min-w-0">
              <div className="flex-1 min-w-0 bg-[#EFF7FE] rounded border border-[#C6E2FA] px-2 py-1.5 text-left">
                <p className="font-extrabold text-[#0369A1] uppercase text-[6px] tracking-[0.12em] mb-0.5 leading-none">
                  If found, please return to:
                </p>
                <p className="text-[7px] font-semibold text-slate-800 leading-tight line-clamp-2">
                  {isBrac ? 'Office of the Registrar • 66 Mohakhali, Dhaka 1212, Bangladesh' : (studentInfo.address || 'Main Campus Registrar Office')}
                </p>
                <SingleLineText fontSize={6.5} minFontSize={5.5} className="text-slate-600 font-medium leading-snug mt-0.5 text-left">
                  {isBrac ? '+880-2-222264051 • www.bracu.ac.bd' : `${studentInfo.phone || ''}${studentInfo.phone && studentInfo.website ? ' • ' : ''}${studentInfo.website || ''}`}
                </SingleLineText>
              </div>

              {/* Cardholder Signature Box */}
              <div className="w-[90px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-7 bg-white border border-slate-300 rounded-[2px] flex items-center justify-center px-1.5 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:4px_4px]" />
                  <SingleLineText fontSize={10} minFontSize={6.5} className="font-serif italic text-slate-500 leading-snug text-center relative z-10">
                    {studentInfo.studentName || 'Authorized Signature'}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] font-bold text-slate-500 uppercase tracking-[0.12em] mt-0.5 leading-none">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Barcode Strip */}
          <div className="px-3.5 py-1.5 bg-[#F4F9FE] border-t border-[#CFE6FA] flex items-center justify-between gap-2 flex-shrink-0 relative z-10">
            <div className="w-[108px] overflow-hidden flex-shrink-0">
              <T3Barcode className="w-full h-[18px]" />
            </div>
            <div className="flex flex-col items-end min-w-0">
              <span className="font-mono text-[8px] text-[#0F172A] font-extrabold tabular-nums leading-none">
                ID: {studentId}
              </span>
              <span className="font-semibold text-[#0369A1] uppercase tracking-[0.12em] text-[5.5px] leading-none mt-0.5">
                OFFICIAL STUDENT ID
              </span>
            </div>
          </div>
        </div>
      );
    }
    if (template === 't2') {
      const uFull = formatCardSchoolTitle(studentInfo.universityName, 'Cranbourne East Secondary College');
      const isCranbourne = uFull.toLowerCase().includes('cranbourne');
      const studentId = (studentInfo.studentId || 'CESC-2025-481920').trim();
      const rawName = (studentInfo.studentName || 'Triciamae Malabanan').trim();
      const nameParts = rawName.split(/\s+/);
      const firstInitial = (nameParts[0] || 'T').charAt(0).toUpperCase();
      const lastWord = nameParts.length > 1 ? nameParts[nameParts.length - 1] : (nameParts[0] || 'Student');
      const signatureName = `${firstInitial}. ${lastWord.charAt(0).toUpperCase()}${lastWord.slice(1).toLowerCase()}`;
    const formattedExpiry = exp.full;
      const issueStr = studentInfo.issueDate || '';
      const yearMatch = issueStr.match(/\b(20\d\d)\b/);
      const yearIssued = yearMatch ? yearMatch[1] : String(Math.max(2024, exp.year - 2));

      return (
        <div
          ref={ref}
          className="id-card-container id-card-back shadow-2xl bg-[#0B1324] overflow-hidden relative rounded-xl border border-slate-700/85 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-white"
        >
          {/* Subtle Metallic Sheen */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-[#38BDF8]/[0.05] pointer-events-none" />

          {/* Top Magnetic Stripe with Gold Trim */}
          <div className="w-full h-[26px] bg-[#050914] border-b border-[#EAB308]/50 relative z-10 flex-shrink-0 flex items-center justify-between px-3.5">
            <span className="text-[5.8px] font-extrabold uppercase tracking-[0.2em] text-[#FACC15]/90">
              Student Identification Card
            </span>
            <span className="font-mono text-[6.5px] font-semibold text-slate-400 tabular-nums">
              ISSUED {yearIssued}
            </span>
          </div>

          {/* Back Body Content */}
          <div className="px-3.5 py-2 flex-1 min-h-0 flex flex-col justify-between relative z-10 text-left">
            <div>
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  {studentInfo.logo ? (
                    <div className="w-5 h-5 rounded-sm bg-white p-[1.5px] border border-[#EAB308]/70 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={studentInfo.logo} alt={uFull} className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <T2AcademicCrest className="w-[18px] h-[21px] flex-shrink-0" idPrefix="t2-back-crest" />
                  )}
                  <div className="flex-1 min-w-0">
                    <CardHeading fontSize={11} splitAfter={27} className="font-sans font-black uppercase tracking-wider text-white text-left">{uFull}</CardHeading>
                  </div>
                </div>
                <span className="font-mono text-[9px] font-bold text-[#FACC15] tabular-nums flex-shrink-0">
                  VALID THRU {formattedExpiry}
                </span>
              </div>

              <p className="text-[7px] text-slate-300 leading-[1.32]">
                This Student Identification Card is the official property of <span className="font-semibold text-white">{uFull}</span>. It is non-transferable and must be carried on campus for identification, library borrowing, and attendance verification.
              </p>
            </div>

            <div className="flex justify-between items-end gap-2.5 my-1">
              <div className="flex-1 min-w-0 bg-slate-900/90 rounded-[4px] border border-slate-700/80 p-1.5">
                <p className="font-bold text-[#38BDF8] uppercase text-[5.5px] tracking-[0.14em] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="text-slate-200 leading-snug text-left">
                  {isCranbourne ? 'General Office • 50 Hunt Club Blvd, Cranbourne East VIC 3977' : (studentInfo.address || 'Student Services & Campus Administration')}
                </SingleLineText>
                <SingleLineText fontSize={5.9} minFontSize={5.2} className="text-slate-400 leading-snug text-left">
                  {isCranbourne ? 'Tel: (03) 5990 0200 • cranbourne.east.sc@education.vic.gov.au' : `Tel: ${studentInfo.phone || '+1 (800) 555-0199'} • ${studentInfo.website || 'www.college.edu'}`}
                </SingleLineText>
              </div>

              {/* Cardholder Signature Box */}
              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-[#F8FAFC] border border-slate-500 rounded-[2px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={6.5} className="font-serif italic text-slate-800 leading-snug text-center">
                    {signatureName}
                  </SingleLineText>
                </div>
                <span className="text-[5.2px] text-slate-400 uppercase tracking-[0.14em] mt-0.5 font-semibold">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom High-Contrast Scannable Barcode Strip */}
            <div className="pt-1 border-t border-slate-800 flex items-center justify-between gap-2">
              <div className="bg-white rounded-[2px] px-1.5 py-[2px] flex-shrink-0">
                <T2Barcode className="w-28 h-3.5" fill="#0B1324" />
              </div>
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={8.5} minFontSize={5.5} className="font-mono font-bold text-slate-200 tabular-nums leading-snug text-right">
                  {`ID: ${studentId} • ${formattedExpiry}`}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (template === 't1') {
      const isT1Dark = (t1Variant === 'dark') || (studentInfo?.t1Variant === 'dark');
      const uFull = formatCardSchoolTitle(studentInfo.universityName, 'The University of Texas at Austin');
      const isTexas = uFull.toLowerCase().includes('texas');
      const mainTitle = getT1PrimaryWordmark(uFull);
      const studentId = (studentInfo.studentId || '9008356046').trim();
    const validUntil = exp.monthYear;
      const academicYearFormatted = (studentInfo.academicYear && studentInfo.academicYear.trim())
        ? studentInfo.academicYear.trim()
        : `${exp.year - 1}/${exp.year}`;

      return (
        <div
          ref={ref}
          className={`id-card-container id-card-back overflow-hidden relative rounded-xl border font-sans select-none animate-in fade-in duration-300 !flex-col justify-between ${
            isT1Dark
              ? 'shadow-2xl bg-[#0F172A] border-slate-700/80 text-white'
              : 'shadow-xl bg-[#FAF8F5] border-neutral-300 text-[#1F2421]'
          }`}
        >
          {/* Subtle Sheen Overlay */}
          <div
            className={`absolute inset-0 pointer-events-none z-20 ${
              isT1Dark
                ? 'bg-gradient-to-tr from-white/[0.03] via-transparent to-white/[0.06]'
                : 'bg-gradient-to-tr from-black/[0.02] via-transparent to-white/40'
            }`}
          />

          {/* Top Magnetic Stripe with T1 Signature Burnt-Orange Edge Accent */}
          <div
            className={`w-full h-7 relative flex-shrink-0 flex items-center justify-end px-3 border-b-2 ${
              isT1Dark
                ? 'bg-[#09090B] border-[#FF7A00]'
                : 'bg-[#1A1A1A] border-[#BF5700]'
            }`}
          >
            <div className={`h-1.5 w-16 rounded-full ${isT1Dark ? 'bg-white/15' : 'bg-white/10'}`} />
          </div>

          {/* Back Body Content */}
          <div className="px-3.5 py-2 flex-1 flex flex-col justify-between relative z-10 min-h-0">
            {/* Institution Header + Synchronized VALID THRU */}
            <div
              className={`flex items-center justify-between gap-2 pb-1 border-b ${
                isT1Dark ? 'border-slate-800' : 'border-neutral-200/90'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                {studentInfo.logo ? (
                  <img
                    src={studentInfo.logo}
                    alt="School Seal"
                    className="w-4 h-4 object-contain flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <UTAustinSealSVG className="w-4 h-4 flex-shrink-0" isDark={isT1Dark} idPrefix="t1-back-seal" />
                )}
                <div className="flex-1 min-w-0">
                  <CardHeading fontSize={11} splitAfter={27} className={`font-serif font-black uppercase tracking-wide text-left ${ isT1Dark ? 'text-[#FF7A00]' : 'text-[#BF5700]' }`}>{uFull.toUpperCase()}</CardHeading>
                </div>
              </div>
              <div
                className={`flex items-center gap-1.5 flex-shrink-0 pl-2 border-l ${
                  isT1Dark ? 'border-slate-700' : 'border-neutral-300'
                }`}
              >
                <div
                  className={`flex flex-col text-[7px] font-sans font-extrabold leading-[1.05] text-right uppercase ${
                    isT1Dark ? 'text-[#FF7A00]' : 'text-[#BF5700]'
                  }`}
                >
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span
                  className={`font-mono font-extrabold text-[9.5px] tabular-nums leading-none ${
                    isT1Dark ? 'text-white' : 'text-[#1F2421]'
                  }`}
                >
                  {validUntil}
                </span>
              </div>
            </div>

            {/* Notice, Return Address & Signature/Barcode Row */}
            <div className="flex justify-between items-stretch gap-2.5 my-1 min-w-0 flex-1">
              <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                <p
                  className={`text-[7px] leading-[1.32] font-sans ${
                    isT1Dark ? 'text-slate-300' : 'text-neutral-700'
                  }`}
                >
                  Official property of <span className={`font-bold ${isT1Dark ? 'text-white' : 'text-neutral-950'}`}>{uFull}</span>. Non-transferable; must be carried on campus and presented upon request.
                </p>
                <div
                  className={`rounded border px-2 py-1 mt-1 ${
                    isT1Dark
                      ? 'bg-slate-800/80 border-slate-700/80'
                      : 'bg-white/85 border-neutral-200/90'
                  }`}
                >
                  <p
                    className={`text-[5.8px] font-extrabold uppercase tracking-[0.1em] leading-none mb-0.5 ${
                      isT1Dark ? 'text-[#FF7A00]' : 'text-[#BF5700]'
                    }`}
                  >
                    If found, please return to:
                  </p>
                  <p
                    className={`text-[7px] font-semibold leading-tight line-clamp-2 ${
                      isT1Dark ? 'text-slate-200' : 'text-neutral-800'
                    }`}
                  >
                    {isTexas
                      ? 'ID Center, Texas Union Building • P.O. Box 7556, Austin, TX 78713'
                      : (studentInfo.address || 'Campus ID Services Office')}
                  </p>
                  <SingleLineText
                    fontSize={6.2}
                    minFontSize={5.5}
                    className={`font-medium leading-snug mt-0.5 text-left ${
                      isT1Dark ? 'text-slate-400' : 'text-neutral-600'
                    }`}
                  >
                    {isTexas
                      ? '(512) 471-4441 • www.utexas.edu'
                      : `${studentInfo.phone || ''}${studentInfo.phone && studentInfo.website ? ' • ' : ''}${studentInfo.website || ''}`}
                  </SingleLineText>
                </div>
              </div>

              {/* Signature Strip & Scannable Barcode Column */}
              <div className="w-[96px] flex flex-col justify-between items-center flex-shrink-0">
                <div className="w-full flex flex-col items-center">
                  <div
                    className={`w-full h-6 border rounded-[2px] flex items-center justify-center px-1.5 relative overflow-hidden ${
                      isT1Dark
                        ? 'bg-slate-900 border-slate-700'
                        : 'bg-white border-neutral-300'
                    }`}
                  >
                    <div
                      className={`absolute inset-0 opacity-10 [background-size:4px_4px] ${
                        isT1Dark
                          ? 'bg-[radial-gradient(#ffffff_1px,transparent_1px)]'
                          : 'bg-[radial-gradient(#000000_1px,transparent_1px)]'
                      }`}
                    />
                    <SingleLineText
                      fontSize={8.2}
                      minFontSize={6.2}
                      className={`font-serif italic leading-snug text-center relative z-10 ${
                        isT1Dark ? 'text-slate-300' : 'text-neutral-500'
                      }`}
                    >
                      {studentInfo.studentName || 'Authorized Signature'}
                    </SingleLineText>
                  </div>
                  <span
                    className={`text-[5.2px] font-bold uppercase tracking-[0.12em] mt-0.5 leading-none ${
                      isT1Dark ? 'text-slate-400' : 'text-neutral-500'
                    }`}
                  >
                    Cardholder Signature
                  </span>
                </div>

                <div className="w-full flex flex-col items-center mt-1">
                  <T1Barcode value={studentId} className="w-full h-[16px]" fill={isT1Dark ? '#FFFFFF' : '#1F2421'} />
                  <SingleLineText
                    fontSize={7.2}
                    minFontSize={5.8}
                    className={`font-mono font-bold tabular-nums tracking-wider leading-snug text-center mt-0.5 ${
                      isT1Dark ? 'text-slate-300' : 'text-neutral-700'
                    }`}
                  >
                    {studentId}
                  </SingleLineText>
                </div>
              </div>
            </div>

            {/* Bottom Footer Bar */}
            <div
              className={`flex justify-between items-center border-t pt-1 text-[6px] font-bold tracking-[0.12em] uppercase ${
                isT1Dark
                  ? 'border-slate-800 text-slate-400'
                  : 'border-neutral-200/90 text-neutral-500'
              }`}
            >
              <span>{mainTitle} • Official Student Credential</span>
              <span className={`font-mono tabular-nums ${isT1Dark ? 'text-slate-200' : 'text-neutral-800'}`}>
                SESSION {academicYearFormatted}
              </span>
            </div>
          </div>
        </div>
      );
    }
    if (template === 'd2') {
      const uLabel = formatCardSchoolTitle(studentInfo.universityName, 'NORTHWOOD ACADEMY').toUpperCase();
      const grade = getD2Grade();
      const studentId = studentInfo.studentId || '987654';
      const expiry = exp.monthYear;

      return (
        <div 
          ref={ref} 
          className="id-card-container id-card-back shadow-lg bg-gradient-to-b from-[#bcc0c4] via-[#b2b5b9] to-[#a8abb0] overflow-hidden relative rounded-xl border border-gray-400 font-sans select-none animate-in fade-in duration-300 flex !flex-col justify-between text-black p-2.5"
        >
          {/* Subtle Matte Finish Overlay */}
          <div className="absolute inset-0 bg-white/10 pointer-events-none" />

          {/* Top Bar with Mascot and Title */}
          <div className="relative z-10 flex items-center justify-between border-b border-black/25 pb-1">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 mr-2">
              <D2FalconLogo className="shrink-0 w-5 h-5" />
              <div className="flex flex-col flex-1 min-w-0 text-left">
                <SingleLineText fontSize={11} minFontSize={10} className="font-black uppercase text-black leading-tight">{uLabel}</SingleLineText>
                <span className="text-[6.5px] font-bold text-black/70 uppercase tracking-widest leading-none">
                  Official Student Identification
                </span>
              </div>
            </div>
            <div className="text-right max-w-[114px]">
              <SingleLineText fontSize={8.5} minFontSize={8.2} className="text-[7.5px] font-black text-black font-mono">ID: {studentId}</SingleLineText>
            </div>
          </div>

          {/* Guidelines / Terms */}
          <div className="relative z-10 text-left text-black text-[7px] font-medium leading-tight space-y-0.5 my-1">
            <p>• This identification card is the property of <span className="font-bold">{uLabel}</span> and is non-transferable.</p>
            <p>• Cardholder must present this card upon request to school staff, security, and during school activities.</p>
            <p>• If lost or found, please return to the School Administration Office or notify: <span className="font-bold">{studentInfo.address || 'Administrative Services'}</span>.</p>
          </div>

          {/* Details & Signatures Row */}
          <div className="relative z-10 flex justify-between items-end px-1 border-t border-b border-black/15 py-1">
            <div className="text-left text-[9px] space-y-0.5">
                <p>Grade {grade}</p>
                <p className="text-[9px] font-bold tabular-nums">Expires {expiry}</p>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="h-3.5 w-16 border-b border-black/60 relative flex items-center justify-center">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-black/80">{studentInfo.studentName || 'Chloe Davis'}</SingleLineText>
                </div>
                <p className="text-[5px] font-bold uppercase mt-0.5 text-black/70">Student Signature</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="h-3.5 w-20 border-b border-black/60 relative flex items-center justify-center">
                  <span className="font-serif italic font-bold text-[6.5px] text-black/90">Principal Office</span>
                </div>
                <p className="text-[5px] font-bold uppercase mt-0.5 text-black/70">Authorized Signature</p>
              </div>
            </div>
          </div>

          {/* Barcode Footer */}
          <div className="relative z-10 flex justify-between items-center pt-1">
            <div className="h-5 w-40 bg-white/90 rounded-[2px] p-0.5 flex items-center justify-center border border-black/30">
              <WestdaleBarcodeGraphic />
            </div>
            <div className="text-right">
              <span className="text-[6px] font-bold text-black/70 tracking-wider uppercase block">VALID FOR SESSION</span>
              <span className="text-[8px] font-black text-black font-mono">{studentInfo.academicYear || '2026-2027'}</span>
            </div>
          </div>
        </div>
      );
    }

    if (template === 'd1') {
      return (
        <div ref={ref} className="id-card-container id-card-back shadow-lg bg-white overflow-hidden relative rounded-xl border border-gray-300 font-sans select-none animate-in fade-in duration-300 flex !flex-col">
          <div className="h-6 w-full bg-[#0B2545] flex items-center justify-between px-3 flex-shrink-0">
            <span className="text-[#D4AF37] text-[8px] font-black uppercase tracking-widest">OFFICIAL STUDENT CARD</span>
            <span className="text-white text-[7px] font-mono tracking-wider">{studentInfo.studentId}</span>
          </div>

          <div className="relative z-10 flex flex-col flex-1 p-2.5 text-[#0B2545] justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#0B2545]/20 pb-1 mb-1">
              <div className="flex items-center gap-1.5 w-full min-w-0">
                <D1ShieldLogo className="w-4 h-5 shrink-0" />
                <CardHeading fontSize={11} splitAfter={27} className="font-serif font-black uppercase tracking-wide text-[#0B2545] text-left">{displayUniversityName}</CardHeading>
              </div>
            </div>

            <div className="text-left text-[#0B2545] text-[7px] font-medium leading-tight space-y-0.5">
              <p>• This card is the property of <span className="font-black">{displayUniversityName}</span> and must be carried at all times on school premises.</p>
              <p>• Non-transferable. Misuse or alteration will result in immediate revocation and disciplinary action.</p>
              <p>• If lost or found, please return to: <span className="italic font-bold">{studentInfo.address}</span>.</p>
            </div>

            <div className="flex justify-between items-end px-1 my-1">
              <div className="flex flex-col items-center">
                <div className="h-4 w-[130px] border-b border-[#0B2545] relative flex items-center justify-center">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-[#0B2545]">{studentInfo.studentName}</SingleLineText>
                </div>
                <p className="text-[#0B2545] font-bold text-[5px] uppercase mt-0.5">Holder's Signature</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="h-4 w-24 border-b border-[#0B2545] relative flex items-center justify-center">
                  <span className="font-serif italic font-bold text-[7.5px] text-[#0B2545]">Academic Registrar</span>
                </div>
                <p className="text-[#0B2545] font-bold text-[5px] uppercase mt-0.5">Authorized Signature</p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-1 border-t border-[#0B2545]/20">
              <div className="flex items-center gap-1.5">
                <QRPlaceholder size={24} />
                <div className="flex flex-col text-left">
                  <span className="text-[#0B2545] text-[5px] font-black uppercase">STUDENT ID</span>
                  <p className="text-[7.5px] font-mono tracking-widest text-[#0B2545] font-black">{studentInfo.studentId}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[#0B2545] text-[5px] font-black uppercase">VALID THROUGH</span>
                <p className="text-[9px] tabular-nums font-bold text-[#0B2545]">{exp.monthYear}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (template === 'shepherd') {
      return (
        <div ref={ref} className="id-card-container id-card-back shadow-lg bg-[#F8F6ED] overflow-hidden relative rounded-xl border-2 border-[#2B5842] font-sans select-none animate-in fade-in duration-300">
          <div className="h-5 shrink-0 w-full bg-[#2B5842] mt-3 z-10"></div>
          <div className="flex flex-1 min-h-0 flex-col justify-between py-2 px-3 text-[#2B5842]">
            <div className="flex items-center border-b border-[#2B5842]/30 gap-2 pb-1">
              <ShepherdShieldLogo className="shrink-0 w-5 h-6" />
              <CardHeading fontSize={11} splitAfter={32} className="font-serif font-bold uppercase text-left">{displayUniversityName}</CardHeading>
            </div>
            <div className="text-left text-[7.5px] font-medium leading-snug">
              <p>This card is non-transferable. Present it on request to school staff.</p>
              <SingleLineText fontSize={7.5} minFontSize={7} className="mt-0.5 font-semibold">
                If found, please return to {studentInfo.address || 'the registrar’s office'}.
              </SingleLineText>
            </div>
            <div className="flex justify-between items-end px-1">
              <div className="flex flex-col items-center">
                <div className="h-5 w-[132px] border-b border-[#2B5842] relative flex items-center justify-center">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-[#2B5842]">{studentInfo.studentName}</SingleLineText>
                </div>
                <p className="text-[#2B5842] font-bold text-[5px] uppercase mt-0.5">Cardholder Signature</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="h-5 w-28 border-b border-[#2B5842] relative flex items-center justify-center">
                  <span className="font-serif italic font-bold text-[9.5px] text-[#2B5842]">J. Shepherd, Registrar</span>
                </div>
                <p className="text-[#2B5842] font-bold text-[5px] uppercase mt-0.5">Authorized Registrar</p>
              </div>
            </div>
            <div className="flex gap-4 items-baseline pt-1 border-t border-[#2B5842]/30">
              <SingleLineText fontSize={9} minFontSize={8.5} className="font-mono font-bold text-left">ID {studentInfo.studentId}</SingleLineText>
              <p className="text-[7.5px] uppercase font-semibold shrink-0">
                Valid through <strong className="ml-1 text-[9.5px] tabular-nums">{expiryFormatted}</strong>
              </p>
            </div>
          </div>
        </div>
      );
    }
    if (template === 'official') {
      const displayId = (studentInfo.studentId || '90789961').trim();

      return (
        <div ref={ref} className="id-card-container id-card-back shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-gray-300 font-sans select-none animate-in fade-in duration-300 flex !flex-col justify-between text-[#0B2545]">
          {/* Subtle Engraved Crest Watermark */}
          <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.04]">
            <UniversityCrest className="w-36 h-36 text-[#0B2545]" monochrome />
          </div>

          {/* Top D1/Harvard Navy Header Strip */}
          <div className="h-6 w-full bg-[#0B2545] border-b border-[#D4AF37]/60 flex items-center justify-between px-3.5 flex-shrink-0 relative z-10">
            <span className="text-[#D4AF37] text-[7.5px] font-bold uppercase tracking-[0.16em]">OFFICIAL STUDENT CREDENTIAL</span>
            <span className="text-white/90 text-[7px] font-mono tabular-nums tracking-wider">{displayId}</span>
          </div>

          <div className="relative z-10 flex flex-col flex-1 px-3.5 py-2 justify-between overflow-hidden text-left">
            <div className="flex items-center justify-between border-b border-[#0B2545]/15 pb-1">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-2">
                <UniversityCrest className="w-4 h-5 flex-shrink-0" />
                <CardHeading fontSize={11} splitAfter={27} className="font-serif font-bold uppercase tracking-wide text-[#0B2545] text-left">{displayUniversityName}</CardHeading>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col text-[7px] font-sans font-bold text-[#9E1B32] leading-[1.05] text-right uppercase">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-serif font-bold text-[10px] text-[#0B2545] tabular-nums">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            <div className="text-[#0B2545]/85 text-[7.5px] font-medium leading-[1.35] space-y-0.5 my-1">
              <p>This credential is the official property of <span className="font-bold text-[#0B2545]">{displayUniversityName}</span> and is non-transferable.</p>
              <p>If found, please return to Student Registrar Services: <span className="font-semibold">{studentInfo.address || 'Main Campus Administration'}</span>.</p>
            </div>

            <div className="flex items-end justify-between pt-1 border-t border-[#0B2545]/15 gap-3">
              <ScannableBarcode
                value={displayId.replace(/\s+/g, '') || '90789961'}
                className="h-5 w-32 flex-shrink-0"
                fill="#0B2545"
                showValue={false}
              />
              <div className="flex flex-col items-end flex-shrink-0">
                <div className="h-4 w-[126px] border-b border-[#0B2545]/40 flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-[#0B2545] text-center">
                    {studentInfo.studentName}
                  </SingleLineText>
                </div>
                <span className="text-[5px] font-bold uppercase tracking-widest text-[#0B2545]/60 mt-0.5">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (template === 'classic') {
      const displayId = (studentInfo.studentId || '90789961').trim();

      return (
        <div ref={ref} className="id-card-container id-card-back shadow-xl bg-[#F9F8F4] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex !flex-col justify-between text-[#0B2545]">
          {/* Subtle Engraved Crest Watermark */}
          <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.045]">
            <UniversityCrest className="w-36 h-36 text-[#7A1224]" monochrome />
          </div>

          {/* Top Crimson & Navy Heritage Stripe */}
          <div className="h-6 w-full bg-[#7A1224] border-b border-[#C8A24A] flex items-center justify-between px-3.5 flex-shrink-0 relative z-10">
            <span className="text-[#F5E6C4] text-[7.5px] font-serif font-bold uppercase tracking-[0.16em]">CLASSIC ACADEMIC IDENTIFICATION</span>
            <span className="text-white/90 text-[7px] font-mono tabular-nums tracking-wider">{displayId}</span>
          </div>

          <div className="relative z-10 flex flex-col flex-1 px-3.5 py-2 justify-between overflow-hidden text-left">
            <div className="flex items-center justify-between border-b border-[#0B2545]/15 pb-1">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-2">
                <UniversityCrest className="w-4 h-5 flex-shrink-0" />
                <CardHeading fontSize={11} splitAfter={27} className="font-serif font-bold uppercase tracking-wide text-[#7A1224] text-left">{displayUniversityName}</CardHeading>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col text-[7px] font-sans font-bold text-[#7A1224] leading-[1.05] text-right uppercase">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-serif font-bold text-[10px] text-[#0B2545] tabular-nums">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            <div className="text-[#0B2545]/85 text-[7.5px] font-medium leading-[1.35] space-y-0.5 my-1">
              <p>This card is the property of <span className="font-bold text-[#0B2545]">{displayUniversityName}</span> and must be presented upon request by school officials.</p>
              <p>If found, please return to: <span className="font-semibold">{studentInfo.address || 'Office of the Registrar'}</span>.</p>
            </div>

            <div className="flex items-end justify-between pt-1 border-t border-[#0B2545]/15 gap-3">
              <ScannableBarcode
                value={displayId.replace(/\s+/g, '') || '90789961'}
                className="h-5 w-32 flex-shrink-0"
                fill="#0B2545"
                showValue={false}
              />
              <div className="flex flex-col items-end flex-shrink-0">
                <div className="h-4 w-[126px] border-b border-[#0B2545]/40 flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-[#0B2545] text-center">
                    {studentInfo.studentName}
                  </SingleLineText>
                </div>
                <span className="text-[5px] font-bold uppercase tracking-widest text-[#0B2545]/60 mt-0.5">
                  Holder Signature
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (template === 'modern') {
      const displayId = (studentInfo.studentId || '90789961').trim();

      return (
        <div
          ref={ref}
          className="id-card-container id-card-back shadow-xl bg-[#F8FAFC] overflow-hidden relative rounded-xl border border-slate-300 font-sans select-none animate-in fade-in duration-300 flex !flex-col justify-between text-[#0F172A]"
        >
          {/* Subtle Crest Watermark */}
          <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.04]">
            <UniversityCrest className="w-36 h-36 text-[#0F2557]" monochrome />
          </div>

          {/* Top Deep Royal Navy Magnetic / Header Strip */}
          <div
            className="h-7 w-full border-b-2 border-[#38BDF8] flex items-center justify-between px-3.5 flex-shrink-0 relative z-10"
            style={{ background: 'linear-gradient(90deg, #0F2557 0%, #1E3A8A 100%)' }}
          >
            <span className="text-sky-300 text-[7.5px] font-extrabold uppercase tracking-[0.16em]">
              OFFICIAL STUDENT CREDENTIAL
            </span>
            <span className="text-white/95 text-[7.5px] font-mono font-bold tabular-nums tracking-wider">
              {displayId}
            </span>
          </div>

          {/* Back Body Content */}
          <div className="relative z-10 flex flex-col flex-1 px-3.5 py-2 justify-between overflow-hidden text-left">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1 gap-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-2">
                <UniversityCrest className="w-4 h-5 flex-shrink-0" />
                <CardHeading fontSize={11} splitAfter={27} className="font-sans font-extrabold uppercase tracking-wide text-[#0F2557] text-left">{displayUniversityName}</CardHeading>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col text-[7px] font-sans font-extrabold text-[#2563EB] leading-[1.05] text-right uppercase">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-sans font-extrabold text-[10px] text-[#0F172A] tabular-nums">
                  {expiryFormatted}
                </span>
              </div>
            </div>

            <div className="text-slate-700 text-[7.5px] font-medium leading-[1.35] space-y-0.5 my-1">
              <p>
                This identification card is the official property of{' '}
                <span className="font-bold text-[#0F172A]">{displayUniversityName}</span> and is non-transferable.
              </p>
              <p>
                If found, please return to Campus Registrar Services:{' '}
                <span className="font-semibold text-[#0F2557]">
                  {studentInfo.address || 'Main Campus Student Services'}
                </span>
                .
              </p>
            </div>

            <div className="flex items-end justify-between pt-1 border-t border-slate-200 gap-3">
              <ScannableBarcode
                value={displayId.replace(/\s+/g, '') || '90789961'}
                className="h-5 w-[136px] flex-shrink-0"
                fill="#0F2557"
                showValue={false}
              />
              <div className="flex flex-col items-end flex-shrink-0">
                <div className="h-4 w-[126px] border-b border-slate-400 flex items-center justify-center px-1">
                  <SingleLineText fontSize={10} minFontSize={9.5} className="font-serif italic text-[#0F172A] text-center">
                    {studentInfo.studentName}
                  </SingleLineText>
                </div>
                <span className="text-[5px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                  Cardholder Signature
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return <CardReverse ref={ref} template={template} studentInfo={studentInfo} expiry={expiryFormatted} />;
  }

  // T3 Signature Guilloche Sky-Blue & Vertical Role Strip Template (Front View)
  if (template === 't3') {
    const uFull = formatCardSchoolTitle(studentInfo.universityName, 'BRAC University');
    const rawName = (studentInfo.studentName || 'SHAMSIL ARAFIN ULLAH').trim().toUpperCase();
    const studentId = (studentInfo.studentId || '19101164').trim();
    const bloodGroup = (studentInfo.bloodGroup || 'AB+').trim();
    const validityFormatted = exp.full;

    // Clean institutional role classification for the vertical side strip (never dump "Currently Enrolled")
    const rawStatusUpper = (studentInfo.status || '').trim().toUpperCase();
    const verticalRoleLabel = rawStatusUpper.includes('STAFF')
      ? 'STAFF'
      : rawStatusUpper.includes('FACULTY')
      ? 'FACULTY'
      : rawStatusUpper.includes('FELLOW')
      ? 'FELLOW'
      : rawStatusUpper.includes('POSTGRAD')
      ? 'POSTGRAD'
      : 'STUDENT';

    return (
      <div 
        ref={ref} 
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col text-[#0F172A]"
      >
        {/* Overall Card Surface Sheen Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/[0.015] via-transparent to-white/40 pointer-events-none z-30" />

        {/* Top Header Bar: Pure White, Institutional Seal & Auto-Fitted School Title */}
        <div className="h-[38px] w-full bg-white border-b-2 border-[#7CC4F8] px-3 flex items-center justify-between gap-2 relative z-20 flex-shrink-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {studentInfo.logo ? (
              <img
                src={studentInfo.logo}
                alt="School Seal"
                className="w-7 h-7 object-contain flex-shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <T3BracLogo className="w-7 h-7 flex-shrink-0" schoolName={uFull} idPrefix="t3-front-seal" />
            )}
            <div className="flex-1 min-w-0 text-left">
              <CardHeading fontSize={16} splitAfter={25} className="font-sans font-black tracking-tight text-[#0F172A] text-left">{uFull}</CardHeading>
            </div>
          </div>
          {studentInfo.academicYear && (
            <div className="flex flex-col items-end flex-shrink-0 pl-2 border-l border-slate-200">
              <span className="text-[5px] font-bold text-[#0369A1] uppercase tracking-[0.14em] leading-none">
                SESSION
              </span>
              <span className="font-mono font-extrabold text-[8px] text-[#0F172A] tabular-nums leading-none mt-0.5">
                {studentInfo.academicYear}
              </span>
            </div>
          )}
        </div>

        {/* Lower Card Body: Signature Sky-Blue Guilloche Security Field + Vertical White Role Strip */}
        <div
          className={`flex-1 w-full flex relative overflow-hidden bg-gradient-to-b from-[#cae4f9] via-[#d8edfc] to-[#bddff7] min-h-0 ${
            isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {/* Signature Vertical White Side Strip with Role Label */}
          <div
            className={`w-[24px] flex-shrink-0 bg-white flex items-center justify-center relative z-20 ${
              isAvatarLeft ? 'border-l border-sky-900/15' : 'border-r border-sky-900/15'
            }`}
          >
            <span
              className={`text-[#0F172A] font-black text-[9px] tracking-[0.26em] origin-center whitespace-nowrap select-none uppercase ${
                isAvatarLeft ? 'rotate-90' : '-rotate-90'
              }`}
            >
              {verticalRoleLabel}
            </span>
          </div>

          {/* Center Info & Portrait Body Area */}
          <div
            className={`flex-1 h-full flex relative z-10 overflow-hidden min-w-0 ${
              isAvatarLeft ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Background Guilloche Wave Pattern */}
            <T3GuillochePattern />
            {/* Holographic Iridescent Diffraction Sheen & Rings */}
            <T3HologramOverlay />

            {/* Center Student Information Column */}
            <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-2 px-2.5 relative z-10 text-left">
              {/* Student Name + Program Block */}
              <div className="min-w-0 border-b border-sky-900/15 pb-1">
                <SingleLineText
                  fontSize={15}
                  minFontSize={9.2}
                  className="font-sans font-black leading-snug text-[#0F172A] tracking-tight uppercase text-left"
                >
                  {rawName}
                </SingleLineText>
                <div className="mt-0.5 w-full min-w-0">
                  {renderT3Course(studentInfo.course || 'Bachelor of Science in Computer Science and Engineering')}
                </div>
              </div>

              {/* Signature T3 Colon-Aligned Student Detail Rows */}
              <div className="space-y-1 font-sans text-[#0F172A] my-auto py-0.5 min-w-0">
                <div className="flex items-center min-w-0">
                  <span className="font-bold text-slate-700 text-[8.5px] w-[56px] flex-shrink-0 leading-snug">
                    Student ID
                  </span>
                  <span className="font-bold text-slate-600 text-[8.5px] mx-1 flex-shrink-0">:</span>
                  <div className="flex-1 min-w-0">
                    <SingleLineText
                      fontSize={11}
                      minFontSize={8.2}
                      className="font-mono font-extrabold text-[#0F172A] tabular-nums tracking-tight leading-snug text-left"
                    >
                      {studentId}
                    </SingleLineText>
                  </div>
                </div>
                <div className="flex items-center min-w-0">
                  <span className="font-bold text-slate-700 text-[8.5px] w-[56px] flex-shrink-0 leading-snug">
                    Blood Group
                  </span>
                  <span className="font-bold text-slate-600 text-[8.5px] mx-1 flex-shrink-0">:</span>
                  <span className="font-mono font-extrabold text-[10.5px] text-[#0F172A] tabular-nums tracking-tight leading-snug">
                    {bloodGroup}
                  </span>
                </div>
                <div className="flex items-center min-w-0">
                  <span className="font-bold text-slate-700 text-[8.5px] w-[56px] flex-shrink-0 leading-snug">
                    Valid Thru
                  </span>
                  <span className="font-bold text-slate-600 text-[8.5px] mx-1 flex-shrink-0">:</span>
                  <span className="font-mono font-extrabold text-[10.5px] text-[#0F172A] tabular-nums tracking-tight leading-snug">
                    {validityFormatted}
                  </span>
                </div>
              </div>

              {/* Subtle Institutional Motto */}
              <div className="text-[6.8px] tracking-[0.2em] text-sky-950/60 uppercase font-extrabold text-left mt-auto leading-none">
                Inspiring Excellence
              </div>
            </div>

            {/* Portrait Photo & Compact Barcode Column */}
            <div className="w-[94px] h-full flex flex-col items-center justify-between py-2 px-2 relative z-10 flex-shrink-0">
              <div className="w-[80px] h-[106px] bg-white p-[2.5px] rounded-[3px] border border-sky-900/20 shadow-xs flex-shrink-0">
                <div className="w-full h-full bg-neutral-100 rounded-[2px] overflow-hidden relative">
                  <img
                    src={studentInfo.photo || '/assets/avatars/t3_headshot.jpg'}
                    alt={rawName}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/t3_headshot.jpg'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/[0.03] via-transparent to-white/20 pointer-events-none" />
                </div>
              </div>

              {/* Clean White-Backed Scannable Barcode Strip */}
              <div className="w-[80px] bg-white/92 px-1 py-[3px] rounded-[2px] border border-sky-900/15 shadow-2xs flex-shrink-0 overflow-hidden">
                <T3Barcode className="w-full h-[18px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // T2 Institutional Dark-Navy Student Identification Card Template (Front View)
  if (template === 't2') {
    const uFull = formatCardSchoolTitle(studentInfo.universityName, 'Cranbourne East Secondary College');
    const studentId = (studentInfo.studentId || 'CESC-2025-481920').trim();
    const courseLabel = (studentInfo.course || '').trim();

    // Clean authoritative role label (never render raw "Currently Enrolled" clutter)
    const rawStatusUpper = (studentInfo.status || '').trim().toUpperCase();
    const roleLabel = rawStatusUpper.includes('STAFF')
      ? 'STAFF'
      : rawStatusUpper.includes('FACULTY')
      ? 'FACULTY'
      : rawStatusUpper.includes('POSTGRAD') || rawStatusUpper.includes('GRADUATE')
      ? 'GRADUATE'
      : 'STUDENT';

    // Student Name parsing: Title Case First Name + Bold UPPERCASE Last Name (signature T2 hierarchy)
    const rawName = (studentInfo.studentName || 'Triciamae Malabanan').trim();
    const nameParts = rawName.split(/\s+/);
    const rawFirst = nameParts[0] || 'Triciamae';
    const rawLast = nameParts.slice(1).join(' ');
    const titleFirst = rawFirst.length > 0
      ? rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1).toLowerCase()
      : 'Triciamae';
    const upperLast = rawLast.length > 0 ? rawLast.toUpperCase() : '';

    // Synchronized Expiry Date (MM/DD/YYYY) matching the back side
    const formattedExpiry = exp.full;

    // Year Issued & Academic Session
    const issueStr = studentInfo.issueDate || '';
    const yearMatch = issueStr.match(/\b(20\d\d)\b/);
    const yearIssued = yearMatch ? yearMatch[1] : String(Math.max(2024, exp.year - 2));
    const academicSpan = (studentInfo.academicYear && studentInfo.academicYear.trim())
      ? studentInfo.academicYear.trim()
      : `${yearIssued}/${Number(yearIssued) + 1}`;

    return (
      <div
        ref={ref}
        className="id-card-container shadow-2xl bg-[#0B1324] overflow-hidden relative rounded-xl border border-slate-700/85 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-white"
      >
        {/* Subtle Architectural Security Sheen & Radial Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#070D1A]/70 via-transparent to-[#38BDF8]/[0.07] pointer-events-none" />
        <div className="absolute -right-8 -bottom-10 w-36 h-36 rounded-full bg-[#38BDF8]/[0.04] blur-2xl pointer-events-none" />

        {/* Top Institutional Header Band */}
        <div className="w-full h-[47px] bg-gradient-to-r from-[#0F1E3D] via-[#13264D] to-[#0D1A35] border-b border-[#EAB308]/55 px-3.5 flex items-center gap-2.5 flex-shrink-0 relative z-10">
          {/* Realistic Heraldic Academic Crest (or Uploaded School Logo) */}
          {studentInfo.logo ? (
            <div className="w-[32px] h-[34px] rounded-[4px] bg-white p-[2px] border border-[#EAB308]/80 shadow-xs flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img
                src={studentInfo.logo}
                alt={uFull}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <T2AcademicCrest className="w-[31px] h-[36px] flex-shrink-0 drop-shadow-xs" idPrefix="t2-front-crest" />
          )}

          {/* Institution Title & Student Identification Card Designation */}
          <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
            <CardHeading fontSize={16} splitAfter={28} className="font-sans font-black text-white tracking-[0.03em] uppercase text-left">{uFull}</CardHeading>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-[1.5px] w-3 bg-[#38BDF8] flex-shrink-0" />
              <span className="font-sans font-extrabold text-[6.4px] uppercase tracking-[0.2em] text-[#FACC15] leading-none whitespace-nowrap">
                Student Identification Card
              </span>
            </div>
          </div>
        </div>

        {/* Main Body: Swappable Portrait/Barcode Column + Student Identity Details */}
        <div
          className={`flex-1 min-h-0 px-3.5 py-2 flex items-center gap-3 relative z-10 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Portrait & High-Contrast Scannable Barcode Column */}
          <div className="w-[84px] flex-shrink-0 flex flex-col items-center justify-center gap-1.5">
            {/* Double-Framed Portrait Photo */}
            <div className="w-[82px] h-[91px] bg-white/95 p-[2px] rounded-[4px] border border-[#38BDF8]/60 shadow-md">
              <div className="w-full h-full rounded-[2px] overflow-hidden bg-slate-800">
                <img
                  src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                  alt={rawName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Scannable Code 128 Barcode on Crisp White Strip */}
            <div className="w-[82px] bg-white rounded-[2px] px-1 py-[2px] shadow-xs">
              <T2Barcode className="w-full h-[20px]" fill="#0B1324" />
            </div>
          </div>

          {/* Right/Left Details Column */}
          <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-0.5 text-left">
            {/* Cardholder Name Block */}
            <div className="min-w-0">
              <div className="text-[5.5px] font-bold uppercase tracking-[0.16em] text-[#38BDF8] leading-none mb-0.5">
                Cardholder
              </div>
              <SingleLineText
                fontSize={15}
                minFontSize={9.2}
                className="font-sans font-semibold text-slate-100 leading-snug text-left"
              >
                {titleFirst}
              </SingleLineText>
              {upperLast && (
                <SingleLineText
                  fontSize={15}
                  minFontSize={9.2}
                  className="font-sans font-black text-white tracking-[0.02em] uppercase leading-snug text-left -mt-0.5"
                >
                  {upperLast}
                </SingleLineText>
              )}
              {courseLabel && (
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={7.5}
                  className="font-sans font-medium text-slate-300 leading-snug text-left mt-0.5"
                >
                  {courseLabel}
                </SingleLineText>
              )}
            </div>

            {/* Hairline-Separated ID & Valid Thru Row */}
            <div className="pt-1.5 border-t border-slate-700/80 flex items-end justify-between gap-2 min-w-0">
              <div className="flex-1 min-w-0">
                <div className="text-[5.4px] font-bold uppercase tracking-[0.15em] text-slate-400 leading-none mb-0.5">
                  Student ID
                </div>
                <SingleLineText
                  fontSize={11}
                  minFontSize={8.2}
                  className="font-mono font-bold text-white tabular-nums leading-snug text-left"
                >
                  {studentId}
                </SingleLineText>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0 pb-[1px]">
                <div className="flex flex-col text-[7.5px] font-sans font-bold text-[#FACC15] leading-[1.05] text-right uppercase tracking-[0.06em]">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-mono font-extrabold text-[10.8px] text-white tabular-nums leading-none">
                  {formattedExpiry}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Institutional Footer Strip */}
        <div className="w-full h-[20px] px-3.5 bg-[#060B17] border-t border-slate-800/90 flex items-center justify-between flex-shrink-0 relative z-10">
          <span className="font-mono text-[6.2px] font-bold uppercase tracking-[0.12em] text-slate-400 tabular-nums">
            ISSUED {yearIssued}
          </span>
          <span className="font-sans text-[6.2px] font-bold uppercase tracking-[0.14em] text-slate-300 tabular-nums">
            {roleLabel} · {academicSpan}
          </span>
        </div>
      </div>
    );
  }

  // T1 Signature Burnt-Orange Editorial Student ID Card Template (Front View — White & Dark)
  if (template === 't1') {
    const isT1Dark = (t1Variant === 'dark') || (studentInfo?.t1Variant === 'dark');
    const uFull = formatCardSchoolTitle(studentInfo.universityName, 'The University of Texas at Austin');
    const rawName = (studentInfo.studentName || 'JULIA HENDRIX').trim().toUpperCase();
    const courseLabel = (studentInfo.course || '').trim();

    // Clean authoritative role label (never dump "Currently Enrolled")
    const rawStatusUpper = (studentInfo.status || '').trim().toUpperCase();
    const roleLabel = rawStatusUpper.includes('STAFF')
      ? 'STAFF'
      : rawStatusUpper.includes('FACULTY')
      ? 'FACULTY'
      : rawStatusUpper.includes('FELLOW')
      ? 'FELLOW'
      : 'STUDENT';

    // Crisp Student ID (preserve hyphens/slashes for international formats) + UT campus code when numeric
    const rawId = (studentInfo.studentId || '9008356046').trim();
    const barcodeValue = rawId.replace(/\s+/g, '') || '9008356046';
    const isNumericId = /^\d+$/.test(rawId);
    const displayIdLine = isNumericId ? `600861  ${rawId}` : rawId;

    // Synchronized expiry date (MM/YYYY) matching the back side
    const validThroughFormatted = exp.monthYear;
    const academicYearFormatted = (studentInfo.academicYear && studentInfo.academicYear.trim())
      ? studentInfo.academicYear.trim()
      : `${exp.year - 1}/${exp.year}`;

    return (
      <div
        ref={ref}
        className={`id-card-container overflow-hidden relative rounded-xl border font-sans select-none animate-in fade-in duration-300 justify-between ${
          isAvatarLeft ? '!flex-row-reverse' : '!flex-row'
        } ${
          isT1Dark
            ? 'shadow-2xl bg-[#0F172A] border-slate-700/80 text-white'
            : 'shadow-xl bg-[#FAF8F5] border-neutral-300 text-[#1F2421]'
        }`}
      >
        {/* Subtle Realistic Surface Sheen Overlay */}
        <div
          className={`absolute inset-0 pointer-events-none z-20 ${
            isT1Dark
              ? 'bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.07]'
              : 'bg-gradient-to-tr from-black/[0.015] via-transparent to-white/40'
          }`}
        />

        {/* Subtle Top Burnt-Orange Hairline Accent Bar (signature T1 touch) */}
        <div
          className={`absolute top-0 left-0 right-0 h-[3px] z-20 ${
            isT1Dark ? 'bg-[#FF7A00]' : 'bg-[#BF5700]'
          }`}
        />

        {/* Main Information Column (~66%) */}
        <div
          className={`flex-1 min-w-0 h-full pt-3.5 pb-2.5 flex flex-col justify-between relative z-10 text-left ${
            isAvatarLeft ? 'pr-3.5 pl-2' : 'pl-3.5 pr-2'
          }`}
        >
          {/* Header Row: Circular Heraldic Seal + Burnt-Orange Serif Wordmark + Full School Name */}
          <div
            className={`flex items-center gap-2 pb-1.5 border-b min-w-0 ${
              isT1Dark ? 'border-[#FF7A00]/25' : 'border-[#BF5700]/20'
            }`}
          >
            {studentInfo.logo ? (
              <img
                src={studentInfo.logo}
                alt="School Seal"
                className="w-9 h-9 object-contain flex-shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <UTAustinSealSVG className="w-9 h-9 flex-shrink-0" isDark={isT1Dark} idPrefix="t1-front-seal" />
            )}
            <div className="flex-1 flex flex-col min-w-0">
              <CardHeading className={`font-serif font-black uppercase ${isT1Dark ? 'text-[#FF9C43]' : 'text-[#a24600]'}`} splitAfter={15} fontSize={20}>{uFull}</CardHeading>
              <SingleLineText fontSize={8.5} minFontSize={7.5} className={`mt-0.5 font-semibold uppercase tracking-wide leading-tight ${isT1Dark ? 'text-slate-300' : 'text-neutral-700'}`}>{studentInfo.location}</SingleLineText>
            </div>
          </div>

          {/* Student Identity Details */}
          <div className="flex-1 flex flex-col justify-evenly py-1 min-w-0">
            {/* Student Name + Role / Program */}
            <div className="min-w-0">
              <SingleLineText
                fontSize={15}
                minFontSize={9.2}
                className={`font-sans font-black tracking-wide uppercase leading-snug text-left ${
                  isT1Dark ? 'text-[#FF7A00]' : 'text-[#BF5700]'
                }`}
              >
                {rawName}
              </SingleLineText>
              <SingleLineText
                fontSize={10.5}
                minFontSize={7.5}
                className={`font-sans font-bold leading-snug text-left mt-0.5 ${
                  isT1Dark ? 'text-slate-200' : 'text-neutral-800'
                }`}
              >
                {courseLabel ? `${roleLabel}  ·  ${courseLabel}` : roleLabel}
              </SingleLineText>
            </div>

            {/* Monospace Student ID Line */}
            <div className="min-w-0">
              <span
                className={`block text-[5.5px] font-bold uppercase tracking-[0.14em] leading-none ${
                  isT1Dark ? 'text-slate-400' : 'text-neutral-500'
                }`}
              >
                STUDENT ID
              </span>
              <SingleLineText
                fontSize={11}
                minFontSize={8.2}
                className={`font-mono font-extrabold tabular-nums tracking-wider leading-snug text-left mt-0.5 ${
                  isT1Dark ? 'text-white' : 'text-neutral-900'
                }`}
              >
                {displayIdLine}
              </SingleLineText>
            </div>

            {/* Paired Metadata Row: VALID THRU & ACADEMIC YEAR (Tabular Monospace) */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex flex-col flex-shrink-0">
                <span
                  className={`text-[5.5px] font-bold uppercase tracking-[0.12em] leading-none ${
                    isT1Dark ? 'text-slate-400' : 'text-neutral-500'
                  }`}
                >
                  VALID THRU
                </span>
                <span
                  className={`font-mono font-extrabold text-[10.5px] tabular-nums leading-snug mt-0.5 ${
                    isT1Dark ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {validThroughFormatted}
                </span>
              </div>

              <div
                className={`w-[1px] h-5 flex-shrink-0 ${
                  isT1Dark ? 'bg-slate-700' : 'bg-neutral-300'
                }`}
              />

              <div className="flex flex-col min-w-0">
                <span
                  className={`text-[5.5px] font-bold uppercase tracking-[0.12em] leading-none ${
                    isT1Dark ? 'text-slate-400' : 'text-neutral-500'
                  }`}
                >
                  ACADEMIC YEAR
                </span>
                <span
                  className={`font-mono font-extrabold text-[10.5px] tabular-nums leading-snug mt-0.5 ${
                    isT1Dark ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {academicYearFormatted}
                </span>
              </div>
            </div>
          </div>

          {/* Wide Scannable Code 128 Barcode */}
          <div className="pt-0.5 w-full overflow-hidden flex-shrink-0">
            <T1Barcode value={barcodeValue} className="w-full h-[20px]" fill={isT1Dark ? '#FFFFFF' : '#1F2421'} />
          </div>
        </div>

        {/* Portrait Photo Column (~34%) */}
        <div
          className={`w-[104px] h-full pt-3.5 pb-2.5 flex flex-col items-center justify-center relative z-10 flex-shrink-0 ${
            isAvatarLeft ? 'pl-3 pr-1' : 'pr-3 pl-1'
          }`}
        >
          <div
            className={`w-[86px] h-[112px] p-[2.5px] rounded-[4px] border flex-shrink-0 ${
              isT1Dark
                ? 'bg-slate-800 border-[#FF7A00]/45 shadow-md'
                : 'bg-white border-[#BF5700]/35 shadow-sm'
            }`}
          >
            <div
              className={`w-full h-full rounded-[2px] overflow-hidden ${
                isT1Dark ? 'bg-slate-900' : 'bg-[#D7E2EC]'
              }`}
            >
              <img
                src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp';
                }}
                alt={rawName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Crisp Signature Burnt-Orange Rule Beneath Portrait */}
          <div
            className={`w-[86px] h-[2.5px] rounded-full mt-2 flex-shrink-0 ${
              isT1Dark ? 'bg-[#FF7A00]/80' : 'bg-[#BF5700]/75'
            }`}
          />
        </div>
      </div>
    );
  }

  // Westdale Card Design Template (Front View)
  if (template === 'westdale') {
    const uRaw = formatCardSchoolTitle(studentInfo.universityName, 'WESTDALE').toUpperCase();
    const grade = getWestdaleGrade();
    const homeroom = getWestdaleHomeroom();
    const academicYearText = getWestdaleAcademicYear();
    const expiresText = expiryFormatted;
    return (
      <div ref={ref} className="id-card-container shadow-2xl bg-[#520914] overflow-hidden relative rounded-xl border border-neutral-900 select-none flex animate-in fade-in duration-300">
        {/* Left/Main Red Graphic Area (~84% width) */}
        <div className="w-[84%] h-full relative bg-gradient-to-br from-[#800f20] via-[#520914] to-[#250308] p-2.5 flex flex-col justify-between overflow-hidden">
          {/* Topographic Lines Overlay */}
          <WestdaleTopographicSVG />
          {/* Watermark */}
          <WestdaleWatermarkSVG />

          <div className="relative text-white text-left">
            <CardHeading className="font-black uppercase tracking-tight" splitAfter={25}>{uRaw}</CardHeading>
          </div>
          <div className={`relative z-10 flex items-center gap-3 my-auto ${!isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Student Photo */}
            <div className="w-[84px] h-[105px] flex-shrink-0 bg-blue-100 border-2 border-white rounded-[2px] shadow-md overflow-hidden relative">
              <img 
                src={studentInfo.photo || '/assets/avatars/female_1.webp'} onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }} 
                alt="Student Portrait" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Student Details */}
            <div className="flex-1 min-w-0 text-left text-white">
              <SingleLineText fontSize={15} minFontSize={9.2} className="font-black uppercase leading-tight">{studentInfo.studentName}</SingleLineText>
              <SingleLineText fontSize={10.5} minFontSize={8.2} className="font-mono font-bold mt-1">ID {studentInfo.studentId}</SingleLineText>
              <SingleLineText fontSize={10} minFontSize={7.5} className="font-semibold">Grade {grade} · {homeroom}</SingleLineText>
              <div className="mt-2 flex items-baseline justify-between border-t border-white/40 pt-1">
                <span className="text-[8px] uppercase font-bold tracking-wider">Expires</span>
                <strong className="text-[11.5px] tabular-nums">{expiresText}</strong>
              </div>
            </div>
          </div>

          {/* Bottom Row: Barcode Box */}
          <div className="relative z-10 bg-white rounded-[3px] border border-black/80 px-2 py-0.5 flex items-center justify-center h-8 shadow-sm">
            <WestdaleBarcodeGraphic />
          </div>
        </div>

        {/* Right Vertical Stripe (Lime Green HSR Transit Banner) (~16% width) */}
        <div className="w-[16%] h-full bg-[#8fc322] border-l border-black/30 flex items-center justify-center relative overflow-hidden">
          <div className="transform -rotate-90 origin-center whitespace-nowrap flex flex-col items-center justify-center text-center">
            <span className="font-black text-[11px] tracking-widest text-black uppercase leading-none">
              Student ID
            </span>
            <span className="font-extrabold text-[7.5px] tracking-wider text-black uppercase leading-none mt-1">
              {academicYearText}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // D2 Card Design Template (Front View - Northwood Academy Style)
  if (template === 'd2') {
    const uLabel = formatCardSchoolTitle(studentInfo.universityName, 'NORTHWOOD ACADEMY').toUpperCase();

    const stuNameUpper = studentInfo.studentName.trim().toUpperCase();
    const grade = getD2Grade();
    const studentId = studentInfo.studentId || '987654';
    const expiry = exp.monthYear;

    return (
      <div 
        ref={ref} 
        className="id-card-container shadow-xl bg-gradient-to-b from-[#bcc0c4] via-[#b2b5b9] to-[#a8abb0] overflow-hidden relative rounded-xl border border-gray-400 !flex-col font-sans select-none animate-in fade-in duration-300"
      >
        {/* Subtle Matte Card Texture Overlay */}
        <div className="absolute inset-0 bg-white/10 pointer-events-none" />

        {/* TOP HEADER: Centered School Name & STUDENT ID CARD */}
        <div className="w-full pt-3 pb-1 px-3 text-center flex flex-col items-center relative z-10 flex-shrink-0">
          <CardHeading className="font-black text-neutral-950 text-center" fontSize={18}>{uLabel}</CardHeading>
          <p 
            style={{ fontSize: '11px', letterSpacing: '0.03em' }}
            className="font-black text-black uppercase leading-none mt-1 text-center"
          >
            STUDENT ID CARD
          </p>
        </div>

        {/* MAIN BODY: Photo (Left) + Student Credentials (Right) */}
        <div className={`flex-1 w-full px-4 pb-2.5 pt-1 flex items-center gap-4 relative z-10 overflow-hidden ${!isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* LEFT: Student Portrait Photo */}
          <div className="w-[32%] max-w-[96px] h-full flex items-center justify-center flex-shrink-0">
            <div className="w-full max-w-[92px] aspect-[3/4] bg-gray-200 rounded-[2px] overflow-hidden border border-black/35 shadow-xs">
              <img 
                src={studentInfo.photo || '/assets/avatars/female_1.webp'} onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }} 
                alt="Student Headshot" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* RIGHT: Student Info - clean, consistent typography with ample balanced spacing */}
          <div className="flex-1 h-full flex flex-col justify-center py-1 overflow-hidden text-black">
            <div className="flex flex-col text-left gap-1.5 leading-tight">
              <SingleLineText fontSize={16} minFontSize={9.2} className="font-black">{stuNameUpper}</SingleLineText>
              <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-semibold">{studentInfo.course}</SingleLineText>
              <p className="text-[10px] font-bold tracking-wide uppercase">Grade {grade}</p>
              <SingleLineText fontSize={11} minFontSize={8.2} className="font-mono font-bold">ID {studentId}</SingleLineText>
              <div className="flex justify-between items-baseline pt-1.5 mt-0.5 border-t border-black/40">
                <span className="uppercase tracking-widest font-bold text-[8px]">Expires</span>
                <strong className="text-[12px] tabular-nums">{expiry}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // D1 Card Design Template (Front View)
  if (template === 'd1') {
    const uLabel = formatCardSchoolTitle(studentInfo.universityName, 'SHEPHERD SCHOOL').toUpperCase();

    const stuNameUpper = (studentInfo.studentName || 'JANE DOE').trim().toUpperCase();

    return (
      <div ref={ref} className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-gray-300 flex !flex-col font-sans select-none animate-in fade-in duration-300">
        
        {/* Faint Watermark Logo in background */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.06]">
          <D1ShieldLogo className="w-44 h-48" />
        </div>

        {/* TOP HEADER SECTION */}
        <div className="w-full px-3 py-1.5 flex items-center gap-2.5 relative z-10 bg-white">
          {/* Left: Shield Crest Logo */}
          <div className="flex-shrink-0">
            <D1ShieldLogo className="w-7 h-8.5" />
          </div>

          {/* Right: School Name */}
          <div className="flex-1 flex flex-col justify-center overflow-hidden">
            <CardHeading fontSize={16} splitAfter={28} className="font-black text-[#0B2545] uppercase text-left">{uLabel}</CardHeading>
          </div>
        </div>

        {/* ACCENT DIVIDER LINE (Navy Left, Gold Right) */}
        <div className="w-full h-[2.5px] flex relative z-10">
          <div className="w-[45%] bg-[#0B2545] h-full" />
          <div className="w-[55%] bg-[#D4AF37] h-full" />
        </div>

        {/* MAIN BODY AREA */}
        <div className={`flex-1 flex px-3 py-1.5 gap-3 items-center relative z-10 min-h-0 ${!isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Left Column: Photo */}
          <div className="flex-shrink-0">
            <div className="w-[86px] h-[109px] bg-gray-100 border-[1.5px] border-[#0B2545] rounded-md overflow-hidden shadow-2xs">
              <img 
                src={studentInfo.photo || '/assets/avatars/female_1.webp'} onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }} 
                alt="Student Headshot" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Key-Value Details */}
          <div className="flex-1 flex flex-col justify-between h-full py-0.5 overflow-hidden text-left min-w-0">
            {/* Student Name */}
            <div>
              <span className="text-[6.5px] font-black text-[#0B2545]/70 tracking-wider uppercase block leading-none mb-0.5">STUDENT NAME</span>
              <SingleLineText
                fontSize={15} minFontSize={9.2} letterSpacing={stuNameUpper.length > 26 ? '-0.02em' : '-0.01em'}
                className="font-black text-[#0B2545] uppercase leading-none"
              >
                {stuNameUpper}
              </SingleLineText>
            </div>

            {/* Grid for details to keep layout compact and balanced */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 my-0.5">
              <div>
                <span className="text-[6px] font-bold text-[#0B2545]/70 tracking-wider uppercase block leading-none mb-0.5">STUDENT ID</span>
                  <SingleLineText fontSize={10.5} minFontSize={8.2} className="font-mono font-bold leading-tight text-[#0B2545]">{studentInfo.studentId}</SingleLineText>
              </div>

              <div>
                <span className="text-[6px] font-bold text-[#0B2545]/70 tracking-wider uppercase block leading-none mb-0.5">ACADEMIC YEAR</span>
                <p className="text-[8.5px] font-bold text-[#0B2545] leading-none">{studentInfo.academicYear || '2026-2027'}</p>
              </div>

              <div className="col-span-2 min-w-0">
                <span className="text-[6px] font-bold text-[#0B2545]/70 tracking-wider uppercase block leading-none mb-0.5">GRADE / PROGRAM</span>
                <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold text-[#0B2545] leading-none text-left">
                  {studentInfo.course || 'Grade 10'}
                </SingleLineText>
              </div>
            </div>

            {/* Expiry Date / Valid Until Badge */}
            <div className="flex items-center gap-1.5 pt-0.5 border-t border-[#0B2545]/10">
              <span className="text-[8px] font-black text-[#0B2545] tracking-wider uppercase leading-none">Valid through:</span>
              <div className="flex items-center">
                <span className="text-[11.5px] tabular-nums font-black text-[#0B2545] leading-none uppercase">{exp.monthYear}</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FULL-WIDTH DEEP NAVY FOOTER BANNER */}
        <div className="w-full bg-[#0B2545] py-1 px-2.5 flex items-center justify-center relative z-10 border-t border-[#D4AF37]/40 flex-shrink-0">
          <SingleLineText fontSize={9} minFontSize={8.5} className="font-bold text-[#D4AF37] tracking-wider uppercase text-center leading-[9px]">
            Student identification{studentInfo.location ? `   •   ${studentInfo.location}` : ''}
          </SingleLineText>
        </div>
      </div>
    );
  }

  // Shepherd School / Classic Parchment Template (Front View)
  if (template === 'shepherd') {
    const uLabel = formatCardSchoolTitle(studentInfo.universityName, 'SHEPHERD SCHOOL').toUpperCase();

    return (
      <div ref={ref} className="id-card-container shadow-xl bg-[#F8F6ED] overflow-hidden relative rounded-xl border-2 border-[#2B5842] flex !flex-col font-sans select-none animate-in fade-in duration-300">
        
        {/* HEADER SECTION */}
        <div className="w-full px-3.5 py-1.5 flex items-center justify-between relative z-10">
          {/* Left: Shepherd Shield Crest Logo */}
          <div className="flex-shrink-0 mr-3">
            <ShepherdShieldLogo className="w-9 h-10" />
          </div>

          {/* Center / Right: School Name, Address & Card Title */}
          <div className="flex-1 flex flex-col items-center justify-center text-center overflow-hidden px-1">
            <CardHeading className="font-serif font-bold text-[#234d39] tracking-tight">{uLabel}</CardHeading>
            <SingleLineText fontSize={8} minFontSize={7} className="mt-1 font-semibold uppercase leading-tight text-[#2B5842]">{[studentInfo.address, studentInfo.location].filter(Boolean).join('  ◆  ')}</SingleLineText>
          </div>
        </div>
        <div className={`flex flex-1 min-h-0 items-center justify-between border-t-2 border-[#2B5842] px-3.5 gap-2 ${isAvatarLeft ? 'flex-row-reverse' : ''}`}>
          <div className="flex-1 min-w-0 text-left text-[#17271d]">
            <p className="font-bold uppercase text-[10.5px] tracking-widest text-[#2B5842]">Student</p>
            <SingleLineText fontSize={16} minFontSize={9.2} className="font-black uppercase leading-tight mt-0.5">{studentInfo.studentName}</SingleLineText>
            <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-semibold mt-1">{studentInfo.course}</SingleLineText>
            <SingleLineText fontSize={11} minFontSize={8.2} className="font-mono font-bold mt-0.5">ID {studentInfo.studentId}</SingleLineText>
            <div className="my-1.5 flex items-center gap-2 text-[#2B5842] text-[7px] leading-none">
              <span className="flex-1 border-t border-current" />◆<span className="flex-1 border-t border-current" />
            </div>
            <div className="flex items-baseline justify-between text-[#2B5842]">
              <span className="font-bold uppercase tracking-wider text-[8px]">Valid through</span>
              <strong className="tabular-nums text-[11.5px]">{expiryFormatted}</strong>
            </div>
          </div>
          <div className={`flex-shrink-0 ${isAvatarLeft ? 'mr-2' : 'ml-2'}`}>
            <div className="w-[88px] h-[108px] bg-[#E0E0E0] border-2 border-[#2B5842] rounded-md overflow-hidden shadow-sm">
              <img 
                src={studentInfo.photo || '/assets/avatars/female_1.webp'} onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }} 
                alt="Student Headshot" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER BARCODE */}
        <div className="w-full px-4 pb-2 pt-0.5 flex flex-col items-center justify-center relative z-10">
          <div className="w-full h-[22px] flex items-center justify-center overflow-hidden bg-transparent">
            <ScannableBarcode value={studentInfo.studentId || "SHP-2026-7711"} className="w-full h-[22px]" fill="#000000" showValue={false} />
          </div>
        </div>
      </div>
    );
  }

  // Northfield Template (Front View)
  if (template === 'northfield') {
    const uLabel = formatCardSchoolTitle(studentInfo.universityName, 'NORTHFIELD UNIVERSITY').toUpperCase();
    return (
      <div ref={ref} className="id-card-container shadow-xl bg-[#FFFFFF] overflow-hidden relative rounded-lg border border-gray-300 flex !flex-col font-sans select-none animate-in fade-in duration-300">
        {/* Matching engraved crest watermark. */}
        <div className="absolute bottom-[4%] right-[0%] z-0 pointer-events-none opacity-[0.06] w-28 h-28 text-[#002B49]" style={{ transform: 'rotate(8deg)' }}>
          <UniversityCrest className="w-full h-full" monochrome />
        </div>
        {/* HEADER SECTION */}
        <div className="flex items-center px-3.5 gap-2 bg-[#002B49] border-b-2 border-[#c59b27] h-[53px] shrink-0">
          <UniversityCrest className="shrink-0 w-8 h-9" />
          <div className="flex-1 min-w-0 text-left">
            <CardHeading className="font-serif font-extrabold text-white" fontSize={16} splitAfter={24}>{uLabel}</CardHeading>
            <SingleLineText fontSize={8} minFontSize={7} className="uppercase text-[#e5c87c] font-bold tracking-widest leading-tight mt-0.5">{studentInfo.location}</SingleLineText>
          </div>
        </div>
        <div className={`flex min-h-0 flex-1 mb-2.5 relative items-center gap-3 px-3.5 text-[#002B49] ${isAvatarLeft ? '' : 'flex-row-reverse'}`}>
          <div className="w-[85px] shrink-0">
            <img src={studentInfo.photo || '/assets/avatars/female_1.webp'} alt={studentInfo.studentName} className="w-full h-[105px] object-cover object-top border border-[#002B49]/40" referrerPolicy="no-referrer" />
            <ScannableBarcode value={studentInfo.studentId} className="mt-1 w-full h-[20px]" fill="#002B49" showValue={false} />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="font-extrabold tracking-widest uppercase text-[10.5px] text-[#1C649F]">Student</p>
            <SingleLineText fontSize={16} minFontSize={9.2} className="font-black uppercase leading-tight pb-1 border-b-2 border-[#002B49]">{studentInfo.studentName}</SingleLineText>
            <SingleLineText fontSize={10.5} minFontSize={8.2} className="font-mono font-bold mt-1">ID {studentInfo.studentId}</SingleLineText>
            <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-bold">{studentInfo.course}</SingleLineText>
            <SingleLineText fontSize={9} minFontSize={7.5}>{getFacultyName(studentInfo.course)}</SingleLineText>
            <div className="flex items-baseline justify-between border-t border-[#c59b27] mt-2 pt-1">
              <span className="uppercase text-[8px] font-black tracking-wider">Valid until</span>
              <strong className="text-[11.5px] tabular-nums">{expiryFormatted}</strong>
            </div>
          </div>
        </div>
        {/* DECORATIVE BOTTOM FOOTER */}
        <div className="absolute bottom-0 left-0 right-0 h-[10px] overflow-hidden rounded-b-lg select-none z-10 pointer-events-none">
          <div className="absolute inset-0 bg-[#1C649F]"></div>
          <div className="absolute inset-y-0 left-0 w-[63%] bg-[#002B49]" style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' }}></div>
        </div>
      </div>
    );
  }

  // Official Template — Clean Institutional Synthesis of Harvard & D1
  if (template === 'official') {
    const uLabel = (displayUniversityName || 'HARVARD UNIVERSITY').trim().toUpperCase();
    const stuNameUpper = (studentInfo.studentName || 'ALEXANDER JOHNSON').trim().toUpperCase();
    const displayId = (studentInfo.studentId || '90789961').trim();
    const barcodeValue = displayId.replace(/\s+/g, '') || '90789961';

    return (
      <div
        ref={ref}
        className="id-card-container shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-neutral-300 flex !flex-col justify-between font-sans select-none animate-in fade-in duration-300 text-[#0B2545]"
      >
        {/* Subtle Engraved Crest Watermark (D1 Heritage Motif) */}
        <div className="absolute right-3 bottom-6 z-0 pointer-events-none opacity-[0.055]">
          <UniversityCrest className="w-32 h-36 text-[#0B2545]" monochrome />
        </div>

        {/* TOP HEADER: Crest + University Title + Clean STUDENT Classification */}
        <div className="w-full px-3.5 py-1.5 flex items-center justify-between gap-2.5 relative z-10 bg-white">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <UniversityCrest className="w-7 h-8 flex-shrink-0" />
            <div className="w-[1px] h-6 bg-[#D4AF37]/80 flex-shrink-0" />
            <div className="flex-1 min-w-0 text-left">
              <CardHeading fontSize={16} splitAfter={20} className="font-serif font-bold text-[#0B2545] uppercase text-left">{uLabel}</CardHeading>
            </div>
          </div>

          <div className="flex-shrink-0 pl-1 text-right">
            <span className="font-serif font-bold text-[11px] text-[#0B2545] uppercase tracking-[0.12em] leading-none">
              STUDENT
            </span>
          </div>
        </div>

        {/* ARCHITECTURAL ACCENT DIVIDER (D1 Navy & Gold + Harvard Crimson) */}
        <div className="w-full h-[2.5px] flex relative z-10 flex-shrink-0">
          <div className="w-[45%] bg-[#0B2545] h-full" />
          <div className="w-[20%] bg-[#9E1B32] h-full" />
          <div className="w-[35%] bg-[#D4AF37] h-full" />
        </div>

        {/* MAIN BODY: Harvard Double-Framed Portrait + Clean Uncluttered Details */}
        <div className={`flex-1 flex items-center gap-3.5 px-3.5 py-2 relative z-10 min-h-0 ${!isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Left: Harvard-Style Double-Bordered Portrait */}
          <div className="w-[86px] h-[109px] border-[1.5px] border-[#0B2545] p-[2px] bg-white flex-shrink-0 shadow-xs">
            <div className="w-full h-full border border-[#0B2545]/75 overflow-hidden bg-neutral-200">
              <img
                src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                alt={stuNameUpper}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Streamlined Identity Block (Name, ID & Program, Barcode + Harvard Valid Thru) */}
          <div className="flex-1 flex flex-col justify-between h-full py-0.5 min-w-0 text-left">
            {/* Student Name */}
            <div className="border-b border-[#0B2545]/15 pb-1">
              <span className="text-[5.8px] font-bold text-[#0B2545]/60 tracking-[0.12em] uppercase block leading-none">
                STUDENT NAME
              </span>
              <SingleLineText
                fontSize={15}
                minFontSize={9.2}
                className="font-serif font-bold text-[#0B2545] uppercase tracking-wide leading-tight mt-0.5 text-left"
              >
                {stuNameUpper}
              </SingleLineText>
            </div>

            {/* Student ID & Program Row (No 'Currently Enrolled' Clutter) */}
            <div className="grid grid-cols-2 gap-2 my-0.5">
              <div className="min-w-0">
                <span className="text-[5.8px] font-bold text-[#0B2545]/60 tracking-[0.1em] uppercase block leading-none">
                  STUDENT ID
                </span>
                <SingleLineText
                  fontSize={11}
                  minFontSize={8.2}
                  className="font-mono font-bold text-[#0B2545] tabular-nums tracking-tight leading-tight mt-0.5 text-left"
                >
                  {displayId}
                </SingleLineText>
              </div>

              <div className="min-w-0">
                <span className="text-[5.8px] font-bold text-[#0B2545]/60 tracking-[0.1em] uppercase block leading-none">
                  PROGRAM
                </span>
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={7.5}
                  className="font-sans font-bold text-[#0B2545] leading-tight mt-0.5 text-left"
                >
                  {studentInfo.course || 'Undergraduate'}
                </SingleLineText>
              </div>
            </div>

            {/* Bottom Row: Harvard VALID THRU + Scannable Barcode */}
            <div className="flex items-end justify-between gap-2 pt-1 border-t border-[#0B2545]/15">
              <div className="w-[104px] overflow-hidden flex-shrink-0">
                <ScannableBarcode
                  value={barcodeValue}
                  className="h-[22px] w-full"
                  fill="#0B2545"
                  showValue={false}
                />
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col text-[5.5px] font-sans font-bold text-[#9E1B32] leading-[1.05] text-right uppercase">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-serif font-bold text-[11px] text-[#0B2545] tabular-nums leading-none">
                  {expiryFormatted}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SLIM DEEP NAVY & GOLD INSTITUTIONAL FOOTER */}
        <div className="w-full h-[18px] bg-[#0B2545] px-3.5 flex items-center justify-between relative z-10 border-t border-[#D4AF37]/60 flex-shrink-0">
          <SingleLineText fontSize={8} minFontSize={7.5} className="font-semibold text-[#f1d075] tracking-wide uppercase text-left">{studentInfo.location || 'Student services'}</SingleLineText>
          <span className="text-[6.5px] font-mono font-bold text-white/90 tabular-nums tracking-wider flex-shrink-0 ml-2">
            {studentInfo.academicYear || `${exp.year - 1}–${exp.year}`}
          </span>
        </div>
      </div>
    );
  }

  // Elegant Template
  if (template === 'elegant') {
    return (
      <div ref={ref} className="id-card-container !flex-col relative overflow-hidden rounded-xl border border-[#d5c7bd] bg-gradient-to-br from-[#fffdf9] via-[#faf6f5] to-[#f0ebf7] text-[#31233c] shadow-lg">
        <HologramBackground />
        
        {/* Corner Flourishes */}
        <div className="absolute top-0 left-0 w-24 h-24 z-0 pointer-events-none text-gray-400 opacity-60">
             <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M10,10 Q40,10 50,30 T80,50 M10,20 Q30,20 40,35 M20,10 Q20,30 35,40" />
                <path d="M5,5 C25,5 45,25 50,50" strokeWidth="2"/>
             </svg>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 z-0 pointer-events-none text-gray-400 opacity-60 transform scale-x-[-1]">
             <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M10,10 Q40,10 50,30 T80,50 M10,20 Q30,20 40,35 M20,10 Q20,30 35,40" />
                <path d="M5,5 C25,5 45,25 50,50" strokeWidth="2"/>
             </svg>
        </div>

        <div className="relative flex h-[47px] px-9 items-center shrink-0 text-center">
          <CardHeading fontSize={18} splitAfter={25} className="font-serif font-bold tracking-tight">{displayUniversityName}</CardHeading>
        </div>
        <div className="relative mx-3.5 border-t border-[#b67445]">
          <div className="absolute left-1/2 -top-[3px] w-[5px] h-[5px] rotate-45 bg-[#b67445] ring-[3px] ring-[#faf6f5]" />
        </div>
        <div className={`flex relative flex-1 min-h-0 items-center gap-3.5 px-3.5 ${isAvatarLeft ? 'flex-row-reverse' : ''}`}>
          <div className="min-w-0 flex-1 text-left">
            <SingleLineText fontSize={8} minFontSize={7.5} className="font-bold uppercase tracking-[0.14em] text-[#8a4c27]">{studentInfo.location}</SingleLineText>
            <SingleLineText fontSize={17} minFontSize={9.2} className="font-serif font-bold leading-tight mt-0.5">{studentInfo.studentName}</SingleLineText>
            <SingleLineText fontSize={10.5} minFontSize={7.5} className="font-medium mt-1">{studentInfo.course}</SingleLineText>
            <SingleLineText fontSize={10.5} minFontSize={8.2} className="font-mono font-bold tracking-wide mt-2 mb-1">ID {studentInfo.studentId}</SingleLineText>
            <ScannableBarcode value={studentInfo.studentId} className="h-[21px] w-[146px]" fill="#31233c" showValue={false} />
          </div>
          <div className="w-[88px] h-[110px] shrink-0 p-0.5 border border-[#b67445] bg-white">
            <img src={studentInfo.photo || '/assets/avatars/female_1.webp'} className="w-full h-full object-cover object-top" alt={studentInfo.studentName} referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className="relative flex items-center justify-between h-[28px] px-3.5 shrink-0 bg-[#31233c] text-white border-t-2 border-[#b67445]">
          <span className="text-[11px] font-serif font-semibold uppercase tracking-[0.16em]">Student</span>
          <div className="flex items-baseline gap-2">
            <span className="text-[8px] uppercase tracking-widest text-[#f0caa7] font-semibold">Valid until</span>
            <strong className="text-[11.5px] tabular-nums">{expiryFormatted}</strong>
          </div>
        </div>
      </div>
    );
  }

  // Modern Template — Clean Contemporary Architectural Card (No Clutter, High Legibility)
  if (template === 'modern') {
    const uLabel = (displayUniversityName || 'STANFORD UNIVERSITY').trim().toUpperCase();
    const stuNameUpper = (studentInfo.studentName || 'ALEXANDER JOHNSON').trim().toUpperCase();
    const displayId = (studentInfo.studentId || '2026-0849').trim();
    const barcodeValue = displayId.replace(/\s+/g, '') || '20260849';
    const academicSpan = studentInfo.academicYear || `${exp.year - 1}–${exp.year}`;
    const courseLabel = (studentInfo.course || 'Computer Science').trim();

    return (
      <div
        ref={ref}
        className="id-card-container shadow-xl bg-[#F8FAFC] overflow-hidden relative rounded-xl border border-slate-300 !flex-col justify-between font-sans select-none animate-in fade-in duration-300 text-[#0F172A]"
      >
        {/* Subtle Geometric Watermark & Ambient Gradient */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-[0.07]"
          viewBox="0 0 340 214"
          preserveAspectRatio="none"
        >
          <polygon points="210,0 340,0 340,145 265,145" fill="#1E3A8A" />
          <polygon points="255,60 340,60 340,214 195,214" fill="#0284C7" />
        </svg>

        {/* TOP HEADER: Deep Royal Navy Banner + Prominent School Title & Session */}
        <div
          className="w-full px-3.5 py-2 flex items-center justify-between gap-2.5 relative z-10 flex-shrink-0"
          style={{ background: 'linear-gradient(95deg, #0F2557 0%, #1E3A8A 65%, #1D4ED8 100%)' }}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center p-0.5 flex-shrink-0">
              {studentInfo.logo ? (
                <img
                  src={studentInfo.logo}
                  alt="Crest"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <UniversityCrest className="w-5 h-6" />
              )}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <CardHeading fontSize={16} splitAfter={25} className="font-sans font-black text-white uppercase tracking-wide text-left">{uLabel}</CardHeading>
              <span className="block font-sans font-bold text-[6px] text-sky-300 uppercase tracking-[0.18em] leading-none mt-0.5">
                STUDENT IDENTIFICATION CARD
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end flex-shrink-0 pl-1 border-l border-white/20">
            <span className="text-[5.2px] font-bold text-sky-200/80 uppercase tracking-[0.14em] leading-none">
              SESSION
            </span>
            <span className="font-mono font-extrabold text-[8.5px] text-white tabular-nums tracking-tight leading-none mt-0.5">
              {academicSpan}
            </span>
          </div>
        </div>

        {/* ARCHITECTURAL ACCENT BAR (Sky Cyan + Royal Blue) */}
        <div className="w-full h-[3px] flex relative z-10 flex-shrink-0">
          <div className="w-[65%] bg-[#38BDF8] h-full" />
          <div className="w-[35%] bg-[#2563EB] h-full" />
        </div>

        {/* MAIN BODY: Clean Framed Portrait + High-Legibility Identity Details */}
        <div
          className={`flex-1 flex items-center gap-3.5 px-3.5 py-2 relative z-10 min-h-0 ${
            isAvatarLeft ? 'flex-row' : 'flex-row-reverse'
          }`}
        >
          {/* Portrait Frame (Clean — No 'Currently Enrolled' Clutter Underneath) */}
          <div className="w-[80px] h-[98px] rounded-lg border-[1.5px] border-[#1E3A8A] p-[2px] bg-white shadow-sm flex-shrink-0">
            <div className="w-full h-full rounded-[5px] overflow-hidden bg-slate-200">
              <img
                src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp';
                }}
                alt={stuNameUpper}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Streamlined Identity Column */}
          <div className="flex-1 flex flex-col justify-between h-full py-0.5 min-w-0 text-left">
            {/* Student Name */}
            <div className="border-b border-slate-200 pb-1">
              <span className="text-[5.8px] font-extrabold text-[#1E3A8A]/70 tracking-[0.12em] uppercase block leading-none">
                STUDENT NAME
              </span>
              <SingleLineText
                fontSize={15}
                minFontSize={9.2}
                className="font-sans font-black text-[#0F172A] uppercase tracking-tight leading-snug mt-0.5 text-left"
              >
                {stuNameUpper}
              </SingleLineText>
            </div>

            {/* Student ID & Program Row (Large & Crisp) */}
            <div className="grid grid-cols-12 gap-2 my-0.5">
              <div className="col-span-5 min-w-0">
                <span className="text-[5.8px] font-extrabold text-[#1E3A8A]/70 tracking-[0.1em] uppercase block leading-none">
                  STUDENT ID
                </span>
                <SingleLineText
                  fontSize={11}
                  minFontSize={8.2}
                  className="font-mono font-extrabold text-[#0F2557] tabular-nums tracking-tight leading-snug mt-0.5 text-left"
                >
                  {displayId}
                </SingleLineText>
              </div>

              <div className="col-span-7 min-w-0">
                <span className="text-[5.8px] font-extrabold text-[#1E3A8A]/70 tracking-[0.1em] uppercase block leading-none">
                  PROGRAM
                </span>
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={7.5}
                  className="font-sans font-bold text-[#1E293B] leading-snug mt-0.5 text-left"
                >
                  {courseLabel}
                </SingleLineText>
              </div>
            </div>

            {/* Bottom Verification Row: Scannable Barcode + Harvard-Style VALID THRU */}
            <div className="flex items-end justify-between gap-2 pt-1 border-t border-slate-200">
              <div className="w-[104px] overflow-hidden flex-shrink-0">
                <ScannableBarcode
                  value={barcodeValue}
                  className="h-[21px] w-full"
                  fill="#0F2557"
                  showValue={false}
                />
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col text-[5.5px] font-sans font-extrabold text-[#2563EB] leading-[1.05] text-right uppercase">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <span className="font-mono font-extrabold text-[11px] text-[#0F172A] tabular-nums leading-none">
                  {expiryFormatted}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SLIM ROYAL NAVY FOOTER */}
        <div className="w-full h-[18px] bg-[#0F2557] px-3.5 flex items-center justify-between relative z-10 border-t border-[#38BDF8]/50 flex-shrink-0">
          <span className="text-[6.2px] font-mono font-semibold text-sky-200/90 tracking-wide truncate max-w-[200px]">
            {studentInfo.website || 'www.university.edu'}
          </span>
          <span className="text-[6.8px] font-sans font-black text-white tracking-[0.18em] uppercase flex-shrink-0">
            STUDENT
          </span>
        </div>
      </div>
    );
  }

  // Classic Template — Heritage Archival Split-Pillar Synthesis of Harvard & D1
  const classicUniLabel = (displayUniversityName || 'HARVARD UNIVERSITY').trim().toUpperCase();
  const classicStudentName = (studentInfo.studentName || 'ALEXANDER JOHNSON').trim().toUpperCase();
  const classicDisplayId = (studentInfo.studentId || '90789961').trim();
  const classicBarcodeValue = classicDisplayId.replace(/\s+/g, '') || '90789961';

  return (
    <div
      ref={ref}
      className="id-card-container shadow-xl bg-[#F9F8F4] overflow-hidden relative rounded-xl border border-neutral-300 flex !flex-col justify-between font-serif select-none animate-in fade-in duration-300 text-[#0B2545]"
    >
      {/* Top Archival Dual-Tone Crown Bar (Harvard Crimson + Antique Gold + D1 Navy) */}
      <div className="w-full h-[4px] flex flex-shrink-0 relative z-20">
        <div className="w-[55%] bg-[#7A1224] h-full" />
        <div className="w-[15%] bg-[#C8A24A] h-full" />
        <div className="w-[30%] bg-[#0B2545] h-full" />
      </div>

      {/* Faint Engraved Crest Watermark on Right Canvas */}
      <div className="absolute right-2 bottom-3 z-0 pointer-events-none opacity-[0.05]">
        <UniversityCrest className="w-36 h-40 text-[#0B2545]" monochrome />
      </div>

      {/* Main Two-Column Heritage Body */}
      <div className={`flex-1 flex items-stretch px-3.5 py-2.5 gap-3.5 relative z-10 min-h-0 ${!isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Left Column: Harvard Double-Framed Portrait + Role + Bottom-Left Barcode */}
        <div className="w-[86px] flex flex-col items-center justify-between flex-shrink-0">
          {/* Double-Bordered Portrait */}
          <div className="w-[84px] h-[110px] border-[1.5px] border-[#0B2545] p-[2px] bg-white shadow-xs flex-shrink-0">
            <div className="w-full h-full border border-[#7A1224]/70 overflow-hidden bg-neutral-200">
              <img
                src={studentInfo.photo || '/assets/avatars/female_1.webp'}
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                alt={classicStudentName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Clean Student Role Strip */}
          <div className="w-full border-y border-[#C8A24A]/70 py-[2px] text-center my-0.5">
            <span className="block font-sans font-extrabold text-[11px] text-[#7A1224] uppercase tracking-[0.22em] leading-none">
              STUDENT
            </span>
          </div>

          {/* Harvard-Style Bottom-Left Scannable Barcode */}
          <div className="w-full overflow-hidden flex-shrink-0">
            <ScannableBarcode
              value={classicBarcodeValue}
              className="h-[22px] w-full"
              fill="#0B2545"
              showValue={false}
            />
          </div>
        </div>

        {/* Vertical Hairline Rule */}
        <div className="w-[1px] bg-[#C8A24A]/50 my-0.5 flex-shrink-0" />

        {/* Right Column: Crest Header + D1 Divider + Uncluttered Student Details + Harvard Valid Thru */}
        <div className="flex-1 flex flex-col justify-between min-w-0 text-left py-0.5">
          {/* Header Lockup: Crest + Crimson Serif University Title */}
          <div>
            <div className="flex items-center gap-2 min-w-0">
              <UniversityCrest className="w-7 h-8 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <CardHeading fontSize={15} splitAfter={16} className="font-serif font-bold text-[#7A1224] uppercase text-left">{classicUniLabel}</CardHeading>
              </div>
            </div>

            {/* D1-Style Two-Tone Divider Line */}
            <div className="w-full h-[2px] flex mt-1.5">
              <div className="w-[60%] bg-[#7A1224] h-full" />
              <div className="w-[40%] bg-[#C8A24A] h-full" />
            </div>
          </div>

          {/* Student Name & Course (No 'Currently Enrolled' Clutter) */}
          <div className="my-auto py-1">
            <span className="font-sans text-[5.8px] font-bold text-[#0B2545]/60 uppercase tracking-[0.12em] block leading-none">
              CARDHOLDER NAME
            </span>
            <SingleLineText
              fontSize={15}
              minFontSize={9.2}
              className="font-serif font-extrabold text-[#0B2545] uppercase tracking-wide leading-tight mt-0.5 text-left"
            >
              {classicStudentName}
            </SingleLineText>

            <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-[#0B2545]/12">
              <div className="min-w-0">
                <span className="font-sans text-[5.5px] font-bold text-[#0B2545]/60 uppercase tracking-[0.1em] block leading-none">
                  STUDENT ID
                </span>
                <SingleLineText
                  fontSize={11}
                  minFontSize={8.2}
                  className="font-mono font-bold text-[#0B2545] tabular-nums tracking-tight leading-tight mt-0.5 text-left"
                >
                  {classicDisplayId}
                </SingleLineText>
              </div>

              <div className="min-w-0">
                <span className="font-sans text-[5.5px] font-bold text-[#0B2545]/60 uppercase tracking-[0.1em] block leading-none">
                  FACULTY / COURSE
                </span>
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={7.5}
                  className="font-sans font-bold text-[#0B2545] leading-tight mt-0.5 text-left"
                >
                  {studentInfo.course || 'Undergraduate'}
                </SingleLineText>
              </div>
            </div>
          </div>

          {/* Bottom Row: Academic Session on Left + Harvard VALID THRU on Right */}
          <div className="flex items-center justify-between pt-1.5 border-t border-[#C8A24A]/60 gap-2">
            <div className="min-w-0">
              <span className="font-sans text-[5.2px] font-bold text-[#0B2545]/60 uppercase tracking-[0.12em] block leading-none">
                SESSION
              </span>
              <span className="font-sans font-extrabold text-[8.5px] text-[#0B2545] tabular-nums leading-tight block mt-0.5">
                {studentInfo.academicYear || `${exp.year - 1}–${exp.year}`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div className="flex flex-col text-[5.5px] font-sans font-bold text-[#7A1224] leading-[1.05] text-right uppercase">
                <span>VALID</span>
                <span>THRU</span>
              </div>
              <span className="font-serif font-bold text-[11.5px] text-[#0B2545] tabular-nums leading-none">
                {expiryFormatted}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default React.memo(IdCard);
