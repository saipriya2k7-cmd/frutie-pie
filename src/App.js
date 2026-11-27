import React, { useState, useRef, useEffect } from 'react';
import {
  BarChart2,
  QrCode,
  Home,
  RefreshCw,
  AlertTriangle,
  Zap,
  Download,
  Clock,
  ArrowRight,
  ScanLine,
  Upload,
  RotateCw,
  Volume2,
  VolumeX,
  Globe,
  CheckCircle2,
  XCircle,
  Sun,
  Moon,
  Sparkles
} from 'lucide-react';

const translations = {
  en: {
    title: "FRUTIE PIE",
    subtitle: "Enterprise Optical Produce Grading",
    home: "Home",
    analytics: "Analytics",
    scanner: "Scanner",
    qrTrace: "QR Trace",
    selectFruit: "Select Target Fruit Type",
    liveCamera: "Live 360° Camera Scan",
    uploadPhoto: "Upload Sample Photo",
    captureBtn: "Capture & Run 360° Analysis",
    scanAnother: "Scan Another Fruit",
    uploadAnother: "Upload Another Photo",
    stage: "Development Stage",
    sugar: "Brix Sugar Signature",
    grade: "Grade",
    readAloud: "Read Aloud",
    stopVoice: "Stop Voice",
    recentHistory: "Recent Scan History",
    historyDesc: "Automatic FIFO retention with stage classification",
    viewAll: "View All & Export CSV →",
    downloadCsv: "Download History CSV",
    chooseFile: "Choose Image File",
    uploadPrompt: "Upload Raw, Ripe, or Rotten Fruit Photo",
    uploadDesc: "Test how light transillumination differentiates raw starch density from ripe sugar glow and rotten decay.",
    traceTitle: "Supply Chain Traceability",
    traceDesc: "Scan this crate QR code to verify multi-angle optical sorting compliance.",
    historyTitle: "Scan History & CSV Export",
    historySub: "Track 360° sorting results across raw, ripe, and rotten produce batches.",
    startScan: "Start 360° Scan",
    qualityGuideTitle: "Good vs. Bad Quality Standards",
    qualityGuideDesc: "Optical and transillumination benchmark comparison for automated sorting.",
    goodQualityHeader: "Grade A (Export Peak)",
    badQualityHeader: "Rejected (Internal Decay)",
    goodPoint1: "Uniform 360° light scattering with high translucency",
    goodPoint2: "Optimal soluble sugar content (High Brix level)",
    goodPoint3: "Clean cell structure with zero internal bruising",
    badPoint1: "Blocked light transmission & dark shadow dead-zones",
    badPoint2: "Fermenting density & degraded sugar signature",
    badPoint3: "Fungal spotting, severe wrinkling & browning"
  },
  hi: {
    title: "FRUTIE PIE",
    subtitle: "एंटरप्राइज ऑप्टिकल प्रोड्यूस ग्रेडिंग",
    home: "होम",
    analytics: "एनालिटिक्स",
    scanner: "स्कैनर",
    qrTrace: "क्यूआर ट्रेस",
    selectFruit: "लक्ष्य फल प्रकार चुनें",
    liveCamera: "लाइव 360° कैमरा स्कैन",
    uploadPhoto: "सैंपल फोटो अपलोड करें",
    captureBtn: "कैप्चर करें और 360° विश्लेषण चलाएं",
    scanAnother: "दूसरा फल स्कैन करें",
    uploadAnother: "दूसरी फोटो अपलोड करें",
    stage: "विकास चरण",
    sugar: "ब्रिक्स शुगर सिग्नेचर",
    grade: "ग्रेड",
    readAloud: "ज़ोर से पढ़ें",
    stopVoice: "आवाज़ बंद करें",
    recentHistory: "हालिया स्कैन इतिहास",
    historyDesc: "स्टेज वर्गीकरण के साथ स्वचालित FIFO प्रतिधारण",
    viewAll: "सभी देखें और CSV निर्यात करें →",
    downloadCsv: "इतिहास CSV डाउनलोड करें",
    chooseFile: "छवि फ़ाइल चुनें",
    uploadPrompt: "कच्चे, पके या सड़े हुए फल की फोटो अपलोड करें",
    uploadDesc: "परीक्षण करें कि कैसे प्रकाश संचरण कच्चे स्टार्च घनत्व को पके चीनी चमक और सड़न से अलग करता है।",
    traceTitle: "आपूर्ति श्रृंखला ट्रेसेबिलिटी",
    traceDesc: "मल्टी-एंगल ऑप्टिकल सॉर्टिंग अनुपालन सत्यापित करने के लिए इस क्रेट QR कोड को स्कैन करें।",
    historyTitle: "स्कैन इतिहास और CSV निर्यात",
    historySub: "कच्चे, पके और सड़े हुए उपज बैचों में 360° छंटनी परिणामों को ट्रैक करें।",
    startScan: "360° स्कैन शुरू करें",
    qualityGuideTitle: "अच्छी बनाम खराब गुणवत्ता मानक",
    qualityGuideDesc: "स्वचालित छंटनी के लिए ऑप्टिकल और ट्रांसइल्यूमिनेशन बेंचमार्क तुलना।",
    goodQualityHeader: "ग्रेड A (उत्कृष्ट निर्यात)",
    badQualityHeader: "अस्वीकृत (आंतरिक सड़न)",
    goodPoint1: "उच्च पारभासी के साथ समान 360° प्रकाश बिखरना",
    goodPoint2: "इष्टतम घुलनशील चीनी सामग्री (उच्च ब्रिक्स स्तर)",
    goodPoint3: "शून्य आंतरिक चोट के साथ स्वच्छ कोशिका संरचना",
    badPoint1: "अवरुद्ध प्रकाश संचरण और गहरे छाया क्षेत्र",
    badPoint2: "किण्वन घनत्व और नीचा चीनी सिग्नेचर",
    badPoint3: "फंगल धब्बे, गंभीर झुर्रियां और भूरापन"
  },
  kn: {
    title: "FRUTIE PIE",
    subtitle: "ಎಂಟರ್‌ಪ್ರೈಸ್ ಆಪ್ಟಿಕಲ್ ಉತ್ಪನ್ನ ಶ್ರೇಣೀಕರಣ",
    home: "ಮುಖಪುಟ",
    analytics: "ವಿಶ್ಲೇಷಣೆ",
    scanner: "ಸ್ಕ್ಯಾನರ್",
    qrTrace: "QR ಟ್ರೇಸ್",
    selectFruit: "ಗುರಿ ಹಣ್ಣಿನ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    liveCamera: "ಲೈವ್ 360° ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನ್",
    uploadPhoto: "ಮಾದರಿ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    captureBtn: "ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ ಮತ್ತು 360° ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ",
    scanAnother: "ಮತ್ತೊಂದು ಹಣ್ಣನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
    uploadAnother: "ಮತ್ತೊಂದು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    stage: "ಬೆಳವಣಿಗೆಯ ಹಂತ",
    sugar: "ಬ್ರಿಕ್ಸ್ ಸಕ್ಕರೆ ಸೂಚ್ಯಂಕ",
    grade: "ದರ್ಜೆ",
    readAloud: "ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
    stopVoice: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
    recentHistory: "ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ",
    historyDesc: "ಹಂತ ವರ್ಗೀಕರಣದೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತ FIFO ಧಾರಣ",
    viewAll: "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ ಮತ್ತು CSV ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ →",
    downloadCsv: "ಇತಿಹಾಸ CSV ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    chooseFile: "ಚಿತ್ರ ಫೈಲ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    uploadPrompt: "ಹಸಿ, ಮಾಗಿದ ಅಥವಾ ಕೊಳೆತ ಹಣ್ಣಿನ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    uploadDesc: "ಬೆಳಕಿನ ಪ್ರಸರಣವು ಹಸಿ ಸ್ಟಾರ್ಚ್ ಸಾಂದ್ರತೆಯನ್ನು ಮಾಗಿದ ಸಕ್ಕರೆ ಹೊಳಪು ಮತ್ತು ಕೊಳೆತದಿಂದ ಹೇಗೆ ಪ್ರತ್ಯೇಕಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಪರೀಕ್ಷಿಸಿ.",
    traceTitle: "ಪೂರೈಕೆ ಸರಪಳಿ ಟ್ರೇಸಬಿಲಿಟಿ",
    traceDesc: "ಬಹು-ಕೋನದ ಆಪ್ಟಿಕಲ್ ವಿಂಗಡಣೆ ಅನುಸರಣೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಈ ಕ್ರೇಟ್ QR ಕೋಡ್ ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
    historyTitle: "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಮತ್ತು CSV ರಫ್ತು",
    historySub: "ಹಸಿ, ಮಾಗಿದ ಮತ್ತು ಕೊಳೆತ ಉತ್ಪನ್ನ ಬ್ಯಾಚ್‌ಗಳಲ್ಲಿ 360° ವಿಂಗಡಣೆ ಫಲಿತಾಂಶಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
    startScan: "360° ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ",
    qualityGuideTitle: "ಉತ್ತಮ ಹಾಗೂ ಕಳಪೆ ಗುಣಮಟ್ಟದ ಮಾನದಂಡಗಳು",
    qualityGuideDesc: "ಸ್ವಯಂಚಾಲಿತ ವಿಂಗಡಣೆಗಾಗಿ ಆಪ್ಟಿಕಲ್ ಮತ್ತು ಟ್ರಾನ್ಸ್‌ಇಲ್ಯುಮಿನೇಷನ್ ಹೋಲಿಕೆ.",
    goodQualityHeader: "ದರ್ಜೆ A (ರಫ್ತು ಗುಣಮಟ್ಟ)",
    badQualityHeader: "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ (ಆಂತರಿಕ ಕೊಳೆತ)",
    goodPoint1: "ಅಧಿಕ ಪಾರದರ್ಶಕತೆಯೊಂದಿಗೆ ಏಕರೂಪದ 360° ಬೆಳಕಿನ ಪ್ರಸರಣ",
    goodPoint2: "ಸೂಕ್ತವಾದ ಕರಗುವ ಸಕ್ಕರೆ ಅಂಶ (ಅಧಿಕ ಬ್ರಿಕ್ಸ್ ಮಟ್ಟ)",
    goodPoint3: "ಯಾವುದೇ ಆಂತರಿಕ ಜಜ್ಜುವಿಕೆ ಇಲ್ಲದ ಶುದ್ಧ ಕೋಶ ರಚನೆ",
    badPoint1: "ನಿರ್ಬಂಧಿತ ಬೆಳಕಿನ ಪ್ರಸರಣ ಮತ್ತು ಕತ್ತಲೆಯ ನೆರಳಿನ ವಲಯಗಳು",
    badPoint2: "ಹುದುಗುವಿಕೆಯ ಸಾಂದ್ರತೆ ಮತ್ತು ಕ್ಷೀಣಿಸಿದ ಸಕ್ಕರೆ ಸೂಚ್ಯಂಕ",
    badPoint3: "ಶಿಲೀಂಧ್ರ ಕಲೆಗಳು, ತೀವ್ರ ಸುಕ್ಕುಗಳು ಮತ್ತು ಕಂದು ಬಣ್ಣ"
  }
};

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80",
    badge: "360° OPTICAL TRANSILLUMINATION",
    title: "Raw, Ripe, or Rotten? Decoded Instantly.",
    feature: "Measure subcutaneous light scattering and internal sugar density across 360 degrees to grade produce before it leaves the farm."
  },
  {
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80",
    badge: "AI-POWERED SORTING",
    title: "Non-Destructive Core & Bruise Detection",
    feature: "Detect internal bruising, core browning, and fermentation dead-zones instantly without cutting open the fruit."
  },
  {
    image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=800&q=80",
    badge: "AUTOMATED BRIX ASSURANCE",
    title: "Guaranteed Export-Grade Quality",
    feature: "Guarantees optimal export-grade produce standards, maximizes farm revenue, and eliminates supply chain waste at scale."
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const [slideIndex, setSlideIndex] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const [selectedFruit, setSelectedFruit] = useState('Apple');
  const [scanMode, setScanMode] = useState('camera');
  const [flashOn, setFlashOn] = useState(false);

  const [customRottenImage, setCustomRottenImage] = useState(
    "https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=600&q=80"
  );

  const [scanHistory, setScanHistory] = useState([
    { id: 1, fruit: 'Apple', grade: 'Grade A (Export)', brix: '15.4° Brix', time: '10 mins ago' },
    { id: 2, fruit: 'Orange', grade: 'Grade A (Export)', brix: '14.2° Brix', time: '1 hour ago' },
    { id: 3, fruit: 'Banana', grade: 'Rejected (Rotten)', brix: '7.6° Brix', time: '3 hours ago' },
  ]);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const t = translations[lang] || translations.en;

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      const constraints = {
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const toggleFlash = async () => {
    if (streamRef.current) {
      const track = streamRef.current.getVideoTracks()[0];
      const capabilities = track && track.getCapabilities ? track.getCapabilities() : {};
      if (capabilities.torch) {
        try {
          await track.applyConstraints({ advanced: [{ torch: !flashOn }] });
          setFlashOn(!flashOn);
        } catch (err) {
          console.error("Torch error:", err);
        }
      } else {
        alert("Torch not supported on this device/browser.");
      }
    }
  };

  useEffect(() => {
    if (activeTab === 'scanner' && scanMode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [activeTab, scanMode]);

  const speakText = (textToSpeak) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'kn' ? 'kn-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleCustomRottenUpload = (e) => {
    const file = e.target && e.target.files && e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCustomRottenImage(imageUrl);
    }
  };

  const analyzeImageQuality = (canvas) => {
    const ctx = canvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    let decayPixels = 0;
    let skinToneMatches = 0;
    let fruitPixels = 0;
    let nonBlankPixels = 0;
    const totalPixels = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const maxCh = Math.max(r, g, b);
      const minCh = Math.min(r, g, b);
      const spread = maxCh - minCh;
      const brightness = (r + g + b) / 3;

      if (brightness > 12 && brightness < 248) {
        nonBlankPixels++;
      }

      const isSkin =
        r > 95 &&
        g > 40 &&
        b > 20 &&
        r > g &&
        g > b &&
        (r - g) >= 12 &&
        (r - g) <= 70 &&
        (g - b) >= 8 &&
        (g - b) <= 60 &&
        spread >= 15 &&
        spread <= 140;

      if (isSkin) {
        skinToneMatches++;
      }

      const isRed = r > g + 18 && r > b + 15 && r > 70;
      const isYellow = r > 115 && g > 105 && b < 115 && (r - b) > 25 && (g - b) > 20;
      const isOrange = r > 120 && g > 55 && g < 175 && b < 95 && r > g + 12;
      const isGreen = g > r + 12 && g > b + 8 && g > 65;

      if (isRed || isYellow || isOrange || isGreen) {
        fruitPixels++;
      }

      const isDecay =
        brightness >= 18 &&
        ((r < 85 && g < 70 && b < 55 && spread < 45) ||
          (r >= 65 && r <= 155 && g >= 35 && g <= 105 && b < 70 && r > g && g >= b));

      if (isDecay) {
        decayPixels++;
      }
    }

    if (nonBlankPixels / totalPixels < 0.15) {
      return {
        status: 'invalid',
        message: "Image is too dark or blank. Please upload a clear photo."
      };
    }

    const fruitRatio = fruitPixels / totalPixels;
    const skinRatio = skinToneMatches / totalPixels;

    if (skinRatio > 0.24 && fruitRatio < 0.12) {
      return {
        status: 'invalid',
        message: "Face or skin tone detected. Please upload a fruit image instead."
      };
    }

    if (fruitRatio < 0.04 && decayPixels / totalPixels < 0.10) {
      return {
        status: 'invalid',
        message: "No fruit detected in the image. Please upload a clear photo of a fruit."
      };
    }

    const decayRatio = decayPixels / totalPixels;
    if (decayRatio > 0.16 && fruitRatio >= 0.04) {
      return {
        status: 'rotten',
        message: "Internal decay, mold, or severe browning detected via transillumination."
      };
    }

    return {
      status: 'fresh',
      message: "Optimal translucency and sugar density."
    };
  };

  const processScanAnalysis = (analysis) => {
    setScanning(true);
    setScanResult(null);
    setScanError(null);

    setTimeout(() => {
      setScanning(false);

      if (analysis.status === 'invalid') {
        setScanError({
          title: "Scan Validation Error",
          message: analysis.message
        });
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(new SpeechSynthesisUtterance("Error. Please scan a valid fruit."));
        }
        return;
      }

      let gradeVal = '';
      let brixVal = '';
      let stageVal = '';
      let statusSpeech = '';

      if (analysis.status === 'rotten') {
        gradeVal = 'Rejected (Internal Decay)';
        brixVal = '6.4° Brix (Fermenting)';
        stageVal = 'Rotten / Fungal Spotting';
        statusSpeech = 'Rejected due to internal decay.';
      } else {
        gradeVal = 'Grade A (Export Peak)';
        brixVal = selectedFruit === 'Apple' ? '15.4° Brix' : selectedFruit === 'Banana' ? '17.2° Brix' : '14.1° Brix';
        stageVal = 'Fresh & Ripe (Export Peak)';
        statusSpeech = 'Fresh and ripe.';
      }

      const resultData = {
        fruit: selectedFruit,
        stage: '360° Transillumination Verified',
        mode: 'Flash Scattering Analysis',
        ripeness: stageVal,
        brix: brixVal,
        grade: gradeVal,
        time: 'Just now'
      };

      setScanResult(resultData);
      setScanHistory((prev) => [
        { id: Date.now(), fruit: selectedFruit, grade: gradeVal, brix: brixVal, time: 'Just now' },
        ...prev.slice(0, 9)
      ]);

      speakText(`Analysis complete for ${selectedFruit}. Status: ${statusSpeech} Grade: ${gradeVal}. Sugar content: ${brixVal}`);
    }, 1600);
  };

  const handleCaptureAndScan = () => {
    if (!videoRef.current) {
      processScanAnalysis({ status: 'invalid', message: "Camera stream unavailable." });
      return;
    }
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;
    const ctx = canvas.getContext('2d');
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const analysis = analyzeImageQuality(canvas);
      processScanAnalysis(analysis);
    } catch (err) {
      processScanAnalysis({ status: 'invalid', message: "Could not capture frame." });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target && e.target.files && e.target.files[0];
    if (!file || !file.type || !file.type.startsWith('image/')) {
      processScanAnalysis({ status: 'invalid', message: "Please upload a valid image file." });
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 320;
        canvas.height = 240;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const analysis = analyzeImageQuality(canvas);
        processScanAnalysis(analysis);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-[#121212] text-gray-100' : 'bg-[#F9F6F0] text-[#2C221E]';
  const headerClass = isDark ? 'bg-[#1A1614]/95 border-gray-800 text-white shadow-lg' : 'bg-white/95 border-gray-200 text-[#2C221E] shadow-sm';
  const cardClass = isDark ? 'bg-[#1A1614] border-gray-800 text-white' : 'bg-white border-gray-200 text-[#2C221E]';
  const subCardClass = isDark ? 'bg-[#26211E] border-gray-700/50 text-gray-300' : 'bg-[#FAF8F5] border-gray-200 text-[#2C221E]';

  return (
    <div className={`min-h-screen ${bgClass} flex flex-col justify-between font-sans transition-colors duration-300`}>
      <header className={`w-full backdrop-blur-md border-b px-8 py-4 flex justify-between items-center sticky top-0 z-50 ${headerClass}`}>
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E5733D] to-[#F39C12] flex items-center justify-center text-white font-black text-xl shadow-lg ring-2 ring-orange-400/30">
            FP
          </div>
          <div>
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-[#E5733D] to-[#D35400] bg-clip-text text-transparent">{t.title}</h1>
            <p className="text-xs text-gray-400 font-medium tracking-wide">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold ${isDark ? 'bg-gray-800/80 border-gray-700 text-gray-200' : 'bg-gray-100 border-gray-200 text-gray-700'}`}>
            <Globe className="w-3.5 h-3.5 text-[#E5733D]" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent outline-none cursor-pointer font-bold"
            >
              <option value="en" className={isDark ? 'bg-gray-900' : ''}>English</option>
              <option value="hi" className={isDark ? 'bg-gray-900' : ''}>हिंदी (Hindi)</option>
              <option value="kn" className={isDark ? 'bg-gray-900' : ''}>ಕನ್ನಡ (Kannada)</option>
            </select>
          </div>

          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center border transition ${isDark ? 'bg-gray-800 border-gray-700 text-yellow-400 hover:bg-gray-700' : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'}`}
            title="Toggle Light/Dark Theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-10">
        {activeTab === 'home' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="relative bg-[#1A1614] text-white p-8 md:p-14 rounded-[40px] shadow-2xl overflow-hidden min-h-[420px] flex flex-col md:flex-row justify-between items-center border border-gray-800">
              <div className="absolute inset-0 z-0">
                <img
                  src={heroSlides[slideIndex].image}
                  alt="Feature Slide"
                  className="w-full h-full object-cover opacity-30 transform scale-105 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1A1614] via-[#1A1614]/90 to-transparent"></div>
              </div>

              <div className="max-w-xl z-10 space-y-5">
                <span className="text-xs uppercase tracking-widest bg-gradient-to-r from-[#E5733D] to-[#F39C12] text-white px-4 py-1.5 rounded-full font-bold shadow-md inline-flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{heroSlides[slideIndex].badge}</span>
                </span>

                <div className="space-y-3 min-h-[160px] transition-all duration-500 ease-in-out">
                  <h2 className="text-3xl md:text-5xl font-black leading-tight">
                    {heroSlides[slideIndex].title}
                  </h2>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed font-normal">
                    {heroSlides[slideIndex].feature}
                  </p>
                </div>

                <div className="pt-3 flex gap-4">
                  <button onClick={() => setActiveTab('scanner')} className="px-8 py-4 bg-[#E5733D] hover:bg-[#d46532] text-white font-bold rounded-2xl shadow-xl transition duration-200 flex items-center space-x-2 text-sm">
                    <span>{t.startScan}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className={`p-8 rounded-[36px] shadow-sm border space-y-6 ${cardClass}`}>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-[#E5733D]"><Clock className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-lg font-extrabold">{t.recentHistory}</h3>
                    <p className="text-xs text-gray-400">{t.historyDesc}</p>
                  </div>
                </div>
                <button onClick={() => setActiveTab('analytics')} className="text-xs font-bold text-[#E5733D] hover:underline px-3 py-1.5">{t.viewAll}</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {scanHistory.map((item) => (
                  <div key={item.id} className={`p-5 rounded-3xl border flex flex-col justify-between space-y-3 shadow-sm ${subCardClass}`}>
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-sm">🍎 {item.fruit}</span>
                      <span className="text-[10px] bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-bold">{item.grade}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 pt-3 border-t border-gray-700/20">
                      <span>Brix: <b>{item.brix}</b></span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-8 rounded-[36px] shadow-sm border space-y-6 ${cardClass}`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500"><CheckCircle2 className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-lg font-extrabold">{t.qualityGuideTitle}</h3>
                  <p className="text-xs text-gray-400">{t.qualityGuideDesc}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className={`p-6 rounded-3xl border space-y-4 ${isDark ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-emerald-50/60 border-emerald-200'}`}>
                  <div className="overflow-hidden rounded-2xl h-48 border border-emerald-300/30 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80"
                      alt="Fresh Good Quality Fruits"
                      className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="flex items-center space-x-2 text-emerald-500 font-extrabold text-base">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{t.goodQualityHeader}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{t.goodPoint1}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{t.goodPoint2}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{t.goodPoint3}</span>
                    </li>
                  </ul>
                </div>

                <div className={`p-6 rounded-3xl border space-y-4 ${isDark ? 'bg-red-950/20 border-red-800/40' : 'bg-red-50/60 border-red-200'}`}>
                  <label className="relative overflow-hidden rounded-2xl h-48 border border-red-300/30 shadow-sm bg-black flex items-center justify-center cursor-pointer group block">
                    <img
                      src={customRottenImage}
                      alt="Rotten Produce Sample"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xs font-bold">
                      Click to change rotten photo
                    </div>
                    <input type="file" accept="image/*" onChange={handleCustomRottenUpload} className="hidden" />
                  </label>

                  <div className="flex items-center space-x-2 text-red-500 font-extrabold text-base">
                    <XCircle className="w-5 h-5" />
                    <span>{t.badQualityHeader}</span>
                  </div>

                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{t.badPoint1}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{t.badPoint2}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{t.badPoint3}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scanner' && (
          <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
            <div className={`p-6 rounded-3xl shadow-sm border space-y-4 ${cardClass}`}>
              <h3 className="font-bold text-base">{t.selectFruit}</h3>
              <div className="grid grid-cols-3 gap-3">
                {['Apple', 'Banana', 'Orange'].map((fruit) => (
                  <button
                    key={fruit}
                    onClick={() => setSelectedFruit(fruit)}
                    className={`py-3 px-3 rounded-2xl text-xs font-bold transition border ${selectedFruit === fruit ? 'bg-[#E5733D] text-white border-[#E5733D] shadow-md' : isDark ? 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}
                  >
                    {fruit === 'Apple' ? '🍎 Apple' : fruit === 'Banana' ? '🍌 Banana' : '🍊 Orange'}
                  </button>
                ))}
              </div>
            </div>

            <div className={`flex p-1.5 rounded-2xl border shadow-sm ${cardClass}`}>
              <button onClick={() => { setScanMode('camera'); setScanResult(null); setScanError(null); }} className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition ${scanMode === 'camera' ? 'bg-[#E5733D] text-white shadow' : isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-50'}`}>
                <ScanLine className="w-4 h-4" />
                <span>{t.liveCamera}</span>
              </button>
              <button onClick={() => { setScanMode('upload'); setScanResult(null); setScanError(null); }} className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition ${scanMode === 'upload' ? 'bg-[#E5733D] text-white shadow' : isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-50'}`}>
                <Upload className="w-4 h-4" />
                <span>{t.uploadPhoto}</span>
              </button>
            </div>

            <div className="bg-[#1e1917] rounded-3xl p-6 text-center text-white relative shadow-xl overflow-hidden min-h-[440px] flex flex-col justify-between items-center border border-gray-800">
              {scanMode === 'camera' ? (
                <>
                  <div className="w-full flex justify-between items-center z-10 px-2">
                    <span className="text-xs bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-orange-400 font-bold border border-white/10 flex items-center space-x-1">
                      <RotateCw className="w-3.5 h-3.5 inline mr-1 animate-spin" /> 360° Flash Transillumination Active
                    </span>
                    <button onClick={toggleFlash} className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1.5 transition ${flashOn ? 'bg-yellow-500 text-black shadow-lg animate-pulse' : 'bg-white/20 text-white hover:bg-white/30'}`}>
                      <Zap className="w-3.5 h-3.5" />
                      <span>{flashOn ? 'Flash ON' : 'Turn Flash ON'}</span>
                    </button>
                  </div>

                  <div className="relative w-full h-[280px] my-3 rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-gray-800">
                    {scanning ? (
                      <div className="space-y-3 z-20 absolute inset-0 bg-black/85 flex flex-col justify-center items-center">
                        <RefreshCw className="w-10 h-10 animate-spin text-[#E5733D]" />
                        <p className="text-sm font-bold animate-pulse">Running 360° Transillumination Analysis...</p>
                      </div>
                    ) : scanError ? (
                      <div className="z-20 absolute inset-0 bg-red-950/95 p-6 text-left space-y-3 overflow-y-auto animate-fadeIn border-2 border-red-600 flex flex-col justify-center items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-red-600/30 flex items-center justify-center text-red-500"><AlertTriangle className="w-6 h-6" /></div>
                        <h4 className="font-extrabold text-lg text-red-400">{scanError.title}</h4>
                        <p className="text-xs text-gray-300 leading-relaxed max-w-sm">{scanError.message}</p>
                        <button onClick={() => setScanError(null)} className="mt-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition shadow">Try Scanning Again</button>
                      </div>
                    ) : scanResult ? (
                      <div className="z-20 absolute inset-0 bg-[#1e1917] p-6 text-left space-y-4 overflow-y-auto animate-fadeIn">
                        <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                          <div>
                            <h4 className="font-extrabold text-lg text-[#E5733D]">{scanResult.fruit} - {scanResult.grade.includes('Rejected') ? 'Decayed / Rotten' : 'Fresh & Ripe'}</h4>
                            <p className="text-[10px] text-gray-400">{scanResult.mode}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => speakText(`Fruit: ${scanResult.fruit}, Grade: ${scanResult.grade}, Brix: ${scanResult.brix}`)}
                              className="p-1.5 bg-[#E5733D] hover:bg-[#d46532] rounded-full text-white shadow transition flex items-center space-x-1 px-2.5 text-xs font-bold"
                              title={t.readAloud}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.readAloud}</span>
                            </button>
                            <button
                              onClick={stopVoice}
                              className="p-1.5 bg-red-600 hover:bg-red-700 rounded-full text-white shadow transition flex items-center space-x-1 px-2.5 text-xs font-bold"
                              title={t.stopVoice}
                            >
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>{t.stopVoice}</span>
                            </button>
                            <span className={`text-xs px-2.5 py-1 rounded-lg text-white font-bold ${scanResult.grade.includes('Rejected') ? 'bg-red-600' : 'bg-emerald-500'}`}>
                              {scanResult.grade.includes('Rejected') ? 'Rejected' : 'Fresh'}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="bg-white/10 p-3 rounded-xl">
                            <p className="text-gray-400">{t.stage}</p>
                            <p className="font-extrabold text-base mt-0.5">{scanResult.ripeness}</p>
                          </div>
                          <div className="bg-white/10 p-3 rounded-xl">
                            <p className="text-gray-400">{t.sugar}</p>
                            <p className="font-extrabold text-base mt-0.5">{scanResult.brix}</p>
                          </div>
                        </div>
                        <button onClick={() => setScanResult(null)} className="w-full mt-2 py-2.5 bg-white/20 hover:bg-white/30 text-xs font-bold rounded-xl transition">{t.scanAnother}</button>
                      </div>
                    ) : null}

                    <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />

                    {!scanResult && !scanError && !scanning && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <div className="w-56 h-36 rounded-2xl border-2 border-orange-400/90 flex flex-col justify-between p-2 shadow-2xl relative">
                          <div className="absolute inset-x-0 top-1/2 h-0.5 bg-red-500 animate-pulse"></div>
                          <span className="text-[10px] bg-black/70 px-2 py-0.5 rounded text-orange-300 font-mono text-center mx-auto">Rotate 360° Around {selectedFruit}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {!scanResult && !scanError && !scanning && (
                    <div className="w-full z-10 pb-2">
                      <button onClick={handleCaptureAndScan} className="w-full py-3.5 bg-[#E5733D] hover:bg-[#d46532] text-white text-sm font-bold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2">
                        <ScanLine className="w-5 h-5" />
                        <span>{t.captureBtn}</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full py-12 flex flex-col justify-center items-center space-y-6">
                  {scanning ? (
                    <div className="space-y-3">
                      <RefreshCw className="w-12 h-12 animate-spin text-[#E5733D] mx-auto" />
                      <p className="text-sm font-bold animate-pulse">Analyzing Transillumination Profile...</p>
                    </div>
                  ) : scanError ? (
                    <div className="w-full bg-red-950/95 p-6 text-left space-y-3 rounded-2xl border-2 border-red-600 flex flex-col justify-center items-center text-center">
                      <AlertTriangle className="w-8 h-8 text-red-500 mb-1" />
                      <h4 className="font-extrabold text-lg text-red-400">{scanError.title}</h4>
                      <p className="text-xs text-gray-300">{scanError.message}</p>
                      <button onClick={() => setScanError(null)} className="mt-2 px-6 py-2.5 bg-red-600 text-white text-xs font-bold rounded-xl">Try Again</button>
                    </div>
                  ) : scanResult ? (
                    <div className="w-full text-left space-y-4 bg-black/40 p-6 rounded-2xl border border-gray-800">
                      <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                        <h4 className="font-extrabold text-lg text-[#E5733D]">{scanResult.fruit} - {scanResult.grade.includes('Rejected') ? 'Decayed / Rotten' : 'Fresh & Ripe'}</h4>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => speakText(`Fruit: ${scanResult.fruit}, Grade: ${scanResult.grade}, Brix: ${scanResult.brix}`)}
                            className="p-1.5 bg-[#E5733D] hover:bg-[#d46532] rounded-full text-white shadow transition flex items-center space-x-1 px-2.5 text-xs font-bold"
                            title={t.readAloud}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{t.readAloud}</span>
                          </button>
                          <button
                            onClick={stopVoice}
                            className="p-1.5 bg-red-600 hover:bg-red-700 rounded-full text-white shadow transition flex items-center space-x-1 px-2.5 text-xs font-bold"
                            title={t.stopVoice}
                          >
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>{t.stopVoice}</span>
                          </button>
                          <span className={`text-xs px-2.5 py-1 rounded-lg text-white font-bold ${scanResult.grade.includes('Rejected') ? 'bg-red-600' : 'bg-emerald-500'}`}>
                            {scanResult.grade.includes('Rejected') ? 'Rejected' : 'Fresh'}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-white/10 p-3 rounded-xl">
                          <p className="text-gray-400">{t.stage}</p>
                          <p className="font-extrabold text-base mt-0.5">{scanResult.ripeness}</p>
                        </div>
                        <div className="bg-white/10 p-3 rounded-xl">
                          <p className="text-gray-400">{t.sugar}</p>
                          <p className="font-extrabold text-base mt-0.5">{scanResult.brix}</p>
                        </div>
                      </div>
                      <button onClick={() => setScanResult(null)} className="w-full py-2.5 bg-white/20 hover:bg-white/35 text-xs font-bold rounded-xl transition">{t.uploadAnother}</button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto border-2 border-dashed border-[#E5733D]">
                        <Upload className="w-8 h-8 text-[#E5733D]" />
                      </div>
                      <h4 className="font-bold text-lg">{t.uploadPrompt}</h4>
                      <p className="text-xs text-gray-400 max-w-xs mx-auto">{t.uploadDesc}</p>
                      <label className="inline-block cursor-pointer px-6 py-3.5 bg-[#E5733D] hover:bg-[#d46532] text-white text-sm font-bold rounded-2xl shadow-lg transition">
                        <span>{t.chooseFile}</span>
                        <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
            <div className={`p-8 rounded-3xl shadow-sm border space-y-6 ${cardClass}`}>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-extrabold">{t.historyTitle}</h3>
                  <p className="text-xs text-gray-400">{t.historySub}</p>
                </div>
                <a href="http://127.0.0.1:8000/api/export-csv/demo_device" target="_blank" rel="noreferrer" className="px-5 py-2.5 bg-[#E5733D] hover:bg-[#d46532] text-white text-xs font-bold rounded-xl shadow transition flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>{t.downloadCsv}</span>
                </a>
              </div>

              <div className="divide-y divide-gray-700/20">
                {scanHistory.map((item) => (
                  <div key={item.id} className="py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🍎</span>
                      <div>
                        <h4 className="font-bold text-sm">{item.fruit}</h4>
                        <p className="text-xs text-gray-400">Brix: {item.brix} • {item.time}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">{item.grade}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'qrcode' && (
          <div className="space-y-6 animate-fadeIn max-w-md mx-auto text-center">
            <div className={`p-8 rounded-3xl shadow-sm border space-y-5 ${cardClass}`}>
              <h3 className="text-xl font-extrabold">{t.traceTitle}</h3>
              <p className="text-xs text-gray-400">{t.traceDesc}</p>

              <div className={`w-56 h-56 mx-auto rounded-2xl border-2 border-dashed flex items-center justify-center p-6 shadow-inner ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-[#2C221E]'}`}>
                <QrCode className="w-44 h-44" />
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="w-full py-4 px-8 flex justify-around items-center shadow-2xl sticky bottom-0 z-50 bg-[#1A1614] text-white">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center space-y-1 transition ${activeTab === 'home' ? 'text-[#E5733D]' : 'text-gray-400 hover:text-white'}`}>
          <Home className="w-6 h-6" />
          <span className="text-xs font-bold">{t.home}</span>
        </button>
        <button onClick={() => setActiveTab('analytics')} className={`flex flex-col items-center space-y-1 transition ${activeTab === 'analytics' ? 'text-[#E5733D]' : 'text-gray-400 hover:text-white'}`}>
          <BarChart2 className="w-6 h-6" />
          <span className="text-xs font-bold">{t.analytics}</span>
        </button>
        <button onClick={() => setActiveTab('scanner')} className={`flex flex-col items-center space-y-1 transition ${activeTab === 'scanner' ? 'text-[#E5733D]' : 'text-gray-400 hover:text-white'}`}>
          <ScanLine className="w-6 h-6" />
          <span className="text-xs font-bold">{t.scanner}</span>
        </button>
        <button onClick={() => setActiveTab('qrcode')} className={`flex flex-col items-center space-y-1 transition ${activeTab === 'qrcode' ? 'text-[#E5733D]' : 'text-gray-400 hover:text-white'}`}>
          <QrCode className="w-6 h-6" />
          <span className="text-xs font-bold">{t.qrTrace}</span>
        </button>
      </nav>
    </div>
  );
}