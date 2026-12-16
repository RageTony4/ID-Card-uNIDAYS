
import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { StudentInfo, ToastType, IdCardTemplate } from '../types';
import IdCard from './IdCard';
import * as htmlToImage from 'html-to-image';
import {
  canvasToCameraJpeg,
  canvasToCameraPng,
  imageUrlToCameraJpeg,
  imageUrlToCameraPng,
  prepareFingerprintedCanvas,
  triggerDataUrlDownload
} from '../lib/exifUtils';
import { compositeCalibratedMockup, resolveLocalSceneUrl } from '../lib/mockupCompositor';

// Defining the missing props interface for PreviewPanel
interface PreviewPanelProps {
  studentInfo: StudentInfo;
  template: IdCardTemplate;
  theme: 'light' | 'dark';
  t1Variant?: 'white' | 'dark';
  onT1VariantChange?: (variant: 'white' | 'dark') => void;
  avatarSide?: 'left' | 'right';
  onToggleAvatarSide?: () => void;
  showToast: (message: string, type: ToastType) => void;
  autoTrigger?: number;
  setActiveTab: (tab: 'edit' | 'preview') => void;
  activeTab: 'edit' | 'preview';
  onGenerateSample?: () => void;
  onGenerateAiAvatarNow?: () => void;
  isGeneratingAvatar?: boolean;
}

const MOCKUP_SCENES = [
  { url: "/assets/mockups/scene_01.png", label: "Table Lanyard" },
  { url: "/assets/mockups/scene_02.jpg", label: "Hand Held" },
  { url: "/assets/mockups/scene_03.png", label: "Natural View 1" },
  { url: "/assets/mockups/scene_04.png", label: "Natural View 2" },
  { url: "/assets/mockups/scene_05.png", label: "Natural View 3" },
  { url: "/assets/mockups/scene_06.png", label: "Natural View 4" },
  { url: "/assets/mockups/scene_07.png", label: "Natural View 5" },
  { url: "/assets/mockups/scene_08.webp", label: "Natural View 6" },
  { url: "/assets/mockups/scene_09.jpg", label: "Natural View 7" },
  { url: "/assets/mockups/scene_10.webp", label: "Natural View 8" },
  { url: "/assets/mockups/scene_11.jpg", label: "Natural View 9" },
  { url: "/assets/mockups/scene_12.jpg", label: "Natural View 10" },
  { url: "/assets/mockups/scene_13.webp", label: "Natural View 11" },
  { url: "/assets/mockups/scene_14.png", label: "Natural View 12" },
  { url: "/assets/mockups/scene_15.jpg", label: "Natural View 13" },
  { url: "/assets/mockups/scene_16.jpg", label: "Natural View 14" },
  { url: "/assets/mockups/scene_17.jpg", label: "Natural View 15" },
  { url: "/assets/mockups/scene_18.jpg", label: "Natural View 16" },
  { url: "/assets/mockups/scene_19.jpg", label: "Natural View 17" },
  { url: "/assets/mockups/scene_20.jpg", label: "Natural View 18" },
  { url: "/assets/mockups/natural_view_19.jpg", label: "Natural View 19" },
  { url: "/assets/mockups/scene_22.jpg", label: "Natural View 20" },
  { url: "/assets/mockups/natural_view_21.jpg", label: "Natural View 21" },
  { url: "/assets/mockups/scene_seton_656u69492z.jpg", label: "Natural View 22" },
  { url: "/assets/mockups/scene_byu_6o4f1c3r4o.jpg", label: "Natural View 23" },
  { url: "/assets/mockups/scene_durham_303r4n681v.jpg", label: "Natural View 24" },
  { url: "/assets/mockups/scene_hws_170p6e501a.jpg", label: "Natural View 25" },
  { url: "/assets/mockups/scene_utas_1i5g121y6m.jpg", label: "Natural View 26" },
  { url: "/assets/mockups/scene_usu_3350531a5z.jpg", label: "Natural View 27" },
  { url: "/assets/mockups/scene_52426q1b6r.png", label: "Natural View 28" },
  { url: "/assets/mockups/scene_m4_230d4i6o3l.png", label: "Natural View 29" },
  { url: "/assets/mockups/scene_m7_3a6w48611n.png", label: "Natural View 30" },
  { url: "/assets/mockups/scene_m2_4y3y384t0t.png", label: "Natural View 31" },
  { url: "/assets/mockups/scene_m3_3u4j3x322v.png", label: "Natural View 32" },
  { url: "/assets/mockups/scene_m1_1x3q1m2a1o.png", label: "Natural View 33" },
  { url: "/assets/mockups/scene_ind1_506n3c2j15.png", label: "IND1 Lanyard" },
  { url: "/assets/mockups/scene_ind2_4m5f6m3j3h.png", label: "IND2 Lanyard" },
  { url: "/assets/mockups/scene_nccu_6c320z090m.png", label: "Natural View 34" },
  { url: "/assets/mockups/scene_nthu_2p510c572x.jpg", label: "Natural View 35" },
  { url: "/assets/mockups/scene_nus_2e4h2r7243.jpg", label: "Natural View 36" }
];

const PreviewPanel: React.FC<PreviewPanelProps> = ({ 
  studentInfo, 
  template, 
  theme, 
  t1Variant = 'white', 
  onT1VariantChange, 
  avatarSide = 'right',
  onToggleAvatarSide,
  showToast, 
  autoTrigger = 0, 
  setActiveTab, 
  activeTab,
  onGenerateSample,
  onGenerateAiAvatarNow,
  isGeneratingAvatar = false
}) => {
  const frontCardRef = useRef<HTMLDivElement>(null);
  const backCardRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Invalidate the flat card when the preview changes. Scene lighting is cached separately.
  const inserts = useRef(new Map<HTMLDivElement, { scale: number; result: Promise<HTMLCanvasElement> }>());

  useLayoutEffect(() => {
    const clear = () => inserts.current.clear();
    const cards = [frontCardRef.current, backCardRef.current];
    // Also invalidate on asynchronous changes such as a fallback photo or fitted text.
    const observer = new MutationObserver(clear);
    for (const card of cards) {
      if (!card) continue;
      observer.observe(card, { subtree: true, attributes: true, childList: true, characterData: true });
      card.addEventListener('load', clear, true);
      card.addEventListener('error', clear, true);
    }
    window.addEventListener('resize', clear);
    document.fonts?.addEventListener('loadingdone', clear);
    return () => {
      clear();
      observer.disconnect();
      for (const card of cards) {
        card?.removeEventListener('load', clear, true);
        card?.removeEventListener('error', clear, true);
      }
      window.removeEventListener('resize', clear);
      document.fonts?.removeEventListener('loadingdone', clear);
    };
  }, [studentInfo, template, t1Variant, avatarSide, theme]);

  useEffect(() => {
    if (activeTab === 'preview' && panelRef.current) {
      panelRef.current.scrollTo({ top: panelRef.current.scrollHeight });
    }
  }, [activeTab]);
  
  // AI Mockup State
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const scenePreview = useRef<HTMLImageElement>(null);
  const requestNumber = useRef(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [mockupSide, setMockupSide] = useState<'front' | 'back'>('front');
  const [lockScene, setLockScene] = useState(false);
  const [mockupEngine, setMockupEngine] = useState<'3d_fit' | 'gemini_ai'>('3d_fit');
  const [lightingBlendLevel, setLightingBlendLevel] = useState<'subtle' | 'natural' | 'deep'>('natural');

  // Keep the last result available for comparison, labelled with the settings
  // and student it actually used, even after an edit in the other panel.
  const settings = React.useMemo(() => ({
    studentInfo, template, t1Variant, avatarSide, mockupSide, mockupEngine, lightingBlendLevel,
  }), [studentInfo, template, t1Variant, avatarSide, mockupSide, mockupEngine, lightingBlendLevel]);
  const [result, setResult] = useState<{ image: string; settings: typeof settings } | null>(null);
  const mockupImage = result?.image;
  const isOutdated = result && Object.keys(settings).some(key => {
    const field = key as keyof typeof settings;
    return result.settings[field] !== settings[field];
  });
  const selectScene = (url: string | null) => {
    requestNumber.current++;
    setIsGenerating(false);
    setReferenceImage(url);
    setResult(null);
    setIsEditModalOpen(false);
    setIsFullscreenPreviewOpen(false);
  };

  // Cropper Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isFullscreenPreviewOpen, setIsFullscreenPreviewOpen] = useState(false);
  const editorImageRef = useRef<HTMLImageElement>(null);
  const cropperRef = useRef<any>(null);

  useEffect(() => {
    if (!isFullscreenPreviewOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreenPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenPreviewOpen]);

  // Filename Option State ('id' or 'name')
  const [fileNameOption, setFileNameOption] = useState<'id' | 'name'>('id');

  // File EXIF Metadata Writing Toggle (ON by default; turning OFF outputs standard images for mobile Photos visibility)
  const [writeExif, setWriteExif] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('id_gen_write_exif');
      return saved !== 'false';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('id_gen_write_exif', String(writeExif));
    } catch {
      // ignore storage errors
    }
  }, [writeExif]);

  const handleToggleWriteExif = () => {
    setWriteExif((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'File EXIF writing ON (camera metadata embedded)'
          : 'File EXIF writing OFF (standard image for mobile Photos)',
        'info'
      );
      return next;
    });
  };

  const getExportFileName = (
    side?: 'front' | 'back',
    extension: 'jpg' | 'png' | 'pdf' = 'jpg',
    isIPhoneJpg: boolean = false,
    owner = studentInfo
  ): string => {
    let baseIdentifier = '';

    if (fileNameOption === 'id') {
      const rawId = (owner.studentId || 'STUDENT_ID').trim();
      baseIdentifier = rawId.replace(/[/\\?%*:|"<>]/g, '_').replace(/\s+/g, '_');
    } else {
      const rawName = (owner.studentName || 'STUDENT_NAME').trim();
      baseIdentifier = rawName.replace(/[/\\?%*:|"<>]/g, '_').replace(/\s+/g, '_');
    }

    const sideSuffix = side ? `_${side}` : '';
    const ext = extension.toLowerCase();

    if (isIPhoneJpg || ext === 'jpg') {
      return `IMG_${baseIdentifier}${sideSuffix}.jpg`;
    }
    return `${baseIdentifier}${sideSuffix}.${ext}`;
  };

  const isDark = theme === 'dark';

  // Auto Generate Effect
  useEffect(() => {
    if (autoTrigger > 0) {
      let finalScene = referenceImage;
      
      // If scene is not locked OR no scene is selected, pick a random one
      if (!lockScene || !finalScene) {
        const randomScene = MOCKUP_SCENES[Math.floor(Math.random() * MOCKUP_SCENES.length)];
        finalScene = randomScene.url;
      }
      
      selectScene(finalScene);
      const current = requestNumber.current;
      const timer = window.setTimeout(() => {
        if (requestNumber.current === current) handleGenerateMockup(finalScene!);
      }, 500);
      return () => window.clearTimeout(timer);
    }
  }, [autoTrigger]);

  const initCropper = () => {
    if (!editorImageRef.current) return;
    const Cropper = (window as any).Cropper;
    if (!Cropper) {
      console.warn("Cropper.js script not available");
      return;
    }
    if (cropperRef.current) {
      cropperRef.current.destroy();
      cropperRef.current = null;
    }
    try {
      cropperRef.current = new Cropper(editorImageRef.current, {
        viewMode: 1,
        dragMode: 'move',
        autoCropArea: 0.85,
        restore: false,
        modal: true,
        guides: true,
        highlight: false,
        cropBoxMovable: true,
        cropBoxResizable: true,
        toggleDragModeOnDblclick: false,
        background: false
      });
    } catch (err) {
      console.error("Failed to initialize Cropper:", err);
    }
  };

  useEffect(() => {
    if (isEditModalOpen && editorImageRef.current) {
      if (editorImageRef.current.complete) {
        initCropper();
      }
    }
    return () => {
      if (cropperRef.current) {
        cropperRef.current.destroy();
        cropperRef.current = null;
      }
    };
  }, [isEditModalOpen, mockupImage]);

  const captureCard = async (ref: React.RefObject<HTMLDivElement>, scaleFactor: number = 4, forInsert = false) => {
    // Allow any pending React render to mount its final images before cloning.
    if (forInsert) await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    let originalCard = ref.current;
    
    // If ref is null, wait a bit and try again (can happen during tab transitions)
    if (!originalCard) {
      await new Promise(resolve => setTimeout(resolve, 100));
      originalCard = ref.current;
    }

    if (!originalCard) {
      console.warn("Capture failed: Ref is null after retry");
      return null;
    }

    // Check if the element has dimensions
    if (originalCard.offsetWidth === 0 || originalCard.offsetHeight === 0) {
      // Wait a bit for layout if dimensions are 0
      await new Promise(resolve => setTimeout(resolve, 200));
      
      if (originalCard.offsetWidth === 0 || originalCard.offsetHeight === 0) {
        console.warn("Capture failed: Element has 0 dimensions after retry", {
          width: originalCard.offsetWidth,
          height: originalCard.offsetHeight,
          display: window.getComputedStyle(originalCard).display,
          visibility: window.getComputedStyle(originalCard).visibility
        });
        return null;
      }
    }

    try {
      // Clear any active selections which can interfere with text measurement
      window.getSelection()?.removeAllRanges();

      if (forInsert) {
        const cached = inserts.current.get(originalCard);
        if (cached?.scale === scaleFactor) return await cached.result;
        const images: NodeListOf<HTMLImageElement> = originalCard.querySelectorAll('img');
        await Promise.all(Array.from(images).map(async image => {
          try {
            await image.decode();
          } catch {
            if (!image.complete) await image.decode().catch(() => {});
          }
        }));
      }

      // Using html-to-image as it's more stable than html2canvas for complex text/layout
      // and avoids the "setEnd on Range" error.
      const result = htmlToImage.toCanvas(originalCard, {
        pixelRatio: scaleFactor,
        backgroundColor: null,
        style: {
          transform: 'none',
          margin: '0',
          display: 'flex',
          // The photographed card supplies the corners and physical shadow.
          ...(forInsert && { borderRadius: '0', boxShadow: 'none', animation: 'none' }),
        },
        // Filter out problematic external stylesheets that cause CORS errors when reading rules
        filter: (node: any) => {
          // A missing optional background is already hidden in the live preview.
          // Cloning that broken image would also fail an otherwise valid PNG/PDF.
          if (node instanceof HTMLImageElement && node.naturalWidth === 0 &&
              (forInsert || (node.complete && node.style.display === 'none'))) return false;
          if (node.tagName === 'LINK' && node.getAttribute('rel') === 'stylesheet') {
            const href = node.getAttribute('href');
            if (href && (href.includes('cdnjs.cloudflare.com') || href.includes('fonts.googleapis.com'))) {
              return false;
            }
          }
          return true;
        }
      });
      
      if (forInsert && document.fonts?.status !== 'loading') {
        inserts.current.set(originalCard, { scale: scaleFactor, result });
      }
      return await result;
    } catch (err) {
      if (forInsert) inserts.current.delete(originalCard);
      console.error("html-to-image capture failed:", err);
      throw err;
    }
  };

  const handleCopyName = () => {
    if (studentInfo.studentName) {
      navigator.clipboard.writeText(studentInfo.studentName)
        .then(() => {
          showToast("Name copied to clipboard!", "success");
        })
        .catch((err) => {
          console.error('Could not copy text: ', err);
          showToast("Failed to copy name.", "error");
        });
    }
  };

  const handleCopySchool = () => {
    if (studentInfo.universityName) {
      navigator.clipboard.writeText(studentInfo.universityName)
        .then(() => {
          showToast("School name copied to clipboard!", "success");
        })
        .catch((err) => {
          console.error('Could not copy text: ', err);
          showToast("Failed to copy school name.", "error");
        });
    }
  };

  const handleDownloadImage = async (side: 'front' | 'back', format: 'jpg' | 'png' = 'jpg') => {
    const ref = side === 'front' ? frontCardRef : backCardRef;
    if (!ref.current) return;

    try {
      showToast(`Generating ${side} image (${format.toUpperCase()})...`, "info");
      const canvas = await captureCard(ref);
      if (!canvas) {
        showToast("Library missing or element not found.", "error");
        return;
      }

      const fileName = getExportFileName(side, format, format === 'jpg');

      let imageUrl: string;
      if (format === 'jpg') {
        imageUrl = canvasToCameraJpeg(canvas, 0.95, writeExif);
      } else {
        imageUrl = canvasToCameraPng(canvas, writeExif);
      }

      triggerDataUrlDownload(imageUrl, fileName);
      showToast(
        `${side.charAt(0).toUpperCase() + side.slice(1)} side downloaded${writeExif ? '' : ' (EXIF OFF)'}!`,
        "success"
      );
    } catch (e) {
      console.error(e);
      showToast("Error downloading image.", "error");
    }
  };

  const handleDownloadPDF = async () => {
    const jsPDF = (window as any).jspdf?.jsPDF;
    if (!jsPDF) {
      showToast('jsPDF library not loaded.', 'error');
      return;
    }

    try {
      showToast("Generating PDF...", "info");
      const frontCanvas = await captureCard(frontCardRef);
      const backCanvas = await captureCard(backCardRef);

      if (!frontCanvas || !backCanvas) {
        showToast("Error capturing card elements.", "error");
        return;
      }

      const fingerprintedFront = prepareFingerprintedCanvas(frontCanvas);
      const fingerprintedBack = prepareFingerprintedCanvas(backCanvas);

      const pdfWidth = 85.7;
      const pdfHeight = 54;

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [pdfWidth, pdfHeight]
      });

      pdf.addImage(fingerprintedFront.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.addPage();
      pdf.addImage(fingerprintedBack.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);

      const fileName = getExportFileName(undefined, 'pdf', false);
      pdf.save(fileName);

      showToast("PDF downloaded!", "success");
    } catch (error) {
      console.error("Error generating PDF:", error);
      showToast("Failed to generate PDF.", "error");
    }
  };

  const handleDownloadCrop = async (format: 'camera_jpg' | 'png' = 'camera_jpg') => {
    try {
      showToast("Preparing download...", "info");
      let canvas: HTMLCanvasElement | null = null;

      if (cropperRef.current) {
        canvas = cropperRef.current.getCroppedCanvas();
      }

      // Fallback if cropper canvas wasn't obtained, capture directly from image
      if (!canvas && editorImageRef.current) {
        const img = editorImageRef.current;
        canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 1200;
        canvas.height = img.naturalHeight || img.height || 900;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
        }
      }

      if (!canvas) {
        showToast("Could not capture image for download.", "error");
        return;
      }

      const fileName = getExportFileName(undefined, format === 'camera_jpg' ? 'jpg' : 'png', format === 'camera_jpg', result?.settings.studentInfo);

      let downloadUrl: string;
      if (format === 'camera_jpg') {
        downloadUrl = canvasToCameraJpeg(canvas, 0.95, writeExif);
      } else {
        downloadUrl = canvasToCameraPng(canvas, writeExif);
      }

      triggerDataUrlDownload(downloadUrl, fileName);

      showToast(`Image downloaded (${format === 'camera_jpg' ? 'Camera Photo .JPG' : 'PNG'}${writeExif ? '' : ' • EXIF OFF'})!`, "success");
    } catch (err) {
      console.error("Failed to download image:", err);
      showToast("Error downloading image.", "error");
    }
  };

  const handleDownloadMockupDirect = async () => {
    if (!mockupImage) return;
    try {
      showToast(writeExif ? "Preparing camera photo download..." : "Preparing standard photo download...", "info");
      const fileName = getExportFileName(undefined, 'jpg', true, result?.settings.studentInfo);

      const jpegUrl = await imageUrlToCameraJpeg(mockupImage, 0.95, writeExif);

      triggerDataUrlDownload(jpegUrl, fileName);
      showToast(writeExif ? "Camera photo downloaded!" : "Standard photo downloaded (EXIF OFF)!", "success");
    } catch (err) {
      console.error("Failed to download photo:", err);
      showToast("Error downloading photo.", "error");
    }
  };

  const handleDownloadFullImage = async () => {
    if (!mockupImage) return;
    try {
      showToast("Preparing full image download...", "info");
      const isJpegSource =
        mockupImage.startsWith('data:image/jpeg') ||
        mockupImage.startsWith('data:image/jpg');
      const ext: 'png' | 'jpg' = isJpegSource ? 'jpg' : 'png';

      let downloadUrl: string;
      if (isJpegSource) {
        downloadUrl = await imageUrlToCameraJpeg(mockupImage, 0.95, writeExif);
      } else if (mockupImage.startsWith('data:image/png')) {
        downloadUrl = await imageUrlToCameraPng(mockupImage, writeExif);
      } else {
        const img = editorImageRef.current && editorImageRef.current.complete
          ? editorImageRef.current
          : await loadImage(mockupImage);
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 1200;
        canvas.height = img.naturalHeight || img.height || 900;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          showToast("Could not prepare full image for download.", "error");
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        downloadUrl = canvasToCameraPng(canvas, writeExif);
      }

      const fileName = getExportFileName(undefined, ext, isJpegSource, result?.settings.studentInfo);
      triggerDataUrlDownload(downloadUrl, fileName);
      showToast(writeExif ? "Full image downloaded!" : "Full image downloaded (EXIF OFF)!", "success");
    } catch (err) {
      console.error("Failed to download full image:", err);
      showToast("Error downloading full image.", "error");
    }
  };

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        selectScene(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseDefaultMockup = (url: string) => {
    selectScene(url);
    showToast("Default scene selected!", "success");
  };

  const loadImage = (sourceUrl: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      if (!sourceUrl) {
        reject(new Error('Image URL is empty'));
        return;
      }

      const cleanUrl = sourceUrl.trim();

      // 1. Data URLs, Blob URLs, and same-origin relative paths (/assets/...) don't need external CORS proxies
      if (cleanUrl.startsWith('data:') || cleanUrl.startsWith('blob:') || cleanUrl.startsWith('/')) {
        const img = new Image();
        if (cleanUrl.startsWith('/')) {
          img.crossOrigin = 'anonymous';
        }
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Failed to load local image'));
        img.src = cleanUrl;
        return;
      }

      const noProtoUrl = cleanUrl.replace(/^https?:\/\//, '');

      // List candidate URLs to try in order (direct CORS first, then image proxy fallbacks)
      const candidates = [
        cleanUrl,
        `https://wsrv.nl/?url=${encodeURIComponent(noProtoUrl)}&output=jpg`,
        `https://images.weserv.nl/?url=${encodeURIComponent(noProtoUrl)}&output=jpg`,
        `https://corsproxy.io/?${encodeURIComponent(cleanUrl)}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent(cleanUrl)}`
      ];

      let index = 0;

      const tryCandidate = () => {
        if (index >= candidates.length) {
          reject(new Error('Image load failed (CORS or network issue)'));
          return;
        }

        const currentCandidate = candidates[index++];
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if ((img.naturalWidth || img.width) > 1 && (img.naturalHeight || img.height) > 1) {
            resolve(img);
          } else {
            tryCandidate();
          }
        };
        img.onerror = () => {
          console.warn(`Failed loading image from candidate: ${currentCandidate}. Trying fallback...`);
          tryCandidate();
        };
        img.src = currentCandidate;
      };

      tryCandidate();
    });
  };

  const processImage = async (source: string | HTMLCanvasElement, maxWidth: number = 768, mimeType: string = 'image/jpeg'): Promise<{ base64: string, mimeType: string }> => {
    const isCanvas = source instanceof HTMLCanvasElement;
    let img: HTMLImageElement | null = null;

    if (!isCanvas) {
      img = await loadImage(source as string);
    }

    const canvas = document.createElement('canvas');
    let width = isCanvas ? (source as HTMLCanvasElement).width : (img!.naturalWidth || img!.width);
    let height = isCanvas ? (source as HTMLCanvasElement).height : (img!.naturalHeight || img!.height);

    if (width === 0 || height === 0) {
      throw new Error('Image has no dimensions');
    }

    if (width > height) {
      if (width > maxWidth) {
        height = Math.round(height * (maxWidth / width));
        width = maxWidth;
      }
    } else {
      if (height > maxWidth) {
        width = Math.round(width * (maxWidth / height));
        height = maxWidth;
      }
    }

    width = Math.max(1, Math.round(width));
    height = Math.max(1, Math.round(height));

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas context failed');
    }

    if (isCanvas) {
      ctx.drawImage(source as HTMLCanvasElement, 0, 0, width, height);
    } else {
      ctx.drawImage(img!, 0, 0, width, height);
    }

    const dataURL = canvas.toDataURL(mimeType, mimeType === 'image/png' ? undefined : 0.85);
    const parts = dataURL.split(',');
    if (parts.length < 2 || !parts[1]) {
      throw new Error('Generated image data is empty');
    }

    const actualMimeMatch = parts[0].match(/data:(.*?);base64/);
    const resolvedMime = actualMimeMatch?.[1] || mimeType;
    const cleanBase64 = parts[1].replace(/\s/g, '');

    return { base64: cleanBase64, mimeType: resolvedMime };
  };

  const loadScene = (url: string) => {
    const image = scenePreview.current;
    if (image?.complete && image.naturalWidth && image.getAttribute('src') === url) {
      return Promise.resolve(image);
    }
    return loadImage(url);
  };

  const handleGenerateMockup = async (overrideReference?: string) => {
    let activeReference = overrideReference || referenceImage;
    if (!activeReference) {
      showToast("Please upload or select a reference image first.", "error");
      return;
    }

    // Resolve any default scene URL to its local mirror for fast, CORS-free loading
    activeReference = resolveLocalSceneUrl(activeReference);

    const request = ++requestNumber.current;
    setIsGenerating(true);
    try {
      showToast(`Capturing ${mockupSide} of ID card...`, "info");
      const refToCapture = mockupSide === 'front' ? frontCardRef : backCardRef;
      // The scene can load while the editor captures the current design.
      const [cardCanvas, scene] = await Promise.all([
        captureCard(refToCapture, 2.5, mockupEngine === '3d_fit'),
        mockupEngine === '3d_fit' ? loadScene(activeReference) : null,
      ]);
      if (requestNumber.current !== request) return;
      if (!cardCanvas || cardCanvas.width === 0 || cardCanvas.height === 0) {
         throw new Error("Failed to capture ID card image. Please ensure the card is visible.");
      }

      const blendStrength =
        lightingBlendLevel === 'subtle' ? 0.65 : lightingBlendLevel === 'deep' ? 1.22 : 1.0;

      // Mode 1: Calibrated 3D Holder Fit (exact live preview perspective homography + photometric lighting match)
      if (scene) {
        showToast("Fitting & matching scene lighting...", "info");
        const compositeUrl = compositeCalibratedMockup(scene, cardCanvas, activeReference, blendStrength);
        setResult({ image: compositeUrl, settings });
        showToast("Mockup ready with scene lighting matched.", "success");
        setIsEditModalOpen(true);
        return;
      }

      // Mode 2: Gemini AI Image Editing via server-side route with automatic fallback to Calibrated 3D Holder Fit
      let generatedImageUrl: string | null = null;

      try {
        showToast("Processing images for Gemini AI...", "info");
        const { base64: cardBase64, mimeType: cardMimeType } = await processImage(cardCanvas, 768, 'image/png');
        const { base64: referenceBase64, mimeType: referenceMimeType } = await processImage(activeReference, 768, 'image/jpeg');

        if (referenceBase64 && referenceBase64.length >= 100 && cardBase64 && cardBase64.length >= 100) {
          showToast("AI processing... this may take a few seconds.", "info");
          const studioPrompt = "The first image is a real photograph containing a rectangular plastic ID card in a natural environment. The second image is a flat digital ID card design. Replace 100% of the surface graphic of the card in the first image with the exact design from the second image. CRITICAL PHOTOREALISM INSTRUCTIONS: (1) Hand & Finger Interaction: Preserve exact finger/thumb contact points and subtle contact ambient occlusion where fingers support the card's weight, never obscuring the skin-to-card boundary. (2) Directional Lighting & Surface Response: Do not illuminate the card evenly; match the exact directional brightness variation, highlight falloff, shadow depth, color temperature, and semi-matte PVC surface reflection of the surrounding fingers, fabric/denim, or table. (3) Physical PVC Edges: Render realistic die-cut PVC card edges with light-direction-dependent bevel reflections, subtle micro-wear, and natural camera sensor grain.";

          const response = await fetch('/api/gemini/mockup', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              referenceBase64,
              referenceMimeType,
              cardBase64,
              cardMimeType,
              prompt: studioPrompt,
            }),
          });

          if (response.ok) {
            const data = await response.json();
            if (data?.dataUrl) {
              generatedImageUrl = data.dataUrl;
            }
          } else {
            console.warn("Server /api/gemini/mockup returned status:", response.status);
          }
        }
      } catch (geminiPrepErr) {
        console.warn("Gemini server request error, using 3D Holder Fit fallback:", geminiPrepErr);
      }

      if (requestNumber.current !== request) return;
      if (generatedImageUrl) {
        setResult({ image: generatedImageUrl, settings });
        showToast("Mockup generated with Gemini AI!", "success");
        setIsEditModalOpen(true);
      } else {
        // Automatic fallback to Calibrated 3D Holder Fit when Gemini API quota/error occurs
        const sceneImg = await loadScene(activeReference);
        if (requestNumber.current !== request) return;
        const compositeUrl = compositeCalibratedMockup(sceneImg, cardCanvas, activeReference, blendStrength);
        setResult({ image: compositeUrl, settings });
        showToast("Rendered with Calibrated 3D Holder Fit & Lighting Blend!", "success");
        setIsEditModalOpen(true);
      }
    } catch (error: any) {
      if (requestNumber.current !== request) return;
      console.error("Mockup Generation Error:", error);
      showToast(error?.message || "An unexpected error occurred during generation.", "error");
    } finally {
      if (requestNumber.current === request) setIsGenerating(false);
    }
  };

  return (
    <div ref={panelRef} className={`w-full p-6 md:p-8 flex flex-col items-center overflow-y-auto transition-colors duration-300 ${isDark ? 'bg-zinc-950' : 'bg-gray-200'} lg:max-h-[90vh] pb-24 lg:pb-8`}>
      <h2 className={`text-3xl font-bold mb-4 text-center transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-800'}`}>Live ID Card Preview</h2>
      
      {/* T1 Design Option Quick Switcher */}
      {template === 't1' && (
        <div className={`mb-5 p-1.5 px-3 rounded-full border flex items-center gap-2.5 shadow-xs transition-all animate-in fade-in duration-200 ${
          isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-neutral-300 backdrop-blur-sm'
        }`}>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF5700] dark:text-orange-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#BF5700] dark:bg-orange-500" />
            T1 Style:
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => onT1VariantChange && onT1VariantChange('white')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                t1Variant === 'white'
                  ? 'bg-[#FAF8F5] text-neutral-900 border border-neutral-300 shadow-xs font-black ring-2 ring-[#BF5700]/20'
                  : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full border border-neutral-400 bg-white" />
              White Design
            </button>
            <button
              type="button"
              onClick={() => onT1VariantChange && onT1VariantChange('dark')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                t1Variant === 'dark'
                  ? 'bg-[#0F172A] text-white border border-slate-700 shadow-xs font-black ring-2 ring-orange-500/30'
                  : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#0F172A] border border-slate-600" />
              Dark Design
            </button>
          </div>
        </div>
      )}

      {/* One-Click Avatar Side Switcher */}
      {onToggleAvatarSide && (
        <div className={`mb-5 p-1.5 px-3 rounded-full border flex items-center gap-3 shadow-xs transition-all animate-in fade-in duration-200 ${
          isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-neutral-300 backdrop-blur-sm'
        }`}>
          <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`}>
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Avatar on {avatarSide === 'left' ? 'Left' : 'Right'}
          </span>
          <button
            type="button"
            onClick={onToggleAvatarSide}
            className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
            title="One-click switch Avatar Profile between Right and Left side"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <span>{avatarSide === 'left' ? 'Switch Avatar to Right' : 'Switch Avatar to Left'}</span>
          </button>
        </div>
      )}

      <div className="space-y-6 w-full flex flex-col items-center">
        <div>
           <p className={`font-bold mb-2 text-center text-sm uppercase tracking-wide transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>Front Side</p>
           <IdCard ref={frontCardRef} studentInfo={studentInfo} side="front" template={template} t1Variant={t1Variant} avatarSide={avatarSide} />
        </div>
        <div>
           <p className={`font-bold mb-2 text-center text-sm uppercase tracking-wide transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>Back Side</p>
           <IdCard ref={backCardRef} studentInfo={studentInfo} side="back" template={template} t1Variant={t1Variant} avatarSide={avatarSide} />
        </div>

        {/* Scannable Code Status Pill */}
        <div className={`flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-2xl text-xs font-medium border transition-colors [overflow-wrap:anywhere] ${
          isDark 
            ? 'bg-zinc-900/90 border-zinc-800 text-zinc-300' 
            : 'bg-white border-gray-200 text-gray-700 shadow-xs'
        }`}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
          <span>
            {studentInfo.codeType === 'barcode' ? (
              <>
                <strong className="font-semibold text-emerald-600 dark:text-emerald-400">Code 128 Barcode:</strong> Scan with phone camera/scanner or click to open website.
              </>
            ) : (
              <>
                <strong className="font-semibold text-emerald-600 dark:text-emerald-400">Dynamic QR Code:</strong> Encodes student website (<span className="font-mono text-indigo-500">{studentInfo.website || 'institution site'}</span>). Scan with phone camera or click to open.
              </>
            )}
          </span>
        </div>
      </div>

      {/* Save Filename & EXIF Writing Settings */}
      <div className={`mt-8 w-full max-w-xl p-3.5 rounded-xl border flex flex-col gap-3 transition-colors duration-300 ${isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-gray-300 shadow-xs'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <svg className={`w-4 h-4 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
            <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>
              Save Filename As:
            </span>
          </div>

          <div className={`grid grid-cols-2 grow basis-[300px] min-w-0 p-1 rounded-lg border [overflow-wrap:anywhere] ${isDark ? 'bg-zinc-800/80 border-zinc-700' : 'bg-gray-100 border-gray-200'}`}>
            <button
              type="button"
              onClick={() => setFileNameOption('id')}
              aria-pressed={fileNameOption === 'id'}
              className={`min-w-0 px-2 py-1.5 rounded-md text-xs font-bold transition-all ${
                fileNameOption === 'id'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : isDark ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Student ID No. ({studentInfo.studentId || 'ID'})
            </button>
            <button
              type="button"
              onClick={() => setFileNameOption('name')}
              aria-pressed={fileNameOption === 'name'}
              className={`min-w-0 px-2 py-1.5 rounded-md text-xs font-bold transition-all ${
                fileNameOption === 'name'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : isDark ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Student Name ({studentInfo.studentName || 'NAME'})
            </button>
          </div>
        </div>

        <div className={`pt-2.5 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}>
          <div className="flex flex-col text-center sm:text-left">
            <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>
              File EXIF Metadata Writing
            </span>
            <span className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
              {writeExif
                ? 'ON: Embeds camera EXIF data. Turn OFF if downloads hide in mobile Photos.'
                : 'OFF: Downloads standard clean image so mobile Photos shows it immediately.'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleWriteExif}
            aria-pressed={writeExif}
            className={`w-full sm:w-auto px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border transition-all flex items-center justify-center gap-2 cursor-pointer flex-shrink-0 ${
              writeExif
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-xs'
                : isDark
                ? 'bg-zinc-800 hover:bg-zinc-700 text-amber-300 border-amber-500/40'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${writeExif ? 'bg-white' : 'bg-amber-500'}`} />
            <span>EXIF Writing: {writeExif ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      <div className={`mt-4 flex flex-wrap justify-center gap-3 border-b pb-8 w-full transition-colors duration-300 ${isDark ? 'border-zinc-800' : 'border-gray-300'}`}>
        <button onClick={handleCopyName} className="modern-button text-xs">
          Copy Name
        </button>
        <button onClick={handleCopySchool} className="modern-button text-xs">
          Copy School
        </button>
        <button
          type="button"
          onClick={onGenerateSample}
          disabled={isGeneratingAvatar || !onGenerateSample}
          className="modern-button-green text-xs font-semibold disabled:opacity-60 disabled:cursor-wait"
          title="Randomize student details directly from preview (Ctrl+R)"
        >
          {isGeneratingAvatar ? 'Generating AI Face...' : 'Randomize Data'}
        </button>
        <button
          type="button"
          onClick={onGenerateAiAvatarNow}
          disabled={isGeneratingAvatar || !onGenerateAiAvatarNow}
          className="modern-button-purple text-xs font-semibold disabled:opacity-60 disabled:cursor-wait"
          title="Generate a new AI avatar face matching the current student (Ctrl+A)"
        >
          {isGeneratingAvatar ? 'Generating Face...' : 'Generate Avatar Face'}
        </button>
        <button onClick={() => handleDownloadImage('front', 'png')} className="modern-button text-xs">
          Front PNG
        </button>
        <button onClick={() => handleDownloadImage('back', 'png')} className="modern-button text-xs">
          Back PNG
        </button>
        <button onClick={handleDownloadPDF} className="modern-button-green text-xs">
          Download Full PDF
        </button>
      </div>

      <div className={`mt-8 w-full max-w-md p-6 rounded-xl shadow-sm border transition-colors duration-300 ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-300'}`}>
        <div className="flex items-center justify-between gap-2 mb-4">
             <div className="flex items-center gap-2">
                <div className={`p-2 rounded-full transition-colors duration-300 ${isDark ? 'bg-purple-900/40' : 'bg-purple-100'}`}>
                    <svg className={`w-5 h-5 transition-colors duration-300 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
                </div>
                <h3 className={`text-lg font-bold transition-colors duration-300 ${isDark ? 'text-zinc-100' : 'text-gray-800'}`}>AI Reality Mockup</h3>
             </div>

             <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setLockScene(!lockScene)}>
                <span className={`text-[10px] font-bold uppercase tracking-tight transition-colors ${lockScene ? 'text-purple-500' : 'text-gray-400'}`}>
                  {lockScene ? 'Locked' : 'Random'}
                </span>
                <div className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 relative ${lockScene ? 'bg-purple-600' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 flex items-center justify-center ${lockScene ? 'translate-x-5' : 'translate-x-0'}`}>
                    {lockScene ? (
                      <svg className="w-2.5 h-2.5 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                    ) : (
                      <svg className="w-2.5 h-2.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zM7 7a3 3 0 116 0v2H7V7z"></path></svg>
                    )}
                  </div>
                </div>
             </div>
        </div>
        
        <div className="space-y-4">
            <div className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-colors duration-300 ${isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-gray-300 hover:bg-gray-50'}`}>
                <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleReferenceUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {referenceImage ? (
                    <img ref={scenePreview} src={referenceImage} alt="Reference" className="max-h-32 mx-auto rounded shadow-sm" />
                ) : (
                    <div className="text-gray-400">
                        <p className={`text-sm font-medium transition-colors duration-300 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>Click to upload Scene Photo</p>
                        <p className="text-xs mt-1">JPEG or PNG</p>
                    </div>
                )}
            </div>

            <div className={`flex flex-col gap-2 border-t border-b py-3 transition-colors duration-300 ${isDark ? 'border-zinc-800' : 'border-gray-100'}`}>
                 <p className={`text-xs font-medium transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>Or select a default scene:</p>
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                     {MOCKUP_SCENES.map((scene) => (
                         <button 
                            key={scene.url}
                            aria-pressed={referenceImage === scene.url}
                            onClick={() => handleUseDefaultMockup(scene.url)}
                            className={`flex flex-col items-center gap-1 group cursor-pointer p-1 rounded-md border transition-all flex-shrink-0 ${referenceImage === scene.url ? 'border-purple-600 ring-2 ring-purple-50' : isDark ? 'border-zinc-700 hover:border-purple-300' : 'border-gray-200 hover:border-purple-300'}`}
                         >
                             <img 
                                src={scene.url.replace('/mockups/', '/mockup-thumbnails/').replace(/\.[^.]+$/, '.webp')}
                                loading="lazy"
                                decoding="async"
                                width={64}
                                height={48}
                                onError={e => {
                                  if (e.currentTarget.getAttribute('src') !== scene.url) e.currentTarget.src = scene.url;
                                }}
                                alt={scene.label} 
                                className="w-16 h-12 object-cover rounded shadow-sm opacity-80 group-hover:opacity-100" 
                                referrerPolicy="no-referrer"
                             />
                             <span className={`text-[9px] font-bold group-hover:text-purple-600 transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>
                                {scene.label}
                             </span>
                         </button>
                     ))}
                 </div>
            </div>

            <div className={`p-2 rounded-lg flex items-center justify-between transition-colors duration-300 ${isDark ? 'bg-zinc-800' : 'bg-gray-50'}`}>
                <div className="flex flex-col">
                    <span className={`text-xs font-bold transition-colors duration-300 ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>Mockup Engine:</span>
                    <span className={`text-[10px] ${isDark ? 'text-zinc-500' : 'text-gray-400'}`}>
                        {mockupEngine === '3d_fit' ? 'Exact live preview 3D perspective fit' : 'Gemini AI (auto-falls back to 3D Fit)'}
                    </span>
                </div>
                <div className={`flex rounded-md shadow-sm border p-0.5 transition-colors duration-300 ${isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-gray-200'}`}>
                    <button 
                        type="button"
                        onClick={() => setMockupEngine('3d_fit')}
                        className={`text-xs px-2.5 py-1 rounded-sm font-bold transition-colors ${mockupEngine === '3d_fit' ? 'bg-purple-600 text-white shadow-xs' : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        3D Holder Fit
                    </button>
                    <button 
                        type="button"
                        onClick={() => setMockupEngine('gemini_ai')}
                        className={`text-xs px-2.5 py-1 rounded-sm font-bold transition-colors ${mockupEngine === 'gemini_ai' ? 'bg-purple-600 text-white shadow-xs' : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Gemini AI
                    </button>
                </div>
            </div>

            <div className={`p-2 rounded-lg flex items-center justify-between transition-colors duration-300 ${isDark ? 'bg-zinc-800' : 'bg-gray-50'}`}>
                <div className="flex flex-col">
                    <span className={`text-xs font-bold transition-colors duration-300 ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>Scene Lighting Blend:</span>
                    <span className={`text-[10px] ${isDark ? 'text-zinc-500' : 'text-gray-400'}`}>
                        Matches ambient exposure, shadows & grain
                    </span>
                </div>
                <div className={`flex rounded-md shadow-sm border p-0.5 transition-colors duration-300 ${isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-gray-200'}`}>
                    {(['subtle', 'natural', 'deep'] as const).map((lvl) => (
                        <button
                            key={lvl}
                            type="button"
                            onClick={() => setLightingBlendLevel(lvl)}
                            className={`text-[11px] px-2 py-1 rounded-sm font-bold capitalize transition-colors ${
                                lightingBlendLevel === lvl
                                    ? 'bg-purple-600 text-white shadow-xs'
                                    : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            {lvl}
                        </button>
                    ))}
                </div>
            </div>

            <div className={`p-2 rounded-lg flex items-center justify-between transition-colors duration-300 ${isDark ? 'bg-zinc-800' : 'bg-gray-50'}`}>
                <span className={`text-xs font-bold transition-colors duration-300 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>Render Side:</span>
                <div className={`flex rounded-md shadow-sm border p-0.5 transition-colors duration-300 ${isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-gray-200'}`}>
                    <button 
                        onClick={() => setMockupSide('front')}
                        className={`text-xs px-3 py-1 rounded-sm font-bold transition-colors ${mockupSide === 'front' ? 'bg-purple-100 text-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Front
                    </button>
                    <button 
                        onClick={() => setMockupSide('back')}
                        className={`text-xs px-3 py-1 rounded-sm font-bold transition-colors ${mockupSide === 'back' ? 'bg-purple-100 text-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Back
                    </button>
                </div>
            </div>

            <button 
                onClick={() => handleGenerateMockup()} 
                disabled={!referenceImage || isGenerating}
                className={`w-full py-2 rounded-full font-bold text-sm tracking-wide uppercase transition-all shadow-md ${
                    !referenceImage || isGenerating 
                    ? isDark ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed shadow-none' : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none' 
                    : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-900/20'
                }`}
            >
                {isGenerating ? (
                   <span className="flex items-center justify-center gap-2">
                       <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       Processing...
                   </span>
                ) : 'Generate Realistic Mockup'}
            </button>
        </div>

        {mockupImage && (
            <div className="mt-6 animate-in fade-in zoom-in duration-300 w-full">
                <p className={`text-xs font-bold mb-2 uppercase tracking-wide text-center transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-gray-500'}`}>{isOutdated ? 'Previous result' : 'Latest result'} · {result?.settings.mockupSide}</p>
                {isOutdated && (
                  <div role="status" className={`mb-3 flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-xs ${isDark ? 'bg-amber-950/30 border-amber-700/50 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                    <span>The card or settings changed. This image shows the earlier version.</span>
                    <button type="button" className="font-bold underline underline-offset-2 disabled:opacity-50" onClick={() => handleGenerateMockup()} disabled={isGenerating}>Update</button>
                  </div>
                )}
                <div className="flex gap-2 mb-3">
                    <button 
                        onClick={handleDownloadMockupDirect}
                        className="flex-1 modern-button-purple text-xs font-semibold py-2"
                    >
                        Download Camera Photo (.JPG)
                    </button>
                    <button 
                        onClick={() => setIsEditModalOpen(true)}
                        className="flex-1 modern-button text-xs py-2"
                    >
                        Preview & Crop
                    </button>
                </div>
                <div className={`rounded-lg overflow-hidden shadow-lg border transition-colors duration-300 ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}>
                    <img
                        src={mockupImage}
                        alt="AI Mockup"
                        onClick={() => setIsFullscreenPreviewOpen(true)}
                        title="Click to view full screen"
                        className="w-full h-auto cursor-zoom-in"
                        referrerPolicy="no-referrer"
                    />
                </div>
            </div>
        )}
      </div>

      {isEditModalOpen && mockupImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4 backdrop-blur-sm">
            <div className={`rounded-xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 transition-colors duration-300 ${isDark ? 'bg-zinc-900 border border-zinc-800' : 'bg-white'}`}>
                <div className={`p-4 border-b flex justify-between items-center transition-colors duration-300 ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-gray-50'}`}>
                    <div>
                        <h3 className={`font-bold text-lg transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-800'}`}>Preview & Frame Image</h3>
                        <p className={`text-xs transition-colors duration-300 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>{isOutdated ? 'This is an earlier version. Update the mockup to see your latest changes.' : 'Drag the handles to frame the image, then choose a format below.'}</p>
                    </div>
                    <button 
                        onClick={() => setIsEditModalOpen(false)} 
                        className={`transition-colors p-1.5 rounded-full ${isDark ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                
                <div className="flex-1 bg-black overflow-hidden relative flex items-center justify-center p-2">
                    <img 
                        ref={editorImageRef} 
                        src={mockupImage} 
                        onLoad={initCropper}
                        alt="Edit" 
                        className="max-w-full max-h-full block" 
                        referrerPolicy="no-referrer" 
                    />
                </div>

                <div className={`p-4 border-t flex flex-wrap gap-3 items-center justify-between transition-colors duration-300 ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-gray-50'}`}>
                     {/* Filename & EXIF Option Selectors in Modal */}
                     <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                           <span className={`text-xs font-bold transition-colors ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>Save Filename:</span>
                           <div className="flex bg-gray-200 dark:bg-zinc-800 p-0.5 rounded-md border border-gray-300 dark:border-zinc-700">
                              <button
                                type="button"
                                onClick={() => setFileNameOption('id')}
                                className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                                  fileNameOption === 'id'
                                    ? 'bg-purple-600 text-white'
                                    : isDark ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                }`}
                              >
                                Student ID No
                              </button>
                              <button
                                type="button"
                                onClick={() => setFileNameOption('name')}
                                className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                                  fileNameOption === 'name'
                                    ? 'bg-purple-600 text-white'
                                    : isDark ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                }`}
                              >
                                Student Name
                              </button>
                           </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleToggleWriteExif}
                          aria-pressed={writeExif}
                          className={`px-3 py-1 rounded-md text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                            writeExif
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                              : isDark
                              ? 'bg-zinc-800 hover:bg-zinc-700 text-amber-300 border-amber-500/40'
                              : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
                          }`}
                          title="Toggle EXIF metadata writing (turn OFF if downloaded photos do not appear in mobile Photos)"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${writeExif ? 'bg-white' : 'bg-amber-500'}`} />
                          EXIF: {writeExif ? 'ON' : 'OFF'}
                        </button>
                     </div>

                     <div className="flex flex-wrap gap-2 items-center">
                         <button 
                             onClick={() => setIsEditModalOpen(false)} 
                             className={`px-4 py-2 text-xs font-bold transition-colors duration-300 rounded-lg ${isDark ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'}`}
                         >
                             Cancel
                         </button>
                         <button 
                             onClick={() => handleDownloadCrop('png')} 
                             className={`px-4 py-2 text-xs font-bold transition-colors duration-300 rounded-lg border ${isDark ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-800' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                         >
                             Download PNG
                         </button>
                         <button 
                             onClick={handleDownloadFullImage} 
                             className="modern-button-purple text-xs px-5 py-2 font-bold shadow-md flex items-center gap-1.5"
                         >
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                             Download Full Image
                         </button>
                     </div>
                </div>
            </div>
        </div>
      )}

      {isFullscreenPreviewOpen && mockupImage && (
        <div
          onClick={() => setIsFullscreenPreviewOpen(false)}
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-4 right-4 z-10 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleDownloadFullImage}
              className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-md border border-white/15 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Download Full Image"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreenPreviewOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/15 transition-colors cursor-pointer"
              aria-label="Close full screen preview"
              title="Close (Esc)"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <img
            src={mockupImage}
            alt="AI Mockup Full Screen"
            onClick={(e) => e.stopPropagation()}
            className="max-w-[96vw] max-h-[94vh] w-auto h-auto object-contain rounded-lg shadow-2xl select-none cursor-default"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
};

export default PreviewPanel;
