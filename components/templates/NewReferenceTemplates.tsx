import React from 'react';
import { StudentInfo, IdCardTemplate } from '../../types';
import { ScannableBarcode } from '../ScannableBarcode';
import { SingleLineText } from '../SingleLineText';
import { formatCardSchoolTitle } from '../../lib/sampleData';

interface NewReferenceTemplateProps {
  studentInfo: StudentInfo;
  side: 'front' | 'back';
  template: IdCardTemplate;
  avatarSide?: 'left' | 'right';
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_NAME_MAP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11
};

export interface ParsedDateParts {
  day: number;
  monthIndex: number; // 0..11
  year: number;
}

/**
 * Parses `validUntil` and ensures it has a matching expiry year synchronized with
 * `academicYear` / `issueDate` if no explicit date is provided.
 */
export function parseMatchingExpiryDate(
  validUntil?: string,
  issueDate?: string,
  academicYear?: string,
  fallbackDay: number = 30,
  fallbackMonthIndex: number = 8
): ParsedDateParts {
  let inferredYear = 2027;
  if (academicYear) {
    const years = academicYear.match(/20\d{2}/g);
    if (years && years.length > 0) {
      inferredYear = parseInt(years[years.length - 1], 10);
    }
  } else if (issueDate) {
    const yMatch = issueDate.match(/20\d{2}/);
    if (yMatch) {
      inferredYear = parseInt(yMatch[0], 10) + 1;
    }
  }

  if (!validUntil || !validUntil.trim()) {
    return { day: fallbackDay, monthIndex: fallbackMonthIndex, year: inferredYear };
  }

  const raw = validUntil.trim();

  // 1. Check DD/MM/YYYY or MM/DD/YYYY or DD-MM-YYYY
  const slashParts = raw.split(/[/.-]/);
  if (slashParts.length === 3) {
    const p0 = slashParts[0].trim();
    const p1 = slashParts[1].trim();
    const p2 = slashParts[2].trim();

    // e.g. 24-Jul-2027
    if (isNaN(Number(p1)) && MONTH_NAME_MAP[p1.toLowerCase()] !== undefined) {
      const d = parseInt(p0, 10) || fallbackDay;
      const m = MONTH_NAME_MAP[p1.toLowerCase()];
      const y = parseInt(p2, 10) || inferredYear;
      return { day: Math.min(31, Math.max(1, d)), monthIndex: m, year: y };
    }

    const n0 = parseInt(p0, 10);
    const n1 = parseInt(p1, 10);
    const n2 = parseInt(p2, 10);
    if (!isNaN(n0) && !isNaN(n1) && !isNaN(n2)) {
      if (n0 > 1900) {
        // YYYY-MM-DD
        return {
          day: Math.min(31, Math.max(1, n2)),
          monthIndex: Math.min(11, Math.max(0, n1 - 1)),
          year: n0
        };
      }
      if (n1 > 12) {
        // MM/DD/YYYY (e.g. 05/31/2027)
        return {
          day: Math.min(31, Math.max(1, n1)),
          monthIndex: Math.min(11, Math.max(0, n0 - 1)),
          year: n2 > 100 ? n2 : 2000 + n2
        };
      }
      // Default DD/MM/YYYY
      return {
        day: Math.min(31, Math.max(1, n0)),
        monthIndex: Math.min(11, Math.max(0, n1 - 1)),
        year: n2 > 100 ? n2 : 2000 + n2
      };
    }
  }

  // 2. Check MM/YYYY (e.g. 08/2027)
  if (slashParts.length === 2) {
    const m = parseInt(slashParts[0], 10);
    const y = parseInt(slashParts[1], 10);
    if (!isNaN(m) && !isNaN(y) && y > 1900) {
      return {
        day: fallbackDay,
        monthIndex: Math.min(11, Math.max(0, m - 1)),
        year: y
      };
    }
  }

  // 3. Check "29 Dec 2027" or "31 DEC 2029"
  const wordMatch = raw.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (wordMatch) {
    const d = parseInt(wordMatch[1], 10);
    const m = MONTH_NAME_MAP[wordMatch[2].toLowerCase()] ?? fallbackMonthIndex;
    const y = parseInt(wordMatch[3], 10);
    return { day: d, monthIndex: m, year: y };
  }

  // 4. Check "Dec 29, 2027"
  const wordMatch2 = raw.match(/([A-Za-z]+)\s+(\d{1,2})[,\s]+(\d{4})/);
  if (wordMatch2) {
    const m = MONTH_NAME_MAP[wordMatch2[1].toLowerCase()] ?? fallbackMonthIndex;
    const d = parseInt(wordMatch2[2], 10);
    const y = parseInt(wordMatch2[3], 10);
    return { day: d, monthIndex: m, year: y };
  }

  return { day: fallbackDay, monthIndex: fallbackMonthIndex, year: inferredYear };
}

const toTitleCase = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

const splitFirstAndLastName = (fullName: string): { firstNames: string; lastName: string } => {
  const cleaned = (fullName || 'JEAN BROOK').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) {
    return { firstNames: toTitleCase(parts[0]), lastName: parts[0].toUpperCase() };
  }
  const lastName = parts[parts.length - 1].toUpperCase();
  const firstNames = toTitleCase(parts.slice(0, -1).join(' '));
  return { firstNames, lastName };
};

const deriveDigits = (rawId: string, length: number, prefix: string = ''): string => {
  const digitsOnly = (rawId || '').replace(/\D+/g, '');
  let hash = 0;
  for (let i = 0; i < (rawId || '2026').length; i++) {
    hash = (hash * 31 + (rawId || '2026').charCodeAt(i)) % 1000000000;
  }
  const combined = `${prefix}${digitsOnly}${Math.abs(hash).toString().padStart(9, '4')}`;
  return combined.slice(0, length);
};

/**
 * Generates an acronym (2-4 letters) for monograms, seals, and badges based on the selected school name.
 */
const getSchoolAcronym = (uniName: string, defaultAcronym: string = 'UNI'): string => {
  const cleaned = (uniName || '').replace(/\*$/, '').trim();
  if (!cleaned) return defaultAcronym;
  const lower = cleaned.toLowerCase();
  if (lower.includes('utah state')) return 'USU';
  if (lower.includes('brigham young')) return 'BYU';
  if (lower.includes('durham')) return 'DSU';
  if (lower.includes('elizabeth seton')) return 'ES•HS';
  if (lower.includes('tasmania')) return 'UTAS';
  if (lower.includes('hobart and william smith')) return 'HWS';
  if (lower.includes('harvard')) return 'HU';
  if (lower.includes('brunel')) return 'BUL';
  if (lower.includes('curtin')) return 'CU';
  if (lower.includes('houston christian')) return 'HCU';
  if (lower.includes('newport state')) return 'NSU';
  if (lower.includes('glasgow')) return 'UOG';
  if (lower.includes('william penn')) return 'WPHS';
  if (lower.includes('stanford')) return 'SU';
  if (lower.includes('coe college') || lower === 'coe') return 'COE';

  const stopWords = new Set(['of', 'the', 'and', 'at', 'in', 'for', 'de', 'di', 'la', 'le']);
  const words = cleaned
    .replace(/[^A-Za-z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter(w => w.length > 0 && !stopWords.has(w.toLowerCase()));

  if (words.length === 0) return defaultAcronym;
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 4)
    .map(w => w.charAt(0).toUpperCase())
    .join('');
};

/**
 * Splits any school name into a primary prominent line and secondary institutional line
 * (e.g., "HARVARD" + "UNIVERSITY", "WARWICK" + "UNIVERSITY", "COMMUNITY-ED" + "ACADEMY").
 */
const splitPrimaryAndSuffix = (uniName: string): { primary: string; secondary: string } => {
  const cleaned = (uniName || 'Harvard University').replace(/\*$/, '').trim();
  const lower = cleaned.toLowerCase();

  if (lower === 'harvard university') {
    return { primary: 'HARVARD', secondary: 'UNIVERSITY' };
  }
  if (lower === 'brigham young university') {
    return { primary: 'BRIGHAM YOUNG', secondary: 'UNIVERSITY' };
  }
  if (lower === 'durham university') {
    return { primary: 'Durham', secondary: 'University' };
  }
  if (lower === 'utah state university') {
    return { primary: 'UtahState', secondary: 'University' };
  }
  if (lower === 'hobart and william smith colleges') {
    return { primary: 'HOBART AND', secondary: 'WILLIAM SMITH COLLEGES' };
  }
  if (lower === 'elizabeth seton high school') {
    return { primary: 'Elizabeth Seton', secondary: 'High School' };
  }
  if (lower === 'houston christian university') {
    return { primary: 'Houston Christian', secondary: 'UNIVERSITY' };
  }
  if (lower === 'newport state university') {
    return { primary: 'NEWPORT STATE', secondary: 'UNIVERSITY' };
  }
  if (lower === 'william penn high school') {
    return { primary: 'WILLIAM PENN', secondary: 'HIGH SCHOOL' };
  }
  if (lower === 'stanford university') {
    return { primary: 'Stanford', secondary: 'University' };
  }
  if (lower === 'coe college') {
    return { primary: 'Coe', secondary: 'College' };
  }

  // Check "The University of X" or "University of X"
  const uniOfMatch = cleaned.match(/^(?:the\s+)?university\s+of\s+(.+)$/i);
  if (uniOfMatch) {
    return {
      primary: uniOfMatch[1].trim(),
      secondary: 'UNIVERSITY'
    };
  }

  // Check multi-word suffixes like "High School", "Secondary College", "Community College", "Middle School"
  const multiSuffixes = [
    'Secondary College',
    'Community College',
    'Community School',
    'Commercial College',
    'Training College',
    'High School',
    'Middle School',
    'Early Learning Centre',
    'Community Trust'
  ];
  for (const suffix of multiSuffixes) {
    if (lower.endsWith(suffix.toLowerCase()) && cleaned.length > suffix.length) {
      const prefix = cleaned.slice(0, cleaned.length - suffix.length).trim();
      if (prefix) {
        return { primary: prefix, secondary: suffix };
      }
    }
  }

  const words = cleaned.split(/\s+/);
  if (words.length === 1) {
    if (cleaned.includes('-')) {
      const lastDash = cleaned.lastIndexOf('-');
      const before = cleaned.slice(0, lastDash).trim();
      const after = cleaned.slice(lastDash + 1).trim();
      if (before && after) {
        return { primary: before, secondary: after };
      }
    }
    return { primary: words[0], secondary: '' };
  }
  if (words.length === 2) {
    return { primary: words[0], secondary: words[1] };
  }

  const lastWord = words[words.length - 1];
  if (/^(university|college|colleges|academy|school|institute|gymnasium|berufskolleg)$/i.test(lastWord)) {
    return {
      primary: words.slice(0, -1).join(' '),
      secondary: lastWord
    };
  }

  const mid = Math.ceil(words.length / 2);
  return {
    primary: words.slice(0, mid).join(' '),
    secondary: words.slice(mid).join(' ')
  };
};

/**
 * Splits any school name into two balanced banner lines in natural reading order
 * (e.g., "HOBART AND" / "WILLIAM SMITH COLLEGES", "UNIVERSITY OF" / "TASMANIA").
 */
const splitTwoBalancedLines = (uniName: string): { line1: string; line2: string } => {
  const cleaned = (uniName || 'Hobart and William Smith Colleges').replace(/\*$/, '').trim();
  const lower = cleaned.toLowerCase();

  if (lower === 'hobart and william smith colleges') {
    return { line1: 'HOBART AND', line2: 'WILLIAM SMITH COLLEGES' };
  }
  if (lower === 'elizabeth seton high school') {
    return { line1: 'Elizabeth Seton', line2: 'High School' };
  }
  if (lower === 'brigham young university') {
    return { line1: 'BRIGHAM YOUNG', line2: 'UNIVERSITY' };
  }

  const uniOfMatch = cleaned.match(/^((?:the\s+)?university\s+of)\s+(.+)$/i);
  if (uniOfMatch) {
    return {
      line1: uniOfMatch[1].trim(),
      line2: uniOfMatch[2].trim()
    };
  }

  const { primary, secondary } = splitPrimaryAndSuffix(cleaned);
  return { line1: primary, line2: secondary };
};

// ============================================================================
// 1. UNIVERSITY OF TASMANIA (utas) — 1i5g121y6m.jpg
// ============================================================================
const UtasLionCrest = ({ className = "w-12 h-9" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Stylized Red Tasmanian Lion */}
    <path
      d="M12 18 C16 10, 26 8, 34 12 C42 8, 56 10, 66 14 C60 18, 52 20, 44 22 C54 24, 62 28, 68 32 C58 34, 48 34, 42 36 C46 42, 48 48, 42 54 C36 50, 34 44, 30 40 C24 44, 20 50, 14 52 C14 44, 18 38, 22 34 C14 32, 8 26, 12 18 Z"
      fill="#B91C1C"
    />
    <path
      d="M18 22 C24 18, 36 18, 48 20 M20 28 C28 26, 40 26, 52 29"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="24" cy="18" r="2" fill="#FFFFFF" />
  </svg>
);

// ============================================================================
// 2. BRUNEL UNIVERSITY LONDON (brunel) — 650p0q335y.jpg
// ============================================================================
const BrunelCrestSvg = ({ className = "w-14 h-16" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Swan & Crest Top */}
    <path d="M38 22 C35 12, 42 6, 48 10 C52 6, 60 10, 58 20 C62 16, 68 18, 64 26 L36 26 Z" fill="#0B1F3A" />
    <path d="M44 12 C48 8, 54 12, 50 20" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
    {/* Heraldic Mantling Left & Right */}
    <path d="M28 32 C14 28, 10 44, 20 52 C12 58, 16 74, 26 78 C20 84, 26 92, 34 88" stroke="#0B1F3A" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M72 32 C86 28, 90 44, 80 52 C88 58, 84 74, 74 78 C80 84, 74 92, 66 88" stroke="#0B1F3A" strokeWidth="5" strokeLinecap="round" fill="none" />
    {/* Central Shield */}
    <path d="M30 34 H70 V68 C70 86, 50 102, 50 102 C50 102, 30 86, 30 68 V34 Z" fill="#0B1F3A" stroke="#0B1F3A" strokeWidth="2" />
    {/* Shield Mason / Bridge Arch & Compass */}
    <path d="M32 52 Q50 42 68 52" stroke="#FFFFFF" strokeWidth="3.5" fill="none" />
    <path d="M36 48 V54 M45 45 V51 M55 45 V51 M64 48 V54" stroke="#0B1F3A" strokeWidth="1.5" />
    <path d="M50 56 L38 88 H43 L50 68 L57 88 H62 L50 56 Z" fill="#FFFFFF" />
    <polygon points="50,76 55,86 50,96 45,86" fill="#CBD5E1" />
  </svg>
);

// ============================================================================
// 4. DURHAM UNIVERSITY (durham) — 303r4n681v.jpg
// ============================================================================
const DurhamShieldSvg = ({ className = "w-9 h-11" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 6 H74 V46 C74 72, 40 90, 40 90 C40 90, 6 72, 6 46 V6 Z" fill="#68246D" />
    {/* White Cross */}
    <rect x="34" y="6" width="12" height="82" fill="#FFFFFF" />
    <rect x="6" y="36" width="68" height="12" fill="#FFFFFF" />
    {/* Top-left canton details */}
    <path d="M12 14 L28 30 M28 14 L12 30" stroke="#FFFFFF" strokeWidth="2.5" />
    <circle cx="20" cy="14" r="2" fill="#FFFFFF" />
    <circle cx="13" cy="22" r="2" fill="#FFFFFF" />
    <circle cx="27" cy="22" r="2" fill="#FFFFFF" />
  </svg>
);

// ============================================================================
// 7. BRIGHAM YOUNG UNIVERSITY (byu) — 6o4f1c3r4o.jpg
// ============================================================================
const ByuSealSvg = ({
  className = "w-24 h-24",
  schoolName = "BRIGHAM YOUNG UNIVERSITY",
  location = "PROVO, UTAH",
  acronym = "BYU",
  idPrefix = "byu-seal"
}: {
  className?: string;
  schoolName?: string;
  location?: string;
  acronym?: string;
  idPrefix?: string;
}) => {
  const cleanName = (schoolName || 'BRIGHAM YOUNG UNIVERSITY').trim();
  const topText = cleanName.toUpperCase().slice(0, 28);
  const botText = `• ${(location || 'PROVO, UTAH').toUpperCase().slice(0, 20)} •`;
  const centerCode = (acronym || 'BYU').toUpperCase().slice(0, 4);
  const isByu = cleanName.toLowerCase().includes('brigham') || cleanName.toLowerCase().includes('byu');
  const topArcId = `${idPrefix}-top-arc`;
  const botArcId = `${idPrefix}-bot-arc`;

  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="70" cy="70" r="66" fill="#FAF8F2" stroke="#C9A44C" strokeWidth="2.5" />
      <circle cx="70" cy="70" r="59" fill="#161920" stroke="#B68D40" strokeWidth="2" />
      <circle cx="70" cy="70" r="41" fill="#FAF8F2" stroke="#B68D40" strokeWidth="2" />
      <circle cx="70" cy="70" r="36.5" fill="none" stroke="#C9A44C" strokeWidth="0.75" strokeDasharray="2 2" />
      <path id={topArcId} d="M 22,70 A 48,48 0 1,1 118,70" fill="none" />
      <path id={botArcId} d="M 118,72 A 48,48 0 1,1 22,72" fill="none" />
      <text fill="#F1F5F9" fontSize={topText.length > 22 ? "6.6" : "8"} fontFamily="serif" fontWeight="bold" letterSpacing="0.11em">
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {topText}
        </textPath>
      </text>
      <text fill="#E8D5A3" fontSize="7.2" fontFamily="serif" fontWeight="bold" letterSpacing="0.14em">
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          {botText}
        </textPath>
      </text>
      <text x="70" y="53" textAnchor="middle" fill="#6B4E23" fontSize="6.2" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.12em">
        {isByu ? 'FOUNDED' : 'OFFICIAL'}
      </text>
      <text
        x="70"
        y="77"
        textAnchor="middle"
        fill="#161920"
        fontSize={centerCode.length > 3 ? "16.5" : "22"}
        fontFamily="serif"
        fontWeight="900"
        letterSpacing="0.04em"
      >
        {centerCode}
      </text>
      <text x="70" y="94" textAnchor="middle" fill="#161920" fontSize={isByu ? "8.2" : "6.8"} fontFamily="serif" fontWeight="bold" letterSpacing="0.12em">
        {isByu ? '1875' : 'SEAL'}
      </text>
    </svg>
  );
};

// ============================================================================
// 10. HOUSTON CHRISTIAN UNIVERSITY (hcu) CREST SVG
// ============================================================================
const HcuCrestSvg = ({
  className = "w-8 h-9",
  acronym = "HCU",
  idPrefix = "hcu-crest"
}: {
  className?: string;
  acronym?: string;
  idPrefix?: string;
}) => {
  const shieldGradId = `${idPrefix}-shield-grad`;
  const accentGradId = `${idPrefix}-accent-grad`;
  const code = (acronym || 'HCU').toUpperCase().slice(0, 4);

  return (
    <svg className={className} viewBox="0 0 80 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={shieldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D38B8" />
          <stop offset="100%" stopColor="#091352" />
        </linearGradient>
        <linearGradient id={accentGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="50%" stopColor="#F47B20" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      {/* Outer Shield */}
      <path
        d="M40 4 L72 14 V46 C72 67 40 86 40 86 C40 86 8 67 8 46 V14 L40 4 Z"
        fill={`url(#${shieldGradId})`}
        stroke="#FFFFFF"
        strokeWidth="2.6"
      />
      {/* Inner Husky Orange Accent Border */}
      <path
        d="M40 8.5 L67 17 V45.5 C67 63.5 40 80.5 40 80.5 C40 80.5 13 63.5 13 45.5 V17 L40 8.5 Z"
        stroke={`url(#${accentGradId})`}
        strokeWidth="1.3"
        fill="none"
      />
      {/* Top Arch & Cross/Star */}
      <path d="M40 14 V32 M33 21 H47" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="40" cy="21" r="2.1" fill="#F47B20" />
      {/* Architectural Divider */}
      <path d="M18 37 H62" stroke={`url(#${accentGradId})`} strokeWidth="1.2" opacity="0.95" />
      {/* Center Acronym */}
      <text
        x="40"
        y="53"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize={code.length > 3 ? "11.5" : "14"}
        fontFamily="serif"
        fontWeight="900"
        letterSpacing="0.06em"
      >
        {code}
      </text>
      {/* Open Academic Book Motif at Base */}
      <path
        d="M24 60 C29 58 36 59 40 62 C44 59 51 58 56 60 V70 C51 68 44 69 40 72 C36 69 29 68 24 70 Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <path d="M40 62 V72" stroke="#0E1D78" strokeWidth="1.3" />
    </svg>
  );
};

// ============================================================================
// 9. HOBART AND WILLIAM SMITH COLLEGES (hws) — Dual Heritage Seals & Aerial Quad
// ============================================================================
const HwsLeftSealSvg = ({
  className = "w-9 h-9",
  acronym = "HWS",
  idPrefix = "hws-left-seal"
}: {
  className?: string;
  acronym?: string;
  idPrefix?: string;
}) => {
  const topArcId = `${idPrefix}-top`;
  const botArcId = `${idPrefix}-bot`;
  const isDefault = acronym === 'HWS';
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id={topArcId} d="M 16,52 A 34,34 0 0,1 84,52" />
        <path id={botArcId} d="M 84,52 A 34,34 0 0,1 16,52" />
      </defs>
      {/* Outer Collegiate Indigo Ring */}
      <circle cx="50" cy="50" r="47" fill="#1D2873" />
      <circle cx="50" cy="50" r="44.5" fill="none" stroke="#EDF2EF" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="32.5" fill="#EDF2EF" stroke="#1D2873" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#1D2873" strokeWidth="0.9" strokeDasharray="1.8 1.4" />

      {/* Circular Seal Legend */}
      <text fill="#EDF2EF" fontSize="6.4" fontFamily="serif" fontWeight="700" letterSpacing="1.4">
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {isDefault ? 'HOBART COLLEGE' : `${acronym} • COLLEGES`}
        </textPath>
      </text>
      <text fill="#EDF2EF" fontSize="5.8" fontFamily="serif" fontWeight="700" letterSpacing="1.3">
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          {isDefault ? '• EST. 1822 •' : '• DISCE •'}
        </textPath>
      </text>

      {/* Central Quartered Heraldic Shield */}
      <path
        d="M50 24 L72 30 V52 C72 65 50 75 50 75 C50 75 28 65 28 52 V30 L50 24 Z"
        fill="#1D2873"
        stroke="#1D2873"
        strokeWidth="1.2"
      />
      {/* Shield Quarter Divisions */}
      <path d="M50 25 V74 M29 48 H71" stroke="#EDF2EF" strokeWidth="1.4" />
      {/* Upper-Left & Lower-Right Light Quarters */}
      <path d="M30 31.2 L49 26.2 V47 H30 Z" fill="#DCE6E1" />
      <path d="M51 49 H70 V52 C70 62 56 70.5 51 73 Z" fill="#DCE6E1" />
      {/* Open Book in Center Medallion */}
      <circle cx="50" cy="48" r="10.5" fill="#EDF2EF" stroke="#1D2873" strokeWidth="1.4" />
      <path
        d="M42.5 45 C45 43.8 48 44.2 50 45.8 C52 44.2 55 43.8 57.5 45 V52.2 C55 51 52 51.3 50 52.8 C48 51.3 45 51 42.5 52.2 Z"
        fill="#1D2873"
      />
      <path d="M50 45.8 V52.8" stroke="#EDF2EF" strokeWidth="1" />
      {/* Small Academic Stars */}
      <circle cx="39.5" cy="36.5" r="2.2" fill="#1D2873" />
      <circle cx="60.5" cy="36.5" r="2.2" fill="#EDF2EF" />
      <circle cx="39.5" cy="58.5" r="2.2" fill="#EDF2EF" />
      <circle cx="60.5" cy="58.5" r="2.2" fill="#1D2873" />
    </svg>
  );
};

const HwsRightSealSvg = ({
  className = "w-9 h-9",
  acronym = "HWS",
  idPrefix = "hws-right-seal"
}: {
  className?: string;
  acronym?: string;
  idPrefix?: string;
}) => {
  const topArcId = `${idPrefix}-top`;
  const botArcId = `${idPrefix}-bot`;
  const isDefault = acronym === 'HWS';
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id={topArcId} d="M 16,52 A 34,34 0 0,1 84,52" />
        <path id={botArcId} d="M 84,52 A 34,34 0 0,1 16,52" />
      </defs>
      {/* Outer Collegiate Indigo Ring */}
      <circle cx="50" cy="50" r="47" fill="#1D2873" />
      <circle cx="50" cy="50" r="44.5" fill="none" stroke="#EDF2EF" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="32.5" fill="#EDF2EF" stroke="#1D2873" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="29.5" fill="none" stroke="#1D2873" strokeWidth="0.9" />

      {/* Circular Seal Legend */}
      <text fill="#EDF2EF" fontSize="6" fontFamily="serif" fontWeight="700" letterSpacing="1.2">
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {isDefault ? 'WILLIAM SMITH' : `${acronym} • VERITAS`}
        </textPath>
      </text>
      <text fill="#EDF2EF" fontSize="5.8" fontFamily="serif" fontWeight="700" letterSpacing="1.3">
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          {isDefault ? '• COLLEGE 1908 •' : '• EXCELLENCE •'}
        </textPath>
      </text>

      {/* Laurel Wreath Framing Inner Emblem */}
      <path
        d="M32 64 C24 55 24 41 34 31 M68 64 C76 55 76 41 66 31"
        stroke="#1D2873"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="27.5" cy="48" r="2" fill="#1D2873" />
      <circle cx="29.5" cy="39" r="1.8" fill="#1D2873" />
      <circle cx="30" cy="57" r="1.8" fill="#1D2873" />
      <circle cx="72.5" cy="48" r="2" fill="#1D2873" />
      <circle cx="70.5" cy="39" r="1.8" fill="#1D2873" />
      <circle cx="70" cy="57" r="1.8" fill="#1D2873" />

      {/* Central Torch & Scholastic Crest */}
      <path d="M50 26 C53.5 31 54.5 35.5 52.2 39 C51.2 40.4 50 41.2 50 41.2 C50 41.2 48.8 40.4 47.8 39 C45.5 35.5 46.5 31 50 26 Z" fill="#1D2873" />
      <rect x="47.5" y="42" width="5" height="17" rx="1.2" fill="#1D2873" />
      <path d="M43 43.5 H57 L54 47 H46 Z" fill="#1D2873" />
      {/* Classical Open Book & Ribbon Base */}
      <path
        d="M36 62 C41 60 46 60.5 50 63 C54 60.5 59 60 64 62 V69 C59 67 54 67.5 50 70 C46 67.5 41 67 36 69 Z"
        fill="#1D2873"
      />
      <path d="M50 63 V70" stroke="#EDF2EF" strokeWidth="1.2" />
    </svg>
  );
};

const HwsAerialQuadBackdrop = () => (
  <>
    {/* Signature Sage-Celadon Mist Base Gradient */}
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background: 'radial-gradient(ellipse at 52% 38%, #E5EFEA 0%, #C6D5CD 56%, #8FA098 100%)'
      }}
    />
    {/* Subtle Photographic Texture Layer (Desaturated Campus Architecture) */}
    <img
      src="/assets/card_bg/tem6_brick_campus.jpg"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.14] grayscale contrast-110 mix-blend-multiply pointer-events-none z-0"
    />
    {/* Architectural Aerial Quad Etching (Geneva Campus Halls, Pathways & Trees) */}
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-[0.42]"
      viewBox="0 0 340 214"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sweeping Quad Walkways */}
      <path d="M-10 92 Q 110 112, 235 88 T 350 66" stroke="#F8FBF9" strokeWidth="4.5" strokeOpacity="0.82" />
      <path d="M98 -8 Q 134 102, 198 220" stroke="#F8FBF9" strokeWidth="3.8" strokeOpacity="0.72" />
      <path d="M40 220 Q 125 148, 255 112" stroke="#F8FBF9" strokeWidth="2.8" strokeOpacity="0.65" />

      {/* Central Collegiate Hall (Coxe Hall Inspired Aerial Roofline) */}
      <g transform="translate(116, 74) rotate(-8)">
        <polygon points="0,16 74,4 92,46 18,58" fill="#E9F0EC" stroke="#5D6D66" strokeWidth="1" />
        <polygon points="0,16 38,0 74,4 36,22" fill="#F6FAF8" stroke="#6E7F78" strokeWidth="0.8" />
        <polygon points="36,22 74,4 92,46 54,60" fill="#B5C5BD" stroke="#5D6D66" strokeWidth="0.8" />
        {/* Dormer & Wing Gables */}
        <polygon points="18,22 32,12 44,24 30,34" fill="#F8FBF9" stroke="#5D6D66" strokeWidth="0.7" />
        <polygon points="52,16 66,7 76,20 62,28" fill="#F8FBF9" stroke="#5D6D66" strokeWidth="0.7" />
        <line x1="16" y1="36" x2="72" y2="26" stroke="#6C7D75" strokeWidth="0.7" strokeDasharray="3 2" />
      </g>

      {/* Left Courtyard Academic Wing */}
      <g transform="translate(14, 118) rotate(-6)">
        <polygon points="0,14 82,4 94,40 12,50" fill="#E3ECE7" stroke="#5C6C65" strokeWidth="0.9" />
        <polygon points="0,14 42,2 82,4 40,18" fill="#F5F9F7" stroke="#71827B" strokeWidth="0.7" />
        <polygon points="18,18 68,12 76,34 26,40" fill="#C4D3CB" stroke="#64756D" strokeWidth="0.7" />
      </g>

      {/* Upper-Right Distant Campus Hall */}
      <g transform="translate(226, 48) rotate(-5)">
        <polygon points="0,10 64,2 72,30 8,38" fill="#E7EFEA" stroke="#687871" strokeWidth="0.8" />
        <line x1="4" y1="20" x2="68" y2="12" stroke="#788981" strokeWidth="0.7" />
      </g>

      {/* Soft Aerial Tree Canopy Clusters */}
      <g fill="#6E8077" fillOpacity="0.32">
        <circle cx="34" cy="96" r="14" />
        <circle cx="52" cy="102" r="11" />
        <circle cx="24" cy="166" r="16" />
        <circle cx="48" cy="176" r="13" />
        <circle cx="96" cy="86" r="10" />
        <circle cx="212" cy="142" r="15" />
        <circle cx="232" cy="152" r="12" />
        <circle cx="294" cy="108" r="14" />
        <circle cx="316" cy="96" r="13" />
        <circle cx="174" cy="44" r="11" />
      </g>
    </svg>
    {/* Gentle Upper & Left Luminous Scrim for Effortless Text Contrast */}
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(240,246,243,0.74) 0%, rgba(235,243,239,0.42) 34%, rgba(226,236,231,0.16) 68%, rgba(126,143,135,0.22) 100%)'
      }}
    />
  </>
);

export const NewReferenceTemplates: React.FC<NewReferenceTemplateProps> = ({
  studentInfo,
  side,
  template,
  avatarSide,
  forwardedRef
}) => {
  const fullName = (studentInfo.studentName || 'JEAN BROOK').trim();
  const { firstNames, lastName } = splitFirstAndLastName(fullName);
  const rawId = (studentInfo.studentId || '219443').trim();
  const photoUrl = studentInfo.photo || '/assets/avatars/female_1.webp';
  const cleanUniName = formatCardSchoolTitle(studentInfo.universityName, 'University');
  const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';

  // Common clean back side for all 9 new templates, with matching expiry date, current school details, and barcode
  if (side === 'back') {
    if (template === 'byu') {
      const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 24, 6);
      const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
      const displayId = rawId || '879797141 01';
      const sealAcronym = getSchoolAcronym(cleanUniName, 'BYU');

      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#FAF9F5] overflow-hidden relative rounded-xl border border-[#D4CBB8] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
        >
          {/* Top Obsidian Magnetic Stripe with Gold Hairline */}
          <div className="w-full h-[30px] bg-[#161920] border-b-[1.5px] border-[#C9A44C] relative flex-shrink-0 flex items-center justify-between px-4">
            <span className="font-serif text-[6px] font-bold uppercase tracking-[0.2em] text-[#E8D5A3]/90">
              Official Campus Credential
            </span>
            <div className="h-1.5 w-14 bg-white/10 rounded-full" />
          </div>

          {/* Back Body Content */}
          <div className="px-4 py-2 flex-1 min-h-0 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center justify-between border-b border-[#DFD6C2] pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  {studentInfo.logo ? (
                    <div className="w-6 h-6 rounded-full bg-white border border-[#C9A44C] p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain rounded-full" />
                    </div>
                  ) : (
                    <ByuSealSvg
                      className="w-6 h-6 flex-shrink-0"
                      schoolName={cleanUniName}
                      location={studentInfo.location || 'PROVO, UTAH'}
                      acronym={sealAcronym}
                      idPrefix="byu-back-seal"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <SingleLineText fontSize={9.2} minFontSize={7} className="font-serif font-bold uppercase tracking-wider text-[#161920] leading-snug text-left">
                      {cleanUniName}
                    </SingleLineText>
                  </div>
                </div>
                <span className="font-mono text-[7.8px] font-extrabold text-[#6B4E23] tabular-nums flex-shrink-0">
                  VALID THRU {expiryFormatted}
                </span>
              </div>
              <p className="text-[6.5px] text-neutral-700 leading-[1.3]">
                This card is the property of <span className="font-semibold text-[#161920]">{cleanUniName}</span> and is non-transferable. It must be carried on campus and presented to authorized officials upon request.
              </p>
              {studentInfo.course && (
                <SingleLineText fontSize={6.3} minFontSize={5.5} className="font-semibold text-[#6B4E23] mt-0.5 leading-snug text-left">
                  {`Program: ${studentInfo.course}${studentInfo.academicYear ? ` • ${studentInfo.academicYear}` : ''}`}
                </SingleLineText>
              )}
            </div>

            <div className="flex items-end justify-between gap-2.5 my-1">
              <div className="flex-1 bg-[#F3EFE4] border border-[#DFD6C2] rounded-[4px] p-1.5 min-w-0">
                <p className="text-[5.8px] font-bold uppercase tracking-[0.12em] text-[#6B4E23] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="text-neutral-700 leading-snug text-left">
                  {studentInfo.address || 'ID Center & Campus Security Office'}
                </SingleLineText>
                <SingleLineText fontSize={5.9} minFontSize={5.2} className="text-neutral-500 leading-snug text-left">
                  {`Tel: ${studentInfo.phone || '+1 (801) 422-4636'} • ${studentInfo.website || 'www.byu.edu'}`}
                </SingleLineText>
              </div>

              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-white border border-[#D4CBB8] rounded-[3px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={8.8} minFontSize={6.5} className="font-serif italic text-neutral-700 leading-snug text-center">
                    {`${firstNames.charAt(0)}. ${toTitleCase(lastName)}`}
                  </SingleLineText>
                </div>
                <span className="text-[5.3px] uppercase tracking-[0.14em] text-neutral-500 mt-0.5 font-semibold">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom Scannable Barcode */}
            <div className="pt-1 border-t border-[#DFD6C2] flex items-center justify-between gap-2">
              <ScannableBarcode
                value={displayId}
                className="h-4 w-36 flex-shrink-0"
                fill="#161920"
                showValue={false}
              />
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={6.9} minFontSize={5.6} className="font-mono font-bold text-[#161920] tabular-nums leading-snug text-right">
                  {`ID: ${displayId} • ${expiryFormatted}`}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (template === 'hcu') {
      const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
      const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
      const displayId = rawId && /^H\d+/i.test(rawId) ? rawId.toUpperCase() : `H${deriveDigits(rawId || '01312123', 8, '013')}`;
      const crestAcronym = getSchoolAcronym(cleanUniName, 'HCU');

      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#FAFBFD] overflow-hidden relative rounded-xl border border-[#1E3A8A]/45 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0A155E]"
        >
          {/* Subtle Crest Watermark */}
          <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.045]">
            <HcuCrestSvg className="w-36 h-40" acronym={crestAcronym} idPrefix="hcu-back-wm" />
          </div>

          {/* Top Royal Cobalt Magnetic Stripe with Husky Orange Hairline */}
          <div className="w-full h-[30px] bg-[#0B1761] border-b-[2px] border-[#F47B20] relative flex-shrink-0 flex items-center justify-between px-4 z-10">
            <span className="font-sans text-[6.2px] font-bold uppercase tracking-[0.2em] text-white/95">
              Student Identification Card
            </span>
            <div className="h-1.5 w-14 bg-white/15 rounded-full" />
          </div>

          {/* Back Body Content */}
          <div className="relative z-10 px-4 py-2 flex-1 min-h-0 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center justify-between border-b border-[#1E3A8A]/20 pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  {studentInfo.logo ? (
                    <div className="w-6 h-6 rounded-md bg-white border border-[#1E3A8A]/40 p-[1.5px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <HcuCrestSvg className="w-5 h-6 flex-shrink-0" acronym={crestAcronym} idPrefix="hcu-back-crest" />
                  )}
                  <div className="flex-1 min-w-0">
                    <SingleLineText fontSize={9.2} minFontSize={7} className="font-serif font-bold uppercase tracking-wide text-[#0E1D78] leading-snug text-left">
                      {cleanUniName}
                    </SingleLineText>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-[5.2px] font-bold uppercase tracking-[0.08em] text-[#EA580C]">VALID THRU</span>
                  <span className="font-mono text-[8.2px] font-extrabold text-[#0A155E] tabular-nums">
                    {expiryFormatted}
                  </span>
                </div>
              </div>
              <p className="text-[6.5px] text-neutral-700 leading-[1.3]">
                This card is the official property of <span className="font-semibold text-[#0E1D78]">{cleanUniName}</span> and is non-transferable. It must be carried on campus and presented to authorized university officials upon request.
              </p>
              {studentInfo.course && (
                <SingleLineText fontSize={6.3} minFontSize={5.5} className="font-semibold text-[#0E1D78] mt-0.5 leading-snug text-left">
                  {`Program: ${studentInfo.course}${studentInfo.academicYear ? ` • ${studentInfo.academicYear}` : ''}`}
                </SingleLineText>
              )}
            </div>

            <div className="flex items-end justify-between gap-2.5 my-1">
              <div className="flex-1 bg-[#F1F4FA] border border-[#1E3A8A]/20 rounded-[4px] p-1.5 min-w-0">
                <p className="text-[5.8px] font-bold uppercase tracking-[0.12em] text-[#0E1D78] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="text-neutral-700 leading-snug text-left">
                  {studentInfo.address || '7502 Fondren Rd, Houston, TX 77074'}
                </SingleLineText>
                <SingleLineText fontSize={5.9} minFontSize={5.2} className="text-neutral-500 leading-snug text-left">
                  {`Tel: ${studentInfo.phone || '+1 (281) 649-3000'} • ${studentInfo.website || 'www.hc.edu'}`}
                </SingleLineText>
              </div>

              <div className="w-24 flex flex-col items-center flex-shrink-0">
                <div className="w-full h-6 bg-white border border-[#1E3A8A]/25 rounded-[3px] flex items-center justify-center px-1">
                  <SingleLineText fontSize={8.8} minFontSize={6.5} className="font-serif italic text-neutral-700 leading-snug text-center">
                    {`${firstNames.charAt(0)}. ${toTitleCase(lastName)}`}
                  </SingleLineText>
                </div>
                <span className="text-[5.3px] uppercase tracking-[0.14em] text-neutral-500 mt-0.5 font-semibold">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom Scannable Barcode */}
            <div className="pt-1 border-t border-[#1E3A8A]/20 flex items-center justify-between gap-2">
              <ScannableBarcode
                value={displayId}
                className="h-4 w-36 flex-shrink-0"
                fill="#09090B"
                showValue={false}
              />
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={6.9} minFontSize={5.6} className="font-mono font-bold text-[#0A155E] tabular-nums leading-snug text-right">
                  {`ID: ${displayId} • ${expiryFormatted}`}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (template === 'hws') {
      const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
      const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
      const displayId = rawId || '10193961';
      const hwsBarcodeDigits = `022021${deriveDigits(displayId, 8, '295')}`;
      const sealAcronym = getSchoolAcronym(cleanUniName, 'HWS');

      return (
        <div
          ref={forwardedRef}
          className="id-card-container id-card-back shadow-xl bg-[#F3F7F5] overflow-hidden relative rounded-xl border border-[#B4C4BC] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A]"
        >
          {/* Subtle Watermarked Heritage Seal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.055] z-0">
            <HwsLeftSealSvg className="w-32 h-32" acronym={sealAcronym} idPrefix="hws-back-wm" />
          </div>

          {/* Top Magnetic Stripe with Royal-Indigo Heritage Trim */}
          <div className="w-full h-[28px] bg-[#141824] border-b-[2px] border-[#1D2873] relative z-10 flex-shrink-0 flex items-center justify-between px-3.5">
            <span className="font-serif text-[6.2px] font-bold uppercase tracking-[0.2em] text-[#DCE6E1]/90">
              Official Campus Identification
            </span>
            <div className="h-1.5 w-14 bg-white/10 rounded-full" />
          </div>

          {/* Back Body Content */}
          <div className="px-3.5 py-2 flex-1 min-h-0 flex flex-col justify-between text-left relative z-10">
            <div>
              <div className="flex items-center justify-between border-b border-[#C6D5CD] pb-1 mb-1 gap-2">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  {studentInfo.logo ? (
                    <div className="w-5 h-5 rounded-full bg-white border border-[#1D2873]/40 p-[1px] flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain rounded-full" referrerPolicy="no-referrer" />
                    </div>
                  ) : (
                    <HwsLeftSealSvg className="w-5 h-5 flex-shrink-0" acronym={sealAcronym} idPrefix="hws-back-seal" />
                  )}
                  <div className="flex-1 min-w-0">
                    <SingleLineText fontSize={10} minFontSize={7.5} className="font-serif font-extrabold uppercase tracking-[0.04em] text-[#1D2873] leading-snug text-left">
                      {cleanUniName}
                    </SingleLineText>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 flex-shrink-0">
                  <span className="font-sans text-[5.8px] font-extrabold uppercase tracking-[0.09em] text-[#1D2873]">
                    VALID THRU
                  </span>
                  <span className="font-serif text-[9px] font-bold text-[#0F172A] tabular-nums">
                    {expiryFormatted}
                  </span>
                </div>
              </div>
              <p className="text-[7px] text-slate-700 leading-[1.32]">
                This card is the property of <span className="font-bold text-[#1D2873]">{cleanUniName}</span> and is non-transferable. It must be carried on campus for library, dining, and facility access and presented to authorized officials upon request.
              </p>
              {studentInfo.course && (
                <SingleLineText fontSize={6.8} minFontSize={5.8} className="font-semibold text-[#1D2873] mt-0.5 leading-snug text-left">
                  {`Program: ${studentInfo.course}${studentInfo.academicYear ? ` • ${studentInfo.academicYear}` : ''}`}
                </SingleLineText>
              )}
            </div>

            <div className="flex items-end justify-between gap-2.5 my-1">
              <div className="flex-1 bg-[#E7EFEA] border border-[#C2D1C9] rounded-[3px] px-2 py-1.5 min-w-0">
                <p className="text-[6px] font-extrabold uppercase tracking-[0.11em] text-[#1D2873] leading-none mb-0.5">
                  If found, please return to:
                </p>
                <SingleLineText fontSize={6.6} minFontSize={5.6} className="text-slate-800 font-medium leading-snug text-left">
                  {studentInfo.address || '300 Pulteney St, Geneva, NY 14456, USA'}
                </SingleLineText>
                <SingleLineText fontSize={6.2} minFontSize={5.4} className="text-slate-600 leading-snug text-left">
                  {`Tel: ${studentInfo.phone || '+1 (315) 781-3000'} • ${studentInfo.website || 'www.hws.edu'}`}
                </SingleLineText>
              </div>

              <div className="w-[92px] flex flex-col items-center flex-shrink-0">
                <div className="w-full h-[26px] bg-white border border-[#B8C7C0] rounded-[2px] flex items-center justify-center px-1.5">
                  <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif italic text-slate-700 leading-snug text-center">
                    {`${firstNames.charAt(0)}. ${toTitleCase(lastName)}`}
                  </SingleLineText>
                </div>
                <span className="text-[5.5px] font-bold uppercase tracking-[0.12em] text-slate-500 mt-0.5 leading-none">
                  Cardholder Signature
                </span>
              </div>
            </div>

            {/* Bottom Scannable Barcode Strip */}
            <div className="pt-1 border-t border-[#C6D5CD] flex items-center justify-between gap-2">
              <ScannableBarcode
                value={hwsBarcodeDigits}
                className="h-[19px] w-[142px] flex-shrink-0"
                fill="#0F172A"
                showValue={false}
              />
              <div className="flex-1 min-w-0 text-right">
                <SingleLineText fontSize={7.8} minFontSize={6.2} className="font-mono font-bold text-[#1D2873] tabular-nums leading-snug text-right">
                  {`ID#${displayId} • ${expiryFormatted}`}
                </SingleLineText>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const parsedExp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear);
    const expStr = `${String(parsedExp.day).padStart(2, '0')}/${String(parsedExp.monthIndex + 1).padStart(2, '0')}/${parsedExp.year}`;

    return (
      <div
        ref={forwardedRef}
        className="id-card-container id-card-back shadow-xl bg-[#FAFAFA] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900"
      >
        {/* Top Magnetic Stripe */}
        <div className="w-full h-8 bg-[#141417] relative flex-shrink-0 flex items-center justify-end px-4">
          <div className="h-1.5 w-16 bg-white/10 rounded-full" />
        </div>

        {/* Back Body Content */}
        <div className="px-4 py-2 flex-1 flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center justify-between border-b border-neutral-200 pb-1 mb-1 gap-2">
              <div className="flex-1 min-w-0">
                <SingleLineText fontSize={9.5} className="font-bold uppercase tracking-wider text-neutral-900 text-left">
                  {cleanUniName}
                </SingleLineText>
              </div>
              <span className="font-mono text-[8px] font-bold text-neutral-700 flex-shrink-0">
                EXPIRES: {expStr}
              </span>
            </div>
            <p className="text-[6.8px] text-neutral-600 leading-[1.32]">
              This card is the property of <span className="font-semibold text-neutral-800">{cleanUniName}</span> and is non-transferable. It must be carried at all times while on campus and presented to authorized officials upon request.
            </p>
            {studentInfo.course && (
              <SingleLineText fontSize={6.4} className="font-semibold text-neutral-700 mt-0.5 text-left">
                {`Program: ${studentInfo.course}${studentInfo.academicYear ? ` • Session: ${studentInfo.academicYear}` : ''}`}
              </SingleLineText>
            )}
          </div>

          <div className="flex items-end justify-between gap-3 my-1">
            <div className="flex-1 bg-neutral-100 border border-neutral-200 rounded p-1.5 min-w-0">
              <p className="text-[6px] font-bold uppercase tracking-wider text-neutral-700">
                If found, please return to:
              </p>
              <SingleLineText fontSize={6.2} className="text-neutral-600 text-left">
                {studentInfo.address || 'Student Administration & Campus Security Office'}
              </SingleLineText>
              <SingleLineText fontSize={6} className="text-neutral-500 text-left">
                {`Tel: ${studentInfo.phone || '+1 (800) 555-0199'} • ${studentInfo.website || 'www.university.edu'}`}
              </SingleLineText>
            </div>

            <div className="w-24 flex flex-col items-center flex-shrink-0">
              <div className="w-full h-6 bg-white border border-neutral-300 rounded-[2px] flex items-center justify-center px-1">
                <SingleLineText fontSize={9} className="font-serif italic text-neutral-600 text-center">
                  {`${firstNames.charAt(0)}. ${toTitleCase(lastName)}`}
                </SingleLineText>
              </div>
              <span className="text-[5.5px] uppercase tracking-widest text-neutral-400 mt-0.5">
                Cardholder Signature
              </span>
            </div>
          </div>

          {/* Bottom Scannable Barcode */}
          <div className="pt-1 border-t border-neutral-200 flex items-center justify-between gap-2">
            <ScannableBarcode
              value={rawId}
              className="h-4 w-36 flex-shrink-0"
              fill="#111827"
              showValue={false}
            />
            <div className="flex-1 min-w-0 text-right">
              <SingleLineText fontSize={7} className="font-mono font-bold text-neutral-700 text-right">
                {`ID: ${rawId} • VALID ${expStr}`}
              </SingleLineText>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 1: UNIVERSITY OF TASMANIA (utas) — 1i5g121y6m.jpg
  // ==========================================================================
  if (template === 'utas') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '219443';
    const barcodeDigits = deriveDigits(displayId, 10, '10018');
    const courseLabel = (studentInfo.course || 'AssocDegArts,BGenStud,UPP,Ur').trim();
    const statusLabel =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status
        : 'Student Full Time';

    const uniOfMatch = cleanUniName.match(/^(?:the\s+)?university\s+of\s+(.+)$/i);
    const { line1: rawLine1, line2: rawLine2 } = splitTwoBalancedLines(cleanUniName);
    const headerTop = uniOfMatch ? 'UNIVERSITY' : rawLine1.toUpperCase();
    const headerBot = uniOfMatch ? uniOfMatch[1].trim().toUpperCase() : rawLine2.toUpperCase();

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F8F8FA] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3.5"
      >
        {/* Subtle Warm Tan Diagonal Geometric "T" Watermark across center-right */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 340 214"
          preserveAspectRatio="none"
        >
          <polygon points="122,0 245,0 218,52 148,52" fill="#E5DEC9" opacity="0.55" />
          <polygon points="135,52 195,52 252,214 192,214" fill="#E5DEC9" opacity="0.55" />
        </svg>

        {/* Top Section: UTAS Header + Framed Photo (Switchable Left/Right) */}
        <div className={`relative z-10 flex justify-between items-start gap-2 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Header + Divider + Student Details */}
          <div className={`flex-1 flex flex-col min-w-0 ${isAvatarLeft ? 'pl-1' : 'pr-1'}`}>
            {/* Dynamic Serif Wordmark - Centered & Bolded */}
            <div className="flex items-center justify-center pb-2 border-b-[1.5px] border-neutral-700">
              <div className="flex flex-col items-center justify-center leading-none text-center min-w-0 flex-1">
                <div
                  className={`font-serif tracking-[0.06em] text-neutral-950 font-extrabold truncate w-full text-center ${
                    headerTop.length > 16 ? 'text-[10.5px]' : 'text-[13px]'
                  }`}
                >
                  {headerTop} {uniOfMatch ? <span className="italic font-serif font-bold">of</span> : null}
                </div>
                {headerBot && (
                  <div
                    className={`font-serif tracking-[0.12em] text-neutral-950 font-extrabold mt-0.5 truncate w-full text-center ${
                      headerBot.length > 16 ? 'text-[10.5px]' : 'text-[13.5px]'
                    }`}
                  >
                    {headerBot}
                  </div>
                )}
              </div>
            </div>

            {/* Student ID & Horizontal Student Name */}
            <div className="pt-2 text-left leading-[1.22] space-y-1">
              <SingleLineText fontSize={10.5} className="font-sans font-bold text-neutral-900 tracking-wide text-left">
                {displayId}
              </SingleLineText>
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-wide leading-tight text-left">
                {toTitleCase(fullName)}
              </SingleLineText>
            </div>
          </div>

          {/* Framed Portrait + Status */}
          <div className="flex flex-col items-center flex-shrink-0 w-[86px]">
            <div className="w-[82px] h-[88px] border-[1.5px] border-neutral-800 bg-neutral-200 overflow-hidden shadow-xs">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
              />
            </div>
            <SingleLineText fontSize={9.5} className="font-bold text-[#991B1B] tracking-tight leading-tight mt-1 text-center">
              {statusLabel}
            </SingleLineText>
          </div>
        </div>

        {/* Middle Row: Course String on Left + Matching Expiry Date on Right */}
        <div className="relative z-10 flex items-baseline justify-between gap-2 pb-1 border-b-[1.5px] border-neutral-700 -mt-1">
          <div className="flex-1 min-w-0 text-left">
            <SingleLineText fontSize={9.5} className="font-sans font-semibold text-neutral-900 text-left">
              {courseLabel}
            </SingleLineText>
          </div>
          <span className="font-sans font-bold text-[9.5px] text-neutral-900 whitespace-nowrap flex-shrink-0">
            Expiry: {expiryFormatted}
          </span>
        </div>

        {/* Bottom Section: Barcode + Number Centered Underneath */}
        <div className={`relative z-10 pt-1.5 flex items-end justify-between pl-2 pr-1 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className="flex flex-col items-center">
            <ScannableBarcode
              value={barcodeDigits}
              className="h-7 w-40"
              fill="#111827"
              showValue={false}
            />
            <span className="font-sans text-[9.5px] font-medium text-neutral-900 tracking-wide leading-none mt-0.5">
              {barcodeDigits}
            </span>
          </div>
          {studentInfo.location && (
            <span className="font-sans text-[7.5px] font-semibold text-neutral-500 uppercase tracking-wider truncate max-w-[105px]">
              {studentInfo.location}
            </span>
          )}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 2: BRUNEL UNIVERSITY LONDON (brunel) — Clean Harvard-Style Simplicity
  // ==========================================================================
  if (template === 'brunel') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '2041434';
    const barcodeValue = displayId.replace(/\s+/g, '') || '2041434';

    const isBrunel = cleanUniName.toLowerCase().includes('brunel');
    const { primary, secondary } = splitPrimaryAndSuffix(cleanUniName);
    const topTitle = isBrunel ? 'BRUNEL' : primary.toUpperCase();
    const subTitle = isBrunel ? 'UNIVERSITY LONDON' : secondary.toUpperCase();
    const unionShort = isBrunel ? 'BRUNEL' : primary.split(/\s+/)[0].toUpperCase().slice(0, 10);

    const roleLabel =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.toUpperCase()
        : 'STUDENT';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#FDFDFD] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0B1F3A] p-3.5"
      >
        {/* Top Section: Portrait + School Name / STUDENT / Course (Harvard-style layout) */}
        <div className={`relative z-10 flex items-start gap-3 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
          {/* Clean Portrait Frame */}
          <div className="w-[84px] h-[94px] border border-[#0B1F3A] bg-neutral-100 overflow-hidden flex-shrink-0 shadow-2xs">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp'; }}
            />
          </div>

          {/* School Header + Role + Course */}
          <div className="flex-1 flex flex-col items-center text-center pt-0.5 min-w-0">
            <div className="w-full flex items-center justify-center gap-2 min-w-0">
              <div className="w-[1.5px] h-9 bg-[#0B1F3A] flex-shrink-0" />
              <div className="flex-1 flex flex-col items-center justify-center min-w-0">
                <SingleLineText
                  fontSize={topTitle.length > 14 ? 15 : 19}
                  minFontSize={10}
                  className="font-sans font-extrabold text-[#0B1F3A] tracking-[0.04em] leading-none text-center"
                >
                  {topTitle}
                </SingleLineText>
                {subTitle && (
                  <SingleLineText
                    fontSize={subTitle.length > 16 ? 9 : 10.5}
                    minFontSize={7}
                    className="font-sans font-bold text-[#0B1F3A] tracking-[0.18em] leading-tight mt-1 text-center"
                  >
                    {subTitle}
                  </SingleLineText>
                )}
              </div>
              <div className="w-[1.5px] h-9 bg-[#0B1F3A] flex-shrink-0" />
            </div>

            <SingleLineText
              fontSize={14}
              minFontSize={10}
              className="font-sans font-extrabold text-[#0B1F3A] tracking-[0.08em] mt-2 leading-none text-center"
            >
              {roleLabel}
            </SingleLineText>

            {studentInfo.course && (
              <SingleLineText
                fontSize={8.5}
                minFontSize={6.5}
                className="font-sans font-semibold text-[#0B1F3A] mt-1 text-center"
              >
                {studentInfo.course}
              </SingleLineText>
            )}
          </div>
        </div>

        {/* Middle Section: Student Name + Student ID & Expiry Date (Plain Text, No Boxes) */}
        <div className="relative z-10 text-left mt-1 min-w-0">
          <SingleLineText
            fontSize={13}
            minFontSize={9}
            className="font-sans font-extrabold text-[#0B1F3A] uppercase tracking-wide text-left"
          >
            {fullName.toUpperCase()}
          </SingleLineText>

          <div className="flex items-center justify-between mt-0.5 pr-2 gap-2">
            <span className="font-sans font-bold text-[11px] text-[#0B1F3A] tabular-nums">
              ID: {displayId}
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div className="flex flex-col text-[5.5px] font-sans font-bold text-[#9E1B32] leading-[1.05] text-right uppercase">
                <span>VALID</span>
                <span>THRU</span>
              </div>
              <span className="text-[#9E1B32] text-[7px] leading-none">▶</span>
              <span className="font-serif font-bold text-[11.5px] text-[#0B1F3A] tabular-nums">
                {expiryFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Barcode on Left + Union Circle on Right */}
        <div className="relative z-10 flex items-end justify-between pt-1">
          <div className="w-[140px] overflow-hidden">
            <ScannableBarcode
              value={barcodeValue}
              className="h-7 w-full"
              fill="#0B1F3A"
              showValue={false}
            />
          </div>

          <div className="w-10 h-10 rounded-full bg-[#0B1F3A] flex flex-col items-center justify-center text-white p-1 flex-shrink-0">
            <span className="font-sans font-black text-[6.8px] tracking-wider leading-none">
              UNION
            </span>
            <span className="font-sans font-bold text-[3.4px] tracking-wider leading-tight mt-0.5 truncate max-w-[34px]">
              OF {unionShort}
            </span>
            <span className="font-sans font-bold text-[3.6px] tracking-wider leading-none">
              STUDENTS
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 3: CURTIN UNIVERSITY (curtin) — 4b5p454j2k.jpg
  // ==========================================================================
  if (template === 'curtin') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 11);
    const expiryFormatted = `${String(exp.day).padStart(2, '0')}/${String(exp.monthIndex + 1).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '17627250';
    const guildYear = String(exp.year).slice(-2);
    const { primary: shortSchool } = splitPrimaryAndSuffix(cleanUniName);
    const guildName = shortSchool.split(/\s+/)[0].toLowerCase().slice(0, 8) || 'curtin';
    const statusRole =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.toUpperCase()
        : 'STUDENT';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F4F4F5] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3"
      >
        {/* Top & Middle Section */}
        <div className="flex gap-3 items-start flex-1 min-h-0">
          {/* Left Portrait Photo */}
          <div className="w-[90px] h-[122px] bg-neutral-200 overflow-hidden flex-shrink-0 shadow-xs">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_2.webp'; }}
            />
          </div>

          {/* Right Header & Details */}
          <div className="flex-1 flex flex-col justify-between h-full text-left min-w-0">
            {/* Accent Bar + Black School Banner (Centered & Bolded) */}
            <div>
              <div className="flex items-stretch h-8 w-full">
                <div className="w-2.5 bg-[#6E5326] flex-shrink-0" />
                <div className="flex-1 bg-[#18181B] flex items-center justify-center px-2.5 min-w-0">
                  <SingleLineText fontSize={cleanUniName.length > 22 ? 10.5 : 13} className="font-sans font-extrabold text-white tracking-wide text-center">
                    {cleanUniName}
                  </SingleLineText>
                </div>
              </div>

              {/* Bold STUDENT label */}
              <SingleLineText fontSize={14} className="font-sans font-black text-neutral-950 uppercase tracking-wide mt-1 leading-none text-left">
                {statusRole}
              </SingleLineText>
            </div>

            {/* Name, Course, ID & Matching Expiry Date */}
            <div className="leading-[1.18] mt-1 min-w-0">
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-wide leading-tight text-left">
                {toTitleCase(fullName)}
              </SingleLineText>
              {studentInfo.course && (
                <SingleLineText fontSize={8.5} className="font-sans font-semibold text-neutral-700 mt-0.5 text-left">
                  {studentInfo.course}
                </SingleLineText>
              )}
              <SingleLineText fontSize={10.5} className="font-sans font-extrabold text-neutral-950 tabular-nums mt-0.5 text-left">
                {displayId}
              </SingleLineText>
              <div className="font-sans font-bold text-[8.5px] text-neutral-700 mt-0.5">
                EXPIRES: <span className="text-neutral-950 tabular-nums">{expiryFormatted}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Wide Barcode on Left + Yellow Hexagon Sticker & LIS ID on Right */}
        <div className="flex items-end justify-between pt-1 relative">
          <div className="w-[175px] overflow-hidden">
            <ScannableBarcode
              value={`2${displayId.replace(/\s+/g, '')}`}
              className="h-8 w-full"
              fill="#111827"
              showValue={false}
            />
          </div>

          {/* Right Sticker + LIS ID */}
          <div className="flex flex-col items-end justify-end relative">
            {/* Tilted Gold Hexagon Guild Sticker */}
            <div className="w-11 h-11 -mt-5 mr-2 transform -rotate-12 flex items-center justify-center relative">
              <svg className="w-full h-full drop-shadow-xs" viewBox="0 0 60 60">
                <polygon
                  points="30,2 55,15 55,45 30,58 5,45 5,15"
                  fill="#CA9A1C"
                  stroke="#A17712"
                  strokeWidth="1.5"
                />
                <path d="M16 20 C20 24, 20 34, 15 42 M20 26 L26 20 M20 32 L26 38" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="15" cy="16" r="2.5" fill="#111827" />
                <text x="36" y="22" textAnchor="middle" fill="#111827" fontSize="5" fontWeight="900">{guildName}</text>
                <text x="36" y="28" textAnchor="middle" fill="#111827" fontSize="5.2" fontWeight="900">student</text>
                <text x="36" y="34" textAnchor="middle" fill="#111827" fontSize="5.2" fontWeight="900">guild</text>
                <text x="34" y="46" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="900">{guildYear}</text>
              </svg>
            </div>
            <div className="font-sans font-bold text-[7.2px] text-neutral-900 tracking-tight mt-0.5 tabular-nums truncate max-w-[125px]">
              LIS ID-EC {displayId}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 4: DURHAM UNIVERSITY (durham) — 303r4n681v.jpg
  // ==========================================================================
  if (template === 'durham') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 30, 5);
    const expiryFormatted = `${String(exp.day).padStart(2, '0')}/${String(exp.monthIndex + 1).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '000249997';
    const barcodeNum = `2010430${deriveDigits(displayId, 7, '122')}`;
    const cardNo = `0130${deriveDigits(displayId, 6, '60')}`;
    const loginCode = `${lastName.slice(0, 2).toLowerCase()}${firstNames.slice(0, 2).toLowerCase()}${String(exp.year).slice(-2)}`;
    const { primary: durhamPrimary, secondary: durhamSecondary } = splitPrimaryAndSuffix(cleanUniName);
    const unionBoxCode = getSchoolAcronym(cleanUniName, 'DSU');
    const collegeOrProgram = (studentInfo.course || 'University College').trim();

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F9FAFB] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3"
      >
        {/* Top Header Row: Centered & Bolded School Title + NUS Circles + Union Square Logo */}
        <div className={`flex items-start justify-between gap-1 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center justify-center min-w-0 flex-1 ${isAvatarLeft ? 'pl-1' : 'pr-1'}`}>
            <div className="flex flex-col items-center justify-center text-center leading-none pt-0.5 min-w-0 flex-1">
              <span
                className={`font-serif font-extrabold text-neutral-950 tracking-tight leading-none truncate w-full text-center ${
                  durhamPrimary.length > 14 ? 'text-[14px]' : 'text-[19px]'
                }`}
              >
                {toTitleCase(durhamPrimary)}
              </span>
              {durhamSecondary && (
                <span className="font-serif font-bold text-[12px] text-neutral-800 tracking-wide mt-0.5 truncate w-full text-center">
                  {toTitleCase(durhamSecondary)}
                </span>
              )}
            </div>
          </div>

          {/* NUS 3 Red/Orange Circles */}
          <div className="flex items-center gap-1 pt-2 flex-shrink-0">
            {['n', 'u', 's'].map((ch, i) => (
              <div
                key={ch}
                className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-sans font-medium shadow-2xs"
                style={{
                  background: i === 0 ? '#B91C1C' : i === 1 ? '#DC2626' : '#EF4444'
                }}
              >
                {ch}
              </div>
            ))}
          </div>

          {/* Purple Square Union Logo */}
          <div className="w-10 h-8 border border-[#582C83] bg-white flex items-center justify-center overflow-hidden rounded-[2px] mt-1 flex-shrink-0">
            <span className="font-sans font-black text-[10px] text-[#582C83] transform rotate-25 tracking-tighter">
              {unionBoxCode}
            </span>
          </div>
        </div>

        {/* Lower Section: Name Bar + College/Course + Barcode + Expiry & Portrait (Switchable Left/Right) */}
        <div className={`flex-1 flex gap-2.5 items-stretch pt-1.5 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Details Column */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            {/* Indigo Name Bar */}
            <div className="w-full bg-[#241973] py-0.5 px-2 text-center shadow-2xs">
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-white tracking-wide leading-tight text-center">
                {toTitleCase(fullName)}
              </SingleLineText>
            </div>

            {/* College / Program Name & Student Number / Login Row */}
            <div className="text-center leading-tight my-0.5 min-w-0">
              <SingleLineText fontSize={9.5} className="font-sans font-semibold text-neutral-900 text-center">
                {collegeOrProgram}
              </SingleLineText>
              <div className="flex justify-between items-center text-[9.5px] font-sans font-medium text-neutral-900 px-0.5 mt-0.5 gap-2">
                <span className="tabular-nums">{displayId}</span>
                <span className="flex-shrink-0">{loginCode}</span>
              </div>
            </div>

            {/* Tall Scannable Barcode + 14-digit Number */}
            <div className="w-full flex flex-col items-center">
              <ScannableBarcode
                value={barcodeNum}
                className="h-9 w-full"
                fill="#09090B"
                showValue={false}
              />
              <span className="font-sans text-[8px] font-semibold text-neutral-900 tracking-wide leading-none mt-0.5 tabular-nums">
                {barcodeNum}
              </span>
            </div>

            {/* Bottom Row: Card No. + Matching Expiry */}
            <div className="flex justify-between items-center text-[8px] font-sans font-semibold text-neutral-900 pt-0.5">
              <span>Card No. {cardNo}</span>
              <span>Expiry {expiryFormatted}</span>
            </div>
          </div>

          {/* Portrait Photo */}
          <div className="w-[82px] h-[106px] bg-slate-100 overflow-hidden flex-shrink-0 self-end relative border border-neutral-200">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_2.webp'; }}
            />
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 5: ELIZABETH SETON HIGH SCHOOL (seton) — 656u69492z.jpg
  // ==========================================================================
  if (template === 'seton') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 30, 5);
    const expiryYear = exp.year;
    const startYear = expiryYear - 1;
    const academicSpan =
      studentInfo.academicYear && studentInfo.academicYear.trim()
        ? studentInfo.academicYear.replace('/', '-')
        : `${startYear}-${expiryYear}`;
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '23222';
    const { line1: setonLine1, line2: setonLine2 } = splitTwoBalancedLines(cleanUniName);

    // Parse dynamic address into 2 clean lines
    const rawAddr = (studentInfo.address || '5715 Emerson Street, Bladensburg, MD 20710').trim();
    const addrParts = rawAddr.split(',').map(s => s.trim()).filter(Boolean);
    const addrLine1 = addrParts[0] || '5715 Emerson Street';
    const addrLine2 =
      addrParts.length > 1
        ? addrParts.slice(1).join(', ')
        : studentInfo.location || 'Bladensburg, MD 20710';

    const gradeOrProgram =
      studentInfo.course && !studentInfo.course.toLowerCase().includes('bachelor')
        ? studentInfo.course
        : studentInfo.course || 'Grade: 12';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-white overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900"
      >
        {/* Subtle Campus Building Facade Watermark */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.12] z-0" viewBox="0 0 340 214">
          <rect x="10" y="95" width="190" height="80" fill="#94A3B8" />
          <rect x="150" y="80" width="60" height="95" fill="#64748B" />
          {[...Array(7)].map((_, i) => (
            <rect key={i} x={20 + i * 24} y="108" width="14" height="32" fill="#E2E8F0" />
          ))}
        </svg>

        {/* Bottom Subtle Floral / Rose Border Accent */}
        <div
          className="absolute bottom-0 inset-x-0 h-2.5 opacity-35 pointer-events-none z-0"
          style={{
            background: 'repeating-linear-gradient(90deg, #FDA4AF 0px, #FECDD3 12px, #F43F5E 24px, #FFE4E6 36px)'
          }}
        />

        {/* Top Header Strip: Name on Left + ID on Right */}
        <div className="relative z-10 w-full px-3.5 py-1.5 border-b border-neutral-600 flex items-center justify-between bg-white/90 gap-2">
          <div className="flex-1 min-w-0">
            <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-wide leading-tight text-left">
              {toTitleCase(fullName)}
            </SingleLineText>
          </div>
          <div className="flex items-center gap-2 font-sans text-[11.5px] text-neutral-800 flex-shrink-0">
            <span>ID:</span>
            <span className="font-semibold tabular-nums">{displayId}</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="relative z-10 flex-1 flex justify-between px-3 pt-1.5 pb-2 gap-2 min-h-0">
          {/* Left Column: Centered & Bolded School Title, Address, Academic Year, Expiry, Barcode */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            <div className="flex items-center justify-center w-full">
              <div className="flex-1 text-center min-w-0">
                <div
                  className={`font-serif font-extrabold text-[#C53030] leading-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] truncate w-full text-center ${
                    setonLine1.length > 18 ? 'text-[11.5px]' : 'text-[14px]'
                  }`}
                >
                  {toTitleCase(setonLine1)}
                </div>
                <div
                  className={`font-serif font-extrabold text-[#C53030] leading-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] truncate w-full text-center ${
                    setonLine2.length > 18 ? 'text-[11px]' : 'text-[13.5px]'
                  }`}
                >
                  {toTitleCase(setonLine2)}
                </div>
                <div className="font-serif text-[7.2px] text-neutral-800 leading-tight mt-1 font-bold text-center">
                  <div className="truncate">{addrLine1}</div>
                  <div className="truncate">{addrLine2}</div>
                </div>
              </div>
            </div>

            {/* Academic Year & Matching Expiry Date */}
            <div className="mt-1 text-left pl-1">
              <div className="font-sans font-extrabold text-[14.5px] text-neutral-800 tracking-wide leading-none tabular-nums">
                {academicSpan}
              </div>
              <div className="font-sans font-bold text-[7.5px] text-neutral-700 mt-0.5">
                Valid Thru: <span className="text-neutral-900 tabular-nums">{expiryFormatted}</span>
              </div>
            </div>

            {/* Bottom Barcode */}
            <div className="pt-1 pl-1">
              <ScannableBarcode
                value={displayId}
                className="h-5 w-38"
                fill="#1F2937"
                showValue={false}
              />
            </div>
          </div>

          {/* Right Column: Portrait Photo on Blue Studio Backdrop + Grade / Course */}
          <div className="w-[96px] flex flex-col items-center justify-between flex-shrink-0">
            <div className="w-[90px] h-[108px] bg-[#1E6091] overflow-hidden border border-neutral-300 shadow-xs">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_3.webp'; }}
              />
            </div>
            <div
              className="font-sans font-semibold text-neutral-800 leading-[1.08] pt-0.5 text-center w-full break-words"
              style={{
                fontSize: gradeOrProgram.length > 26 ? '6.4px' : gradeOrProgram.length > 16 ? '7.2px' : '8.5px'
              }}
            >
              {gradeOrProgram}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 6: HARVARD UNIVERSITY (harvard) — 1d1r421e59.jpg
  // ==========================================================================
  if (template === 'harvard') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '90789961 0';
    const barcodeValue = displayId.replace(/\s+/g, '') || '90789961';
    const { primary: harvardPrimary, secondary: harvardSecondary } = splitPrimaryAndSuffix(cleanUniName);
    const topTitle = harvardPrimary.toUpperCase();
    const subTitle = harvardSecondary.toUpperCase();
    const roleLabel =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.toUpperCase()
        : 'STUDENT';

    const isHarvardSchool = cleanUniName.toLowerCase().includes('harvard');
    const bottomRightCode = isHarvardSchool ? 'GSAS' : getSchoolAcronym(cleanUniName, 'GSAS');

    let topTitleSize = 'text-[24px]';
    if (topTitle.length > 20) topTitleSize = 'text-[12.5px]';
    else if (topTitle.length > 15) topTitleSize = 'text-[15px]';
    else if (topTitle.length > 10) topTitleSize = 'text-[18.5px]';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F4F5F7] overflow-hidden relative rounded-xl border border-neutral-300 font-serif select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3.5"
      >
        {/* Subtle Greyscale Campus Architecture Watermark */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.11] z-0" viewBox="0 0 340 214">
          <rect x="135" y="45" width="24" height="45" fill="#475569" />
          <polygon points="135,45 147,25 159,45" fill="#334155" />
          <rect x="115" y="85" width="70" height="55" fill="#64748B" />
          <rect x="235" y="65" width="85" height="80" fill="#475569" />
          <polygon points="235,65 277,42 320,65" fill="#334155" />
        </svg>

        {/* Top Section: Double-Framed Portrait on Left + Dynamic School Name / STUDENT on Right */}
        <div className="relative z-10 flex items-start gap-3">
          {/* Double-Border Photo Frame */}
          <div className="w-[88px] h-[96px] border-[2px] border-[#0F172A] p-[2px] bg-white flex-shrink-0 shadow-xs">
            <div className="w-full h-full border border-[#0F172A] overflow-hidden bg-neutral-200">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_3.webp'; }}
              />
            </div>
          </div>

          {/* Right Header */}
          <div className="flex-1 flex flex-col items-center text-center pt-1 min-w-0">
            <div
              className={`font-serif font-bold ${topTitleSize} text-[#9E1B32] tracking-[0.04em] leading-tight break-words w-full`}
              style={{
                textShadow: '0.6px 0.6px 0 #0F172A, -0.4px -0.4px 0 #0F172A'
              }}
            >
              {topTitle}
            </div>
            {subTitle && (
              <div
                className={`font-serif font-semibold text-neutral-900 leading-tight mt-0.5 pl-1 truncate w-full ${
                  subTitle.length > 14 ? 'text-[9px] tracking-[0.16em]' : 'text-[10.5px] tracking-[0.32em]'
                }`}
              >
                {subTitle}
              </div>
            )}
            <SingleLineText fontSize={15.5} className="font-sans font-bold text-neutral-900 tracking-[0.06em] mt-2 leading-none text-center">
              {roleLabel}
            </SingleLineText>
            {studentInfo.course && (
              <SingleLineText fontSize={8.5} className="font-sans font-semibold text-neutral-700 mt-1 text-center">
                {studentInfo.course}
              </SingleLineText>
            )}
          </div>
        </div>

        {/* Middle Section: Full Uppercase Serif Name + Student ID + SP + VALID THRU ▶ MM/DD/YYYY */}
        <div className="relative z-10 text-left mt-1 min-w-0">
          <SingleLineText fontSize={12} className="font-serif font-bold text-neutral-950 uppercase tracking-wide text-left">
            {fullName.toUpperCase()}
          </SingleLineText>
          <div className="flex items-center justify-between mt-0.5 pr-2 gap-2">
            <div className="flex items-center gap-3 font-serif font-bold text-[11.5px] text-neutral-950 tabular-nums min-w-0">
              <span>{displayId}</span>
              <span className="flex-shrink-0">SP</span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div className="flex flex-col text-[5.5px] font-sans font-bold text-[#9E1B32] leading-[1.05] text-right uppercase">
                <span>VALID</span>
                <span>THRU</span>
              </div>
              <span className="text-[#9E1B32] text-[7px] leading-none">▶</span>
              <span className="font-serif font-bold text-[11.5px] text-neutral-950 tabular-nums">
                {expiryFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Barcode on Left + School/Faculty Code on Right */}
        <div className="relative z-10 flex items-end justify-between pt-1">
          <div className="w-[130px] overflow-hidden">
            <ScannableBarcode
              value={barcodeValue}
              className="h-7 w-full"
              fill="#111827"
              showValue={false}
            />
          </div>
          <div className="font-sans font-bold text-[13.5px] text-neutral-950 tracking-wide pr-2">
            {bottomRightCode}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 7: BRIGHAM YOUNG UNIVERSITY (byu) — 6o4f1c3r4o.jpg
  // ==========================================================================
  if (template === 'byu') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 24, 6);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '879797141 01';
    const { line1: byuLine1, line2: byuLine2 } = splitTwoBalancedLines(cleanUniName);
    const bannerTop = byuLine1.toUpperCase();
    const bannerBot = byuLine2.toUpperCase();
    const sealAcronym = getSchoolAcronym(cleanUniName, 'BYU');
    const microRepeat = Array(6).fill(cleanUniName.toUpperCase()).join(' • ');
    const rawStatus = (studentInfo.status || '').trim();
    const normalizedStatus = rawStatus.toLowerCase();
    const roleLabel =
      rawStatus &&
      !normalizedStatus.includes('currently enrolled') &&
      !normalizedStatus.includes('active student') &&
      !normalizedStatus.includes('enrolled')
        ? toTitleCase(rawStatus)
        : 'Student';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#FAF9F5] overflow-hidden relative rounded-xl border border-[#D4CBB8] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      >
        {/* Top Obsidian-Navy Banner with Gold Hairline Accent */}
        <div
          className={`w-full h-[56px] bg-[#161920] border-b-[1.5px] border-[#C9A44C] relative flex items-center justify-center pt-1 pb-2 flex-shrink-0 ${
            isAvatarLeft ? 'pl-[108px] pr-3.5' : 'pr-[108px] pl-3.5'
          }`}
        >
          <div className="text-center w-full min-w-0 flex flex-col items-center justify-center">
            <SingleLineText
              fontSize={bannerBot ? 12.2 : 14}
              minFontSize={8.2}
              className="font-serif font-bold text-slate-100 tracking-[0.11em] uppercase leading-snug text-center"
            >
              {bannerTop}
            </SingleLineText>
            {bannerBot && (
              <SingleLineText
                fontSize={10.2}
                minFontSize={7.6}
                className="font-serif font-semibold text-[#E8D5A3] tracking-[0.18em] uppercase leading-snug text-center -mt-0.5"
              >
                {bannerBot}
              </SingleLineText>
            )}
          </div>
        </div>

        {/* Microtext Security Line Directly Below Banner */}
        <div className="w-full h-[9px] bg-[#F5F2E9] border-b border-[#E5DEC9] text-[4.1px] font-serif uppercase tracking-[0.16em] text-neutral-500/90 whitespace-nowrap overflow-hidden flex items-center flex-shrink-0">
          {microRepeat}
        </div>

        {/* Overlapping Circular University Seal (Bridging Banner & Archival Body) */}
        <div
          className={`absolute top-[47px] z-20 drop-shadow-xs pointer-events-none ${
            isAvatarLeft ? 'right-[50px]' : 'left-[50px]'
          }`}
        >
          {studentInfo.logo ? (
            <div className="w-[70px] h-[70px] rounded-full bg-[#FAF8F2] border-[2px] border-[#C9A44C] ring-2 ring-[#161920] p-1.5 flex items-center justify-center overflow-hidden shadow-xs">
              <img
                src={studentInfo.logo}
                alt={cleanUniName}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          ) : (
            <ByuSealSvg
              className="w-[70px] h-[70px]"
              schoolName={cleanUniName}
              location={studentInfo.location || 'PROVO, UTAH'}
              acronym={sealAcronym}
              idPrefix="byu-front-seal"
            />
          )}
        </div>

        {/* Overlapping Double-Framed Portrait Photo */}
        <div
          className={`absolute top-[15px] w-[86px] h-[102px] bg-white p-[2.5px] rounded-[4px] border border-[#C9A44C]/70 shadow-sm z-20 ${
            isAvatarLeft ? 'left-3.5' : 'right-3.5'
          }`}
        >
          <div className="w-full h-full rounded-[2px] overflow-hidden bg-neutral-100">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_4.webp'; }}
            />
          </div>
        </div>

        {/* Vertical Outer-Edge Crimson Security Text */}
        <div
          className={`absolute bottom-2.5 top-[68px] flex items-center justify-center pointer-events-none z-20 ${
            isAvatarLeft ? 'right-1.5' : 'left-1.5'
          }`}
        >
          <span
            className="font-sans font-extrabold text-[6.1px] text-[#B91C1C] uppercase tracking-[0.1em] whitespace-nowrap"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            VALID FOR CAMPUS USE ONLY
          </span>
        </div>

        {/* Bottom Identity & Validity Block */}
        <div
          className={`flex-1 flex flex-col justify-end pb-2.5 pt-[56px] relative z-10 min-w-0 ${
            isAvatarLeft ? 'pl-3.5 pr-6' : 'pl-6 pr-3.5'
          }`}
        >
          <div className="text-left min-w-0 w-full">
            <SingleLineText
              fontSize={13.5}
              minFontSize={9.5}
              className="font-sans font-extrabold text-neutral-950 tracking-[0.01em] leading-snug text-left"
            >
              {toTitleCase(fullName)}
            </SingleLineText>
            <SingleLineText
              fontSize={9.2}
              minFontSize={7.4}
              className="font-sans font-bold text-[#6B4E23] leading-snug text-left"
            >
              {studentInfo.course ? `${roleLabel} • ${studentInfo.course}` : roleLabel}
            </SingleLineText>

            {/* Hairline-Separated ID & Valid Thru Strip */}
            <div className="mt-1.5 pt-1.5 border-t border-[#C9A44C]/45 flex items-end justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="text-[5.5px] font-bold uppercase tracking-[0.15em] text-neutral-500 leading-none mb-0.5">
                  Student ID
                </div>
                <SingleLineText
                  fontSize={10.5}
                  minFontSize={7.8}
                  className="font-mono font-extrabold text-neutral-950 tabular-nums leading-snug text-left"
                >
                  {displayId}
                </SingleLineText>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 pb-[1px]">
                <div className="flex flex-col text-[5.5px] font-sans font-bold text-[#6B4E23] leading-[1.05] text-right uppercase tracking-[0.06em]">
                  <span>VALID</span>
                  <span>THRU</span>
                </div>
                <div className="font-mono font-extrabold text-[10.8px] text-neutral-950 tabular-nums leading-none">
                  {expiryFormatted}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 8: UTAH STATE UNIVERSITY (usu) — 3350531a5z.jpg
  // ==========================================================================
  if (template === 'usu') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 7);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || 'A01421183';
    const monogramCode = getSchoolAcronym(cleanUniName, 'USU');
    const { primary: usuPrimary, secondary: usuSecondary } = splitPrimaryAndSuffix(cleanUniName);
    const isUsu = cleanUniName.toLowerCase().includes('utah state');
    const bottomLogoLine1 = isUsu ? 'UtahState' : toTitleCase(usuPrimary);
    const bottomLogoLine2 = isUsu ? 'University' : toTitleCase(usuSecondary);
    const roleLabel =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.toUpperCase()
        : 'STUDENT';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3.5"
        style={{
          background: 'linear-gradient(165deg, #6EA1D4 0%, #B4CFE8 48%, #F8FAFC 100%)'
        }}
      >
        {/* White Old Main Tower Silhouette in Center Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-85 z-0" viewBox="0 0 340 214">
          <polygon points="188,6 226,56 150,56" fill="#FFFFFF" />
          <text x="188" y="48" textAnchor="middle" fill="#7AA7D2" fontSize="22" fontWeight="900" fontFamily="serif">
            {monogramCode.charAt(0)}
          </text>
          <rect x="144" y="56" width="88" height="158" fill="#FFFFFF" opacity="0.85" />
          <rect x="160" y="72" width="14" height="32" rx="7" fill="#BFD7EA" />
          <rect x="182" y="72" width="14" height="32" rx="7" fill="#BFD7EA" />
          <rect x="204" y="72" width="14" height="32" rx="7" fill="#BFD7EA" />
        </svg>

        {/* Top Section: Giant School Monogram on Left + Blue-Backed Portrait on Right */}
        <div className="relative z-10 flex justify-between items-start">
          {/* Left Monogram CARD Logo */}
          <div className="flex flex-col items-start leading-none">
            <div
              className={`font-sans font-black tracking-[-0.06em] text-[#0A1E46] leading-[0.86] select-none ${
                monogramCode.length > 3 ? 'text-[46px]' : 'text-[56px]'
              }`}
              style={{
                background: 'linear-gradient(180deg, #475569 0%, #0A1E46 65%, #071533 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              {monogramCode}
            </div>
            <div className="w-full flex justify-between font-sans font-bold text-[12px] text-[#0A1E46] tracking-[0.85em] pl-1 mt-1">
              <span>C</span>
              <span>A</span>
              <span>R</span>
              <span>D</span>
            </div>
          </div>

          {/* Right Portrait Photo */}
          <div className="w-[82px] h-[98px] bg-[#3B76AD] overflow-hidden shadow-xs flex-shrink-0 border border-white/50">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_4.webp'; }}
            />
          </div>
        </div>

        {/* Bottom Section: Full-Width Role/Course Line + Lower Row (Details & Signature on Left + Centered Bolded School Name on Right) */}
        <div className="relative z-10 flex flex-col justify-end pt-1 min-w-0 w-full">
          <SingleLineText fontSize={9.5} className="font-sans font-bold text-neutral-950 uppercase text-left leading-[1.16]">
            {studentInfo.course ? `${roleLabel} • ${studentInfo.course}` : roleLabel}
          </SingleLineText>

          <div className="flex items-end justify-between gap-2 w-full">
            <div className="text-left leading-[1.16] min-w-0 flex-1">
              <SingleLineText fontSize={10} className="font-sans font-bold text-neutral-950 tabular-nums text-left">
                {displayId}
              </SingleLineText>
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-wide leading-tight text-left">
                {toTitleCase(fullName)}
              </SingleLineText>
              <div className="flex items-center gap-3 mt-0.5 min-w-0">
                <span className="font-serif italic text-[11px] text-neutral-900 whitespace-nowrap">
                  {firstNames} {lastName.charAt(0)}.
                </span>
                <span className="font-sans font-bold text-[8px] text-[#0A1E46] tabular-nums flex-shrink-0">
                  EXP: {expiryFormatted}
                </span>
              </div>
              <SingleLineText fontSize={6.2} className="font-sans italic text-neutral-500 mt-0.5 text-left">
                {`For ${cleanUniName} Purposes Only`}
              </SingleLineText>
            </div>

            {/* Bottom-Right University Wordmark - Centered & Bolded */}
            <div className="flex items-end justify-center text-center flex-shrink-0 max-w-[125px]">
              <div className="flex flex-col items-center justify-center leading-tight pb-0.5 text-center min-w-0">
                <SingleLineText fontSize={10.5} className="font-sans font-extrabold text-neutral-950 tracking-tight text-center">
                  {bottomLogoLine1}
                </SingleLineText>
                {bottomLogoLine2 && (
                  <SingleLineText fontSize={9.5} className="font-sans font-bold text-neutral-900 tracking-wide text-center">
                    {bottomLogoLine2}
                  </SingleLineText>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 10: HOUSTON CHRISTIAN UNIVERSITY (hcu) — Royal Cobalt Split Design
  // ==========================================================================
  if (template === 'hcu') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId && /^H\d+/i.test(rawId) ? rawId.toUpperCase() : `H${deriveDigits(rawId || '01312123', 8, '013')}`;
    const isHcu = cleanUniName.toLowerCase().includes('houston christian');
    const { primary: hcuPrimary, secondary: hcuSecondary } = splitPrimaryAndSuffix(cleanUniName);
    const primaryWords = hcuPrimary.split(/\s+/);
    const line1 = isHcu ? 'Houston' : (primaryWords[0] || 'Houston');
    const line2 = isHcu ? 'Christian' : (primaryWords.slice(1).join(' ') || '');
    const line3 = (isHcu ? 'UNIVERSITY' : hcuSecondary).toUpperCase();
    const crestAcronym = getSchoolAcronym(cleanUniName, 'HCU');
    const rawStatusLower = (studentInfo.status || '').trim().toLowerCase();
    const roleLabel =
      rawStatusLower &&
      !rawStatusLower.includes('currently enrolled') &&
      !rawStatusLower.includes('active student') &&
      !rawStatusLower.includes('enrolled')
        ? studentInfo.status!.trim().toUpperCase()
        : 'UNDERGRADUATE';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#102182] overflow-hidden relative rounded-xl border border-[#1E3A8A] font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-white"
        style={{
          background: 'linear-gradient(155deg, #162B9C 0%, #0E1D78 58%, #091352 100%)'
        }}
      >
        {/* Subtle Glossy PVC Diagonal Highlight */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-20"
          style={{
            background: 'linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 42%, transparent 60%)'
          }}
        />

        {/* Subtle Architectural Crest Watermark in Sapphire Field */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-[0.055] ${
            isAvatarLeft ? 'right-6' : 'left-6'
          }`}
        >
          <HcuCrestSvg className="w-32 h-36" acronym={crestAcronym} idPrefix="hcu-front-wm" />
        </div>

        <div className={`relative z-10 flex-1 flex items-stretch justify-between min-h-0 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
          {/* Portrait + Student ID Column */}
          <div className="w-[114px] flex flex-col justify-between pt-2.5 pb-2 px-2.5 flex-shrink-0">
            <div className="w-full h-[134px] bg-white/90 p-[2px] rounded-[5px] border border-sky-200/70 shadow-sm">
              <div className="w-full h-full rounded-[3px] overflow-hidden bg-[#7CB2EE]">
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_5.webp'; }}
                />
              </div>
            </div>
            <div className="w-full pt-1 text-center min-w-0">
              <div className="text-[5.2px] font-bold uppercase tracking-[0.16em] text-sky-200/85 leading-none mb-0.5">
                Student ID
              </div>
              <SingleLineText
                fontSize={12.5}
                minFontSize={8.8}
                className="font-mono font-extrabold text-white tracking-wider tabular-nums leading-snug text-center"
              >
                {displayId}
              </SingleLineText>
            </div>
          </div>

          {/* Institutional Header, Identity Block & Signature White Barcode Strip */}
          <div className="flex-1 flex flex-col justify-between pt-2.5 min-w-0">
            {/* Top School Lockup with Heraldic Crest / Uploaded Logo */}
            <div className="px-2.5 min-w-0">
              <div className="flex items-center justify-center gap-2 min-w-0">
                {studentInfo.logo ? (
                  <div className="w-7 h-7 rounded-md bg-white p-[1.5px] border border-[#F47B20] shadow-xs flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={studentInfo.logo} alt={cleanUniName} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <HcuCrestSvg
                    className="w-[26px] h-[30px] flex-shrink-0 drop-shadow-xs"
                    acronym={crestAcronym}
                    idPrefix="hcu-front-crest"
                  />
                )}
                <div className="flex flex-col items-start justify-center min-w-0 flex-1">
                  <SingleLineText
                    fontSize={line1.length > 11 ? 15 : 18}
                    minFontSize={10}
                    className="font-serif font-extrabold text-white tracking-tight leading-[1.06] text-left"
                  >
                    {toTitleCase(line1)}
                  </SingleLineText>
                  {line2 && (
                    <SingleLineText
                      fontSize={line2.length > 11 ? 14 : 17}
                      minFontSize={9.5}
                      className="font-serif font-extrabold text-white tracking-tight leading-[1.06] text-left"
                    >
                      {toTitleCase(line2)}
                    </SingleLineText>
                  )}
                  {line3 && (
                    <SingleLineText
                      fontSize={8.5}
                      minFontSize={6.5}
                      className="font-serif font-bold text-sky-100/95 tracking-[0.2em] uppercase leading-snug mt-0.5 text-left"
                    >
                      {line3}
                    </SingleLineText>
                  )}
                </div>
              </div>
              {/* Husky Orange & Ice-Blue Divider + Credential Designation */}
              <div className="mt-1.5 pt-1 border-t border-white/20 flex items-center justify-between gap-1.5">
                <span className="text-[5.4px] font-extrabold uppercase tracking-[0.16em] text-[#FDBA74] leading-none">
                  Student ID Card
                </span>
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#F47B20]/80 to-transparent rounded-full" />
              </div>
            </div>

            {/* Middle Cardholder Name, Role/Program & Harvard-style VALID THRU */}
            <div className="px-2.5 my-auto flex flex-col justify-center min-w-0">
              <SingleLineText
                fontSize={14}
                minFontSize={9.5}
                className="font-serif font-extrabold text-white uppercase tracking-[0.03em] leading-snug text-left"
              >
                {fullName.toUpperCase()}
              </SingleLineText>
              <SingleLineText
                fontSize={8.8}
                minFontSize={7}
                className="font-sans font-semibold text-sky-100/95 tracking-wide leading-snug mt-0.5 text-left"
              >
                {studentInfo.course ? `${roleLabel} • ${studentInfo.course}` : roleLabel}
              </SingleLineText>
              <div className="mt-1.5 flex items-center justify-between gap-2 pt-1 border-t border-white/15">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <div className="flex flex-col text-[5px] font-sans font-bold text-[#FDBA74] leading-[1.05] text-right uppercase tracking-[0.06em]">
                    <span>VALID</span>
                    <span>THRU</span>
                  </div>
                  <span className="font-mono font-extrabold text-[10px] text-white tabular-nums leading-none">
                    {expiryFormatted}
                  </span>
                </div>
                {studentInfo.academicYear && (
                  <SingleLineText
                    fontSize={7.2}
                    minFontSize={6}
                    className="font-sans font-semibold text-sky-200/85 tabular-nums leading-snug text-right"
                  >
                    {studentInfo.academicYear}
                  </SingleLineText>
                )}
              </div>
            </div>

            {/* Bottom Signature White Barcode Strip with Husky Orange Accent Border */}
            <div className="w-full bg-white border-t-[2px] border-[#F47B20] px-3 py-1.5 h-[36px] flex items-center justify-center shadow-inner flex-shrink-0">
              <ScannableBarcode
                value={displayId}
                className="h-full w-full"
                fill="#09090B"
                showValue={false}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 11: NEWPORT STATE UNIVERSITY (nsu) — 4q1f151l3z.png
  // ==========================================================================
  if (template === 'nsu') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const expiryYear = exp.year;
    const startYear = expiryYear - 1;
    const academicSpan =
      studentInfo.academicYear && studentInfo.academicYear.trim()
        ? studentInfo.academicYear.replace('/', '-')
        : `${startYear}-${expiryYear}`;
    const displayId = rawId && rawId.includes('-') ? rawId : `26-1-0${deriveDigits(rawId || '82907', 5, '82')}`;
    const { primary: nsuPrimary, secondary: nsuSecondary } = splitPrimaryAndSuffix(cleanUniName);
    const { line1: badgeLine1, line2: badgeLine2 } = splitTwoBalancedLines(cleanUniName);
    const dobUpper = (studentInfo.dob || '9 AUGUST 2006').toUpperCase();
    const majorUpper = (studentInfo.course || 'ART + PSYCHOLOGY').toUpperCase();

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#F2F1F6] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      >
        {/* Top Deep Plum / Indigo Header Band */}
        <div className="w-full h-[50px] bg-[#160B30] relative flex items-center justify-center px-4 flex-shrink-0 overflow-hidden">
          {/* Subtle Right Crest Watermark */}
          <svg className="absolute right-3 -top-1 w-14 h-14 opacity-10 pointer-events-none" viewBox="0 0 80 90" fill="none">
            <path d="M40 4 L10 16 V48 C10 68 40 86 40 86 C40 86 70 68 70 48 V16 L40 4 Z" stroke="#FFFFFF" strokeWidth="3" />
            <text x="40" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontFamily="serif" fontWeight="bold">
              {getSchoolAcronym(cleanUniName, 'NSU')}
            </text>
          </svg>

          {/* Centered & Bolded School Title */}
          <div className="flex flex-col items-center justify-center text-center leading-none z-10 min-w-0 w-full">
            <SingleLineText fontSize={nsuPrimary.length > 18 ? 13 : 16.5} minFontSize={9} className="font-serif font-extrabold text-white uppercase tracking-[0.06em] text-center leading-tight">
              {nsuPrimary.toUpperCase()}
            </SingleLineText>
            {nsuSecondary && (
              <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif font-bold text-white/90 uppercase tracking-[0.34em] mt-0.5 text-center leading-tight">
                {nsuSecondary.toUpperCase()}
              </SingleLineText>
            )}
          </div>
        </div>

        {/* Thin Black & Purple Separator Bar */}
        <div className="w-full h-[3px] bg-black border-b border-[#2E1A60] flex-shrink-0" />

        {/* Body Content */}
        <div className="relative flex-1 flex items-stretch justify-between px-3 py-2 gap-2.5 min-h-0">
          {/* Subtle Gothic Campus Tower Watermark on Right */}
          <svg className="absolute right-5 bottom-0 w-44 h-36 pointer-events-none opacity-[0.08] z-0" viewBox="0 0 200 160">
            <rect x="75" y="18" width="32" height="125" fill="#1E1B4B" />
            <rect x="35" y="68" width="115" height="75" fill="#312E81" />
            <polygon points="35,68 92,42 150,68" fill="#1E1B4B" />
          </svg>

          <div className={`relative z-10 flex-1 flex items-stretch gap-2.5 min-h-0 pr-3.5 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
            {/* Portrait + School Footer Badge */}
            <div className="w-[90px] flex flex-col flex-shrink-0">
              <div className="w-full flex-1 bg-neutral-200 rounded-t-lg overflow-hidden border border-neutral-300 border-b-0">
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_6.webp'; }}
                />
              </div>
              <div className="w-full h-[25px] bg-[#25134D] rounded-b-lg px-2 flex items-center justify-between gap-1 text-white flex-shrink-0">
                <div className="font-serif text-[6px] leading-[1.08] tracking-wider uppercase font-bold text-left min-w-0 flex-1">
                  <div className="truncate">{badgeLine1.toUpperCase()}</div>
                  <div className="truncate">{badgeLine2.toUpperCase()}</div>
                </div>
                <svg className="w-4 h-4.5 flex-shrink-0" viewBox="0 0 24 28" fill="none">
                  <path d="M12 2 L3 6 V15 C3 21 12 26 12 26 C12 26 21 21 21 15 V6 L12 2 Z" stroke="#FFFFFF" strokeWidth="1.6" fill="#160B30" />
                  <path d="M6 17 Q12 12 18 17 M6 20 Q12 15 18 20" stroke="#FFFFFF" strokeWidth="1.4" fill="none" />
                </svg>
              </div>
            </div>

            {/* Student Details + Valid Thru + Barcode + Signature */}
            <div className="flex-1 flex flex-col justify-between min-w-0 text-left">
              <div className="min-w-0">
                <SingleLineText fontSize={14} minFontSize={9.5} className="font-sans font-extrabold text-[#110A22] uppercase tracking-wide leading-snug text-left">
                  {fullName.toUpperCase()}
                </SingleLineText>

                <div className="mt-1 space-y-[2px] text-[8.5px] leading-snug font-sans min-w-0">
                  <div className="truncate">
                    <span className="font-extrabold text-[#2E1A60] uppercase">ID: </span>
                    <span className="font-mono font-extrabold text-[#0F0A1C] tabular-nums">{displayId}</span>
                  </div>
                  <div className="truncate">
                    <span className="font-extrabold text-[#2E1A60] uppercase">PROGRAM: </span>
                    <span className="font-bold text-[#0F0A1C]">{majorUpper}</span>
                  </div>
                  <div className="truncate">
                    <span className="font-extrabold text-[#2E1A60] uppercase">DOB: </span>
                    <span className="font-bold text-[#0F0A1C] tabular-nums">{dobUpper}</span>
                  </div>
                  <div className="truncate">
                    <span className="font-extrabold text-[#6D28D9] uppercase">VALID THRU: </span>
                    <span className="font-mono font-black text-[#0F0A1C] tabular-nums">{expiryFormatted}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Barcode + Signature Row */}
              <div className="flex items-end justify-between gap-2 pt-1">
                <div className="w-[100px] flex-shrink-0">
                  <ScannableBarcode
                    value={displayId}
                    className="h-6 w-full"
                    fill="#09090B"
                    showValue={false}
                  />
                </div>
                <div className="flex-1 flex flex-col items-center min-w-0">
                  <div className="w-full border-b border-neutral-700 pb-0.5 text-center">
                    <SingleLineText fontSize={9.5} minFontSize={7} className="font-serif italic text-neutral-900 text-center leading-snug">
                      {toTitleCase(fullName)}
                    </SingleLineText>
                  </div>
                  <span className="text-[5.5px] font-sans font-extrabold text-[#2E1A60] uppercase tracking-wider mt-0.5">
                    STUDENT SIGNATURE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Edge Vertical Academic Year Tab */}
          <div className="absolute right-0 bottom-0 h-[66px] w-[17px] bg-[#09090B] rounded-tl-md flex items-center justify-center z-20">
            <span
              className="font-sans font-bold text-[8px] text-white tracking-wider tabular-nums whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {academicSpan}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 12: UNIVERSITY OF GLASGOW (glasgow) — 19650v161r.png
  // ==========================================================================
  if (template === 'glasgow') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 30, 8);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '20016842';
    const isGlasgow = cleanUniName.toLowerCase().includes('glasgow');
    const { line1: glasgowLine1, line2: glasgowLine2 } = splitTwoBalancedLines(cleanUniName);
    const bannerTop = isGlasgow ? 'University' : toTitleCase(glasgowLine1);
    const bannerBot = isGlasgow ? 'of Glasgow' : toTitleCase(glasgowLine2);
    const formattedCommaName = `${toTitleCase(lastName)}, ${firstNames}`;
    const programShort =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? studentInfo.status.slice(0, 14)
        : 'PGT';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#FAFAFC] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3.5"
      >
        <div className={`flex-1 flex items-stretch justify-between gap-3 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Left Column: Navy School Box, Bold Single-Line Name, Red ID, Tall Barcode */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            {/* Deep Navy Blue Banner Box (Centered & Bolded School Name) */}
            <div
              className="w-full h-[64px] bg-[#163268] px-3 py-2 flex flex-col items-center justify-center text-center shadow-xs"
              style={{
                background: 'linear-gradient(180deg, #1E3F7F 0%, #132A58 100%)'
              }}
            >
              <SingleLineText fontSize={bannerTop.length > 16 ? 13 : 16.5} className="font-serif font-extrabold text-white tracking-wide leading-tight text-center">
                {bannerTop}
              </SingleLineText>
              {bannerBot && (
                <SingleLineText fontSize={bannerBot.length > 16 ? 12.5 : 16} className="font-serif font-extrabold text-white tracking-wide leading-tight text-center">
                  {bannerBot}
                </SingleLineText>
              )}
            </div>

            {/* Student Name & Red Student ID */}
            <div className="pt-1.5 text-left min-w-0">
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-tight leading-tight text-left">
                {formattedCommaName}
              </SingleLineText>
              <SingleLineText fontSize={10.5} className="font-sans font-extrabold text-[#C81E1E] tabular-nums mt-1 text-left">
                {displayId}
              </SingleLineText>
            </div>

            {/* Bottom Tall Barcode */}
            <div className="w-full pt-1">
              <ScannableBarcode
                value={displayId}
                className="h-9 w-full"
                fill="#111827"
                showValue={false}
              />
            </div>
          </div>

          {/* Right Column: "Student" Header, Portrait Photo, PGT / Expiry */}
          <div className="w-[96px] flex flex-col justify-between items-end flex-shrink-0">
            <div className="w-full text-right pr-0.5">
              <span className="font-sans font-extrabold text-[13px] text-[#1E3A8A] tracking-tight leading-none">
                Student
              </span>
            </div>

            <div className="w-[84px] h-[94px] bg-sky-100 border border-neutral-200 overflow-hidden shadow-2xs my-0.5">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_7.webp'; }}
              />
            </div>

            <div className="w-[92px] text-left font-sans text-[8px] leading-[1.24] font-bold text-neutral-900">
              <div className="font-extrabold text-neutral-950 truncate">{programShort}</div>
              <div className="flex justify-between gap-1 tabular-nums">
                <span>Expiry</span>
                <span className="font-extrabold">{expiryFormatted}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 13: WILLIAM PENN HIGH SCHOOL (williampenn) — 2s1o6c1p2c.png
  // ==========================================================================
  if (template === 'williampenn') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 30, 5);
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const yrEnd = String(exp.year).slice(-2);
    const yrStart = String(exp.year - 1).slice(-2);
    const displayId = rawId || '012-1013';
    const { line1: wpLine1, line2: wpLine2 } = splitTwoBalancedLines(cleanUniName);
    const topLine = wpLine1.toUpperCase();
    const botLine = wpLine2.toUpperCase();

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#D1322A] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 !flex-col justify-between text-neutral-900"
      >
        {/* Upper Red Section */}
        <div className="relative flex-1 px-3.5 pt-2.5 pb-1.5 flex items-stretch justify-between gap-3 overflow-hidden min-h-0">
          {/* Subtle Diagonal White/Pink Light Beam Sheen */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              background: 'linear-gradient(115deg, transparent 18%, rgba(255,255,255,0.65) 28%, transparent 38%)'
            }}
          />

          <div className={`relative z-10 flex-1 flex items-stretch justify-between gap-3 min-h-0 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
            {/* Double-Bordered Portrait Photo */}
            <div className="w-[90px] h-[110px] bg-white p-[2px] border border-neutral-900 shadow-xs flex-shrink-0 self-center">
              <div className="w-full h-full border border-neutral-800 overflow-hidden bg-neutral-200">
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_6.webp'; }}
                />
              </div>
            </div>

            {/* Right School Title (Centered & Bolded) + Year Split & Mascot Emblem */}
            <div className="flex-1 flex flex-col justify-between items-center text-center py-0.5 min-w-0">
              <div className="w-full min-w-0">
                <SingleLineText
                  fontSize={topLine.length > 16 ? 13.5 : 16.5}
                  minFontSize={9}
                  className="font-serif font-black text-neutral-950 uppercase tracking-wide text-center leading-tight"
                >
                  <span
                    style={{
                      textShadow: '-1px -1px 0 #FFFFFF, 1px -1px 0 #FFFFFF, -1px 1px 0 #FFFFFF, 1px 1px 0 #FFFFFF'
                    }}
                  >
                    {topLine}
                  </span>
                </SingleLineText>
                {botLine && (
                  <SingleLineText
                    fontSize={botLine.length > 16 ? 11 : 13}
                    minFontSize={8}
                    className="font-serif font-black text-neutral-950 uppercase tracking-wider mt-0.5 text-center leading-tight"
                  >
                    <span
                      style={{
                        textShadow: '-0.8px -0.8px 0 #FFFFFF, 0.8px -0.8px 0 #FFFFFF, -0.8px 0.8px 0 #FFFFFF, 0.8px 0.8px 0 #FFFFFF'
                      }}
                    >
                      {botLine}
                    </span>
                  </SingleLineText>
                )}
              </div>

              {/* Split 2-Digit Year (e.g. 26 [Emblem] 27) */}
              <div className="w-full flex items-center justify-around px-1 my-auto">
                <span className="font-sans font-black text-[22px] text-neutral-950 tracking-tight tabular-nums">
                  {yrStart}
                </span>

                {/* Colonial Tricorn & Shield Mascot Vector Emblem */}
                <svg className="w-13 h-13 drop-shadow-xs flex-shrink-0" viewBox="0 0 80 80" fill="none">
                  <path d="M16 30 L40 14 L64 30 L56 34 L24 34 Z" fill="#111827" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="40" cy="44" r="14" fill="#F8FAFC" stroke="#111827" strokeWidth="2.2" />
                  <path d="M22 66 C26 54, 54 54, 58 66 Z" fill="#111827" stroke="#FFFFFF" strokeWidth="1.8" />
                  <line x1="16" y1="18" x2="54" y2="68" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
                </svg>

                <span className="font-sans font-black text-[22px] text-neutral-950 tracking-tight tabular-nums">
                  {yrEnd}
                </span>
              </div>

              {studentInfo.course && (
                <SingleLineText
                  fontSize={8.2}
                  minFontSize={6.8}
                  className="font-sans font-extrabold text-white/95 uppercase tracking-wider leading-tight text-center w-full"
                >
                  {studentInfo.course}
                </SingleLineText>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Off-White Strip: Barcode + Single-Line Bold Student Name + Student ID & Valid Thru */}
        <div className={`w-full h-[54px] bg-[#F7F8F3] px-3.5 py-1.5 flex items-center justify-between gap-2.5 flex-shrink-0 border-t border-black/15 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
          <div className="flex flex-col items-start justify-center min-w-0 flex-1">
            <div className="w-[138px]">
              <ScannableBarcode
                value={displayId}
                className="h-5 w-full"
                fill="#111827"
                showValue={false}
              />
            </div>
            <div className="w-full mt-0.5 min-w-0">
              <SingleLineText fontSize={13.5} minFontSize={9.5} className="font-sans font-black text-neutral-950 uppercase tracking-tight leading-snug text-left">
                {fullName.toUpperCase()}
              </SingleLineText>
            </div>
          </div>

          <div className="flex flex-col items-end justify-center flex-shrink-0 text-right">
            <span className="font-mono font-extrabold text-[8.5px] text-neutral-800 leading-tight tabular-nums">
              ID: {displayId}
            </span>
            <span className="font-sans font-black text-[5.8px] text-[#B91C1C] uppercase tracking-[0.12em] leading-none mt-1">
              VALID THRU
            </span>
            <span className="font-mono font-black text-[10px] text-neutral-950 leading-tight tabular-nums">
              {expiryFormatted}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 14: STANFORD UNIVERSITY (stanford) — 414l5k435x.png
  // ==========================================================================
  if (template === 'stanford') {
    const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 1, 0);
    const iss = parseMatchingExpiryDate(studentInfo.issueDate, undefined, studentInfo.academicYear, 15, 8);
    const issueFormatted = `${String(iss.monthIndex + 1).padStart(2, '0')}/${String(iss.day).padStart(2, '0')}/${iss.year}`;
    const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
    const displayId = rawId || '05849210';
    const formattedCommaName = `${toTitleCase(lastName)}, ${firstNames}`;
    const roleOrCourse =
      studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
        ? toTitleCase(studentInfo.status)
        : studentInfo.course
        ? studentInfo.course
        : 'Fellow';

    return (
      <div
        ref={forwardedRef}
        className="id-card-container shadow-xl bg-[#FAF9F6] overflow-hidden relative rounded-xl border border-neutral-300 font-sans select-none animate-in fade-in duration-300 flex flex-col justify-between text-neutral-900 p-3.5"
      >
        {/* Top Header Row: Left Cardinal Red Bar + Right Centered Bolded School Name */}
        <div className="flex items-center justify-between gap-3 w-full">
          <div className="w-[104px] h-[11px] bg-[#8C1515] flex-shrink-0 -ml-3.5" />
          <div className="flex-1 text-center min-w-0">
            <SingleLineText fontSize={cleanUniName.length > 22 ? 13 : 16.5} className="font-serif font-extrabold text-[#8C1515] tracking-tight text-center">
              {cleanUniName}
            </SingleLineText>
          </div>
        </div>

        {/* Main Body */}
        <div className={`flex-1 flex items-stretch justify-between gap-3 pt-1 min-h-0 ${isAvatarLeft ? 'flex-row' : 'flex-row-reverse'}`}>
          {/* Student Name, ID, Role/Course, and Framed Portrait */}
          <div className="w-[128px] flex flex-col justify-between text-left flex-shrink-0">
            <div className="leading-tight min-w-0">
              <SingleLineText fontSize={13.5} className="font-sans font-extrabold text-neutral-950 tracking-tight text-left">
                {formattedCommaName}
              </SingleLineText>
              <SingleLineText fontSize={9.5} className="font-mono font-bold text-neutral-700 tabular-nums mt-0.5 text-left">
                {displayId}
              </SingleLineText>
              <SingleLineText fontSize={10} className="font-sans font-bold text-neutral-900 mt-0.5 text-left">
                {roleOrCourse}
              </SingleLineText>
            </div>

            <div className="w-[86px] h-[88px] border-[1.5px] border-neutral-900 bg-neutral-200 overflow-hidden shadow-2xs mt-1">
              <img
                src={photoUrl}
                alt={fullName}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_7.webp'; }}
              />
            </div>
          </div>

          {/* Center/Right Stanford Block "S" Tree Emblem + Valid Dates + Barcode */}
          <div className="flex-1 flex flex-col justify-between items-start pl-1 min-w-0">
            {/* Iconic Cardinal Red Block S with Evergreen Tree */}
            <div className="self-center my-auto">
              <svg className="w-[62px] h-[78px] drop-shadow-2xs" viewBox="0 0 80 100" fill="none">
                {/* Outer Octagonal Block S */}
                <path
                  d="M18 6 H62 L74 18 V36 H52 V24 L48 20 H32 L28 24 V38 L32 42 H60 L74 56 V82 L62 94 H18 L6 82 V64 H28 V76 L32 80 H48 L52 76 V60 L48 56 H20 L6 42 V18 L18 6 Z"
                  fill="#8C1515"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <path
                  d="M19 8 H61 L72 19 V34 H54 V23 L49 18 H31 L26 23 V39 L31 44 H59 L72 57 V81 L61 92 H19 L8 81 V66 H26 V77 L31 82 H49 L54 77 V59 L49 54 H21 L8 41 V19 L19 8 Z"
                  stroke="#8C1515"
                  strokeWidth="1.2"
                />
                {/* Central Palo Alto Redwood Tree */}
                <path
                  d="M40 12 L32 28 H37 L29 42 H36 L27 58 H35 L25 74 H37 V88 H43 V74 H55 L45 58 H53 L44 42 H51 L43 28 H48 L40 12 Z"
                  fill="#115E38"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Valid Date Span & Barcode */}
            <div className="w-full text-left leading-tight">
              <div className="text-[8px] font-sans font-semibold text-neutral-800">Valid:</div>
              <div className="text-[8.5px] font-sans font-bold text-neutral-950 tabular-nums">
                {issueFormatted} – {expiryFormatted}
              </div>
              <div className="w-full pt-1">
                <ScannableBarcode
                  value={displayId}
                  className="h-5 w-36"
                  fill="#111827"
                  showValue={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // FRONT 9: HOBART AND WILLIAM SMITH COLLEGES (hws) — 170p6e501a.jpg
  // ==========================================================================
  const exp = parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, 31, 4);
  const expiryFormatted = `${String(exp.monthIndex + 1).padStart(2, '0')}/${String(exp.day).padStart(2, '0')}/${exp.year}`;
  const displayId = rawId || '10193961';
  const hwsBarcodeDigits = `022021${deriveDigits(displayId, 8, '295')}`;
  const { line1: hwsLine1, line2: hwsLine2 } = splitTwoBalancedLines(cleanUniName);
  const hwsTop = hwsLine1.toUpperCase();
  const hwsBot = hwsLine2.toUpperCase();
  const hwsAcronym = getSchoolAcronym(cleanUniName, 'HWS');
  const roleLabel =
    studentInfo.status && !studentInfo.status.toLowerCase().includes('currently enrolled')
      ? studentInfo.status.toUpperCase()
      : 'STUDENT';

  return (
    <div
      ref={forwardedRef}
      className="id-card-container shadow-xl bg-[#CBD6D0] overflow-hidden relative rounded-xl border border-[#A8B8B0] font-serif select-none animate-in fade-in duration-300 !flex-col justify-between text-[#0F172A] px-2.5 pt-2 pb-2"
    >
      {/* Signature Sage-Celadon Aerial Campus Quad Backdrop */}
      <HwsAerialQuadBackdrop />

      {/* Top Masthead Row: Twin Flanking Heritage Seals + Centered Royal-Indigo Serif Title */}
      <div className="relative z-10 flex items-center justify-between gap-1.5 flex-shrink-0">
        {/* Left Heritage Seal (or Uploaded Custom School Logo) */}
        <div className="w-[34px] h-[34px] flex-shrink-0 flex items-center justify-center">
          {studentInfo.logo ? (
            <div className="w-[33px] h-[33px] rounded-full bg-white/95 border-[1.5px] border-[#1D2873] p-[2px] flex items-center justify-center overflow-hidden shadow-2xs">
              <img
                src={studentInfo.logo}
                alt={cleanUniName}
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <HwsLeftSealSvg className="w-[34px] h-[34px] drop-shadow-[0_0_2px_rgba(255,255,255,0.85)]" acronym={hwsAcronym} idPrefix="hws-front-left" />
          )}
        </div>

        {/* Centered Dynamic Two-Line Royal-Indigo Serif Masthead */}
        <div
          className="flex-1 min-w-0 flex flex-col items-center justify-center"
          style={{
            textShadow: '0 0 6px rgba(244,248,246,0.96), 0 0 2px rgba(255,255,255,0.92)'
          }}
        >
          <SingleLineText
            fontSize={hwsBot ? 14 : 16.5}
            minFontSize={9.5}
            className="font-serif font-extrabold text-[#1D2873] uppercase tracking-[0.045em] leading-[1.12] text-center"
          >
            {hwsTop}
          </SingleLineText>
          {hwsBot && (
            <SingleLineText
              fontSize={14}
              minFontSize={9.2}
              className="font-serif font-extrabold text-[#1D2873] uppercase tracking-[0.035em] leading-[1.12] text-center"
            >
              {hwsBot}
            </SingleLineText>
          )}
        </div>

        {/* Right Complementary Heritage Seal */}
        <div className="w-[34px] h-[34px] flex-shrink-0 flex items-center justify-center">
          <HwsRightSealSvg className="w-[34px] h-[34px] drop-shadow-[0_0_2px_rgba(255,255,255,0.85)]" acronym={hwsAcronym} idPrefix="hws-front-right" />
        </div>
      </div>

      {/* Main Content Area: Heritage Details + White Barcode Plate & Framed Portrait + STUDENT (Switchable Left/Right) */}
      <div className={`relative z-10 flex-1 flex items-stretch justify-between gap-2.5 pt-1.5 min-h-0 ${isAvatarLeft ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Identity Details & Iconic White Barcode Plate Column */}
        <div className="flex-1 flex flex-col justify-between min-w-0 min-h-0">
          <div
            className="text-left pl-0.5 pt-0.5 space-y-[2px] min-w-0"
            style={{
              textShadow: '0 0 6px rgba(248,251,249,0.96), 0 0 2px rgba(255,255,255,0.94)'
            }}
          >
            <SingleLineText
              fontSize={15.5}
              minFontSize={10}
              className="font-serif font-bold text-[#0F172A] tracking-[0.01em] leading-snug text-left"
            >
              {toTitleCase(fullName)}
            </SingleLineText>

            <SingleLineText
              fontSize={12.5}
              minFontSize={9.2}
              className="font-serif font-bold text-[#111827] tabular-nums leading-tight text-left"
            >
              {`ID#${displayId}`}
            </SingleLineText>

            {studentInfo.course && (
              <SingleLineText
                fontSize={10}
                minFontSize={7.8}
                className="font-sans font-semibold text-[#1D2873] leading-snug text-left pt-[1px]"
              >
                {studentInfo.course}
              </SingleLineText>
            )}

            {/* Seamlessly Blended Heritage VALID THRU Lockup */}
            <div className="flex items-baseline gap-1.5 pt-[2px]">
              <span className="font-sans font-extrabold text-[6.8px] text-[#1D2873] uppercase tracking-[0.11em] leading-none">
                VALID THRU
              </span>
              <span className="font-serif font-bold text-[10.8px] text-[#0F172A] tabular-nums leading-none">
                {expiryFormatted}
              </span>
            </div>
          </div>

          {/* Iconic Lower White Rectangular Barcode Plate */}
          <div
            className={`bg-white/98 px-2.5 pt-1.5 pb-1 shadow-xs border border-[#8E9E97]/55 w-full max-w-[196px] flex flex-col items-center ${
              isAvatarLeft ? 'self-end' : 'self-start'
            }`}
          >
            <ScannableBarcode
              value={hwsBarcodeDigits}
              className="h-[26px] w-full"
              fill="#0F172A"
              showValue={false}
            />
            <span className="font-mono text-[9px] font-bold text-[#0F172A] tracking-[0.06em] leading-none mt-1 tabular-nums">
              {hwsBarcodeDigits}
            </span>
          </div>
        </div>

        {/* Crisp White-Framed Portrait + Bold Serif STUDENT Column */}
        <div className="w-[92px] flex flex-col items-center justify-end flex-shrink-0">
          <div className="w-[92px] h-[112px] bg-white p-[2.5px] shadow-sm border border-[#7C8D85]/45 overflow-hidden">
            <img
              src={photoUrl}
              alt={fullName}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_5.webp'; }}
            />
          </div>
          <div
            className="w-full mt-1.5"
            style={{
              textShadow: '0 0 5px rgba(244,248,246,0.92), 0 0 2px rgba(255,255,255,0.88)'
            }}
          >
            <SingleLineText
              fontSize={13}
              minFontSize={9}
              className="font-serif font-bold text-[#0F172A] uppercase tracking-[0.09em] leading-none text-center"
            >
              {roleLabel}
            </SingleLineText>
          </div>
        </div>
      </div>
    </div>
  );
};
