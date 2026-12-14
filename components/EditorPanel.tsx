
import React, { useState } from 'react';
import { StudentInfo, IdCardTemplate, ToastType, GenerationHistoryItem } from '../types';
import InputField from './InputField';
import { getRandomValidUntilDate, formatCardSchoolTitle } from '../lib/sampleData';
import { GenerationHistory } from './GenerationHistory';
import { QRCodeGenerator } from './QRCodeGenerator';
import {
  AvatarBgOption,
  AvatarProviderOption,
  AvatarGenderOption,
  GeneratedAvatarItem,
  RECRAFT_FREE_CUTOFF
} from '../lib/avatarGenerator';

interface EditorPanelProps {
  studentInfo: StudentInfo;
  template: IdCardTemplate;
  theme: 'light' | 'dark';
  t1Variant?: 'white' | 'dark';
  onT1VariantChange?: (variant: 'white' | 'dark') => void;
  avatarSide?: 'left' | 'right';
  onToggleAvatarSide?: () => void;
  isNameLocked?: boolean;
  onToggleNameLock?: () => void;
  isDateLocked?: boolean;
  onToggleDateLock?: () => void;
  isAiAvatarEnabled?: boolean;
  onToggleAiAvatar?: () => void;
  aiAvatarBg?: AvatarBgOption;
  onAiAvatarBgChange?: (bg: AvatarBgOption) => void;
  aiAvatarProvider?: AvatarProviderOption;
  onAiAvatarProviderChange?: (provider: AvatarProviderOption) => void;
  aiAvatarGender?: AvatarGenderOption;
  onAiAvatarGenderChange?: (gender: AvatarGenderOption) => void;
  isGeneratingAvatar?: boolean;
  onGenerateAiAvatarNow?: () => void;
  generatedAvatars?: GeneratedAvatarItem[];
  onToggleTheme: () => void;
  onTemplateChange: (template: IdCardTemplate) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onPhotoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPhotoSelect: (url: string) => void;
  onGenerateSample: () => void;
  onAutoGenerate?: () => void;
  showToast: (message: string, type: ToastType) => void;
  setActiveTab: (tab: 'edit' | 'preview') => void;
  activeTab: 'edit' | 'preview';
  history?: GenerationHistoryItem[];
  onRestoreHistory?: (item: GenerationHistoryItem) => void;
}

const MALE_HEADSHOTS = [
  "/assets/avatars/t3_headshot.jpg",
  "/assets/avatars/male_1.webp",
  "/assets/avatars/male_2.webp",
  "/assets/avatars/male_3.webp",
  "/assets/avatars/male_4.webp",
  "/assets/avatars/male_5.webp",
  "/assets/avatars/male_6.webp",
  "/assets/avatars/male_7.webp",
  "/assets/avatars/male_8.webp",
  "/assets/avatars/male_9.webp",
  "/assets/avatars/male_10.webp",
  "/assets/avatars/male_11.webp",
  "/assets/avatars/male_12.webp",
  "/assets/avatars/male_13.webp",
  "/assets/avatars/male_14.webp",
  "/assets/avatars/male_15.webp",
  "/assets/avatars/male_16.webp",
  "/assets/avatars/male_17.webp",
  "/assets/avatars/male_18.webp",
  "/assets/avatars/male_19.webp",
  "/assets/avatars/male_20.webp",
  "/assets/avatars/male_21.webp",
  "/assets/avatars/male_22.webp",
  "/assets/avatars/male_23.webp",
  "/assets/avatars/male_24.webp",
  "/assets/avatars/male_25.webp",
  "/assets/avatars/male_26.webp",
  "/assets/avatars/male_27.webp",
  "/assets/avatars/male_28.webp",
  "/assets/avatars/male_29.webp",
  "/assets/avatars/male_30.webp",
  "/assets/avatars/male_31.webp",
  "/assets/avatars/male_32.webp",
  "/assets/avatars/male_33.webp",
  "/assets/avatars/male_34.webp",
  "/assets/avatars/male_35.webp",
  "/assets/avatars/male_36.webp",
  "/assets/avatars/male_37.webp",
  "/assets/avatars/male_38.webp",
  "/assets/avatars/male_39.webp",
  "/assets/avatars/male_40.webp",
  "/assets/avatars/male_41.webp",
  "/assets/avatars/male_42.webp",
  "/assets/avatars/male_43.webp",
  "/assets/avatars/male_44.webp",
  "/assets/avatars/male_45.webp",
  "/assets/avatars/male_46.webp",
  "/assets/avatars/male_47.webp",
  "/assets/avatars/male_48.webp",
  "/assets/avatars/male_49.webp",
  "/assets/avatars/male_50.webp",
  "/assets/avatars/male_51.webp",
  "/assets/avatars/male_52.webp",
  "/assets/avatars/male_53.webp",
  "/assets/avatars/male_54.webp",
  "/assets/avatars/male_55.webp",
  "/assets/avatars/male_56.webp",
  "/assets/avatars/male_57.webp",
  "/assets/avatars/male_58.webp",
  "/assets/avatars/male_59.webp"
];

const FEMALE_HEADSHOTS = [
  "/assets/avatars/female_1.webp",
  "/assets/avatars/female_2.webp",
  "/assets/avatars/female_3.webp",
  "/assets/avatars/female_4.webp",
  "/assets/avatars/female_5.webp",
  "/assets/avatars/female_6.webp",
  "/assets/avatars/female_7.webp",
  "/assets/avatars/female_8.webp",
  "/assets/avatars/female_9.webp",
  "/assets/avatars/female_10.webp",
  "/assets/avatars/female_11.webp",
  "/assets/avatars/female_12.webp",
  "/assets/avatars/female_13.webp",
  "/assets/avatars/female_14.webp",
  "/assets/avatars/female_15.webp",
  "/assets/avatars/female_16.webp",
  "/assets/avatars/female_17.webp",
  "/assets/avatars/female_18.webp",
  "/assets/avatars/female_19.webp",
  "/assets/avatars/female_20.webp",
  "/assets/avatars/female_21.webp",
  "/assets/avatars/female_22.webp",
  "/assets/avatars/female_23.webp",
  "/assets/avatars/female_24.webp",
  "/assets/avatars/female_25.webp",
  "/assets/avatars/female_26.webp",
  "/assets/avatars/female_27.webp",
  "/assets/avatars/female_28.webp",
  "/assets/avatars/female_29.webp",
  "/assets/avatars/female_30.webp",
  "/assets/avatars/female_31.webp",
  "/assets/avatars/female_32.webp",
  "/assets/avatars/female_33.webp",
  "/assets/avatars/female_34.webp",
  "/assets/avatars/female_35.webp",
  "/assets/avatars/female_36.webp",
  "/assets/avatars/female_37.webp",
  "/assets/avatars/female_38.webp",
  "/assets/avatars/female_39.webp",
  "/assets/avatars/female_40.webp",
  "/assets/avatars/female_41.webp",
  "/assets/avatars/female_42.webp",
  "/assets/avatars/female_43.webp",
  "/assets/avatars/female_44.webp",
  "/assets/avatars/female_45.webp",
  "/assets/avatars/female_46.webp",
  "/assets/avatars/female_47.webp",
  "/assets/avatars/female_48.webp",
  "/assets/avatars/female_49.webp",
  "/assets/avatars/female_50.webp",
  "/assets/avatars/female_51.webp",
  "/assets/avatars/female_52.webp",
  "/assets/avatars/female_53.webp",
  "/assets/avatars/female_54.webp",
  "/assets/avatars/female_55.webp",
  "/assets/avatars/female_56.webp",
  "/assets/avatars/female_57.webp",
  "/assets/avatars/female_58.webp",
  "/assets/avatars/female_59.webp",
  "/assets/avatars/female_60.webp",
  "/assets/avatars/female_61.webp",
  "/assets/avatars/female_62.webp",
  "/assets/avatars/female_63.webp",
  "/assets/avatars/female_64.webp",
  "/assets/avatars/female_65.webp",
  "/assets/avatars/female_66.webp",
  "/assets/avatars/female_67.webp",
  "/assets/avatars/female_68.webp",
  "/assets/avatars/female_69.webp",
  "/assets/avatars/female_70.webp",
  "/assets/avatars/female_71.webp",
  "/assets/avatars/female_72.webp",
  "/assets/avatars/female_73.webp",
  "/assets/avatars/female_74.webp",
  "/assets/avatars/female_75.webp",
  "/assets/avatars/female_76.webp",
  "/assets/avatars/female_77.webp",
  "/assets/avatars/female_78.webp",
  "/assets/avatars/female_79.webp",
  "/assets/avatars/female_80.webp",
  "/assets/avatars/female_81.webp",
  "/assets/avatars/female_82.webp",
  "/assets/avatars/female_83.webp",
  "/assets/avatars/female_84.webp",
  "/assets/avatars/female_85.webp",
  "/assets/avatars/female_86.webp",
  "/assets/avatars/female_87.webp",
  "/assets/avatars/female_88.webp",
  "/assets/avatars/female_89.webp",
  "/assets/avatars/female_90.webp",
  "/assets/avatars/female_91.webp",
  "/assets/avatars/female_92.webp",
  "/assets/avatars/female_93.webp",
  "/assets/avatars/female_94.webp",
  "/assets/avatars/female_95.webp",
  "/assets/avatars/female_96.webp",
  "/assets/avatars/female_97.webp",
  "/assets/avatars/female_98.webp",
  "/assets/avatars/female_99.webp",
  "/assets/avatars/female_100.webp",
  "/assets/avatars/female_101.webp",
  "/assets/avatars/female_102.webp",
  "/assets/avatars/female_103.webp",
  "/assets/avatars/female_104.webp",
  "/assets/avatars/female_105.webp",
  "/assets/avatars/female_106.webp",
  "/assets/avatars/female_107.webp",
  "/assets/avatars/female_108.webp",
  "/assets/avatars/female_109.webp"
];

const SCHOOL_DATA = {
    'United Kingdom': [
        'Durham University',
        'Leith School of Art',
        'Arden University',
        'Rydon Community College',
        'SSG College',
        'MDA College',
        'ROC College',
        'Tend Training Ltd',
        'Tenax Schools Trust',
        'Tennis Avenue School',
        'Instep UK',
        'CFA Institute',
        'InspireU',
        'Star Institute',
        'SANS Institute UK',
        'The SMAE Institute',
        'Caramel Rock',
        'Rochdale Training',
        'Rock Hall School',
        'Roch C.P. School',
        'Mayfield College, Paignton',
        'Red Moor School',
        'Roehampton Hospital School',
        'FE Business Limited',
        'Kent Business College',
        'Reed Business School',
        'Glas Business Solutions',
        'CIPS Business Training',
        'Online Business School',
        'Liverpool Business College'
    ],
    'Kenya': [
        'Kenya Medical Training College (Kakamega)',
        'Alliance High School',
        'Maseno University',
        'Masinde Muliro University',
        'Masinde Muliro University of Science and Technology'
    ],
    'Germany': [
        'Salem Community School',
        'Shepherd School',
        'International University',
        'Fichteschule',
        'JurGrad gGmbH',
        'oeoemrang-Skuul',
        'Fritz-Henßler-Berufskolleg*',
        'Luise-Henriette-Gymnasium*',
        'Städtisches Gymnasium Hennef*',
        'MeisterCampus',
        'Meine Fernakademie',
        'Jade College',
        'Hansa College',
        'Driland College',
        'Cusanos College',
        'Explorer Community',
        'NBS School Community',
        'Mali Community School',
        'Community College Haar'
    ],
    'Australia': [
        'Cranbourne East Secondary College',
        'University of Tasmania',
        'Curtin University',
        'Bond University',
        'University of Canberra',
        'University of murdoch',
        'University of Wollongong',
        'Mini Bambini Early Learning Centre',
        'Cornerstone Community'
    ],
    'USA': [
        'Coe College',
        'Eastbridge University',
        'Houston Christian University',
        'Newport State University',
        'William Penn High School',
        'Stanford University',
        'Harvard University',
        'Brigham Young University',
        'Utah State University',
        'Hobart and William Smith Colleges',
        'Elizabeth Seton High School',
        'Air University',
        'Air University (US)',
        'The University of Texas at Austin',
        'Northwood Academy',
        'Hudson County Community College',
        'Mercer County Community College',
        'Lee University',
        'Ross University',
        'ADEN University',
        'Duke University',
        'University City',
        'University of Houston',
        'University of Guam',
        'Northfield University',
        'Cole Co. R-I Middle',
        'Commack Middle School',
        'Cohagen School',
        'Coalfield School',
        'Mona School',
        'Deary School',
        'Park University',
        'Med College',
        'PEA College',
        'Erie Community College',
        'Pitt Community College',
        'Yuba Community College',
        'Polk Community College',
        'Pima Community College',
        'Community Day (Sanger)',
        'Community Day (South San Francisco)',
        'Community Day (Benicia)',
        'Community Day (Sunnyvale)',
        'Community High',
        'Eureka Community',
        'Community School',
        'Community Academy',
        "Marin's Community",
        "St. Philip's College - Alamo Colleges",
        'CAMS (Carson)',
        'CAMS (Canandaigua)',
        'CAMHS',
        'Camp Avery Park Camp',
        'Campbell H S',
        'Camel',
        'Tannersville Campus-Main Campus',
        'CAM the Ram',
        'MANC',
        'Manhattan Institute of Management',
        'Carbondale Comm H S',
        'County Community',
        'Salinas Community',
        'Commodores',
        'Global Community Hs',
        'Commandos',
        'Commodore',
        'Gateway Community Day',
        'Mission Community Day',
        'Hamilton Community Day'
    ],
    'Canada': [
        'Westdale Secondary School',
        'Brandon University',
        'York University',
        'Assumption University',
        'McMaster University',
        'Huntington University',
        'DelMar College',
        'Cargair, St-Hubert',
        'Kikino School',
        'Cegep Limoilou',
        'Dental Dynamic Institute',
        'Kikkawa College',
        'Kootenay Columbia College',
        'Cegep Gerald-Godin',
        'École Mathieu-Martin',
        'Ottawa School of Art',
        'Victoria School of the Arts',
        'Etobicoke School of the Arts',
        'Ace Community College',
        'York Community College',
        'Delta Community College',
        'Vancouver Community College',
        'Northwest Community College'
    ],
    'India': [
        'Sainik School',
        'Degloor College Degloor',
        'FEEDS College',
        'Tihu College',
        'Tikrikilla College',
        'DIET Dibrugarh',
        'Dibru College',
        'Beant College of Engineering & Technology',
        'SRM TRP Engineering College',
        'St. Stephen\'s College',
        'Stella Maris College',
        'Stella Mary\'s College of Engineering',
        'Amrita Vishwa Vidyapeetham',
        'Atal Bihari Vajpayee Vishwavidyalaya'
    ],
    'France': [
        'Lycée Delamare-Deboutteville',
        'Terre & Feu',
        'Hiloza',
        'Ecole Kienz',
        'MFR Vernines',
        'Next Advance',
        'School of Arts and Technology',
        'School of Art of Lorraine',
        'College Le college autrement',
        'SAAN College',
        'Wani College',
        'Plum College',
        'Yate College',
        'Titan College',
        'Bebel College',
        'Collège Titan',
        'Paris School of Business',
        'EKLYA School of Business',
        'National School of Business',
        'IGENSIA School of Business',
        'Rennes School of Business',
        'School of La Monne',
        'School Of La Fraternité',
        'University of Law',
        'Lycée UFA',
        'Lycée du Barp',
        'Lycée Sévigné (Compiègne)',
        'Lycée Marianne',
        'Lycée Sévigné (Saint-Étienne)',
        'Lycée Thionville',
        'Lycée Freyssinet',
        'Lycée Lamartine',
        'Lycee Sasserno',
        'Institute F2i',
        'Institut nemo',
        'Kiwi institute',
        'Institut Monge',
        'filea institut',
        'Institute of IADE',
        'Cannes Université',
        'HESAM University',
        'Data University',
        'École 89',
        'École Axe Sud',
        'École Hourdé',
        'École Jaelys',
        'Ecole CATC',
        'Ecole GARTI',
        'Ecole elementaire privee Ecole du Luat',
        'Ecole Monteleger',
        'Vsm Cfa',
        'CFAAH',
        'Cfa Albi',
        'CFA SDMI',
        'Greta CFA',
        'CFA CEFPF',
        'CFA Afipe',
        'Cfa Alterline'
    ],
    'Italy': [
        'Università di Bologna',
        'Università di Roma La Sapienza',
        'Politecnico di Milano',
        'Università di Padova',
        'Università di Firenze',
        'Università di Napoli Federico II'
    ],
    'Ireland': [
        'University of Life',
        'University of Limerick',
        'University of Galway',
        'National University of Ireland',
        'Trinity University'
    ],
    'Austria': [
        'Deutsche Pop Wien',
        'Borg Murau',
        'BRG-Viktring',
        'University of Innsbruck',
        'University of Vienna',
        'University of Leoben',
        'University of Klagenfurt'
    ],
    'Malaysia': [
        'Mila University',
        'University Of Wales',
        'University of Malaya',
        'Tanta university',
        'Alexandria University',
        'Sunway University'
    ],
    'Bangladesh': [
        'BRAC University'
    ],
    'Taiwan': [
        'University and cultural institutions',
        'University of Kang Ning',
        'University of Taipei',
        'University of the People',
        'Asia University Taiwan',
        'Asia University (Taiwan) - FPT University (Vietnam)',
        'Asia University Alliance With FTP',
        'Toko University',
        'CTBC University of Technology'
    ],
    'Spain': [
        'Instituto HM',
        'Instituto Biophysics Institute',
        'Instituto Cefa',
        'Instituto Cots',
        'Instituto de PeraladaPERALADA Institute',
        'Instituto RTVE.',
        'Instituto IESO',
        'Instituto Tiana',
        'Instituto barrutialde',
        'Instituto Zabalburu',
        'BRITO Instituto',
        'Instituto INTER',
        'Vic Institute',
        'UNIE Universidad',
        'Universidad de León',
        'Universidade Vigo',
        'Universidad de Jaén',
        'Universidad Nebrija',
        'Universidad Europea',
        'Universidad de Cadiz',
        'Universidad Popular',
        'Centro Fpe Centro Cívico',
        'Centro',
        'Centro Fpe Centro De Formación',
        'Centro Fpe Centro De Comercio',
        'Centro Fpe Centro Unico',
        'Centro Fpo Centro De Empresas',
        'Centro Fpe Centro De Empresas',
        'Centro Fpe Centro Ime Sevilla',
        'Centro de FP',
        'Centro Ceas',
        'Centro Fpo',
        'Centro De Dia (Cehegín)',
        'Centro De Dia (Alicante)',
        'Centro De Día',
        'CentrosD2',
        'Centro Fpe Centro De Belleza Carmen',
        'Centro Fpe Centro De Formación Aguadulce',
        'Centro Fpe Arenal Centro De Foramción',
        'Centro Fpe Centro De Formación Móstoles',
        'Centro Fpe Centro Cívico Los Silos',
        'Colegio CEI',
        'Colegio Exa',
        'Colegio SIL',
        'Colegio Jara',
        'Colegio JABY'
    ]
};

const EditorPanel: React.FC<EditorPanelProps> = ({ 
  studentInfo, 
  template, 
  theme,
  t1Variant = 'white',
  onT1VariantChange,
  avatarSide = 'right',
  onToggleAvatarSide,
  isNameLocked = true,
  onToggleNameLock,
  isDateLocked = true,
  onToggleDateLock,
  isAiAvatarEnabled = false,
  onToggleAiAvatar,
  aiAvatarBg = 'white',
  onAiAvatarBgChange,
  aiAvatarProvider = 'default',
  onAiAvatarProviderChange,
  aiAvatarGender = 'random',
  onAiAvatarGenderChange,
  isGeneratingAvatar = false,
  onGenerateAiAvatarNow,
  generatedAvatars = [],
  onToggleTheme,
  onTemplateChange, 
  onInputChange, 
  onPhotoChange, 
  onPhotoSelect,
  onGenerateSample,
  onAutoGenerate,
  showToast,
  setActiveTab,
  activeTab,
  history,
  onRestoreHistory
}) => {
  const [selectedCountry, setSelectedCountry] = useState<'United Kingdom' | 'Kenya' | 'Germany' | 'Australia' | 'USA' | 'Canada' | 'India' | 'France' | 'Italy' | 'Ireland' | 'Austria' | 'Malaysia' | 'Taiwan' | 'Spain'>('United Kingdom');
  const panelRef = React.useRef<HTMLDivElement>(null);

  const [savedMaleAvatars, setSavedMaleAvatars] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('id_gen_saved_male_avatars');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return [];
  });

  const [savedFemaleAvatars, setSavedFemaleAvatars] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('id_gen_saved_female_avatars');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return [];
  });

  const [addedGeneratedIds, setAddedGeneratedIds] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    fetch('/api/avatars/collection', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success) {
          if (Array.isArray(data.male) && data.male.length > 0) {
            setSavedMaleAvatars((prev) => {
              const merged = Array.from(new Set([...data.male, ...prev]));
              try {
                localStorage.setItem('id_gen_saved_male_avatars', JSON.stringify(merged));
              } catch {
                // ignore quota error
              }
              return merged;
            });
          }
          if (Array.isArray(data.female) && data.female.length > 0) {
            setSavedFemaleAvatars((prev) => {
              const merged = Array.from(new Set([...data.female, ...prev]));
              try {
                localStorage.setItem('id_gen_saved_female_avatars', JSON.stringify(merged));
              } catch {
                // ignore quota error
              }
              return merged;
            });
          }
        }
      })
      .catch(() => {
        // ignore network error
      });
  }, []);

  const handleAddGeneratedToCollection = async (
    item: GeneratedAvatarItem,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    const targetGender: 'male' | 'female' = item.gender === 'female' ? 'female' : 'male';

    if (
      addedGeneratedIds[item.id] ||
      savedMaleAvatars.includes(item.url) ||
      savedFemaleAvatars.includes(item.url)
    ) {
      showToast(
        `Already in your permanent ${targetGender === 'female' ? 'Female' : 'Male'} Selectable Avatars!`,
        'info'
      );
      return;
    }

    // 1. Optimistically add to permanent collection for its gender immediately
    setAddedGeneratedIds((prev) => ({ ...prev, [item.id]: true }));
    if (targetGender === 'male') {
      setSavedMaleAvatars((prev) => {
        const next = [item.url, ...prev.filter((u) => u !== item.url)];
        try {
          localStorage.setItem('id_gen_saved_male_avatars', JSON.stringify(next));
        } catch {
          // ignore storage quota
        }
        return next;
      });
    } else {
      setSavedFemaleAvatars((prev) => {
        const next = [item.url, ...prev.filter((u) => u !== item.url)];
        try {
          localStorage.setItem('id_gen_saved_female_avatars', JSON.stringify(next));
        } catch {
          // ignore storage quota
        }
        return next;
      });
    }

    showToast(
      `Added to permanent ${targetGender === 'female' ? 'Female' : 'Male'} Selectable Avatars!`,
      'success'
    );

    // 2. Persist file on server in /public/assets/avatars and swap in permanent static path
    try {
      const res = await fetch('/api/avatars/collection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: item.url, gender: targetGender }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.url) {
        const permanentUrl: string = data.url;
        if (targetGender === 'male') {
          setSavedMaleAvatars((prev) => {
            const replaced = prev.map((u) => (u === item.url ? permanentUrl : u));
            const unique = Array.from(new Set([permanentUrl, ...replaced]));
            try {
              localStorage.setItem('id_gen_saved_male_avatars', JSON.stringify(unique));
            } catch {
              // ignore quota
            }
            return unique;
          });
        } else {
          setSavedFemaleAvatars((prev) => {
            const replaced = prev.map((u) => (u === item.url ? permanentUrl : u));
            const unique = Array.from(new Set([permanentUrl, ...replaced]));
            try {
              localStorage.setItem('id_gen_saved_female_avatars', JSON.stringify(unique));
            } catch {
              // ignore quota
            }
            return unique;
          });
        }
        if (studentInfo.photo === item.url) {
          onPhotoSelect(permanentUrl);
        }
      }
    } catch {
      // Already saved in localStorage state
    }
  };

  const allMaleHeadshots = [...savedMaleAvatars, ...MALE_HEADSHOTS];
  const allFemaleHeadshots = [...savedFemaleAvatars, ...FEMALE_HEADSHOTS];

  React.useEffect(() => {
    if (activeTab === 'edit' && panelRef.current) {
      panelRef.current.scrollTo({ top: 0 });
    }
  }, [activeTab]);

  const handleCountrySwitch = (country: 'United Kingdom' | 'Kenya' | 'Germany' | 'Australia' | 'USA' | 'Canada' | 'India' | 'France' | 'Italy' | 'Ireland' | 'Austria' | 'Malaysia' | 'Taiwan' | 'Spain') => {
    setSelectedCountry(country);
    const firstSchool = SCHOOL_DATA[country][0].replace(/\*$/, '');
    const event = {
        target: {
            name: 'universityName',
            value: firstSchool
        }
    } as React.ChangeEvent<HTMLSelectElement>;
    onInputChange(event);
  };

  const handleCopyName = () => {
    if (studentInfo.studentName) {
      navigator.clipboard.writeText(studentInfo.studentName)
        .then(() => showToast("Name copied to clipboard!", "success"))
        .catch(() => showToast("Failed to copy name.", "error"));
    }
  };

  const handleCopySchool = () => {
    const cleanSchoolName = formatCardSchoolTitle(studentInfo.universityName);
    if (cleanSchoolName) {
      navigator.clipboard.writeText(cleanSchoolName)
        .then(() => showToast("School name copied to clipboard!", "success"))
        .catch(() => showToast("Failed to copy school name.", "error"));
    }
  };

  const handleAutoGenerate = () => {
    if (onAutoGenerate) {
      onAutoGenerate();
    }
  };

  const handleRandomize = () => {
    onGenerateSample();
  };

  const isDark = theme === 'dark';

  return (
    <div ref={panelRef} className={`w-full p-6 md:p-8 space-y-4 border-r overflow-y-auto transition-colors duration-300 ${isDark ? 'border-zinc-800 text-zinc-100' : 'border-gray-200 text-gray-800'} lg:max-h-[90vh] pb-24 lg:pb-8`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>ID Card Editor</h2>
        <button 
          onClick={onToggleTheme}
          className={`p-2 rounded-full transition-colors ${isDark ? 'bg-zinc-800 text-yellow-400 hover:bg-zinc-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          title="Toggle Light/Dark Mode"
        >
          {isDark ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fillRule="evenodd" clipRule="evenodd"></path></svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg>
          )}
        </button>
      </div>

      <div className={`border-b pb-6 mb-4 ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}>
        <label className={`block text-sm font-bold mb-3 uppercase tracking-wide ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>Design Template</label>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-9 gap-1.5">
          <button 
            onClick={() => onTemplateChange('utas')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'utas' 
                ? 'border-[#B91C1C] bg-[#B91C1C]/15 text-[#B91C1C] dark:text-red-300 shadow-md font-black ring-2 ring-[#B91C1C]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            UTAS
          </button>
          <button 
            onClick={() => onTemplateChange('brunel')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'brunel' 
                ? 'border-[#0B1F3A] bg-[#0B1F3A]/15 text-[#0B1F3A] dark:text-blue-300 shadow-md font-black ring-2 ring-[#0B1F3A]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Brunel
          </button>
          <button 
            onClick={() => onTemplateChange('curtin')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'curtin' 
                ? 'border-[#CA9A1C] bg-[#CA9A1C]/15 text-[#8A6508] dark:text-amber-300 shadow-md font-black ring-2 ring-[#CA9A1C]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Curtin
          </button>
          <button 
            onClick={() => onTemplateChange('durham')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'durham' 
                ? 'border-[#68246D] bg-[#68246D]/15 text-[#68246D] dark:text-purple-300 shadow-md font-black ring-2 ring-[#68246D]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Durham
          </button>
          <button 
            onClick={() => onTemplateChange('seton')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'seton' 
                ? 'border-[#C53030] bg-[#C53030]/15 text-[#C53030] dark:text-rose-300 shadow-md font-black ring-2 ring-[#C53030]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Seton HS
          </button>
          <button 
            onClick={() => onTemplateChange('harvard')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'harvard' 
                ? 'border-[#9E1B32] bg-[#9E1B32]/15 text-[#9E1B32] dark:text-red-300 shadow-md font-black ring-2 ring-[#9E1B32]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Harvard
          </button>
          <button 
            onClick={() => onTemplateChange('byu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'byu' 
                ? 'border-[#181C24] bg-[#181C24]/20 text-[#181C24] dark:text-amber-200 shadow-md font-black ring-2 ring-[#B68D40]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            BYU
          </button>
          <button 
            onClick={() => onTemplateChange('usu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'usu' 
                ? 'border-[#0A1E46] bg-[#6EA1D4]/20 text-[#0A1E46] dark:text-sky-300 shadow-md font-black ring-2 ring-[#6EA1D4]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            USU Card
          </button>
          <button 
            onClick={() => onTemplateChange('hws')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'hws' 
                ? 'border-[#1E296B] bg-[#1E296B]/15 text-[#1E296B] dark:text-indigo-300 shadow-md font-black ring-2 ring-[#1E296B]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Hobart & WS
          </button>
          <button 
            onClick={() => onTemplateChange('hcu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'hcu' 
                ? 'border-[#102182] bg-[#102182]/20 text-[#102182] dark:text-blue-300 shadow-md font-black ring-2 ring-[#102182]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            HCU
          </button>
          <button 
            onClick={() => onTemplateChange('nsu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'nsu' 
                ? 'border-[#25134D] bg-[#25134D]/20 text-[#25134D] dark:text-purple-300 shadow-md font-black ring-2 ring-[#25134D]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Newport St
          </button>
          <button 
            onClick={() => onTemplateChange('glasgow')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'glasgow' 
                ? 'border-[#163268] bg-[#163268]/20 text-[#163268] dark:text-sky-300 shadow-md font-black ring-2 ring-[#163268]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Glasgow
          </button>
          <button 
            onClick={() => onTemplateChange('williampenn')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'williampenn' 
                ? 'border-[#D1322A] bg-[#D1322A]/20 text-[#D1322A] dark:text-red-300 shadow-md font-black ring-2 ring-[#D1322A]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Wm Penn HS
          </button>
          <button 
            onClick={() => onTemplateChange('stanford')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'stanford' 
                ? 'border-[#8C1515] bg-[#8C1515]/20 text-[#8C1515] dark:text-rose-300 shadow-md font-black ring-2 ring-[#8C1515]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Stanford
          </button>
          <button 
            onClick={() => onTemplateChange('g1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'g1' 
                ? 'border-[#D9B04C] bg-[#061E3E]/15 text-[#061E3E] dark:text-amber-300 shadow-md font-black ring-2 ring-[#D9B04C]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            G1
          </button>
          <button 
            onClick={() => onTemplateChange('g2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'g2' 
                ? 'border-[#0E3A2A] bg-[#0E3A2A]/15 text-[#0E3A2A] dark:text-emerald-300 shadow-md font-black ring-2 ring-[#0E3A2A]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            G2
          </button>
          <button 
            onClick={() => onTemplateChange('g3')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'g3' 
                ? 'border-[#00D4FF] bg-[#03122B]/15 text-[#0284C7] dark:text-cyan-300 shadow-md font-black ring-2 ring-[#00D4FF]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            G3
          </button>
          <button 
            onClick={() => onTemplateChange('g4')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'g4' 
                ? 'border-[#F97316] bg-[#041A33]/15 text-[#0F766E] dark:text-teal-300 shadow-md font-black ring-2 ring-[#F97316]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            G4
          </button>
          <button 
            onClick={() => onTemplateChange('m1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm1' 
                ? 'border-[#A6192E] bg-[#A6192E]/15 text-[#A6192E] dark:text-rose-300 shadow-md font-black ring-2 ring-[#A6192E]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M1
          </button>
          <button 
            onClick={() => onTemplateChange('m2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm2' 
                ? 'border-[#56B847] bg-[#78D460]/20 text-[#2E7D32] dark:text-lime-300 shadow-md font-black ring-2 ring-[#78D460]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M2
          </button>
          <button 
            onClick={() => onTemplateChange('m3')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm3' 
                ? 'border-[#B91C1C] bg-[#1C2024]/15 text-[#1C2024] dark:text-amber-300 shadow-md font-black ring-2 ring-[#B91C1C]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M3
          </button>
          <button 
            onClick={() => onTemplateChange('m4')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm4' 
                ? 'border-[#0077B5] bg-[#0077B5]/15 text-[#215732] dark:text-sky-300 shadow-md font-black ring-2 ring-[#0077B5]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M4
          </button>
          <button 
            onClick={() => onTemplateChange('m5')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm5' 
                ? 'border-[#D9531E] bg-[#002D62]/15 text-[#002D62] dark:text-orange-300 shadow-md font-black ring-2 ring-[#EAA000]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M5
          </button>
          <button 
            onClick={() => onTemplateChange('m6')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm6' 
                ? 'border-[#B45309] bg-[#B45309]/15 text-[#92400E] dark:text-amber-300 shadow-md font-black ring-2 ring-[#B45309]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M6
          </button>
          <button 
            onClick={() => onTemplateChange('m7')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'm7' 
                ? 'border-[#7E3538] bg-[#7E3538]/15 text-[#7E3538] dark:text-rose-300 shadow-md font-black ring-2 ring-[#7E3538]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            M7
          </button>
          <button 
            onClick={() => onTemplateChange('nthu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'nthu' 
                ? 'border-[#6A2B8F] bg-[#6A2B8F]/15 text-[#6A2B8F] dark:text-purple-300 shadow-md font-black ring-2 ring-[#6A2B8F]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            NTHU
          </button>
          <button 
            onClick={() => onTemplateChange('ntu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'ntu' 
                ? 'border-[#1D294D] bg-[#C22737]/15 text-[#1D294D] dark:text-rose-300 shadow-md font-black ring-2 ring-[#C22737]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            NTU
          </button>
          <button 
            onClick={() => onTemplateChange('nccu')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'nccu' 
                ? 'border-[#74B536] bg-[#74B536]/15 text-[#254B14] dark:text-lime-300 shadow-md font-black ring-2 ring-[#74B536]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            NCCU
          </button>
          <button 
            onClick={() => onTemplateChange('nus')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'nus' 
                ? 'border-[#C94A0F] bg-[#C94A0F]/15 text-[#C94A0F] dark:text-orange-300 shadow-md font-black ring-2 ring-[#C94A0F]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            NUS
          </button>
          <button 
            onClick={() => onTemplateChange('eastbridge')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'eastbridge' 
                ? 'border-[#242831] bg-[#242831]/20 text-[#1E2229] dark:text-slate-200 shadow-md font-black ring-2 ring-[#242831]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Eastbridge
          </button>
          <button 
            onClick={() => onTemplateChange('ind1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'ind1' 
                ? 'border-[#365B8C] bg-[#365B8C]/15 text-[#193B68] dark:text-sky-300 shadow-md font-black ring-2 ring-[#365B8C]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            IND1
          </button>
          <button 
            onClick={() => onTemplateChange('ind2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'ind2' 
                ? 'border-[#1F1C26] bg-[#1F1C26]/15 text-[#1F1C26] dark:text-zinc-200 shadow-md font-black ring-2 ring-[#1F1C26]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            IND2
          </button>
          <button 
            onClick={() => onTemplateChange('tem1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem1' 
                ? 'border-[#E44436] bg-[#E44436]/15 text-[#D93829] dark:text-red-300 shadow-md font-black ring-2 ring-[#E44436]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem1
          </button>
          <button 
            onClick={() => onTemplateChange('tem2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem2' 
                ? 'border-[#8C1D35] bg-[#8C1D35]/15 text-[#8C1D35] dark:text-rose-300 shadow-md font-black ring-2 ring-[#8C1D35]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem2
          </button>
          <button 
            onClick={() => onTemplateChange('tem3')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem3' 
                ? 'border-[#114232] bg-[#114232]/15 text-[#114232] dark:text-emerald-300 shadow-md font-black ring-2 ring-[#114232]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem3
          </button>
          <button 
            onClick={() => onTemplateChange('tem4')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem4' 
                ? 'border-[#243B4E] bg-[#243B4E]/15 text-[#1E3346] dark:text-slate-200 shadow-md font-black ring-2 ring-[#243B4E]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem4
          </button>
          <button 
            onClick={() => onTemplateChange('tem5')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem5' 
                ? 'border-[#4E2A84] bg-[#4E2A84]/15 text-[#4E2A84] dark:text-purple-300 shadow-md font-black ring-2 ring-[#4E2A84]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem5
          </button>
          <button 
            onClick={() => onTemplateChange('tem6')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem6' 
                ? 'border-[#7E9CC5] bg-[#8FAAD0]/20 text-[#16325B] dark:text-sky-300 shadow-md font-black ring-2 ring-[#8FAAD0]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem6
          </button>
          <button 
            onClick={() => onTemplateChange('tem7')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem7' 
                ? 'border-[#D81E3B] bg-[#162647]/10 text-[#162647] dark:text-rose-300 shadow-md font-black ring-2 ring-[#D81E3B]/35' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem7
          </button>
          <button 
            onClick={() => onTemplateChange('tem8')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'tem8' 
                ? 'border-[#C81E2B] bg-[#111827]/12 text-[#111827] dark:text-red-300 shadow-md font-black ring-2 ring-[#C81E2B]/40' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Tem8
          </button>
          <button 
            onClick={() => onTemplateChange('sainik')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'sainik' 
                ? 'border-[#1B345D] bg-[#1B345D]/15 text-[#1B345D] dark:text-blue-300 shadow-md font-black ring-2 ring-[#1B345D]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Sainik
          </button>
          <button 
            onClick={() => onTemplateChange('uoflife')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'uoflife' 
                ? 'border-[#8B1E2D] bg-[#8B1E2D]/15 text-[#8B1E2D] dark:text-rose-300 shadow-md font-black ring-2 ring-[#8B1E2D]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            U of Life
          </button>
          <button 
            onClick={() => onTemplateChange('international')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'international' 
                ? 'border-[#0284C7] bg-[#0284C7]/15 text-[#0284C7] dark:text-sky-300 shadow-md font-black ring-2 ring-[#0284C7]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Intl Univ
          </button>
          <button 
            onClick={() => onTemplateChange('t3')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 't3' 
                ? 'border-[#0284C7] bg-[#0284C7]/15 text-[#0284C7] dark:text-sky-300 shadow-md font-black ring-2 ring-[#0284C7]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            T3
          </button>
          <button 
            onClick={() => onTemplateChange('t2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 't2' 
                ? 'border-[#142144] bg-[#142144]/15 text-[#142144] dark:text-amber-300 shadow-md font-black ring-2 ring-[#142144]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            T2
          </button>
          <button 
            onClick={() => onTemplateChange('t1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 't1' 
                ? 'border-[#BF5700] bg-[#BF5700]/15 text-[#BF5700] dark:text-orange-400 shadow-md font-black ring-2 ring-[#BF5700]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            T1
          </button>
          <button 
            onClick={() => onTemplateChange('d2')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'd2' 
                ? 'border-[#24304A] bg-[#24304A]/15 text-[#24304A] dark:text-blue-300 shadow-md font-black ring-2 ring-[#24304A]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            D2
          </button>
          <button 
            onClick={() => onTemplateChange('d1')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'd1' 
                ? 'border-[#0B2545] bg-[#0B2545]/10 text-[#0B2545] shadow-md font-black ring-2 ring-[#0B2545]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            D1
          </button>
          <button 
            onClick={() => onTemplateChange('westdale')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'westdale' 
                ? 'border-[#7b0d1e] bg-[#7b0d1e]/15 text-[#7b0d1e] dark:text-red-400 shadow-md font-black ring-2 ring-[#7b0d1e]/30' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Westdale
          </button>
          <button 
            onClick={() => onTemplateChange('shepherd')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'shepherd' 
                ? 'border-[#2B5842] bg-[#F8F6ED] text-[#2B5842] shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Shepherd
          </button>
          <button 
            onClick={() => onTemplateChange('elegant')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'elegant' 
                ? 'border-purple-600 bg-purple-50 text-purple-700 shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Elegant
          </button>
          <button 
            onClick={() => onTemplateChange('modern')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'modern' 
                ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Modern
          </button>
          <button 
            onClick={() => onTemplateChange('official')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'official' 
                ? isDark ? 'border-zinc-400 bg-zinc-700 text-white' : 'border-gray-800 bg-gray-100 text-gray-900 shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Official
          </button>
          <button 
            onClick={() => onTemplateChange('classic')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'classic' 
                ? 'border-orange-600 bg-orange-50 text-orange-700 shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Classic
          </button>
          <button 
            onClick={() => onTemplateChange('northfield')}
            className={`py-2.5 px-1 rounded-lg border-2 text-[10px] md:text-xs font-bold transition-all ${
              template === 'northfield' 
                ? 'border-[#002B49] bg-[#E2EAF4] text-[#002B49] shadow-md' 
                : isDark ? 'border-zinc-800 text-zinc-500 hover:border-zinc-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            Northfield
          </button>
        </div>

        {/* Selectable Dark and White Design Options for T1 */}
        {template === 't1' && (
          <div className={`mt-3 p-3 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-200 ${
            isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-orange-50/70 border-orange-200'
          }`}>
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-[#BF5700] ring-2 ring-[#BF5700]/30 flex-shrink-0" />
              <div>
                <span className={`text-xs font-black uppercase tracking-wider block ${isDark ? 'text-zinc-200' : 'text-zinc-900'}`}>
                  T1 Design Theme
                </span>
                <span className={`text-[10.5px] block ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  Selectable White (Classic) or Dark design option
                </span>
              </div>
            </div>
            <div className={`flex rounded-lg p-1 border ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-orange-200/80 shadow-xs'}`}>
              <button
                type="button"
                onClick={() => onT1VariantChange && onT1VariantChange('white')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${
                  t1Variant === 'white'
                    ? 'bg-[#FAF8F5] text-neutral-900 border border-neutral-300 shadow-xs font-black ring-1 ring-orange-500/20'
                    : isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full border border-neutral-400 bg-white" />
                White Design
              </button>
              <button
                type="button"
                onClick={() => onT1VariantChange && onT1VariantChange('dark')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${
                  t1Variant === 'dark'
                    ? 'bg-[#0F172A] text-white border border-slate-700 shadow-xs font-black ring-1 ring-orange-500/30'
                    : isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] border border-slate-600" />
                Dark Design
              </button>
            </div>
          </div>
        )}

        {/* One-Click Switch Avatar Side Button */}
        {(template === 'ind1' || template === 'ind2' || template === 'tem1' || template === 'tem2' || template === 'tem3' || template === 'tem4' || template === 'tem5' || template === 'tem6' || template === 'tem7' || template === 'tem8' || template === 'shepherd' || template === 'utas' || template === 'eastbridge' || template === 'durham' || template === 'brunel' || template === 'hws' || template === 'hcu' || template === 'nsu' || template === 'glasgow' || template === 'williampenn' || template === 'stanford' || template === 'modern' || template === 'g1' || template === 'g2' || template === 'g3' || template === 'g4' || template === 'm1' || template === 'm2' || template === 'm3' || template === 'm4' || template === 'm5' || template === 'm6' || template === 'm7' || template === 'nthu' || template === 'ntu' || template === 'nccu' || template === 'nus') && (
          <div className={`mt-3 p-3 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-200 ${
            isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-indigo-50/70 border-indigo-200'
          }`}>
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isDark ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'bg-indigo-100 text-indigo-700'
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <span className={`text-xs font-black uppercase tracking-wider block ${isDark ? 'text-zinc-200' : 'text-zinc-900'}`}>
                  Avatar & Details Side Layout
                </span>
                <span className={`text-[10.5px] block ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  Currently: <strong>Avatar on {avatarSide === 'left' ? 'Left' : 'Right'}</strong> • Details on {avatarSide === 'left' ? 'Right' : 'Left'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleAvatarSide}
              className="px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm active:scale-95 transition-all cursor-pointer flex-shrink-0"
              title="One-click switch between Avatar on Right and Avatar on Left"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <span>
                {avatarSide === 'left' ? 'Switch Avatar to Right Side' : 'Switch Avatar to Left Side'}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className={`border-b pb-4 ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>Controls</label>

        {/* AI Avatar Image Generator Control Card (ON / OFF Toggle + Background + Generate Now) */}
        <div className={`mb-4 p-3.5 rounded-xl border transition-all duration-200 ${
          isAiAvatarEnabled
            ? isDark
              ? 'bg-purple-950/30 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.12)]'
              : 'bg-purple-50/80 border-purple-300 shadow-xs'
            : isDark
              ? 'bg-zinc-900/70 border-zinc-800'
              : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start sm:items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                isAiAvatarEnabled
                  ? 'bg-purple-600 text-white shadow-sm'
                  : isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-gray-200 text-gray-600'
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    AI Avatar Face Generator
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    isAiAvatarEnabled
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : isDark ? 'bg-zinc-800 text-zinc-400 border border-zinc-700' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {isAiAvatarEnabled ? 'ON • Auto-Generate on Randomize' : 'OFF • Using Selectable Avatars'}
                  </span>
                </div>
                <p className={`text-[11px] mt-0.5 leading-snug ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
                  {isAiAvatarEnabled
                    ? 'Generates a brand-new face, race & outfit matching randomized student data and selects it automatically.'
                    : 'Turn ON to generate a unique AI face on every randomize, or keep OFF to use the standard selectable avatars below.'}
                </p>
              </div>
            </div>

            {/* Master ON / OFF Switch */}
            <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={isAiAvatarEnabled}
                onClick={onToggleAiAvatar}
                className={`relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isAiAvatarEnabled ? 'bg-purple-600' : isDark ? 'bg-zinc-700' : 'bg-gray-300'
                }`}
                title={isAiAvatarEnabled ? 'Turn OFF AI Avatar Generator' : 'Turn ON AI Avatar Generator'}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    isAiAvatarEnabled ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
              <span
                onClick={onToggleAiAvatar}
                className={`text-xs font-black uppercase cursor-pointer select-none min-w-[28px] ${
                  isAiAvatarEnabled
                    ? isDark ? 'text-purple-300' : 'text-purple-700'
                    : isDark ? 'text-zinc-500' : 'text-gray-500'
                }`}
              >
                {isAiAvatarEnabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>

          {/* Provider Selector Dropdown & Toggle: Default Generator / Flux 2 Dev (Pollinations Free) / Recraft V4.1 Flash (OpenRouter Free) */}
          <div className={`mt-3 pt-2.5 border-t flex flex-col gap-2.5 ${
            isDark ? 'border-zinc-800/80' : 'border-gray-200/80'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap flex-1 min-w-[240px]">
                <label
                  htmlFor="aiAvatarProviderSelect"
                  className={`text-[10.5px] font-bold uppercase tracking-wider ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}
                >
                  Provider:
                </label>
                <select
                  id="aiAvatarProviderSelect"
                  value={
                    Date.now() >= RECRAFT_FREE_CUTOFF.getTime() && aiAvatarProvider === 'openrouter'
                      ? 'pollinations'
                      : aiAvatarProvider
                  }
                  onChange={(e) =>
                    onAiAvatarProviderChange &&
                    onAiAvatarProviderChange(e.target.value as AvatarProviderOption)
                  }
                  className={`px-2.5 py-1.5 rounded-md text-xs font-bold border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    isDark
                      ? 'bg-zinc-800 text-white border-zinc-700'
                      : 'bg-white text-gray-900 border-gray-300'
                  }`}
                >
                  <option value="default">Default Generator</option>
                  <option value="pollinations">Flux 2 Dev (Pollinations Free)</option>
                  <option value="cloudflare">Cloudflare Workers AI (FLUX.1 Schnell)</option>
                  {Date.now() < new Date("2026-11-27T00:00:00Z").getTime() && (
                    <option value="openrouter">Recraft V4.1 Flash (OpenRouter Free)</option>
                  )}
                </select>
              </div>

              {/* Gender Selector: Random / Male / Female */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`text-[10.5px] font-bold uppercase tracking-wider mr-1 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
                  Gender:
                </span>
                {(['random', 'male', 'female'] as AvatarGenderOption[]).map((gOpt) => (
                  <button
                    key={gOpt}
                    type="button"
                    onClick={() => onAiAvatarGenderChange && onAiAvatarGenderChange(gOpt)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold capitalize border transition-all ${
                      aiAvatarGender === gOpt
                        ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                        : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                    }`}
                  >
                    {gOpt === 'random' ? 'Random' : gOpt === 'male' ? 'Male' : 'Female'}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Provider Pill Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => onAiAvatarProviderChange && onAiAvatarProviderChange('default')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarProvider === 'default'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                Default Generator
              </button>
              <button
                type="button"
                onClick={() => onAiAvatarProviderChange && onAiAvatarProviderChange('pollinations')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarProvider === 'pollinations'
                    ? 'bg-indigo-600 text-white border-indigo-400 ring-1 ring-indigo-400/40 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Flux 2 Dev (Pollinations Free)
              </button>
              <button
                type="button"
                onClick={() => onAiAvatarProviderChange && onAiAvatarProviderChange('cloudflare')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarProvider === 'cloudflare'
                    ? 'bg-orange-600 text-white border-orange-400 ring-1 ring-orange-400/40 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-orange-300" />
                Cloudflare Workers AI (FLUX.1 Schnell)
              </button>
              {Date.now() < new Date("2026-11-27T00:00:00Z").getTime() && (
                <button
                  type="button"
                  onClick={() => onAiAvatarProviderChange && onAiAvatarProviderChange('openrouter')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                    aiAvatarProvider === 'openrouter'
                      ? 'bg-teal-600 text-white border-teal-400 ring-1 ring-teal-400/40 shadow-xs'
                      : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-300" />
                  Recraft V4.1 Flash (OpenRouter Free)
                </button>
              )}
            </div>
          </div>

          {/* Background Selector (White / Blue / Mix) + Generate Now Action */}
          <div className={`mt-2.5 pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 ${
            isDark ? 'border-zinc-800/80' : 'border-gray-200/80'
          }`}>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-[10.5px] font-bold uppercase tracking-wider mr-1 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
                Background:
              </span>
              <button
                type="button"
                onClick={() => onAiAvatarBgChange && onAiAvatarBgChange('white')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarBg === 'white'
                    ? 'bg-white text-zinc-900 border-purple-500 ring-1 ring-purple-500/30 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white border border-gray-400" />
                White
              </button>
              <button
                type="button"
                onClick={() => onAiAvatarBgChange && onAiAvatarBgChange('blue')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarBg === 'blue'
                    ? 'bg-sky-100 text-sky-950 border-sky-500 ring-1 ring-sky-500/30 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] border border-sky-600" />
                Blue
              </button>
              <button
                type="button"
                onClick={() => onAiAvatarBgChange && onAiAvatarBgChange('random')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                  aiAvatarBg === 'random'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                    : isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200' : 'bg-white/60 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                White / Blue Mix
              </button>
            </div>

            <button
              type="button"
              disabled={isGeneratingAvatar}
              onClick={onGenerateAiAvatarNow}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                isGeneratingAvatar
                  ? 'bg-purple-600/50 text-white cursor-wait'
                  : aiAvatarProvider === 'cloudflare'
                  ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-sm active:scale-95'
                  : aiAvatarProvider === 'openrouter'
                  ? 'bg-teal-600 hover:bg-teal-500 text-white shadow-sm active:scale-95'
                  : aiAvatarProvider === 'pollinations'
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm active:scale-95'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-sm active:scale-95'
              }`}
              title={
                aiAvatarProvider === 'cloudflare'
                  ? 'Generate a unique university student passport photo with Cloudflare Workers AI (FLUX.1 Schnell) (Ctrl+A)'
                  : aiAvatarProvider === 'openrouter'
                  ? 'Generate a unique university student passport photo with Recraft V4.1 Flash (OpenRouter Free) (Ctrl+A)'
                  : aiAvatarProvider === 'pollinations'
                  ? 'Generate a unique university student passport photo with Flux 2 Dev (Pollinations Free) (Ctrl+A)'
                  : 'Generate a brand-new unique AI face for the current student right now (Ctrl+A)'
              }
            >
              {isGeneratingAvatar ? (
                <>
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>
                    {aiAvatarProvider === 'cloudflare'
                      ? 'Generating FLUX.1 Schnell...'
                      : aiAvatarProvider === 'openrouter'
                      ? 'Generating Recraft V4.1...'
                      : aiAvatarProvider === 'pollinations'
                      ? 'Generating Flux 2 Dev...'
                      : 'Generating Face...'}
                  </span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>
                    {aiAvatarProvider === 'cloudflare'
                      ? 'Generate with FLUX.1 Schnell'
                      : aiAvatarProvider === 'openrouter'
                      ? 'Generate with Recraft V4.1'
                      : aiAvatarProvider === 'pollinations'
                      ? 'Generate with Flux 2 Dev'
                      : 'Generate New Face Now'}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Generated AI Avatars Selectable Strip */}
          {generatedAvatars.length > 0 && (
            <div className={`mt-3 pt-2.5 border-t ${isDark ? 'border-zinc-800/80' : 'border-gray-200/80'}`}>
              <label className={`block text-[10px] font-bold mb-1.5 uppercase tracking-wider ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>
                Generated AI Avatars ({generatedAvatars.length}) — Click Avatar to Select • Click (+) to Add to Permanent Collection
              </label>
              <div className="flex gap-3 overflow-x-auto pt-1.5 pb-1.5 px-1 scrollbar-hide">
                {generatedAvatars.map((item) => {
                  const isSavedToCollection =
                    Boolean(addedGeneratedIds[item.id]) ||
                    savedMaleAvatars.includes(item.url) ||
                    savedFemaleAvatars.includes(item.url);

                  return (
                    <div key={item.id} className="relative flex-shrink-0 group">
                      <button
                        type="button"
                        onClick={() => onPhotoSelect(item.url)}
                        title={`${item.studentName} (${item.gender === 'female' ? 'Female' : 'Male'}, ${item.ethnicity}, ${item.bgType} BG)`}
                        className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all block ${
                          studentInfo.photo === item.url
                            ? 'border-purple-500 ring-2 ring-purple-400/50 scale-105'
                            : isDark ? 'border-zinc-700 hover:border-purple-400' : 'border-gray-300 hover:border-purple-500'
                        }`}
                      >
                        <img
                          src={item.url}
                          alt={item.studentName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span
                          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border border-black/30 ${
                            item.bgType === 'blue' ? 'bg-sky-400' : 'bg-white'
                          }`}
                        />
                      </button>

                      {/* Plus (+) Button to add directly to Male or Female Permanent Selectable Avatars */}
                      <button
                        type="button"
                        onClick={(e) => handleAddGeneratedToCollection(item, e)}
                        title={
                          isSavedToCollection
                            ? `Saved in Permanent ${item.gender === 'female' ? 'Female' : 'Male'} Avatars`
                            : `Add to Permanent ${item.gender === 'female' ? 'Female' : 'Male'} Avatars`
                        }
                        className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-md border transition-transform active:scale-90 cursor-pointer z-10 ${
                          isSavedToCollection
                            ? 'bg-emerald-600 border-emerald-300'
                            : 'bg-purple-600 hover:bg-purple-500 border-white hover:scale-110'
                        }`}
                      >
                        {isSavedToCollection ? (
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        
        <div className="mb-4">
            <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>
              Select Avatar (Male) {savedMaleAvatars.length > 0 ? `• +${savedMaleAvatars.length} Saved` : ''}
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-2">
                {allMaleHeadshots.map((url, index) => (
                    <button 
                        key={`male-${index}-${url.slice(-16)}`}
                        onClick={() => onPhotoSelect(url)}
                        className={`relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden border-2 transition-all ${studentInfo.photo === url ? 'border-purple-600 ring-2 ring-purple-100 scale-110' : isDark ? 'border-zinc-800 hover:border-zinc-600' : 'border-gray-200 hover:border-purple-400'}`}
                    >
                        <img 
                            src={url} 
                            alt={`Male Avatar ${index + 1}`} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                            onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/male_1.webp'; }}
                        />
                    </button>
                ))}
            </div>
            
            <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>
              Select Avatar (Female) {savedFemaleAvatars.length > 0 ? `• +${savedFemaleAvatars.length} Saved` : ''}
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {allFemaleHeadshots.map((url, index) => (
                    <button 
                        key={`female-${index}-${url.slice(-16)}`}
                        onClick={() => onPhotoSelect(url)}
                        className={`relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden border-2 transition-all ${studentInfo.photo === url ? 'border-purple-600 ring-2 ring-purple-100 scale-110' : isDark ? 'border-zinc-800 hover:border-zinc-600' : 'border-gray-200 hover:border-purple-400'}`}
                    >
                        <img 
                            src={url} 
                            alt={`Female Avatar ${index + 1}`} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                            onError={(e) => { (e.target as HTMLImageElement).src = '/assets/avatars/female_1.webp'; }}
                        />
                    </button>
                ))}
            </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2 w-full mb-2">
            <button onClick={handleAutoGenerate} disabled={isGeneratingAvatar} className="modern-button-blue">
                {isGeneratingAvatar ? 'Generating...' : 'Auto'}
            </button>
            <button onClick={handleRandomize} disabled={isGeneratingAvatar} className="modern-button-green" title="Randomize student data (Ctrl+R)">
                {isGeneratingAvatar ? 'Generating AI Face...' : 'Randomize Data'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <div>
              <label htmlFor="studentPhotoUpload" className="modern-button">Upload Photo</label>
              <input 
                type="file" 
                id="studentPhotoUpload" 
                accept="image/*" 
                className="hidden" 
                onChange={onPhotoChange} 
              />
            </div>
          </div>
        </div>
      </div>

      {history && history.length > 0 && onRestoreHistory && (
        <GenerationHistory
          history={history}
          currentStudentInfo={studentInfo}
          onRestore={onRestoreHistory}
          theme={theme}
          showToast={showToast}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
             <label className={`block text-sm font-bold mb-2 uppercase tracking-wide ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>Select Country</label>
             <div className="flex flex-wrap gap-2 mb-3">
                 <button 
                    onClick={() => handleCountrySwitch('United Kingdom')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'United Kingdom' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                 >
                     UK Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Kenya')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Kenya' ? 'bg-red-600 border-red-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-red-300'}`}
                 >
                     Kenya Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Germany')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Germany' ? 'bg-yellow-600 border-yellow-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-yellow-300'}`}
                 >
                     Germany Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Australia')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Australia' ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-emerald-300'}`}
                 >
                     Australia Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('USA')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'USA' ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-indigo-300'}`}
                 >
                     USA Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Canada')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Canada' ? 'bg-red-600 border-red-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-red-300'}`}
                 >
                     Canada Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('India')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'India' ? 'bg-orange-600 border-orange-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-orange-300'}`}
                 >
                     India Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('France')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'France' ? 'bg-blue-700 border-blue-700 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                 >
                     France Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Italy')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Italy' ? 'bg-green-700 border-green-700 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-green-300'}`}
                 >
                     Italy Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Ireland')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Ireland' ? 'bg-emerald-700 border-emerald-700 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-emerald-300'}`}
                 >
                     Ireland Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Austria')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Austria' ? 'bg-red-700 border-red-700 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-red-300'}`}
                 >
                     Austria Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Malaysia')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Malaysia' ? 'bg-teal-600 border-teal-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-teal-300'}`}
                 >
                     Malaysia Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Taiwan')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Taiwan' ? 'bg-cyan-600 border-cyan-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-cyan-300'}`}
                 >
                     Taiwan Schools
                 </button>
                 <button 
                    onClick={() => handleCountrySwitch('Spain')}
                    className={`flex-1 py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider transition-all border-2 ${selectedCountry === 'Spain' ? 'bg-amber-600 border-amber-600 text-white shadow-md' : isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600' : 'bg-white border-gray-200 text-gray-500 hover:border-amber-300'}`}
                 >
                     Spain Schools
                 </button>
             </div>

             <label htmlFor="universitySelect" className={`block text-sm font-medium mb-1 ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>Select School</label>
             <select 
                id="universitySelect"
                name="universityName"
                value={studentInfo.universityName}
                onChange={onInputChange}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300 ${isDark ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-white border-gray-300 text-black'} font-medium`}
             >
                {SCHOOL_DATA[selectedCountry].map((school) => (
                    <option key={school} value={school.replace(/\*$/, '')}>
                        {school}
                    </option>
                ))}
             </select>
        </div>
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-1">
                <label htmlFor="universityName" className={`block text-sm font-medium transition-colors duration-300 ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>University Name (Manual Edit):</label>
                <button 
                    onClick={handleCopySchool}
                    className={`text-[10px] font-bold flex items-center gap-1 transition-colors px-1 rounded ${isDark ? 'text-indigo-400 hover:text-indigo-300 hover:bg-zinc-800' : 'text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50'}`}
                >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    COPY
                </button>
            </div>
            <input
                type="text"
                id="universityName"
                name="universityName"
                value={studentInfo.universityName}
                onChange={onInputChange}
                className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300 ${isDark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' : 'bg-white border-gray-300 text-black'}`}
            />
        </div>
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-1">
                <label className={`block text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>Student Name:</label>
                <div className="flex items-center gap-1.5">
                    {onToggleNameLock && (
                      <button 
                          type="button"
                          onClick={onToggleNameLock}
                          className={`text-[10px] font-bold flex items-center gap-1 transition-all px-2 py-0.5 rounded border ${
                              isNameLocked 
                                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 font-black shadow-sm' 
                                  : isDark ? 'text-zinc-400 hover:text-zinc-200 border-zinc-700 hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 border-gray-300 hover:bg-gray-100'
                          }`}
                          title={isNameLocked ? "Student Name is LOCKED (Will not change when switching schools or randomizing)" : "Student Name is UNLOCKED (Click to lock name)"}
                      >
                          {isNameLocked ? (
                              <>
                                  <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                  <span>LOCKED NAME</span>
                              </>
                          ) : (
                              <>
                                  <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" /></svg>
                                  <span>LOCK NAME</span>
                              </>
                          )}
                      </button>
                    )}
                    {onToggleDateLock && (
                      <button 
                          type="button"
                          onClick={onToggleDateLock}
                          className={`text-[10px] font-bold flex items-center gap-1 transition-all px-2 py-0.5 rounded border ${
                              isDateLocked 
                                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 font-black shadow-sm' 
                                  : isDark ? 'text-zinc-400 hover:text-zinc-200 border-zinc-700 hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 border-gray-300 hover:bg-gray-100'
                          }`}
                          title={isDateLocked ? "Dates are LOCKED (Will not change when switching schools or randomizing)" : "Dates are UNLOCKED (Click to lock dates)"}
                      >
                          {isDateLocked ? (
                              <>
                                  <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                  <span>LOCKED DATE</span>
                              </>
                          ) : (
                              <>
                                  <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" /></svg>
                                  <span>LOCK DATE</span>
                              </>
                          )}
                      </button>
                    )}
                    <button 
                        onClick={handleCopyName}
                        className={`text-[10px] font-bold flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded ${isDark ? 'text-indigo-400 hover:text-indigo-300 hover:bg-zinc-800' : 'text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50'}`}
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                        COPY
                    </button>
                </div>
            </div>
            <input
                type="text"
                name="studentName"
                value={studentInfo.studentName}
                onChange={onInputChange}
                className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300 ${isDark ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-white border-gray-300 text-black'}`}
            />
        </div>
        <InputField 
          label="Date of Birth:" 
          name="dob" 
          value={studentInfo.dob} 
          onChange={onInputChange}
          isDark={isDark}
          placeholder="e.g. 12 May 2005"
        />
        <InputField 
          label="Student ID:" 
          name="studentId" 
          value={studentInfo.studentId} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <InputField 
          label="Phone:" 
          name="phone" 
          value={studentInfo.phone} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <InputField 
          label="Academic Year:" 
          name="academicYear" 
          value={studentInfo.academicYear} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <InputField 
          label="Course / Enrollment:" 
          name="course" 
          value={studentInfo.course} 
          onChange={onInputChange}
          isDark={isDark}
          placeholder="e.g. Bachelor of Computer Science"
        />
        <InputField 
          label="Current Status:" 
          name="status" 
          value={studentInfo.status} 
          onChange={onInputChange}
          isDark={isDark}
          placeholder="e.g. Currently Enrolled"
        />
        <InputField 
          label="Issue Date:" 
          name="issueDate" 
          value={studentInfo.issueDate} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="validUntil" className={`block text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>
              Valid Until Date:
            </label>
            <div className="flex items-center gap-1.5">
              {onToggleDateLock && (
                <button 
                    type="button"
                    onClick={onToggleDateLock}
                    className={`text-[10px] font-bold flex items-center gap-1 transition-all px-2 py-0.5 rounded border ${
                        isDateLocked 
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 font-black shadow-sm' 
                            : isDark ? 'text-zinc-400 hover:text-zinc-200 border-zinc-700 hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 border-gray-300 hover:bg-gray-100'
                    }`}
                    title={isDateLocked ? "Dates are LOCKED (Will not change when switching schools or randomizing)" : "Dates are UNLOCKED (Click to lock dates)"}
                >
                    {isDateLocked ? (
                        <>
                            <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                            <span>LOCKED</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" /></svg>
                            <span>LOCK DATE</span>
                        </>
                    )}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const newDate = getRandomValidUntilDate();
                  onInputChange({
                    target: { name: 'validUntil', value: newDate }
                  } as React.ChangeEvent<HTMLInputElement>);
                  showToast(`Valid Until date set to ${newDate}`, 'success');
                }}
                className={`text-[10px] font-bold flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded ${isDark ? 'text-emerald-400 hover:text-emerald-300 hover:bg-zinc-800' : 'text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50'}`}
                title="Generate Random Date between 10/08/2027 and 30/09/2027"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                Randomize (Aug-Sep '27)
              </button>
            </div>
          </div>
          <input
            type="text"
            id="validUntil"
            name="validUntil"
            value={studentInfo.validUntil}
            onChange={onInputChange}
            placeholder="e.g. 10/08/2027 or 31 Aug 2027"
            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300 ${isDark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' : 'bg-white border-gray-300 text-black'}`}
          />
        </div>
        <InputField 
          label="Institution Website:" 
          name="website" 
          value={studentInfo.website} 
          onChange={onInputChange}
          isDark={isDark}
        />

        {/* Dynamic QR Code Generator Card */}
        <div className={`p-3 rounded-lg border flex flex-col gap-2.5 transition-colors duration-300 ${
          isDark ? 'bg-zinc-800/80 border-zinc-700/80' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
              isDark ? 'text-zinc-300' : 'text-slate-700'
            }`}>
              <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              Dynamic QR Code
            </span>
            <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Live Encoded
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-md shadow-xs border border-neutral-200 flex-shrink-0">
              <QRCodeGenerator
                website={studentInfo.website}
                universityName={studentInfo.universityName}
                size={54}
                fgColor="#0F172A"
                bgColor="#FFFFFF"
                margin={1}
                interactive={true}
              />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className={`text-[11px] font-medium leading-tight truncate ${
                isDark ? 'text-zinc-300' : 'text-slate-800'
              }`}>
                {studentInfo.website ? (
                  <span className="font-mono text-indigo-500">{studentInfo.website}</span>
                ) : (
                  <span className="italic text-zinc-400">Resolves to institution default</span>
                )}
              </span>
              <p className={`text-[10px] mt-0.5 leading-snug ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                Dynamically renders QR code encoding this URL on your student ID card. Scan with any camera or click to open.
              </p>
            </div>
          </div>

          {/* Code Format Switcher */}
          <div className="pt-2 border-t border-dashed border-zinc-300/40 dark:border-zinc-700/60 flex items-center justify-between">
            <span className={`text-[11px] font-medium ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
              Card Display:
            </span>
            <div className={`inline-flex rounded-md p-0.5 border ${
              isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <button
                type="button"
                onClick={() => {
                  onInputChange({
                    target: { name: 'codeType', value: 'qr' }
                  } as any);
                }}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  studentInfo.codeType !== 'barcode'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                QR Code (Default)
              </button>
              <button
                type="button"
                onClick={() => {
                  onInputChange({
                    target: { name: 'codeType', value: 'barcode' }
                  } as any);
                }}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  studentInfo.codeType === 'barcode'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Barcode (Code 128)
              </button>
            </div>
          </div>
        </div>
        <InputField 
          label="Blood Group:" 
          name="bloodGroup" 
          value={studentInfo.bloodGroup} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <InputField 
          label="Emergency Contact:" 
          name="emergencyContact" 
          value={studentInfo.emergencyContact} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <InputField 
          label="Location (City, Country):" 
          name="location" 
          value={studentInfo.location} 
          onChange={onInputChange}
          isDark={isDark}
        />
        <div className="md:col-span-2">
          <InputField 
            label="Address:" 
            name="address" 
            value={studentInfo.address} 
            onChange={onInputChange}
            isDark={isDark}
          />
        </div>
      </div>
    </div>
  );
};

export default EditorPanel;
