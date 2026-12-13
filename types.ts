
export interface StudentInfo {
  universityName: string;
  studentName: string;
  dob: string;
  studentId: string;
  phone: string;
  address: string;
  location: string; // New field for "City, Country" display
  academicYear: string;
  course: string;
  status: string; // e.g. "Currently Enrolled", "Full-time student"
  issueDate: string;
  validUntil: string;
  website: string;
  photo: string | null;
  logo: string | null;
  bloodGroup: string;
  emergencyContact: string;
  t1Variant?: 'white' | 'dark';
  avatarSide?: 'left' | 'right';
  codeType?: 'qr' | 'barcode';
  gender?: 'male' | 'female';
}

export type ToastType = 'info' | 'success' | 'error';

export interface ToastMessage {
  message: string;
  type: ToastType;
}

export type IdCardTemplate = 'classic' | 'modern' | 'elegant' | 'official' | 'northfield' | 'shepherd' | 'd1' | 'westdale' | 'd2' | 't1' | 't2' | 't3' | 'sainik' | 'uoflife' | 'international' | 'eastbridge' | 'ind1' | 'ind2' | 'tem1' | 'tem2' | 'tem3' | 'tem4' | 'tem5' | 'tem6' | 'tem7' | 'tem8' | 'utas' | 'brunel' | 'curtin' | 'durham' | 'seton' | 'harvard' | 'byu' | 'usu' | 'hws' | 'hcu' | 'nsu' | 'glasgow' | 'williampenn' | 'stanford' | 'g1' | 'g2' | 'g3' | 'g4' | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'nthu' | 'ntu' | 'nccu' | 'nus';

export interface GenerationHistoryItem {
  id: string;
  timestamp: number;
  studentInfo: StudentInfo;
  template?: IdCardTemplate;
  t1Variant?: 'white' | 'dark';
  avatarSide?: 'left' | 'right';
}
