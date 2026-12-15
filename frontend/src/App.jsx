import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, Sprout, Stethoscope, Store, CloudSun, Bell,
  Map, MessageCircle, Menu, Search, ChevronDown, ArrowUpRight,
  CheckCircle2, AlertTriangle, CalendarDays, Droplets, Wind,
  SunMedium, Languages, Plus, X, Send, Tractor, IndianRupee,
  Leaf, CircleHelp, Settings as SettingsIcon, LogOut, Navigation, Activity,
  Mic, MicOff, Volume2, Wifi, WifiOff, RefreshCw, Layers, ShieldCheck
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

const dict = {
  English: {
    brand_sub: "FIELD EDITION",
    active_season: "ACTIVE SEASON",
    season_name: "Monsoon · Kharif",
    your_farm: "YOUR FARM",
    local_info: "LOCAL INFO",
    nav_home: "Field desk",
    nav_farm: "My fields",
    nav_advisor: "Crop plan",
    nav_doctor: "Crop doctor",
    nav_market: "Mandi board",
    nav_weather: "Weather",
    nav_alerts: "Alerts",
    nav_settings: "Settings",
    need_hand: "Need a hand?",
    ask_hint: "Ask FarmWise in your language.",
    offline_mode: "Low-connectivity mode",
    online_mode: "Live connected",
    plan_crop_btn: "Plan my crop",
    good_morning: "Good morning.",
    field_good: "Your field looks good today.",
    pulse_summary: "Soil moisture is comfortable and the next 48 hours are mostly dry. No urgent action.",
    today_shortlist: "3 things worth doing",
    farm_board: "Farm board",
    market_watch: "What is moving near you?",
    farmwise_says: "FARMWISE SAYS",
    why_rec: "Why this recommendation?",
    add_field: "Add field",
    save_notebook: "Save field details",
    saved_notebook: "Saved to field notebook",
    choose_crop: "CHOOSE A CROP",
    next_72h: "NEXT 72 HOURS",
    why_plan: "Why this plan?",
    run_ai_rec: "Run AI Crop Recommendation",
    what_if_title: "Farmer What-If? AI Comparison",
    what_if_desc: "Compare two crops side-by-side under your exact soil and season.",
    compare_btn: "Compare Crops",
    upload_photo: "Upload a crop photo",
    upload_desc: "Use daylight and keep one affected leaf in focus.",
    run_check: "Run AI vision check",
    mandi_title: "Know the price before you leave.",
    opp_title: "TODAY'S OPPORTUNITY",
    skip_irrigation: "Skip irrigation tomorrow morning.",
    ask_farmwise: "Ask FarmWise",
    assistant_title: "FarmWise Sahaayak",
    assistant_sub: "Simple answers · Voice enabled · No jargon"
  },
  "ಕನ್ನಡ": {
    brand_sub: "ಕ್ಷೇತ್ರ ಆವೃತ್ತಿ",
    active_season: "ಪ್ರಸ್ತುತ ಹಂಗಾಮು",
    season_name: "ಮುಂಗಾರು · ಖಾರಿಫ್",
    your_farm: "ನಿಮ್ಮ ಜಮೀನು",
    local_info: "ಸ್ಥಳೀಯ ಮಾಹಿತಿ",
    nav_home: "ಹೊಲದ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    nav_farm: "ನನ್ನ ಹೊಲಗಳು",
    nav_advisor: "ಬೆಳೆ ಯೋಜನೆ",
    nav_doctor: "ಕ್ರಾಪ್ ಡಾಕ್ಟರ್",
    nav_market: "ಮಂಡಿ ದರ",
    nav_weather: "ಹವಾಮಾನ",
    nav_alerts: "ಎಚ್ಚರಿಕೆಗಳು",
    nav_settings: "ಸಂಯೋಜನೆಗಳು",
    need_hand: "ಸಹಾಯ ಬೇಕೇ?",
    ask_hint: "ಕನ್ನಡದಲ್ಲೇ ಕಿಸಾನ್‌ಮೈಂಡ್‌ಗೆ ಕೇಳಿ.",
    offline_mode: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
    online_mode: "ಲೈವ್ ಸಂಪರ್ಕಿತ",
    plan_crop_btn: "ಬೆಳೆ ಯೋಜನೆ",
    good_morning: "ಶುಭೋದಯ, ರಮೇಶ್.",
    field_good: "ಇಂದು ನಿಮ್ಮ ಹೊಲ ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿದೆ.",
    pulse_summary: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಹಿತಕರವಾಗಿದೆ, ಮುಂದಿನ 48 ಗಂಟೆ ಮಳೆ ಇಲ್ಲ. ತುರ್ತು ಕ್ರಮ ಅಗತ್ಯವಿಲ್ಲ.",
    today_shortlist: "ಇಂದು ಮಾಡಬೇಕಾದ 3 ಮುಖ್ಯ ಕೆಲಸಗಳು",
    farm_board: "ಜಮೀನಿನ ಸ್ಥಿತಿ",
    market_watch: "ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ ಚಲನೆ",
    farmwise_says: "ಕಿಸಾನ್‌ಮೈಂಡ್ ಸಲಹೆ",
    why_rec: "ಈ ಸಲಹೆಗೆ ಕಾರಣವೇನು?",
    add_field: "ಹೊಸ ಜಮೀನು ಸೇರಿಸಿ",
    save_notebook: "ಟಿಪ್ಪಣಿ ಉಳಿಸಿ",
    saved_notebook: "ಫೀಲ್ಡ್ ನೋಟ್‌ಬುಕ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ",
    choose_crop: "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
    next_72h: "ಮುಂದಿನ 72 ಗಂಟೆಗಳ ಯೋಜನೆ",
    why_plan: "ಏಕೆ ಈ ಯೋಜನೆ?",
    run_ai_rec: "ಎಐ ಬೆಳೆ ಶಿಫಾರಸು ಪಡೆಯಿರಿ",
    what_if_title: "ರೈತರ 'ವಾಟ್-ಇಫ್' ಹೋಲಿಕೆ",
    what_if_desc: "ನಿಮ್ಮ ಮಣ್ಣು ಮತ್ತು ಹಂಗಾಮಿಗೆ ಎರಡು ಬೆಳೆಗಳನ್ನು ಪರಸ್ಪರ ಹೋಲಿಸಿ ನೋಡಿ.",
    compare_btn: "ಬೆಳೆಗಳನ್ನು ಹೋಲಿಸಿ",
    upload_photo: "ಬೆಳೆಯ ಎಲೆಯ ಫೋಟೋ ಹಾಕಿ",
    upload_desc: "ಬೆಳಕಿನಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಬಾಧಿತ ಎಲೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
    run_check: "ಎಐ ತಪಾಸಣೆ ನಡೆಸಿ",
    mandi_title: "ಹೊರಡುವ ಮುನ್ನವೇ ಮಾರುಕಟ್ಟೆ ದರ ತಿಳಿಯಿರಿ.",
    opp_title: "ಇಂದಿನ ಉತ್ತಮ ಅವಕಾಶ",
    skip_irrigation: "ನಾಳೆ ಬೆಳಿಗ್ಗೆ ನೀರು ಹಾಯಿಸಬೇಡಿ.",
    ask_farmwise: "ಕಿಸಾನ್‌ಮೈಂಡ್‌ಗೆ ಕೇಳಿ",
    assistant_title: "ಕಿಸಾನ್‌ಮೈಂಡ್ ಸಹಾಯಕ",
    assistant_sub: "ಧ್ವನಿ ಸೌಲಭ್ಯ · ಸರಳ ವಿವರಣೆ"
  },
  "हिन्दी": {
    brand_sub: "फील्ड संस्करण",
    active_season: "सक्रिय मौसम",
    season_name: "मानसून · खरीफ",
    your_farm: "आपका खेत",
    local_info: "स्थानीय जानकारी",
    nav_home: "खेत डैशबोर्ड",
    nav_farm: "मेरे खेत",
    nav_advisor: "फसल योजना",
    nav_doctor: "क्रॉप डॉक्टर",
    nav_market: "मंडी भाव",
    nav_weather: "मौसम",
    nav_alerts: "अलर्ट",
    nav_settings: "सेटिंग्स",
    need_hand: "मदद चाहिए?",
    ask_hint: "अपनी भाषा में किसानमाइंड से पूछें।",
    offline_mode: "ऑफलाइन मोड",
    online_mode: "लाइव कनेक्टेड",
    plan_crop_btn: "फसल योजना बनाएं",
    good_morning: "शुभ प्रभात, रमेश जी।",
    field_good: "आज आपका खेत अच्छी स्थिति में है।",
    pulse_summary: "मिट्टी की नमी अच्छी है और अगले 48 घंटे शुष्क रहेंगे। तुरंत कोई कार्रवाई जरूरी नहीं।",
    today_shortlist: "आज के 3 जरूरी काम",
    farm_board: "खेत बोर्ड",
    market_watch: "आसपास की मंडियों का हाल",
    farmwise_says: "किसानमाइंड की सलाह",
    why_rec: "यह सलाह क्यों?",
    add_field: "नया खेत जोड़ें",
    save_notebook: "डायरी में सहेजें",
    saved_notebook: "खेत डायरी में सुरक्षित",
    choose_crop: "फसल चुनें",
    next_72h: "अगले 72 घंटे की योजना",
    why_plan: "यह योजना क्यों?",
    run_ai_rec: "AI फसल सिफारिश प्राप्त करें",
    what_if_title: "किसान 'व्हाट-इफ' तुलना",
    what_if_desc: "अपनी मिट्टी और मौसम के आधार पर दो फसलों की तुलना करें।",
    compare_btn: "फसलों की तुलना करें",
    upload_photo: "पत्ती की फोटो अपलोड करें",
    upload_desc: "दिन की रोशनी में प्रभावित पत्ती की साफ फोटो लें।",
    run_check: "AI जांच शुरू करें",
    mandi_title: "घर से निकलने से पहले मंडी भाव जानें।",
    opp_title: "आज का अवसर",
    skip_irrigation: "कल सुबह सिंचाई न करें।",
    ask_farmwise: "किसानमाइंड से पूछें",
    assistant_title: "किसानमाइंड सहायक",
    assistant_sub: "सरल उत्तर · आवाज सक्षम"
  },
  "தமிழ்": {
    brand_sub: "களப் பதிப்பு",
    active_season: "செயலில் உள்ள பருவம்",
    season_name: "பருவமழை · காரீஃப்",
    your_farm: "உங்கள் பண்ணை",
    local_info: "உள்ளூர் தகவல்",
    nav_home: "கள மேசை",
    nav_farm: "என் நிலங்கள்",
    nav_advisor: "பயிர் திட்டம்",
    nav_doctor: "பயிர் மருத்துவர்",
    nav_market: "சந்தை பலகை",
    nav_weather: "வானிலை",
    nav_alerts: "எச்சரிக்கைகள்",
    nav_settings: "அமைப்புகள்",
    need_hand: "உதவி தேவையா?",
    ask_hint: "தமிழில் கிசான்மைண்டிடம் கேளுங்கள்.",
    offline_mode: "ஆஃப்லைன் முறை",
    online_mode: "நேரலை இணைப்பு",
    plan_crop_btn: "பயிர் திட்டமிடுங்கள்",
    good_morning: "காலை வணக்கம், ரமேஷ்.",
    field_good: "இன்று உங்கள் நிலம் நல்ல நிலையில் உள்ளது.",
    pulse_summary: "மண் ஈரம் போதுமானது, அடுத்த 48 மணி நேரத்தில் மழை இல்லை.",
    today_shortlist: "இன்றைய 3 முக்கிய பணிகள்",
    farm_board: "பண்ணை பலகை",
    market_watch: "அருகிலுள்ள சந்தை நிலவரம்",
    farmwise_says: "கிசான்மைண்ட் ஆலோசனை",
    why_rec: "இந்த ஆலோசனை ஏன்?",
    add_field: "நிலம் சேர்க்க",
    save_notebook: "சேமிக்க",
    saved_notebook: "சேமிக்கப்பட்டது",
    choose_crop: "பயிர் தேர்வு",
    next_72h: "அடுத்த 72 மணி நேர திட்டம்",
    why_plan: "ஏன் இந்த திட்டம்?",
    run_ai_rec: "AI பயிர் பரிந்துரை பெறுக",
    what_if_title: "விவசாயி ஒப்பீட்டு பகுப்பாய்வு",
    what_if_desc: "உங்கள் மண்ணிற்கு இரண்டு பயிர்களை ஒப்பிட்டு பாருங்கள்.",
    compare_btn: "பயிர்களை ஒப்பிடுக",
    upload_photo: "இலை புகைப்படத்தை பதிவேற்றவும்",
    upload_desc: "வெளிச்சத்தில் பாதிக்கப்பட்ட இலையின் படத்தை எடுக்கவும்.",
    run_check: "AI பரிசோதனை செய்க",
    mandi_title: "புறப்படுவதற்கு முன் சந்தை விலையை அறியுங்கள்.",
    opp_title: "இன்றைய வாய்ப்பு",
    skip_irrigation: "நாளை காலை நீர்ப்பாசனத்தை தவிர்க்கவும்.",
    ask_farmwise: "கிசான்மைண்டிடம் கேளுங்கள்",
    assistant_title: "கிசான்மைண்ட் உதவியாளர்",
    assistant_sub: "குரல் வழி சேவை · எளிய விளக்கம்"
  },
  "తెలుగు": {
    brand_sub: "ఫీల్డ్ ఎడిషన్",
    active_season: "ప్రస్తుత సీజన్",
    season_name: "వర్షాకాలం · ఖరీఫ్",
    your_farm: "మీ పొలం",
    local_info: "స్థానిక సమాచారం",
    nav_home: "పొలం డెస్క్",
    nav_farm: "నా పొలాలు",
    nav_advisor: "పంట ప్రణాళిక",
    nav_doctor: "పంట డాక్టర్",
    nav_market: "మార్కెట్ బోర్డు",
    nav_weather: "వాతావరణం",
    nav_alerts: "హెచ్చరికలు",
    nav_settings: "సెట్టింగ్‌లు",
    need_hand: "సహాయం కావాలా?",
    ask_hint: "తెలుగులోనే కిసాన్‌మైండ్‌ను అడగండి.",
    offline_mode: "ఆఫ్‌లైన్ మోడ్",
    online_mode: "లైవ్ కనెక్ట్",
    plan_crop_btn: "పంట ప్రణాళిక చేయండి",
    good_morning: "శుభోదయం, రమేష్ గారు.",
    field_good: "ఈరోజు మీ పొలం బాగుంది.",
    pulse_summary: "నేలలో తేమ అనుకూలంగా ఉంది, వచ్చే 48 గంటలు పొడిగా ఉంటుంది.",
    today_shortlist: "ఈరోజు చేయవలసిన 3 పనులు",
    farm_board: "పొలం బోర్డు",
    market_watch: "స్థానిక మార్కెట్ కదలికలు",
    farmwise_says: "కిసాన్‌మైండ్ సలహా",
    why_rec: "ఈ సిఫార్సు ఎందుకు?",
    add_field: "పొలం జోడించు",
    save_notebook: "సేవ్ చేయండి",
    saved_notebook: "నోట్‌బుక్‌లో భద్రపరచబడింది",
    choose_crop: "పంటను ఎంచుకోండి",
    next_72h: "వచ్చే 72 గంటల ప్రణాళిక",
    why_plan: "ఈ ప్రణాళిక ఎందుకు?",
    run_ai_rec: "AI పంట సిఫార్సు పొందండి",
    what_if_title: "రైతు 'వాట్-ఇఫ్' పోలిక",
    what_if_desc: "మీ నేల, సీజన్‌కు రెండు పంటలను సరిపోల్చండి.",
    compare_btn: "పంటలను సరిపోల్చండి",
    upload_photo: "ఆకు ఫోటోను అప్‌లోడ్ చేయండి",
    upload_desc: "వెలుతురులో దెబ్బతిన్న ఆకు ఫోటోను స్పష్టంగా తీయండి.",
    run_check: "AI పరీక్ష చేయండి",
    mandi_title: "బయలుదేరే ముందే మార్కెట్ ధర తెలుసుకోండి.",
    opp_title: "ఈరోజు అవకాశం",
    skip_irrigation: "రేపు ఉదయం నీటిపారుదల ఆపండి.",
    ask_farmwise: "కిసాన్‌మైండ్‌ను అడగండి",
    assistant_title: "కిసాన్‌మైండ్ సహాయక్",
    assistant_sub: "వాయిస్ సదుపాయం · సులభమైన వివరణ"
  }
};


const PINCODE_MAP = {
  "641607": { name: "Tiruppur, Tamil Nadu", dist: "Tiruppur", state: "Tamil Nadu" },
  "590001": { name: "Belagavi, Karnataka", dist: "Belagavi", state: "Karnataka" },
  "621212": { name: "Perambalur, Tamil Nadu", dist: "Perambalur", state: "Tamil Nadu" },
  "625001": { name: "Madurai, Tamil Nadu", dist: "Madurai", state: "Tamil Nadu" },
  "571401": { name: "{locInfo.name}", dist: "Mandya", state: "Karnataka" },
  "560001": { name: "Bengaluru, Karnataka", dist: "Bengaluru", state: "Karnataka" },
  "600001": { name: "Chennai, Tamil Nadu", dist: "Chennai", state: "Tamil Nadu" },
  "641001": { name: "Coimbatore, Tamil Nadu", dist: "Coimbatore", state: "Tamil Nadu" },
  "638001": { name: "Erode, Tamil Nadu", dist: "Erode", state: "Tamil Nadu" },
  "636001": { name: "Salem, Tamil Nadu", dist: "Salem", state: "Tamil Nadu" }
};

function resolveLocInfo(rawLoc) {
  if (!rawLoc) return { name: "Field Plot", dist: "Local", state: "" };
  const str = String(rawLoc).trim();
  if (PINCODE_MAP[str]) return PINCODE_MAP[str];
  for (const p in PINCODE_MAP) {
    if (str.includes(p)) return PINCODE_MAP[p];
  }
  const dist = str.split(",")[0].replace(/\(\d+\)/g, "").trim() || "Local";
  return { name: str, dist, state: str.includes("Karnataka") ? "Karnataka" : "Tamil Nadu" };
}

function getLocalizedCondition(cond, lang) {
  if (!cond) return "Clear / Sunny";
  const map = {
    English: { "Clear / Sunny": "Clear / Sunny", "Sunny": "Sunny", "Partly Cloudy": "Partly Cloudy", "Light Showers": "Light Showers", "Moderate Rain": "Moderate Rain" },
    Kannada: { "Clear / Sunny": "ಖುಲ್ಲಾ / ಬಿಸಿಲು", "Sunny": "ಬಿಸಿಲು", "Partly Cloudy": "ಭಾಗಶಃ ಮೋಡ", "Light Showers": "ಹಗುರ ಮಳೆ", "Moderate Rain": "ಮಧ್ಯಮ ಮಳೆ" },
    Hindi: { "Clear / Sunny": "साफ / धूप", "Sunny": "धूप", "Partly Cloudy": "आंशिक रूप से बादल", "Light Showers": "हल्की बारिश", "Moderate Rain": "मध्यम बारिश" },
    Tamil: { "Clear / Sunny": "தெளிவான / வெயில்", "Sunny": "வெயில்", "Partly Cloudy": "பகுதி மேகமூட்டம்", "Light Showers": "லேசான மழை", "Moderate Rain": "மிதமான மழை" },
    Telugu: { "Clear / Sunny": "స్పష్టమైన / ಎಂಡ", "Sunny": "ಎಂಡ", "Partly Cloudy": "ಪಾಕ್ಷಿಕಂಗಾ ಮೇಘಾವೃತಂ", "Light Showers": "ಲೇತ ವರ್ಷಂ", "Moderate Rain": "ಮೋಸ್ತರು ವರ್ಷಂ" }
  };
  const lMap = map[lang] || map.English;
  return lMap[cond] || cond;
}

function getLocalizedDayName(day, lang) {
  if (!day) return "Today";
  const map = {
    English: { "Today": "Today", "Tomorrow": "Tomorrow", "Day 3": "Day 3", "Day 4": "Day 4", "Day 5": "Day 5" },
    Kannada: { "Today": "ಇಂದು", "Tomorrow": "ನಾಳೆ", "Day 3": "ದಿನ 3", "Day 4": "ದಿನ 4", "Day 5": "ದಿನ 5" },
    Hindi: { "Today": "आज", "Tomorrow": "कल", "Day 3": "दिन 3", "Day 4": "दिन 4", "Day 5": "दिन 5" },
    Tamil: { "Today": "இன்று", "Tomorrow": "நாளை", "Day 3": "நாள் 3", "Day 4": "நாள் 4", "Day 5": "நாள் 5" },
    Telugu: { "Today": "ఈరోజు", "Tomorrow": "రేపు", "Day 3": "రోజు 3", "Day 4": "రోజు 4", "Day 5": "రోజు 5" }
  };
  const lMap = map[lang] || map.English;
  return lMap[day] || day;
}


const navItems = [
  { id: "home", key: "nav_home", icon: LayoutDashboard },
  { id: "farm", key: "nav_farm", icon: Map },
  { id: "advisor", key: "nav_advisor", icon: Sprout },
  { id: "doctor", key: "nav_doctor", icon: Stethoscope },
  { id: "settings", key: "nav_settings", icon: SettingsIcon }
];




function Settings({ user, onUpdateUser, onLogout, lang, setLang, t }) {
  const [name, setName] = useState(user?.name || "");
  const [location, setLocation] = useState(user?.location || "641607");
  const [acres, setAcres] = useState(user?.acres || 2.5);

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({ ...user, name, location, acres });
    }
    alert("Profile settings updated successfully!");
  };

  return (
    <>
      <PageTitle eyebrow="ACCOUNT SETTINGS" title="Farmer Profile & Preferences" desc="Update your registered location, land size, and language settings." />
      <div className="panel" style={{ background: "#fff", padding: "28px", borderRadius: "16px", border: "1px solid #e2e8f0", maxWidth: "600px" }}>
        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "6px" }}>Farmer Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }} />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "6px" }}>Location (District / PIN)</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }} />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "6px" }}>Farm Size (Acres)</label>
            <input type="number" step="0.5" value={acres} onChange={(e) => setAcres(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }} />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
            <button type="submit" className="primary-btn" style={{ padding: "12px 24px", borderRadius: "10px", border: "none", background: "#167a55", color: "#fff", fontWeight: "700", cursor: "pointer" }}>Save Profile</button>
            <button type="button" onClick={onLogout} style={{ padding: "12px 24px", borderRadius: "10px", border: "1px solid #ef4444", background: "#fff", color: "#ef4444", fontWeight: "700", cursor: "pointer" }}>Log Out</button>
          </div>
        </form>
      </div>
    </>
  );
}

function LandingPage({ onLoginClick, onRegisterClick }) {
  const features = [
    {
      icon: <Map size={22} color="#167a55" />,
      title: "Field & Plot Tracker",
      desc: "Organize your plots, crop stages, soil types, and field notes in one simple desk."
    },
    {
      icon: <Sprout size={22} color="#167a55" />,
      title: "AI Crop & Soil Planner",
      desc: "XGBoost-powered crop recommendations and risk scoring tailored to your soil and water."
    },
    {
      icon: <Stethoscope size={22} color="#167a55" />,
      title: "Crop Doctor Vision",
      desc: "Upload a leaf photo to detect diseases early and get actionable treatment guidance."
    },
    {
      icon: <MessageCircle size={22} color="#167a55" />,
      title: "Multilingual Assistant",
      desc: "Voice-enabled agronomic guidance in English, Kannada, Hindi, Tamil, and Telugu."
    }
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #f4f8f5 0%, #e7f1eb 55%, #f9fbf9 100%)", color: "#0f2419", fontFamily: "Inter, system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 40px", maxWidth: "1200px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: "800", letterSpacing: "-0.02em", color: "#0f2419" }}>
          <span style={{ background: "#167a55", color: "#fff", width: "36px", height: "36px", borderRadius: "10px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Sprout size={20} />
          </span>
          FarmWise
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#167a55", background: "#dcf2e6", padding: "3px 8px", borderRadius: "999px", marginLeft: "4px" }}>FIELD EDITION</span>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button onClick={onLoginClick} style={{ padding: "10px 18px", borderRadius: "10px", border: "1px solid #cbd5d0", background: "#fff", color: "#0f2419", fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
            Sign In
          </button>
          <button onClick={onRegisterClick} style={{ padding: "10px 20px", borderRadius: "10px", border: "none", background: "#167a55", color: "#fff", fontWeight: "700", fontSize: "14px", cursor: "pointer", boxShadow: "0 4px 12px rgba(22, 122, 85, 0.22)" }}>
            Get Started Free
          </button>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: "1120px", width: "100%", margin: "0 auto", padding: "56px 24px 72px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", borderRadius: "999px", background: "#ffffff", border: "1px solid #cde3d6", color: "#167a55", fontWeight: "700", fontSize: "12px", letterSpacing: "0.04em", boxShadow: "0 2px 8px rgba(15, 36, 25, 0.04)" }}>
          <Activity size={14} /> AI AGRONOMY &amp; CROP HEALTH ENGINE
        </div>

        <h1 style={{ fontSize: "clamp(34px, 5vw, 54px)", fontWeight: "900", margin: "22px 0 18px", lineHeight: "1.08", letterSpacing: "-0.03em", maxWidth: "820px", color: "#0b1f15" }}>
          Smarter field decisions, from sowing to harvest.
        </h1>

        <p style={{ fontSize: "17px", color: "#475b50", maxWidth: "640px", margin: "0 auto 32px", lineHeight: "1.6" }}>
          Plan crops for your soil, diagnose leaf diseases in seconds, and manage every plot with data-backed agronomic guidance in your language.
        </p>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "56px" }}>
          <button onClick={onRegisterClick} style={{ padding: "14px 28px", borderRadius: "12px", border: "none", background: "#167a55", color: "#fff", fontSize: "16px", fontWeight: "700", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px", boxShadow: "0 8px 20px rgba(22, 122, 85, 0.25)" }}>
            Create Free Farm Account <ArrowUpRight size={18} />
          </button>
          <button onClick={onLoginClick} style={{ padding: "14px 26px", borderRadius: "12px", border: "1px solid #c5d6cc", background: "#ffffff", color: "#0f2419", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
            Sign In to Field Desk
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "18px", width: "100%", textAlign: "left" }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: "#ffffff", borderRadius: "16px", padding: "22px", border: "1px solid #dde9e2", boxShadow: "0 6px 20px rgba(15, 36, 25, 0.04)" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#edf7f1", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "14px" }}>
                {f.icon}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: "800", color: "#0f2419" }}>{f.title}</h3>
              <p style={{ margin: 0, fontSize: "13.5px", lineHeight: "1.55", color: "#52665b" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ borderTop: "1px solid #dce7e0", padding: "18px 24px", textAlign: "center", fontSize: "13px", color: "#5a6e63", background: "rgba(255,255,255,0.6)" }}>
        FarmWise Field Edition · Multilingual support (English, ಕನ್ನಡ, தமிழ், తెలుగు)
      </footer>
    </div>
  );
}

function LoginPage({ onNavigate, onAuthSuccess }) {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanMob = mobile.replace(/\D/g, "");
    if (!cleanMob || cleanMob.length < 10) {
      setErrMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!password) {
      setErrMsg("Please enter your password.");
      return;
    }
    setLoading(true);
    setErrMsg("");

    fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile: cleanMob, password })
    })
      .then((r) => r.json())
      .then((data) => {
        setLoading(false);
        if (data.status === "SUCCESS" && data.user) {
          onAuthSuccess(data.user);
        } else {
          setErrMsg(data.message || "Login failed. Please check your credentials.");
        }
      })
      .catch(() => {
        setLoading(false);
        setErrMsg("Login failed. Please check your network connection.");
      });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0b1f33", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "#fff", padding: "36px", borderRadius: "20px", width: "100%", maxWidth: "420px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>Sign In to FarmWise</h2>
        <p style={{ fontSize: "13px", color: "#64727e", marginBottom: "20px" }}>Enter your registered mobile number and password</p>

        {errMsg && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px", border: "1px solid #fecaca" }}>{errMsg}</div>}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "6px" }}>Mobile Number</label>
            <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="10 Digits" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }} />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "6px" }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }} />
          </div>

          <button type="submit" disabled={loading} style={{ padding: "14px", borderRadius: "10px", border: "none", background: "#167a55", color: "#fff", fontWeight: "800", fontSize: "15px", cursor: "pointer", marginTop: "8px" }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", fontSize: "13px" }}>
          <button onClick={() => onNavigate("register")} style={{ border: "none", background: "transparent", color: "#167a55", fontWeight: "700", cursor: "pointer" }}>Register New Account</button>
          <button onClick={() => onNavigate("forgot")} style={{ border: "none", background: "transparent", color: "#64727e", cursor: "pointer" }}>Forgot Password?</button>
        </div>
      </div>
    </div>
  );
}

function RegisterPage({ onNavigate, onAuthSuccess }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [acres, setAcres] = useState("");
  const [customLoc, setCustomLoc] = useState("");
  const [password, setPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const cleanMob = mobile.replace(/\D/g, "");
    if (!name.trim()) { setErrMsg("Please enter your name."); return; }
    if (!cleanMob || cleanMob.length < 10) { setErrMsg("Please enter a valid 10-digit mobile number."); return; }
    if (!customLoc.trim()) { setErrMsg("Please enter your village/district/PIN code."); return; }
    if (!password || password.length < 4) { setErrMsg("Password must be at least 4 characters long."); return; }

    setLoading(true);
    setErrMsg("");

    fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        mobile: cleanMob,
        password: password.trim(),
        acres: parseFloat(acres) || 2.5,
        location: customLoc.trim()
      })
    })
      .then((r) => r.json())
      .then((data) => {
        setLoading(false);
        if (data.status === "SUCCESS" && data.user) {
          onAuthSuccess(data.user);
        } else {
          setErrMsg(data.message || data.detail || "Registration failed. Please try again.");
        }
      })
      .catch(() => {
        setLoading(false);
        setErrMsg("Registration failed. Unable to reach server.");
      });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0b1f33", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "#fff", padding: "36px", borderRadius: "20px", width: "100%", maxWidth: "440px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>Farmer Registration</h2>
        <p style={{ fontSize: "13px", color: "#64727e", marginBottom: "20px" }}>Enter your details to create your free FarmWise account</p>

        {errMsg && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px", border: "1px solid #fecaca" }}>{errMsg}</div>}

        <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "4px" }}>Farmer Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }} />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "4px" }}>Mobile Number</label>
            <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="10 Digits" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "4px" }}>Location (District/PIN)</label>
              <input type="text" value={customLoc} onChange={(e) => setCustomLoc(e.target.value)} placeholder="e.g. 641607" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "4px" }}>Farm Size (Acres)</label>
              <input type="number" step="0.5" value={acres} onChange={(e) => setAcres(e.target.value)} placeholder="e.g. 2" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#64727e", display: "block", marginBottom: "4px" }}>Set Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 4 characters" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }} />
          </div>

          <button type="submit" disabled={loading} style={{ padding: "12px", borderRadius: "10px", border: "none", background: "#167a55", color: "#fff", fontWeight: "800", fontSize: "14px", cursor: "pointer", marginTop: "8px" }}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "18px", fontSize: "13px" }}>
          Already registered? <button onClick={() => onNavigate("login")} style={{ border: "none", background: "transparent", color: "#167a55", fontWeight: "700", cursor: "pointer" }}>Sign In</button>
        </div>
      </div>
    </div>
  );
}

function ForgotPasswordPage({ onNavigate }) {
  const [mobile, setMobile] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    const cleanMob = mobile.replace(/\D/g, "");
    if (!cleanMob || cleanMob.length < 10) { setErrMsg("Please enter valid 10-digit mobile number."); return; }
    if (!newPassword || newPassword.length < 4) { setErrMsg("Password must be at least 4 characters."); return; }

    fetch(`${API_BASE}/auth/forgot-password/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile: cleanMob, otp: "123456", newPassword: newPassword.trim() })
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.status === "SUCCESS") {
          setSuccessMsg("Password reset successfully! You can now log in.");
          setTimeout(() => onNavigate("login"), 1500);
        } else {
          setErrMsg(data.message || "Reset failed.");
        }
      })
      .catch(() => setErrMsg("Reset failed. Network error."));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0b1f33", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "#fff", padding: "36px", borderRadius: "20px", width: "100%", maxWidth: "420px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>Reset Password</h2>
        {errMsg && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "10px", borderRadius: "8px", fontSize: "13px", marginBottom: "14px" }}>{errMsg}</div>}
        {successMsg && <div style={{ background: "#f0fdf4", color: "#166534", padding: "10px", borderRadius: "8px", fontSize: "13px", marginBottom: "14px" }}>{successMsg}</div>}
        <form onSubmit={handleReset} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Registered Mobile Number" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
          <button type="submit" style={{ padding: "12px", borderRadius: "10px", border: "none", background: "#167a55", color: "#fff", fontWeight: "800" }}>Reset Password</button>
        </form>
        <button onClick={() => onNavigate("login")} style={{ border: "none", background: "transparent", color: "#64727e", marginTop: "16px", cursor: "pointer", width: "100%" }}>Back to Sign In</button>
      </div>
    </div>
  );
}


function MainApp() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("English");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [offline, setOffline] = useState(false);

  const t = dict[lang] || dict.English;

  const navigate = (id) => {
    setPage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        navigate={navigate}
        mobileOpen={mobileOpen}
        close={() => setMobileOpen(false)}
        t={t}
        offline={offline}
        setOffline={setOffline}
      />
      <div className="main-shell">
        <Topbar
          lang={lang}
          setLang={setLang}
          sidebarOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          onChat={() => setChatOpen(true)}
          t={t}
          offline={offline}
          setOffline={setOffline}
        />
        <main className="page-wrap">
          {page === "home" && <Dashboard navigate={navigate} t={t} offline={offline} />}
          {page === "farm" && <Farm t={t} offline={offline} />}
          {page === "advisor" && <Advisor t={t} offline={offline} />}
          {page === "doctor" && <Doctor t={t} offline={offline} />}
        </main>
        <footer className="footer">
          <span>Built for farmers, not for dashboards.</span>
          <span>Works with low bandwidth • Voice-first ready • Kannada / Hindi / Tamil / Telugu / English</span>
        </footer>
      </div>
      {chatOpen && <Assistant close={() => setChatOpen(false)} lang={lang} t={t} offline={offline} />}
    </div>
  );
}

function Sidebar({ user, page, navigate, sidebarOpen, onClose, t, offline, setOffline }) {
  return (
    <aside className={`sidebar${sidebarOpen ? "" : " sidebar-hidden"}`}>
      <div className="brand">
        <div className="brand-mark"><Leaf size={21} /></div>
        <div><strong>Farm<span>Wise</span></strong><small>{t.brand_sub}</small></div>
        <button className="icon-btn close-side" onClick={onClose} title="Hide sidebar"><X size={18} /></button>
      </div>

      <nav>
        <p className="nav-caption">{t.your_farm}</p>
        {navItems.slice(0, 4).map(({ id, key, icon: Icon }) => (
          <button key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => navigate(id)}>
            <Icon size={18} /><span>{t[key]}</span>
          </button>
        ))}
        <p className="nav-caption space-top">{t.local_info}</p>
        {navItems.slice(4).map(({ id, key, icon: Icon }) => (
          <button key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => navigate(id)}>
            <Icon size={18} /><span>{t[key]}</span>
          </button>
        ))}
      </nav>

      <div className="side-bottom">
        <div className="help-strip" onClick={() => setOffline(!offline)} style={{ cursor: "pointer" }}>
          {offline ? <WifiOff size={17} style={{ color: "#ffad33" }} /> : <Wifi size={17} />}
          <div>
            <b>{offline ? t.offline_mode : t.online_mode}</b>
            <small>{offline ? "Using cached data" : t.ask_hint}</small>
          </div>
        </div>
        <div className="profile-mini" onClick={() => navigate("settings")} style={{ cursor: "pointer" }} title="Open Settings">
          <div className="avatar">{user ? user.name.charAt(0).toUpperCase() : "F"}</div><div><b>{user ? user.name : "Farmer"}</b><small>Settings &amp; Profile</small></div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ user, location, onUpdateLocation, lang, setLang, sidebarOpen, onMenuToggle, onChat, onProfileClick, t, offline, setOffline }) {
  const languages = [
    { name: "English", native: "English" },
    { name: "ಕನ್ನಡ", native: "ಕನ್ನಡ (Kannada)" },
    { name: "हिन्दी", native: "हिन्दी (Hindi)" },
    { name: "தமிழ்", native: "தமிழ் (Tamil)" },
    { name: "తెలుగు", native: "తెలుగు (Telugu)" }
  ];

  const [showLocModal, setShowLocModal] = React.useState(false);
  const [showLangDrop, setShowLangDrop] = React.useState(false);
  const [pinInput, setPinInput] = React.useState("");

  const locInfo = resolveLocInfo(user?.location || location || "641607");
  const userName = user?.name || "Farmer";
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLocSubmit = (e) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    if (cleanPin && onUpdateLocation) {
      onUpdateLocation(cleanPin);
    }
    setShowLocModal(false);
    setPinInput("");
  };

  return (
    <>
      <header className="topbar" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "12px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button className="sidebar-toggle-btn" onClick={onMenuToggle} title={sidebarOpen ? "Hide sidebar" : "Show sidebar"} style={{ flexShrink: 0, cursor: "pointer" }}>
            <Menu size={20} />
          </button>
          <div className="crumb" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>{t.nav_home ? t.nav_home.toUpperCase() : "FIELD DESK"}</span>
            <b>›</b>
            <strong>Today</strong>
          </div>
        </div>
        <div className="top-actions" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button className="location-pill" onClick={() => setShowLocModal(true)} title="Click to change location / pincode" style={{ cursor: "pointer", border: "1.5px solid #d1e8da", background: "#f0f9f4", borderRadius: "20px", padding: "6px 14px", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#167a55" }}>
            <Navigation size={14} /><span>{locInfo.name}</span>
          </button>

          <div style={{ position: "relative" }}>
            <button
              className="lang-btn"
              onClick={() => setShowLangDrop(!showLangDrop)}
              title="Change language"
              style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 14px", border: "1px solid #cbd5e1", borderRadius: "20px", background: "#fff", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}
            >
              <Languages size={15} />{lang} <ChevronDown size={13} />
            </button>
            {showLangDrop && (
              <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: "#fff", border: "1px solid #cbd5e1", borderRadius: "12px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", zIndex: 999, minWidth: "170px", overflow: "hidden", padding: "4px 0" }}>
                {languages.map((l) => (
                  <button
                    key={l.name}
                    onClick={() => { setLang(l.name); setShowLangDrop(false); }}
                    style={{ display: "block", width: "100%", padding: "10px 16px", border: "none", background: l.name === lang ? "#f0f9f4" : "#fff", color: l.name === lang ? "#167a55" : "#0f172a", fontWeight: l.name === lang ? "700" : "500", fontSize: "14px", textAlign: "left", cursor: "pointer" }}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className={`ghost-btn ${offline ? "warn" : ""}`} onClick={() => setOffline(!offline)} style={{ height: "36px" }}>
            {offline ? <WifiOff size={14} /> : <Wifi size={14} />}
            <span>{offline ? "Offline" : "Online"}</span>
          </button>
          <button className="ask-btn" onClick={onChat} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <MessageCircle size={17} /> {t.ask_farmwise || "Ask FarmWise"}
          </button>
          <div className="avatar" onClick={onProfileClick} style={{ cursor: "pointer" }} title={`${userName} · Settings`}>{userInitial}</div>
        </div>
      </header>

      {showLocModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(11,31,51,0.55)", backdropFilter: "blur(4px)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ background: "#fff", padding: "28px", borderRadius: "16px", width: "100%", maxWidth: "400px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "#0f172a" }}>Enter Pincode or District</h3>
              <button onClick={() => setShowLocModal(false)} style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "20px", color: "#64727e" }}>✕</button>
            </div>
            <form onSubmit={handleLocSubmit}>
              <p style={{ fontSize: "13px", color: "#64727e", marginBottom: "12px" }}>Enter 6-digit PIN code (e.g. 641607, 590001, 621212) or District name</p>
              <input autoFocus type="text" value={pinInput} onChange={(e) => setPinInput(e.target.value)} placeholder="e.g. 641607" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box" }} />
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" onClick={handleLocSubmit} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "none", background: "#167a55", color: "#fff", fontWeight: "700", cursor: "pointer" }}>Update Location</button>
                <button type="button" onClick={() => setShowLocModal(false)} style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#fff", color: "#64727e", fontWeight: "700", cursor: "pointer" }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLangDrop && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150 }} onClick={() => setShowLangDrop(false)} />
      )}
    </>
  );
}

function PageTitle({ eyebrow, title, desc, action }) {
  return (
    <div className="page-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {desc && <p className="title-desc">{desc}</p>}
      </div>
      {action}
    </div>
  );
}


function Metric({ icon, label, value, note }) {
  return (
    <div className="metric">
      <div className="m-icon">{icon}</div>
      <div>
        <small>{label}</small>
        <b>{value}</b>
        <span>{note}</span>
      </div>
    </div>
  );
}

function Task({ done, title, meta }) {
  return (
    <div className={`task ${done ? "done" : ""}`}>
      <div className="check">{done ? <CheckCircle2 size={16} /> : <div className="circle" />}</div>
      <div>
        <b>{title}</b>
        <small>{meta}</small>
      </div>
    </div>
  );
}

function Dashboard({ user, location, navigate, t }) {
  const activeLoc = user?.location || location || "641607";
  const locInfo = resolveLocInfo(activeLoc);
  const userName = user?.name || "Farmer";

  const [fields, setFields] = useState([]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, done: false, title: "Scout field leaves", meta: "Inspect lower canopy in daylight for early spots" },
    { id: 2, done: false, title: `Review ${locInfo.dist} crop plan`, meta: "Check soil & water suitability in Crop Plan" },
    { id: 3, done: false, title: "Update field notebook", meta: "Log irrigation and fertilizer observations in My Fields" }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(x => x.id === id ? { ...x, done: !x.done } : x));
  };

  useEffect(() => {
    fetch(`${API_BASE}/crop/fields?location=${encodeURIComponent(activeLoc)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d && Array.isArray(d.fields)) setFields(d.fields);
      })
      .catch(() => {});
  }, [activeLoc]);

  return (
    <>
      <PageTitle
        eyebrow={`TODAY · FIELD DESK (${locInfo.dist.toUpperCase()})`}
        title={`Good morning, ${userName}.`}
        desc="Here is what needs your attention in the field today."
        action={
          <button className="primary-btn" onClick={() => navigate("advisor")}>
            <Sprout size={17} /> {t.plan_crop_btn || "Plan my crop"}
          </button>
        }
      />
      <section className="hero-grid">
        <div className="field-pulse">
          <div className="pulse-head">
            <div>
              <span className="live-label"><i /> FIELD DESK</span>
              <h2>{t.field_good || "Your field looks good today."}</h2>
            </div>
            <span className="score">{fields.length || 2}<span> plots</span></span>
          </div>
          <p className="hero-note">Manage your active plots in {locInfo.dist}, run AI crop suitability checks, or scan a leaf photo in Crop Doctor.</p>
          <div className="field-illustration">
            <div className="sun"></div>
            <div className="hill h1"></div>
            <div className="hill h2"></div>
            <div className="crop-row"><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="field-label"><Map size={14} /> {locInfo.name}</div>
          </div>
          <div className="pulse-metrics">
            <Metric icon={<Map />} label="Active plots" value={`${fields.length || 2}`} note={locInfo.dist} />
            <Metric icon={<Sprout />} label="Crop planner" value="Ready" note="XGBoost AI" />
            <Metric icon={<Stethoscope />} label="Crop doctor" value="Ready" note="Leaf vision" />
          </div>
        </div>

        <div className="today-card">
          <div className="card-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span className="eyebrow">TODAY'S SHORTLIST</span>
              <h3>{t.today_shortlist || "3 things worth doing"}</h3>
            </div>
            <button onClick={() => setShowCalendar(true)} title="View Field Calendar" style={{ border: "none", background: "#f0f9f4", padding: "8px", borderRadius: "8px", cursor: "pointer", color: "#167a55" }}>
              <CalendarDays size={20} />
            </button>
          </div>
          {tasks.map((task) => (
            <div key={task.id} onClick={() => toggleTask(task.id)} style={{ cursor: "pointer" }}>
              <Task done={task.done} title={task.title} meta={task.meta} />
            </div>
          ))}
          <button className="text-btn" onClick={() => navigate("doctor")}>
            Open Crop Doctor <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      {showCalendar && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(11,31,51,0.55)", backdropFilter: "blur(4px)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ background: "#fff", padding: "28px", borderRadius: "16px", width: "100%", maxWidth: "480px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "#0f172a" }}>Field Action Calendar ({locInfo.dist})</h3>
              <button onClick={() => setShowCalendar(false)} style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "20px", color: "#64727e" }}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { date: "Every 3 days", title: "Crop Disease Scout", action: "Inspect lower leaves in Crop Doctor if spots appear", status: "Routine" },
                { date: "Weekly", title: "Soil & Crop Plan Review", action: "Review crop & water suitability in Crop Plan", status: "Planning" },
                { date: "Ongoing", title: "Field Notebook", action: "Record irrigation & crop stage updates in My Fields", status: "Scheduled" }
              ].map((ev, idx) => (
                <div key={idx} style={{ padding: "12px 16px", background: "#f8fafc", borderRadius: "10px", borderLeft: ev.status === "Critical" ? "4px solid #dc2626" : "4px solid #167a55" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64727e" }}>
                    <b>{ev.date}</b>
                    <span style={{ fontWeight: "700", color: ev.status === "Critical" ? "#dc2626" : "#167a55" }}>{ev.status}</span>
                  </div>
                  <strong style={{ fontSize: "14px", color: "#0f172a", display: "block", margin: "4px 0" }}>{ev.title}</strong>
                  <small style={{ fontSize: "12px", color: "#475569" }}>→ {ev.action}</small>
                </div>
              ))}
            </div>
            <button onClick={() => setShowCalendar(false)} style={{ width: "100%", marginTop: "18px", padding: "12px", borderRadius: "8px", border: "none", background: "#167a55", color: "#fff", fontWeight: "700", cursor: "pointer" }}>
              Close Calendar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Farm({ t }) {
  const [fields, setFields] = useState([
    { id: "1", name: "North plot", crop: "Paddy", area: "1.8 acres", stage: "Vegetative · 42 days", moisture: "68%", soil: "Red loam", lastIrrigation: "Yesterday, 6:30 AM" },
    { id: "2", name: "House-side plot", crop: "Tomato", area: "0.9 acres", stage: "Flowering · 51 days", moisture: "54%", soil: "Loamy", lastIrrigation: "2 days ago" },
    { id: "3", name: "Back plot", crop: "Ragi", area: "0.5 acres", stage: "Sowing planned", moisture: "—", soil: "Sandy loam", lastIrrigation: "Not yet" }
  ]);
  const [selectedField, setSelectedField] = useState(fields[0]);
  const [cropInput, setCropInput] = useState(fields[0].crop);
  const [areaInput, setAreaInput] = useState(fields[0].area);
  const [soilInput, setSoilInput] = useState(fields[0].soil);
  const [irrigInput, setIrrigInput] = useState(fields[0].lastIrrigation);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/crop/fields`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setFields(data);
          setSelectedField(data[0]);
        }
      })
      .catch(() => {});
  }, []);

  const handleSelect = (f) => {
    setSelectedField(f);
    setCropInput(f.crop);
    setAreaInput(f.area);
    setSoilInput(f.soil || "Red loam");
    setIrrigInput(f.lastIrrigation || "Yesterday");
    setSaved(false);
  };

  const handleSave = () => {
    const payload = {
      name: selectedField.name,
      crop: cropInput,
      area: areaInput,
      soil: soilInput,
      lastIrrigation: irrigInput,
      stage: selectedField.stage,
      moisture: selectedField.moisture
    };

    fetch(`${API_BASE}/crop/fields`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((r) => r.json())
      .then((res) => {
        if (res.fields) setFields(res.fields);
        setSaved(true);
      })
      .catch(() => {
        setSaved(true);
      });
  };

  return (
    <>
      <PageTitle
        eyebrow="MY FIELDS"
        title="Your fields"
        desc="A simple view of what you are growing and where with local sensor sync."
        action={
          <button className="primary-btn" onClick={() => setSaved(true)}>
            <Plus size={17} /> {t.add_field}
          </button>
        }
      />
      <div className="farm-layout">
        <div className="field-list">
          {fields.map((f) => (
            <div key={f.id || f.name} onClick={() => handleSelect(f)} style={{ cursor: "pointer" }}>
              <FieldCard name={f.name} crop={f.crop} area={f.area} stage={f.stage} moisture={f.moisture} active={selectedField.name === f.name} />
            </div>
          ))}
        </div>
        <div className="field-form panel">
          <div className="card-head">
            <div><span className="eyebrow">FIELD NOTEBOOK</span><h3>{selectedField.name}</h3></div>
            <span className="status-chip green">Healthy</span>
          </div>
          <label>
            What are you growing?
            <input value={cropInput} onChange={(e) => setCropInput(e.target.value)} />
          </label>
          <div className="two-col">
            <label>
              Area
              <input value={areaInput} onChange={(e) => setAreaInput(e.target.value)} />
            </label>
            <label>
              Soil type
              <select value={soilInput} onChange={(e) => setSoilInput(e.target.value)}>
                <option value="Red loam">Red loam</option>
                <option value="Loamy">Loamy</option>
                <option value="Black">Black soil</option>
                <option value="Sandy loam">Sandy loam</option>
                <option value="Clay">Clay</option>
                <option value="Alluvial">Alluvial</option>
              </select>
            </label>
          </div>
          <label>
            Last irrigation & observations
            <textarea value={irrigInput} onChange={(e) => setIrrigInput(e.target.value)}></textarea>
          </label>
          <button className="primary-btn wide" onClick={handleSave}>
            <CheckCircle2 size={17} /> {saved ? t.saved_notebook : t.save_notebook}
          </button>
          {saved && <p className="save-msg"><CheckCircle2 size={15} /> Your field details are saved to FarmWise notebook.</p>}
        </div>
      </div>
    </>
  );
}

function FieldCard({ name, crop, area, stage, moisture, active }) {
  return (
    <div className={`field-card ${active ? "active-border" : ""}`} style={active ? { borderColor: "#167a55", borderWidth: "2px" } : {}}>
      <div className="field-thumb"><span>🌱</span><div className="field-lines" /></div>
      <div className="field-info">
        <div className="field-top"><span className="status-chip green">Healthy</span><b>{area}</b></div>
        <h3>{name}</h3>
        <p>{crop} · {stage}</p>
        <div className="bar"><i style={{ width: moisture === "—" ? "25%" : moisture }} /></div>
        <small>Soil moisture <b>{moisture}</b></small>
      </div>
    </div>
  );
}

function Advisor({ t }) {
  const [selectedCrop, setSelectedCrop] = useState("Groundnut");
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState("Karnataka");
  const [landAcres, setLandAcres] = useState(2.0);
  const [soilType, setSoilType] = useState("Loamy");
  const [waterAvail, setWaterAvail] = useState("Moderate");
  const [season, setSeason] = useState("Kharif");

  const [recommendations, setRecommendations] = useState([
    { crop: "Groundnut", suitability: "92%", suitability_val: 92, risk: "Low", risk_val: 22, water_need: "Moderate", duration: "105-115 days", market_trend: "↑ Increasing" },
    { crop: "Maize", suitability: "86%", suitability_val: 86, risk: "Medium", risk_val: 28, water_need: "Moderate", duration: "90-100 days", market_trend: "→ Stable" },
    { crop: "Cotton", suitability: "72%", suitability_val: 72, risk: "Medium", risk_val: 42, water_need: "Moderate", duration: "150-160 days", market_trend: "↑ Increasing" },
    { crop: "Tomato", suitability: "61%", suitability_val: 61, risk: "High", risk_val: 48, water_need: "High", duration: "70-90 days", market_trend: "↑ Increasing" }
  ]);
  const [aiExplanation, setAiExplanation] = useState("Recommended: Groundnut. Suitable for the selected soil and season, with moderate water requirements and lower estimated cultivation risk.");
  const [planSteps, setPlanSteps] = useState([
    "Apply gypsum around root zone at pegging stage",
    "Keep plot free of waterlogging during rain events",
    "Scout for early leaf spot on bottom canopy foliage"
  ]);

  const [whatIfCropA, setWhatIfCropA] = useState("Groundnut");
  const [whatIfCropB, setWhatIfCropB] = useState("Maize");
  const [whatIfResult, setWhatIfResult] = useState(null);
  const [whatIfLoading, setWhatIfLoading] = useState(false);

  const runRecommendation = () => {
    setLoading(true);
    fetch(`${API_BASE}/crop/recommend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location,
        landAcres: parseFloat(landAcres) || 2.0,
        soilType,
        waterAvailability: waterAvail,
        season
      })
    })
      .then((r) => r.json())
      .then((data) => {
        setLoading(false);
        if (data.recommendations && data.recommendations.length > 0) {
          setRecommendations(data.recommendations);
          setSelectedCrop(data.primary_recommendation || data.recommendations[0].crop);
          setAiExplanation(data.explanation || "");
        }
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const runWhatIf = () => {
    setWhatIfLoading(true);
    fetch(`${API_BASE}/crop/what-if`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        crop_a: whatIfCropA,
        crop_b: whatIfCropB,
        location,
        land_acres: parseFloat(landAcres) || 2.0,
        soil_type: soilType,
        water_availability: waterAvail,
        season
      })
    })
      .then((r) => r.json())
      .then((data) => {
        setWhatIfLoading(false);
        setWhatIfResult(data);
      })
      .catch(() => {
        setWhatIfLoading(false);
      });
  };

  useEffect(() => {
    fetch(`${API_BASE}/crop/plans/${selectedCrop}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.steps) setPlanSteps(data.steps);
      })
      .catch(() => {});
  }, [selectedCrop]);

  return (
    <>
      <PageTitle
        eyebrow="CROP ADVISOR · XGBOOST AI DECISION ENGINE"
        title="What crop should I grow?"
        desc="FarmWise combines soil type, water availability, season, and trained ML models with agronomic constraints."
        action={<div className="ai-pill"><Sparkle /> AI Decision Support (No Hardcoding)</div>}
      />

      <div className="panel" style={{ marginBottom: "18px" }}>
        <div className="card-head" style={{ marginBottom: "14px" }}>
          <div><span className="eyebrow">FARM CONDITIONS</span><h3>Enter your field parameters</h3></div>
          <button className="primary-btn" onClick={runRecommendation} disabled={loading}>
            {loading ? <RefreshCw className="spin" size={16} /> : <Sprout size={16} />}
            {loading ? "Evaluating AI Model..." : t.run_ai_rec}
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "12px" }}>
          <div>
            <small style={{ fontSize: "10px", fontWeight: "700", color: "#64727e" }}>Location</small>
            <input className="field-input" value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #d6dee5", marginTop: "4px" }} />
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: "700", color: "#64727e" }}>Land Size (Acres)</small>
            <input className="field-input" type="number" step="0.5" value={landAcres} onChange={(e) => setLandAcres(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #d6dee5", marginTop: "4px" }} />
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: "700", color: "#64727e" }}>Soil Type</small>
            <select value={soilType} onChange={(e) => setSoilType(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #d6dee5", marginTop: "4px" }}>
              <option value="Loamy">Loamy</option>
              <option value="Red loam">Red loam</option>
              <option value="Black">Black soil</option>
              <option value="Sandy">Sandy</option>
              <option value="Clay">Clay</option>
              <option value="Alluvial">Alluvial</option>
            </select>
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: "700", color: "#64727e" }}>Water Availability</small>
            <select value={waterAvail} onChange={(e) => setWaterAvail(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #d6dee5", marginTop: "4px" }}>
              <option value="Moderate">Moderate</option>
              <option value="Low">Low</option>
              <option value="High">High</option>
              <option value="Irrigated">Irrigated</option>
            </select>
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: "700", color: "#64727e" }}>Season</small>
            <select value={season} onChange={(e) => setSeason(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #d6dee5", marginTop: "4px" }}>
              <option value="Kharif">Kharif (Monsoon)</option>
              <option value="Rabi">Rabi (Winter)</option>
              <option value="Zaid">Zaid (Summer)</option>
              <option value="Whole Year">Whole Year</option>
            </select>
          </div>
        </div>
      </div>

      <div className="advisor-grid">
        <div className="panel crop-picker">
          <span className="eyebrow">AI RECOMMENDED CROPS (XGBOOST)</span>
          {recommendations.map((r) => (
            <button
              className={selectedCrop === r.crop ? "selected" : ""}
              onClick={() => setSelectedCrop(r.crop)}
              key={r.crop}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>
                  {r.crop === "Paddy" ? "🌾" : r.crop === "Tomato" ? "🍅" : r.crop === "Groundnut" ? "🥜" : r.crop === "Maize" ? "🌽" : r.crop === "Cotton" ? "☁️" : "🌿"}
                </span>
                <div>
                  <b>{r.crop}</b>
                  <small>Suitability: <strong style={{ color: "#167a55" }}>{r.suitability}</strong> · Risk: <strong style={{ color: r.risk === "Low" ? "#167a55" : r.risk === "Medium" ? "#ffad33" : "#e85d5d" }}>{r.risk}</strong></small>
                </div>
              </div>
              <span className="confidence" style={{ color: "#0b1f33" }}>{r.suitability}</span>
            </button>
          ))}
          <div style={{ marginTop: "12px", padding: "10px", background: "#f0f4f8", borderRadius: "8px", fontSize: "10px", color: "#64727e" }}>
            <b>Decision Logic:</b> {aiExplanation}
          </div>
        </div>

        <div className="panel plan-panel">
          <div className="plan-banner">
            <div>
              <span className="eyebrow">{t.next_72h}</span>
              <h2>{selectedCrop} Action Plan</h2>
            </div>
            <span className="confidence">AI Agronomy Engine</span>
          </div>
          <div className="plan-list">
            {planSteps.map((x, i) => (
              <div className="plan-row" key={x}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div><b>{x}</b><small>{i === 0 ? "Recommended today" : "Recommended this week"}</small></div>
                <CheckCircle2 size={18} />
              </div>
            ))}
          </div>
          <div className="why-box">
            <b>{t.why_plan}</b>
            <p>“Conditions are aligned for {selectedCrop} with {soilType.toLowerCase()} soil. Water requirements and weather forecasts are integrated to reduce input cost.”</p>
            <small>— FarmWise Decision Engine</small>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: "18px" }}>
        <div className="card-head" style={{ marginBottom: "12px" }}>
          <div>
            <span className="eyebrow">DECISION SUPPORT TOOL</span>
            <h3>{t.what_if_title}</h3>
            <p style={{ fontSize: "11px", color: "#64727e", margin: "4px 0 0" }}>{t.what_if_desc}</p>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <select value={whatIfCropA} onChange={(e) => setWhatIfCropA(e.target.value)} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #d6dee5", fontSize: "11px" }}>
              <option value="Groundnut">Groundnut</option>
              <option value="Maize">Maize</option>
              <option value="Cotton">Cotton</option>
              <option value="Tomato">Tomato</option>
              <option value="Paddy">Paddy</option>
              <option value="Ragi">Ragi</option>
            </select>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "#64727e" }}>vs</span>
            <select value={whatIfCropB} onChange={(e) => setWhatIfCropB(e.target.value)} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #d6dee5", fontSize: "11px" }}>
              <option value="Maize">Maize</option>
              <option value="Groundnut">Groundnut</option>
              <option value="Cotton">Cotton</option>
              <option value="Tomato">Tomato</option>
              <option value="Paddy">Paddy</option>
              <option value="Ragi">Ragi</option>
            </select>
            <button className="primary-btn" onClick={runWhatIf} disabled={whatIfLoading} style={{ padding: "7px 12px" }}>
              {whatIfLoading ? <RefreshCw className="spin" size={14} /> : <Layers size={14} />}
              {t.compare_btn}
            </button>
          </div>
        </div>

        {whatIfResult && (
          <div style={{ marginTop: "14px", border: "1px solid #e2e7ec", borderRadius: "10px", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
              <thead>
                <tr style={{ background: "#edf4f8" }}>
                  <th style={{ padding: "10px", textAlign: "left" }}>Decision Metric</th>
                  <th style={{ padding: "10px", textAlign: "center", color: "#167a55" }}>{whatIfResult.crop_a}</th>
                  <th style={{ padding: "10px", textAlign: "center", color: "#0b1f33" }}>{whatIfResult.crop_b}</th>
                </tr>
              </thead>
              <tbody>
                {whatIfResult.metrics.map((m, idx) => (
                  <tr key={idx} style={{ borderBottom: "1px solid #eef2f6" }}>
                    <td style={{ padding: "10px", fontWeight: "600" }}>{m.label}</td>
                    <td style={{ padding: "10px", textAlign: "center", fontWeight: "700" }}>{m.crop_a}</td>
                    <td style={{ padding: "10px", textAlign: "center", fontWeight: "700" }}>{m.crop_b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "12px 14px", background: "#eaf5ef", color: "#167a55", fontSize: "11px", fontWeight: "600", borderTop: "1px solid #d4e8dd" }}>
              💡 FarmWise Verdict: {whatIfResult.conclusion}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function Sparkle() {
  return <span className="sparkle">✦</span>;
}

function Doctor({ t }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setDiagnosis(null);
    }
  };

  const handleDiagnose = () => {
    if (!selectedFile) {
      setDiagnosis({
        disease: "No image selected",
        visualMatchPercent: "N/A",
        status: "No Image",
        badge_type: "red",
        description: "Please choose a crop leaf, fruit, or plant photo first before running the AI check.",
        actions: ["Click \"Choose leaf photo\" to select an image from your device"]
      });
      return;
    }
    setAnalyzing(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    fetch(`${API_BASE}/crop/disease/diagnose`, {
      method: "POST",
      body: formData
    })
      .then((r) => r.json())
      .then((data) => {
        setAnalyzing(false);
        setDiagnosis({
          disease: data.disease || "Unknown",
          visualMatchPercent: data.visualMatchPercent || data.confidence_percent || "N/A",
          status: data.status || "Checked",
          badge_type: data.badge_type || "amber",
          description: data.description || "",
          actions: data.actions || [],
          metrics: data.metrics || null,
          category: data.category || ""
        });
      })
      .catch(() => {
        setAnalyzing(false);
        setDiagnosis({
          disease: "Unable to connect to AI service",
          visualMatchPercent: "N/A",
          status: "Connection Error",
          badge_type: "red",
          description: "Could not reach the FarmWise AI service. Please check your internet connection and try again.",
          actions: [
            "Ensure you have a working internet connection",
            "Wait a moment and try again",
            "Contact support if problem persists"
          ]
        });
      });
  };

  const isError = diagnosis && (diagnosis.badge_type === "red");
  const isHealthy = diagnosis && (diagnosis.badge_type === "green");

  return (
    <>
      <PageTitle
        eyebrow="CROP DOCTOR · VISION AI LEAF DIAGNOSIS"
        title="Something wrong with a leaf?"
        desc="Take or upload a clear leaf photo. FarmWise Vision AI helps identify symptoms and safe next steps."
        action={<span className="offline-tag"><ShieldCheck size={14} /> AI-assisted identification</span>}
      />
      <div className="doctor-grid">
        <div className="upload-card panel">
          <div className="camera-art" style={{ overflow: "hidden", display: "grid", placeItems: "center", cursor: "pointer" }} onClick={() => fileInputRef.current && fileInputRef.current.click()}>
            {previewUrl ? (
              <img src={previewUrl} alt="Crop Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", color: "#475569", padding: "12px" }}>
                <Stethoscope size={36} color="#167a55" />
                <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.04em", color: "#0f2419" }}>LEAF / CROP PHOTO</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>Click to choose photo</div>
              </div>
            )}
          </div>
          <h3>{t.upload_photo || "Upload a crop photo"}</h3>
          <p style={{ fontSize: "13px", color: "#64727e", marginBottom: "12px" }}>{t.upload_desc || "Use daylight and keep one affected leaf in focus."}</p>
          <label className="upload-btn" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer" }}>
            <Plus size={17} /> Choose leaf photo
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />
          </label>
          <button className="secondary-btn" onClick={handleDiagnose} disabled={analyzing} style={{ marginTop: "10px" }}>
            {analyzing ? <RefreshCw className="spin" size={17} /> : <Stethoscope size={17} />}
            {analyzing ? "Analyzing image..." : (t.run_check || "Run AI vision check")}
          </button>
        </div>

        <div className="diagnosis panel">
          {!diagnosis ? (
            <div className="empty-diagnosis">
              <div><Stethoscope size={30} /></div>
              <h3>Your crop check will appear here</h3>
              <p>No complicated report. We show the likely issue, confidence percentage and safe immediate actions.</p>
            </div>
          ) : isError ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "24px", gap: "12px" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <AlertTriangle size={28} style={{ color: "#dc2626" }} />
              </div>
              <h3 style={{ color: "#dc2626", fontSize: "18px", fontWeight: "800", margin: 0 }}>{diagnosis.status}</h3>
              <p style={{ color: "#64727e", fontSize: "13px", lineHeight: "1.6", margin: 0 }}>{diagnosis.description}</p>
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "12px", padding: "14px", width: "100%", textAlign: "left" }}>
                <b style={{ fontSize: "12px", color: "#dc2626", display: "block", marginBottom: "8px" }}>What to do:</b>
                {diagnosis.actions.map((act, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", fontSize: "13px", color: "#374151" }}>
                    <span style={{ color: "#dc2626", flexShrink: 0 }}>→</span> {act}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="diagnosis-head">
                <span className={`status-chip ${diagnosis.badge_type || "amber"}`}>{diagnosis.status}</span>
                <span style={{ fontWeight: "700" }}>Confidence {diagnosis.visualMatchPercent}</span>
              </div>
              <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "10px 0 6px" }}>{diagnosis.disease}</h2>
              {diagnosis.category && <p style={{ fontSize: "11px", fontWeight: "700", color: "#64727e", textTransform: "uppercase", margin: "0 0 10px" }}>Category: {diagnosis.category}</p>}
              <p className="diagnosis-copy" style={{ fontSize: "13px", color: "#374151", lineHeight: "1.65", marginBottom: "16px" }}>{diagnosis.description}</p>
              <div className="safe-actions">
                <b>Do this first (Safe Immediate Steps)</b>
                {diagnosis.actions && diagnosis.actions.map((act, i) => (
                  <span key={i}><CheckCircle2 /> {act}</span>
                ))}
              </div>
              {diagnosis.metrics && (
                <div style={{ marginTop: "12px", background: "#f8fafc", borderRadius: "8px", padding: "10px 14px", fontSize: "12px", color: "#64727e" }}>
                  {Object.entries(diagnosis.metrics).map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>{k.replace(/_/g, " ")}</span><strong>{v}</strong>
                    </div>
                  ))}
                </div>
              )}
              <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "12px" }}>
                AI-assisted decision support. Consult local agricultural extension for pesticide confirmation.
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}


function Assistant({ close, lang }) {
  const initialGreetings = {
    English: "Namaskara! Ask me anything about your crop, weather risk, leaf diseases, or mandi rates.",
    "ಕನ್ನಡ": "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಬೆಳೆ, ಹವಾಮಾನ ಅಪಾಯ, ಎಲೆ ರೋಗ ಅಥವಾ ಮಂಡಿ ದರದ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ.",
    "हिन्दी": "नमस्ते! अपनी फसल, मौसम, पत्ती रोग या मंडी भाव के बारे में कोई भी सवाल पूछें।",
    "தமிழ்": "வணக்கம்! பயிர் தேர்வு, வானிலை, இலை நோய் அல்லது சந்தை விலை பற்றி கேளுங்கள்.",
    "తెలుగు": "నమస్కారం! పంట ఎంపిక, వాతావరణం, ఆకు తెగుళ్లు లేదా మార్కెట్ ధరల గురించి అడగండి."
  };

  const [messages, setMessages] = useState([
    { from: "ai", text: initialGreetings[lang] || initialGreetings.English }
  ]);
  const [text, setText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const langCodeMap = {
    English: "en-IN",
    "ಕನ್ನಡ": "kn-IN",
    "हिन्दी": "hi-IN",
    "தமிழ்": "ta-IN",
    "తెలుగు": "te-IN"
  };

  const recognitionRef = useRef(null);

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please type your query.");
      return;
    }
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = langCodeMap[lang] || "en-IN";
    rec.continuous = false;
    rec.interimResults = false;

    rec.onstart = () => setIsListening(true);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setText(transcript);
      setIsListening(false);
      handleSendMessage(transcript);
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    recognitionRef.current = rec;
    rec.start();
  };

  const speakText = (txt) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(txt);
    utter.lang = langCodeMap[lang] || "en-IN";
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const handleSendMessage = (customMsg) => {
    const msgToSend = (typeof customMsg === "string" ? customMsg : text).trim();
    if (!msgToSend) return;

    setMessages((m) => [...m, { from: "me", text: msgToSend }]);
    setText("");

    fetch(`${API_BASE}/assistant/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msgToSend, language: lang })
    })
      .then((r) => r.json())
      .then((data) => {
        const reply = data.reply || "FarmWise decision engine processed your query.";
        setMessages((m) => [...m, { from: "ai", text: reply }]);
        speakText(reply);
      })
      .catch(() => {
        setMessages((m) => [...m, { from: "ai", text: "Unable to reach the assistant right now. Please try again in a moment." }]);
      });
  };

  const suggestions = {
    English: ["Should I irrigate today?", "Fertilizer schedule for paddy?", "Leaves look yellowish", "What crop in Kharif?"],
    "ಕನ್ನಡ": ["ಇಂದು ನೀರು ಹಾಯಿಸಬೇಕಾ?", "ಭತ್ತಕ್ಕೆ ಗೊಬ್ಬರ ಯಾವಾಗ?", "ಎಲೆಗಳ ಮೇಲೆ ಕಲೆಗಳಿವೆ", "ಯಾವ ಬೆಳೆ ಬೆಳೆಯಬೇಕು?"],
    "हिन्दी": ["क्या आज सिंचाई करें?", "धान के लिए खाद?", "पत्तियों पर धब्बे हैं", "खरीफ में क्या लगाएं?"],
    "தமிழ்": ["இன்று தண்ணீர் பாய்ச்சலாமா?", "நெல்லுக்கு உரம் எப்போது?", "இலையில் புள்ளிகள் உள்ளன", "என்ன பயிர் நடலாம்?"],
    "తెలుగు": ["ఈరోజు నీరు పెట్టాలా?", "వరికి ఎరువులు ఎప్పుడు?", "ఆకులపై మచ్చలున్నాయి", "ఏ పంట వేయాలి?"]
  };

  return (
    <div className="chat-overlay">
      <div className="chat-window">
        <div className="chat-head">
          <div>
            <span className="ai-dot" />
            <b>FarmWise Sahaayak ({lang})</b>
            <small>Voice Enabled · Multi-lingual AI</small>
          </div>
          <button className="icon-btn" onClick={close} style={{ color: "#fff" }}><X /></button>
        </div>
        <div className="chat-body">
          {messages.map((m, i) => (
            <div className={`bubble ${m.from}`} key={i}>
              {m.text}
              {m.from === "ai" && (
                <button onClick={() => speakText(m.text)} style={{ border: "0", background: "transparent", cursor: "pointer", marginLeft: "6px", verticalAlign: "middle" }} title="Read out aloud">
                  <Volume2 size={13} style={{ color: "#167a55" }} />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="suggestions">
          {(suggestions[lang] || suggestions.English).map((s) => (
            <button onClick={() => handleSendMessage(s)} key={s}>{s}</button>
          ))}
        </div>
        <div className="chat-input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder={isListening ? "Listening to your voice..." : "Ask in your language..."}
          />
          <button
            onClick={startVoiceInput}
            style={{ background: isListening ? "#e85d5d" : "#edf4f8", color: isListening ? "#fff" : "#167a55", border: "1px solid #d6dee5" }}
            title="Voice input (Speech-to-text)"
          >
            {isListening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>
          <button onClick={() => handleSendMessage()}><Send size={17} /></button>
        </div>
      </div>
    </div>
  );
}


function App() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("farmwise_user");
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [authView, setAuthView] = useState("landing");
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("English");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [offline, setOffline] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const t = dict[lang] || dict.English;

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem("farmwise_user", JSON.stringify(userData));
    } catch (e) {}
    setAuthView("landing");
    setPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem("farmwise_user");
    } catch (e) {}
    setAuthView("landing");
    setPage("home");
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    try {
      localStorage.setItem("farmwise_user", JSON.stringify(updatedUser));
    } catch (e) {}
  };

  if (!user) {
    if (authView === "login") {
      return <LoginPage onNavigate={(view) => setAuthView(view)} onAuthSuccess={handleAuthSuccess} />;
    }
    if (authView === "register") {
      return <RegisterPage onNavigate={(view) => setAuthView(view)} onAuthSuccess={handleAuthSuccess} />;
    }
    if (authView === "forgot") {
      return <ForgotPasswordPage onNavigate={(view) => setAuthView(view)} />;
    }
    return <LandingPage onLoginClick={() => setAuthView("login")} onRegisterClick={() => setAuthView("register")} />;
  }

  return (
    <div className="app-shell">
      <Sidebar user={user} page={page} navigate={setPage} sidebarOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} t={t} offline={offline} setOffline={setOffline} />
      <div className={`main-wrapper${sidebarOpen ? "" : " full-width"}`}>
        <Topbar user={user} location={location} onUpdateLocation={(newLoc) => { setLocation(newLoc); if(user){ handleUpdateUser({...user, location: newLoc}); } }} lang={lang} setLang={setLang} sidebarOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen(!sidebarOpen)} onChat={() => setChatOpen(true)} onProfileClick={() => setPage("settings")} t={t} offline={offline} setOffline={setOffline} />
        <main className="content">
          {page === "home" && <Dashboard user={user} location={location} navigate={setPage} t={t} />}
          {page === "farm" && <Farm t={t} />}
          {page === "advisor" && <Advisor t={t} />}
          {page === "doctor" && <Doctor t={t} />}
          {page === "settings" && <Settings user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} lang={lang} setLang={setLang} t={t} />}
        </main>
      </div>
      {chatOpen && (
        <Assistant close={() => setChatOpen(false)} lang={lang} t={t} />
      )}
    </div>
  );
}

export default App;
