const PAGE_FILES = {
  home: "index.html",
  ai: "ai.html",
  history: "history.html",
  psychology: "psychology.html",
  cricket: "cricket.html",
  crypto: "crypto.html",
  trivia: "trivia.html",
  news: "world-news.html",
  game: "game.html",
  daily: "daily-updates.html",
  forex: "forex.html",
  trending: "trending.html",
  health: "healthy-lifestyle.html",
  fate: "know-your-fate.html"
};

/* ============================================================================
   1. TRILINGUAL UI STRINGS & GROUNDED CONTENT DATABASE (EN / HI / UR)
   ============================================================================ */

const UI = {
  en: {
    tagline: "Beyond Time. Across Worlds. Through Knowledge.",
    heroBadge: "Live Cosmic Observatory • 3 Languages",
    heroDesc: "Step through gravitational portals into Artificial Intelligence, A–Z World History, Psychology, Cricket, Crypto, Trivia, Global News, and an interactive arcade.",
    exploreBtn: "✨ Know Your Fate",
    playBtn: "Play Singularity Drift",
    cosmicEventBtn: "Trigger Cosmic Event",
    cosmicStatus: {
      galaxy: "Spiral Galaxy Active",
      meteor: "Meteor Shower Detected",
      supernova: "Supernova Burst",
      pulsar: "Pulsar Wave"
    },
    portalsTitle: "Select a Dimensional Portal",
    portalsSub: "Each gateway opens a black hole warp into its dedicated universe of knowledge.",
    enterPortal: "Enter Portal",
    openingPortal: "Opening Black Hole Portal",
    backHome: "Back to Home",
    readArticle: "Read Full Article",
    footerNote: "Readable in English, हिन्दी, and اردو",
    searchCountry: "Search country (e.g., India, Egypt, Japan)...",
    allLetters: "ALL",
    noCountries: "No countries match your filter.",
    erasTitle: "Key Historical Eras",
    backToList: "All A–Z Countries",
    tabCountries: "Countries A–Z (26 Nations)",
    tabGlobalDecades: "10 Historical Decades",
    countryTabChronicle: "10 Decades Full Article (~2,000 Words)",
    countryTabEvents: "15 Main-Event History Articles",
    allDecadesBtn: "Full Article (All 10 Decades)",
    wordsLabel: "words",
    minRead: "min read",
    articlesCount: "Articles",
    searchArticles: "Search articles in this section...",
    triviaArticlesTitle: "15 Deep-Dive Trivia Articles",
    eventFocusBadge: "Main Event",
    globalContextLabel: "Global Era Context",
    nationalChronicleLabel: "National Turning Points",
    marketNote: "Market Snapshot • Dec 20, 2026",
    quizTitle: "Cosmic & World Trivia Challenge",
    quizScore: "Score",
    quizQuestion: "Question",
    quizNext: "Next Question",
    quizRestart: "Play Quiz Again",
    quizComplete: "Challenge Complete!",
    factsTitle: "Mind-Expanding Facts",
    gameTitle: "Singularity Drift",
    gameSub: "Collect golden Chrono-Orbs & Cyan Shields while escaping black hole gravity wells and dark-matter asteroids.",
    gameStart: "Launch Mission",
    gamePause: "Pause",
    gameResume: "Resume",
    gameRestart: "Restart",
    gameMute: "Sound Off",
    gameUnmute: "Sound On",
    gameScore: "Score",
    gameBest: "Best",
    gameCombo: "Combo",
    gameShield: "Shield",
    gameOver: "Pulled Into The Event Horizon!",
    gameControlsHint: "Use Arrow Keys / WASD, drag on canvas, or tap directional pads.",
    airdropBadge: "🪙 $ERA Airdrop Checker",
    airdropTitle: "Check Your $ERA Token Allocation",
    airdropSub: "Paste any EVM wallet address (Ethereum, BNB Chain, Polygon, Arbitrum, Base) to check your $ERA airdrop eligibility.",
    airdropPlaceholder: "Paste EVM wallet address (0x...)",
    airdropCheckBtn: "See Allocation",
    airdropSampleBtn: "Try Sample Wallet",
    airdropSnapshot: "Snapshot taken on 20 Dec",
    airdropEligible: "Eligible for $ERA Airdrop",
    airdropAllocatedLabel: "Your $ERA Allocation",
    airdropClaimSoon: "Claim portal will be available soon",
    airdropClaimBtn: "Claim Portal — Available Soon",
    airdropInvalid: "Please enter a valid 42-character EVM wallet address starting with 0x.",
    airdropGameBonus: "Bonus from Singularity Drift Game",
    gameEraRun: "Run $ERA",
    gameEraVault: "$ERA Vault",
    gameEraRate: "Points automatically convert to $ERA Tokens (1 Point = 1 $ERA)",
    gameEraConverted: "Converted to $ERA",
    gameEraGoCrypto: "Open $ERA Airdrop Checker →",
    referBadge: "🎁 Refer & Earn $ERA",
    referTitle: "Invite Friends & Earn +2,500 $ERA Each",
    referSub: "Share your unique Refer ID on X (Twitter) or with friends. Every successful referral boosts your Refer Count and adds +2,500 $ERA to your reward vault.",
    referIdLabel: "Your Unique Refer ID",
    referCountLabel: "Refer Count",
    referEarnedLabel: "Referral $ERA Earned",
    referCopyBtn: "Copy ID & Link",
    referCopiedBtn: "Copied!",
    referShareXBtn: "Share on X",
    referTestBtn: "+1 Demo Referral",
    referRedeemPlaceholder: "Enter friend's Refer ID (e.g. ERA-XXXXXX)",
    referRedeemBtn: "Apply Code",
    referRedeemOk: "Referral code applied! +2,500 $ERA bonus added.",
    referRedeemErr: "Enter a valid Refer ID (ERA-XXXXXX) different from your own.",
    referBonusLabel: "Refer & Earn Bonus",
    liveBadge: "LIVE FEED",
    liveTitle: "Real-Time Global News Wire",
    liveSub: "Auto-updates every 5 minutes from trusted international RSS feeds.",
    liveRefreshBtn: "Refresh",
    liveLoading: "Fetching latest world headlines...",
    liveAllSources: "All Sources",
    liveReadSource: "Read Full Story ↗",
    liveUpdated: "Updated",
    liveFallback: "Live feed temporarily unreachable — showing curated EraShift briefings below.",
    liveCuratedHeading: "Curated In-Depth World Briefings (15 Articles)",
    psychCheckTitle: "60-Second Cognitive Bias Reflection",
    psychCheckQ: "When you read a surprising headline, what is your first instinct?",
    psychCheckOpts: [
      { label: "Check if it matches what I already believe", note: "Watch for Confirmation Bias — actively seek one credible counter-perspective." },
      { label: "Focus on the first number or statistic shown", note: "Watch for Anchoring Bias — compare baseline context before deciding." },
      { label: "Verify the primary source and date first", note: "Strong Metacognition — you're engaging analytical System 2 thinking." }
    ],
    nav: {
      home: "Home",
      ai: "AI",
      history: "History A–Z",
      psychology: "Psychology",
      cricket: "Cricket",
      crypto: "Crypto",
      trivia: "Trivia",
      news: "World News",
      daily: "Daily Updates",
      forex: "Forex News",
      trending: "Trending",
      health: "Healthy Lifestyle",
      fate: "Know Your Fate",
      game: "Game"
    }
  },
  hi: {
    tagline: "समय से परे। विश्व के पार। ज्ञान के साथ।",
    heroBadge: "लाइव कॉस्मिक ऑब्ज़र्वेटरी • 3 भाषाएँ",
    heroDesc: "ब्लैक होल पोर्टल के माध्यम से आर्टिफिशियल इंटेलिजेंस, A–Z देश इतिहास, मनोविज्ञान, क्रिकेट, क्रिप्टो, ट्रिविया, विश्व समाचार और अंतरिक्ष गेम की दुनिया में प्रवेश करें।",
    exploreBtn: "✨ अपना भाग्य जानें",
    playBtn: "सिंगुलैरिटी ड्रिफ्ट खेलें",
    cosmicEventBtn: "कॉस्मिक घटना चलाएँ",
    cosmicStatus: {
      galaxy: "स्पाइरल गैलेक्सी सक्रिय",
      meteor: "उल्का वर्षा सक्रिय",
      supernova: "सुपरनोवा विस्फोट",
      pulsar: "पल्सर तरंग"
    },
    portalsTitle: "अपना पोर्टल चुनें",
    portalsSub: "किसी भी सेक्शन पर क्लिक करें और ब्लैक होल पोर्टल से नए ज्ञान-लोक में प्रवेश करें।",
    enterPortal: "पोर्टल खोलें",
    openingPortal: "ब्लैक होल पोर्टल खुल रहा है",
    backHome: "होम पर लौटें",
    readArticle: "पूरा लेख पढ़ें",
    footerNote: "English, हिन्दी और اردو में उपलब्ध",
    searchCountry: "देश खोजें (जैसे भारत, मिस्र, जापान)...",
    allLetters: "सभी",
    noCountries: "आपकी खोज से कोई देश मेल नहीं खाया।",
    erasTitle: "प्रमुख ऐतिहासिक युग",
    backToList: "सभी A–Z देश",
    tabCountries: "देश A–Z (26 राष्ट्र)",
    tabGlobalDecades: "10 ऐतिहासिक दशक",
    countryTabChronicle: "10 दशक पूर्ण लेख (~2,000 शब्द)",
    countryTabEvents: "15 प्रमुख ऐतिहासिक घटना लेख",
    allDecadesBtn: "पूर्ण लेख (सभी 10 दशक)",
    wordsLabel: "शब्द",
    minRead: "मिनट पठन",
    articlesCount: "लेख",
    searchArticles: "इस सेक्शन में लेख खोजें...",
    triviaArticlesTitle: "15 रोचक ट्रिविया लेख",
    eventFocusBadge: "प्रमुख घटना",
    globalContextLabel: "वैश्विक युग संदर्भ",
    nationalChronicleLabel: "राष्ट्रीय ऐतिहासिक मोड़",
    marketNote: "बाज़ार झलक • 20 दिसंबर 2026",
    quizTitle: "कॉस्मिक और विश्व ट्रिविया क्विज़",
    quizScore: "स्कोर",
    quizQuestion: "प्रश्न",
    quizNext: "अगला प्रश्न",
    quizRestart: "क्विज़ फिर से खेलें",
    quizComplete: "क्विज़ पूरा हुआ!",
    factsTitle: "रोचक और अद्भुत तथ्य",
    gameTitle: "सिंगुलैरिटी ड्रिफ्ट",
    gameSub: "सुनहरे क्रोनो-ऑर्ब और सियान शील्ड इकट्ठा करें, जबकि ब्लैक होल के गुरुत्वाकर्षण और उल्कापिंडों से बचें।",
    gameStart: "मिशन शुरू करें",
    gamePause: "रोकें",
    gameResume: "जारी रखें",
    gameRestart: "फिर से खेलें",
    gameMute: "ध्वनि बंद",
    gameUnmute: "ध्वनि चालू",
    gameScore: "स्कोर",
    gameBest: "सर्वश्रेष्ठ",
    gameCombo: "कॉम्बो",
    gameShield: "शील्ड",
    gameOver: "आप इवेंट होराइज़न में खिंच गए!",
    gameControlsHint: "एरो कुंजी / WASD का उपयोग करें, कैनवास पर ड्रैग करें या नीचे के बटन दबाएँ।",
    airdropBadge: "🪙 $ERA एयरड्रॉप चेकर",
    airdropTitle: "अपना $ERA टोकन आवंटन जाँचें",
    airdropSub: "अपना कोई भी EVM वॉलेट पता (0x...) पेस्ट करें और अपने $ERA एयरड्रॉप टोकन देखें।",
    airdropPlaceholder: "EVM वॉलेट पता पेस्ट करें (0x...)",
    airdropCheckBtn: "आवंटन देखें",
    airdropSampleBtn: "सैंपल वॉलेट आज़माएँ",
    airdropSnapshot: "स्नैपशॉट 20 दिसंबर को लिया गया",
    airdropEligible: "$ERA एयरड्रॉप के लिए पात्र",
    airdropAllocatedLabel: "आपका $ERA आवंटन",
    airdropClaimSoon: "क्लेम पोर्टल जल्द ही उपलब्ध होगा",
    airdropClaimBtn: "क्लेम पोर्टल — जल्द उपलब्ध",
    airdropInvalid: "कृपया 0x से शुरू होने वाला मान्य 42-अक्षर का EVM वॉलेट पता दर्ज करें।",
    airdropGameBonus: "सिंगुलैरिटी ड्रिफ्ट गेम बोनस",
    gameEraRun: "रन $ERA",
    gameEraVault: "$ERA वॉल्ट",
    gameEraRate: "गेम पॉइंट्स अपने-आप $ERA टोकन में बदल जाते हैं (1 पॉइंट = 1 $ERA)",
    gameEraConverted: "$ERA में परिवर्तित",
    gameEraGoCrypto: "$ERA एयरड्रॉप चेकर खोलें →",
    referBadge: "🎁 रेफर करें और $ERA कमाएँ",
    referTitle: "दोस्तों को आमंत्रित करें और हर रेफरल पर +2,500 $ERA कमाएँ",
    referSub: "अपना यूनिक रेफर ID X (Twitter) या दोस्तों के साथ शेयर करें। हर सफल रेफरल से आपका रेफर काउंट बढ़ता है और +2,500 $ERA जुड़ते हैं।",
    referIdLabel: "आपका यूनिक रेफर ID",
    referCountLabel: "रेफर काउंट",
    referEarnedLabel: "रेफरल $ERA कमाई",
    referCopyBtn: "ID और लिंक कॉपी करें",
    referCopiedBtn: "कॉपी हो गया!",
    referShareXBtn: "X पर शेयर करें",
    referTestBtn: "+1 डेमो रेफरल",
    referRedeemPlaceholder: "दोस्त का रेफर ID दर्ज करें (ERA-XXXXXX)",
    referRedeemBtn: "कोड लागू करें",
    referRedeemOk: "रेफरल कोड लागू हो गया! +2,500 $ERA बोनस जुड़ा।",
    referRedeemErr: "अपने से अलग मान्य रेफर ID (ERA-XXXXXX) दर्ज करें।",
    referBonusLabel: "रेफर और अर्न बोनस",
    liveBadge: "लाइव फ़ीड",
    liveTitle: "रियल-टाइम विश्व समाचार वायर",
    liveSub: "प्रमुख अंतरराष्ट्रीय RSS स्रोतों से हर 5 मिनट में अपने-आप अपडेट होता है।",
    liveRefreshBtn: "रिफ़्रेश करें",
    liveLoading: "ताज़ा विश्व समाचार लोड हो रहे हैं...",
    liveAllSources: "सभी स्रोत",
    liveReadSource: "पूरी ख़बर पढ़ें ↗",
    liveUpdated: "अपडेटेड",
    liveFallback: "लाइव फ़ीड अभी उपलब्ध नहीं है — नीचे चयनित EraShift रिपोर्ट देखें।",
    liveCuratedHeading: "चयनित विश्व समाचार रिपोर्ट (15 लेख)",
    psychCheckTitle: "60-सेकंड संज्ञानात्मक पूर्वाग्रह परीक्षण",
    psychCheckQ: "जब आप कोई चौंकाने वाली खबर पढ़ते हैं, तो आपकी पहली प्रतिक्रिया क्या होती है?",
    psychCheckOpts: [
      { label: "देखना कि क्या यह मेरे पुराने विचार से मेल खाती है", note: "पुष्टिकरण पूर्वाग्रह (Confirmation Bias) से सावधान — एक विपरीत दृष्टिकोण भी पढ़ें।" },
      { label: "सबसे पहले लिखे आँकड़े पर तुरंत विश्वास करना", note: "एंकरिंग पूर्वाग्रह (Anchoring Bias) — निर्णय से पहले पूरा संदर्भ जाँचें।" },
      { label: "पहले मूल स्रोत और तारीख की पुष्टि करना", note: "उत्कृष्ट मेटाकॉग्निशन — आप तार्किक और विश्लेषणात्मक सोच का उपयोग कर रहे हैं।" }
    ],
    nav: {
      home: "होम",
      ai: "एआई (AI)",
      history: "इतिहास A–Z",
      psychology: "मनोविज्ञान",
      cricket: "क्रिकेट",
      crypto: "क्रिप्टो",
      trivia: "ट्रिविया",
      news: "विश्व समाचार",
      daily: "दैनिक अपडेट",
      forex: "फ़ॉरेक्स समाचार",
      trending: "ट्रेंडिंग",
      health: "स्वस्थ जीवनशैली",
      fate: "भाग्य जानें",
      game: "गेम"
    }
  },
  ur: {
    tagline: "وقت سے پرے۔ جہانوں کے پار۔ علم کے ساتھ۔",
    heroBadge: "لائیو کائناتی رصد گاہ • 3 زبانیں",
    heroDesc: "بلیک ہول پورٹل کے ذریعے مصنوعی ذہانت، A تا Z ممالک کی تاریخ، نفسیات، کرکٹ، کرپٹو، دلچسپ معلومات، عالمی خبریں اور خلائی گیم کی دنیا میں داخل ہوں۔",
    exploreBtn: "✨ اپنا نصیب جانیں",
    playBtn: "سنگولیرٹی ڈرفٹ کھیلیں",
    cosmicEventBtn: "کائناتی واقعہ چلائیں",
    cosmicStatus: {
      galaxy: "کہکشاں متحرک ہے",
      meteor: "شہابِ ثاقب کی بارش",
      supernova: "سپر نووا دھماکہ",
      pulsar: "پلسر لہر"
    },
    portalsTitle: "اپنا پورٹل منتخب کریں",
    portalsSub: "کسی بھی شعبے پر کلک کریں اور بلیک ہول پورٹل کے ذریعے علم کے نئے جہان میں داخل ہوں۔",
    enterPortal: "پورٹل کھولیں",
    openingPortal: "بلیک ہول پورٹل کھل رہا ہے",
    backHome: "ہوم پر واپس جائیں",
    readArticle: "مکمل مضمون پڑھیں",
    footerNote: "English، हिन्दी اور اردو میں دستیاب",
    searchCountry: "ملک تلاش کریں (مثلاً بھارت، مصر، جاپان)...",
    allLetters: "سب",
    noCountries: "آپ کی تلاش کے مطابق کوئی ملک نہیں ملا۔",
    erasTitle: "اہم تاریخی ادوار",
    backToList: "تمام A تا Z ممالک",
    tabCountries: "ممالک A تا Z (26 ممالک)",
    tabGlobalDecades: "10 تاریخی دہائیاں",
    countryTabChronicle: "10 دہائیوں کا مکمل مضمون (~2,000 الفاظ)",
    countryTabEvents: "15 اہم تاریخی واقعات کے مضامین",
    allDecadesBtn: "مکمل مضمون (تمام 10 دہائیاں)",
    wordsLabel: "الفاظ",
    minRead: "منٹ مطالعہ",
    articlesCount: "مضامین",
    searchArticles: "اس شعبے میں مضامین تلاش کریں...",
    triviaArticlesTitle: "15 تفصیلی ٹریویا مضامین",
    eventFocusBadge: "اہم واقعہ",
    globalContextLabel: "عالمی دور کا پس منظر",
    nationalChronicleLabel: "قومی تاریخ کے اہم موڑ",
    marketNote: "مارکیٹ کی جھلک • 20 دسمبر 2026",
    quizTitle: "کائناتی اور عالمی ٹریویا کوئز",
    quizScore: "اسکور",
    quizQuestion: "سوال",
    quizNext: "اگلا سوال",
    quizRestart: "دوبارہ کھیلیں",
    quizComplete: "کوئز مکمل ہو گیا!",
    factsTitle: "حیرت انگیز حقائق",
    gameTitle: "سنگولیرٹی ڈرفٹ",
    gameSub: "سنہری کرونو آربز اور شیلڈز جمع کریں جبکہ بلیک ہول کی کشش اور شہابِ ثاقب سے بچیں۔",
    gameStart: "مشن شروع کریں",
    gamePause: "روکیں",
    gameResume: "جاری رکھیں",
    gameRestart: "دوبارہ شروع کریں",
    gameMute: "آواز بند",
    gameUnmute: "آواز چالو",
    gameScore: "اسکور",
    gameBest: "بہترین",
    gameCombo: "کومبو",
    gameShield: "شیلڈ",
    gameOver: "آپ ایونٹ ہورائزن میں کھنچ گئے!",
    gameControlsHint: "ایرو کیز / WASD استعمال کریں، کینوس پر ڈریگ کریں یا نیچے کے بٹن دبائیں۔",
    airdropBadge: "🪙 $ERA ایئر ڈراپ چیکر",
    airdropTitle: "اپنا $ERA ٹوکن ایلوکیشن چیک کریں",
    airdropSub: "اپنا کوئی بھی EVM والیٹ ایڈریس (0x...) پیسٹ کریں اور اپنے $ERA ایئر ڈراپ ٹوکن دیکھیں۔",
    airdropPlaceholder: "EVM والیٹ ایڈریس پیسٹ کریں (0x...)",
    airdropCheckBtn: "ایلوکیشن دیکھیں",
    airdropSampleBtn: "سیمپل والیٹ آزمائیں",
    airdropSnapshot: "اسنیپ شاٹ 20 دسمبر کو لیا گیا",
    airdropEligible: "$ERA ایئر ڈراپ کے لیے اہل",
    airdropAllocatedLabel: "آپ کا $ERA ایلوکیشن",
    airdropClaimSoon: "کلیم پورٹل جلد دستیاب ہوگا",
    airdropClaimBtn: "کلیم پورٹل — جلد دستیاب",
    airdropInvalid: "براہ کرم 0x سے شروع ہونے والا درست 42 حروف کا EVM والیٹ ایڈریس درج کریں۔",
    airdropGameBonus: "سنگولیریٹی ڈرفٹ گیم بونس",
    gameEraRun: "رن $ERA",
    gameEraVault: "$ERA والٹ",
    gameEraRate: "گیم پوائنٹس خودکار طور پر $ERA ٹوکن میں تبدیل ہوتے ہیں (1 پوائنٹ = 1 $ERA)",
    gameEraConverted: "$ERA میں تبدیل شدہ",
    gameEraGoCrypto: "$ERA ایئر ڈراپ چیکر کھولیں ←",
    referBadge: "🎁 ریفر کریں اور $ERA کمائیں",
    referTitle: "دوستوں کو مدعو کریں اور ہر ریفرل پر +2,500 $ERA کمائیں",
    referSub: "اپنا منفرد ریفر ID ایکس (X) یا دوستوں کے ساتھ شیئر کریں۔ ہر کامیاب ریفرل پر آپ کا ریفر کاؤنٹ بڑھتا ہے اور +2,500 $ERA ملتے ہیں۔",
    referIdLabel: "آپ کا منفرد ریفر ID",
    referCountLabel: "ریفر کاؤنٹ",
    referEarnedLabel: "ریفرل $ERA کمائی",
    referCopyBtn: "ID اور لنک کاپی کریں",
    referCopiedBtn: "کاپی ہو گیا!",
    referShareXBtn: "X پر شیئر کریں",
    referTestBtn: "+1 ڈیمو ریفرل",
    referRedeemPlaceholder: "دوست کا ریفر ID درج کریں (ERA-XXXXXX)",
    referRedeemBtn: "کوڈ لاگو کریں",
    referRedeemOk: "ریفرل کوڈ لاگو ہو گیا! +2,500 $ERA بونس شامل ہو گیا۔",
    referRedeemErr: "اپنے سے مختلف درست ریفر ID (ERA-XXXXXX) درج کریں۔",
    referBonusLabel: "ریفر اینڈ ارن بونس",
    liveBadge: "لائیو فیڈ",
    liveTitle: "ریئل ٹائم عالمی خبریں",
    liveSub: "مستند بین الاقوامی RSS ذرائع سے ہر 5 منٹ میں خودکار اپ ڈیٹ۔",
    liveRefreshBtn: "ریفریش کریں",
    liveLoading: "تازہ عالمی خبریں لوڈ ہو رہی ہیں...",
    liveAllSources: "تمام ذرائع",
    liveReadSource: "مکمل خبر پڑھیں ↗",
    liveUpdated: "اپ ڈیٹ",
    liveFallback: "لائیو فیڈ فی الحال دستیاب نہیں — نیچے منتخب EraShift رپورٹس دیکھیں۔",
    liveCuratedHeading: "منتخب عالمی خبریں اور تجزیے (15 مضامین)",
    psychCheckTitle: "60 سیکنڈ کا ذہنی تعصب جائزہ",
    psychCheckQ: "جب آپ کوئی حیران کن خبر پڑھتے ہیں تو آپ کا پہلا ردِعمل کیا ہوتا ہے؟",
    psychCheckOpts: [
      { label: "دیکھنا کہ کیا یہ میرے پہلے سے موجود خیال سے ملتی ہے", note: "تصدیقی تعصب (Confirmation Bias) سے بچیں — دوسرا نقطۂ نظر بھی ضرور دیکھیں۔" },
      { label: "سب سے پہلے نظر آنے والے عدد پر فوراً یقین کرنا", note: "اینکرنگ تعصب (Anchoring Bias) — فیصلہ کرنے سے پہلے مکمل پس منظر جانچیں۔" },
      { label: "پہلے اصل ماخذ اور تاریخ کی تصدیق کرنا", note: "بہترین تجزیاتی سوچ — آپ منطقی اور محتاط انداز اپنا رہے ہیں۔" }
    ],
    nav: {
      home: "ہوم",
      ai: "مصنوعی ذہانت",
      history: "تاریخ A–Z",
      psychology: "نفسیات",
      cricket: "کرکٹ",
      crypto: "کرپٹو",
      trivia: "معلومات",
      news: "عالمی خبریں",
      daily: "روزانہ اپ ڈیٹس",
      forex: "فاریکس خبریں",
      trending: "ٹرینڈنگ",
      health: "صحت مند طرز زندگی",
      fate: "نصیب جانیں",
      game: "گیم"
    }
  }
};

const SECTIONS = [
  {
    id: "ai",
    accent: "from-cyan-400 to-blue-600",
    border: "hover:border-cyan-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"/></svg>`,
    title: { en: "AI", hi: "आर्टिफिशियल इंटेलिजेंस", ur: "مصنوعی ذہانت (AI)" },
    desc: {
      en: "Frontier AI safety, encryption standards, and global governance.",
      hi: "एआई सुरक्षा, आधुनिक एन्क्रिप्शन और वैश्विक नीतियाँ।",
      ur: "جدید اے آئی تحفظ، انکرپشن اور عالمی پالیسیاں۔"
    }
  },
  {
    id: "history",
    accent: "from-amber-400 to-orange-600",
    border: "hover:border-amber-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"/></svg>`,
    title: { en: "History A–Z", hi: "देशों का इतिहास (A–Z)", ur: "ممالک کی تاریخ (A تا Z)" },
    desc: {
      en: "Explore civilizations & timelines by country from A to Z.",
      hi: "A से Z तक हर देश की सभ्यता और ऐतिहासिक यात्रा।",
      ur: "A سے Z تک ہر ملک کی تہذیب اور مکمل تاریخی سفر۔"
    }
  },
  {
    id: "psychology",
    accent: "from-fuchsia-400 to-purple-600",
    border: "hover:border-fuchsia-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg>`,
    title: { en: "Psychology", hi: "मनोविज्ञान", ur: "نفسیات" },
    desc: {
      en: "Cognitive biases, neuroplasticity, focus, and emotional mastery.",
      hi: "मानसिक पूर्वाग्रह, न्यूरोप्लास्टिसिटी और एकाग्रता का विज्ञान।",
      ur: "ذہنی تعصبات، نیوروپلاسٹیسٹی اور جذباتی توازن کا علم۔"
    }
  },
  {
    id: "cricket",
    accent: "from-emerald-400 to-teal-600",
    border: "hover:border-emerald-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"/></svg>`,
    title: { en: "Cricket", hi: "क्रिकेट", ur: "کرکٹ" },
    desc: {
      en: "ICC Qualifier milestones, international tours, and women's cricket.",
      hi: "ICC क्वालिफायर रिकॉर्ड, अंतरराष्ट्रीय सीरीज और महिला क्रिकेट।",
      ur: "آئی سی سی کوالیفائر، بین الاقوامی سیریز اور ویمنز کرکٹ۔"
    }
  },
  {
    id: "crypto",
    accent: "from-yellow-400 to-amber-600",
    border: "hover:border-yellow-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/></svg>`,
    title: { en: "Crypto", hi: "क्रिप्टो", ur: "کرپٹو" },
    desc: {
      en: "Dec 2026 BTC & ETH market analysis, ETFs, and blockchain guides.",
      hi: "दिसंबर 2026 BTC-ETH बाज़ार विश्लेषण और ब्लॉकचेन गाइड।",
      ur: "دسمبر 2026 بٹ کوائن، ایتھریم تجزیہ اور بلاک چین رہنمائی۔"
    }
  },
  {
    id: "trivia",
    accent: "from-pink-400 to-rose-600",
    border: "hover:border-pink-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"/></svg>`,
    title: { en: "Trivia", hi: "ट्रिविया", ur: "دلچسپ معلومات" },
    desc: {
      en: "Interactive multilingual quiz & surprising cosmic and world facts.",
      hi: "इंटरएक्टिव क्विज़ और विज्ञान व इतिहास के अद्भुत तथ्य।",
      ur: "انٹرایکٹو کوئز اور سائنس و تاریخ کے حیران کن حقائق۔"
    }
  },
  {
    id: "news",
    accent: "from-sky-400 to-indigo-600",
    border: "hover:border-sky-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5"/></svg>`,
    title: { en: "Top World News", hi: "शीर्ष विश्व समाचार", ur: "اہم عالمی خبریں" },
    desc: {
      en: "Key global developments from December 2026 across climate, UN & geopolitics.",
      hi: "दिसंबर 2026 की प्रमुख अंतरराष्ट्रीय खबरें और वैश्विक घटनाक्रम।",
      ur: "دسمبر 2026 کی اہم عالمی خبریں، ماحولیات اور بین الاقوامی حالات۔"
    }
  },
    {
    id: "fate",
    accent: "from-amber-400 via-violet-500 to-cyan-400",
    border: "hover:border-amber-400/60",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/></svg>`,
    title: { en: "Know Your Fate", hi: "अपना भाग्य जानें", ur: "اپنا نصیب جانیں" },
    desc: {
      en: "AI Palmistry, Birth Sky Astronomy, Zodiac, Vedic Rashi & Numerology reading.",
      hi: "AI हस्तरेखा, जन्म-आकाश खगोल विज्ञान, राशि और अंकशास्त्र का व्यक्तिगत विश्लेषण।",
      ur: "AI دست شناسی، فلکیات، برج اور اعداد کا مکمل تجزیہ۔"
    }
  },
  {
    id: "game",
    accent: "from-violet-400 to-indigo-600",
    border: "hover:border-violet-400/50",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z"/></svg>`,
    title: { en: "Cosmic Game", hi: "कॉस्मिक गेम", ur: "خلائی گیم" },
    desc: {
      en: "Play Singularity Drift — dodge black holes & collect Chrono-Orbs.",
      hi: "सिंगुलैरिटी ड्रिफ्ट खेलें — ब्लैक होल से बचें और क्रोनो-ऑर्ब जीतें।",
      ur: "سنگولیرٹی ڈرفٹ کھیلیں — بلیک ہول سے بچیں اور کرونو آربز جمع کریں۔"
    }
  }
,
  {
    id: "daily",
    accent: "from-sky-400 via-blue-500 to-indigo-600",
    border: "border-sky-400/25 hover:border-sky-400/60",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    title: { en: "Daily Updates", hi: "दैनिक अपडेट", ur: "یومیہ اپ ڈیٹس" },
    desc: {
      en: "Live global daily briefings + 30 famous historical milestones in EN, HI & UR.",
      hi: "लाइव दैनिक समाचार + 30 प्रसिद्ध ऐतिहासिक मील के पत्थर।",
      ur: "لائیو یومیہ خبریں + 30 مشہور تاریخی سنگِ میل۔"
    }
  },
  {
    id: "forex",
    accent: "from-emerald-400 via-teal-500 to-amber-500",
    border: "border-emerald-400/25 hover:border-emerald-400/60",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    title: { en: "Forex Daily News", hi: "फ़ॉरेक्स दैनिक समाचार", ur: "فاریکس ڈیلی نیوز" },
    desc: {
      en: "Live USD currency rates, FX headlines & 30 famous currency events.",
      hi: "लाइव USD विनिमय दरें, फ़ॉरेक्स ख़बरें और 30 प्रसिद्ध मुद्रा घटनाएँ।",
      ur: "لائیو USD کرنسی ریٹس، فاریکس خبریں اور 30 مشہور کرنسی واقعات۔"
    }
  },
  {
    id: "trending",
    accent: "from-orange-400 via-rose-500 to-fuchsia-600",
    border: "border-orange-400/25 hover:border-orange-400/60",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
    title: { en: "Trending News", hi: "ट्रेंडिंग समाचार", ur: "ٹرینڈنگ نیوز" },
    desc: {
      en: "Real-time trending headlines worldwide + 30 famous viral moments.",
      hi: "दुनिया भर की लाइव ट्रेंडिंग ख़बरें और 30 प्रसिद्ध वायरल पल।",
      ur: "دنیا بھر کی لائیو ٹرینڈنگ خبریں اور 30 مشہور وائرل لمحات۔"
    }
  }
,
  {
    id: "health",
    accent: "from-emerald-400 via-green-500 to-cyan-500",
    border: "border-emerald-400/25 hover:border-emerald-400/60",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    title: { en: "Healthy Lifestyle", hi: "स्वस्थ जीवनशैली", ur: "صحت مند زندگی" },
    desc: {
      en: "100 in-depth wellness guides (1,500+ words each) in English, Hindi & Urdu.",
      hi: "100 विस्तृत स्वास्थ्य लेख (हर लेख 1,500+ शब्द) तीनों भाषाओं में।",
      ur: "100 تفصیلی صحت کے مضامین (ہر مضمون 1,500+ الفاظ) تینوں زبانوں میں۔"
    }
  }
];

/* --- ARTICLES DATABASE (Grounded in Dec 2026 search results + evergreen science) --- */
const ARTICLES = {
  ai: [
    {
      id: "ai-safety-2026",
      date: "Dec 8, 2026",
      tag: { en: "AI Governance", hi: "एआई नीति", ur: "اے آئی پالیسی" },
      title: {
        en: "Frontier AI Safety Can't Wait: Calls for Mandatory Evaluations & Encryption",
        hi: "फ्रंटियर एआई सुरक्षा पर बड़ा आह्वान: अनिवार्य मूल्यांकन और मजबूत एन्क्रिप्शन की माँग",
        ur: "جدید اے آئی تحفظ ناگزیر: لازمی جانچ اور مضبوط انکرپشن کا مطالبہ"
      },
      summary: {
        en: "In December 2026, Microsoft President Brad Smith urged legal limits and government evaluations for frontier AI models, days after OpenAI, Anthropic, and Microsoft called for an urgent upgrade to advanced encryption.",
        hi: "दिसंबर 2026 में माइक्रोसॉफ्ट के अध्यक्ष ब्रैड स्मिथ ने फ्रंटियर एआई मॉडल के लिए कानूनी सीमाओं और सरकारी मूल्यांकन की अपील की, जबकि OpenAI, Anthropic और Microsoft ने उन्नत एन्क्रिप्शन की तत्काल जरूरत बताई।",
        ur: "دسمبر 2026 میں مائیکروسافٹ کے صدر بریڈ اسمتھ نے جدید اے آئی ماڈلز کے لیے قانونی حدود اور حکومتی جانچ پر زور دیا، جبکہ اوپن اے آئی، اینتھروپک اور مائیکروسافٹ نے جدید انکرپشن اپنانے کی فوری اپیل کی۔"
      },
      body: {
        en: [
          "December 2026 marked a turning point in global artificial intelligence policy. On December 8, Microsoft President Brad Smith argued that while AI capabilities are accelerating across healthcare, science, and education, safety practices have struggled to keep pace.",
          "His five-step proposal calls for clear legal limits on the most dangerous AI capabilities, mandatory government safety evaluations before releasing frontier models, stronger customer verification by cloud providers, and dedicated incident-response resilience.",
          "Just days earlier on December 3, OpenAI, Anthropic, and Microsoft jointly emphasized an urgent transition to advanced, post-quantum-ready encryption—warning that rapid advances in AI-assisted cryptanalysis make proactive security essential for public trust."
        ],
        hi: [
          "दिसंबर 2026 वैश्विक आर्टिफिशियल इंटेलिजेंस नीति के लिए एक महत्वपूर्ण मोड़ साबित हुआ। 8 दिसंबर को माइक्रोसॉफ्ट के अध्यक्ष ब्रैड स्मिथ ने कहा कि स्वास्थ्य, विज्ञान और शिक्षा में एआई की क्षमताएँ तेजी से बढ़ रही हैं, लेकिन सुरक्षा मानक उस गति से नहीं बढ़ पाए हैं।",
          "उनकी पाँच-सूत्री योजना में सबसे खतरनाक एआई क्षमताओं पर कानूनी सीमाएँ लगाने, फ्रंटियर मॉडल जारी करने से पहले अनिवार्य सरकारी सुरक्षा मूल्यांकन कराने और क्लाउड प्रदाताओं द्वारा उपयोगकर्ता सत्यापन को मजबूत करने की सिफारिश की गई है।",
          "इससे कुछ ही दिन पहले 3 दिसंबर को OpenAI, Anthropic और Microsoft ने संयुक्त रूप से उन्नत एन्क्रिप्शन की ओर तुरंत बढ़ने का आह्वान किया, ताकि भविष्य के साइबर खतरों से डिजिटल सुरक्षा को बचाया जा सके।"
        ],
        ur: [
          "دسمبر 2026 عالمی مصنوعی ذہانت کی پالیسی میں ایک اہم موڑ ثابت ہوا۔ 8 دسمبر کو مائیکروسافٹ کے صدر بریڈ اسمتھ نے کہا کہ اگرچہ صحت، سائنس اور تعلیم میں اے آئی کی صلاحیتیں تیزی سے بڑھ رہی ہیں، مگر حفاظتی نظام اس رفتار کا ساتھ نہیں دے سکے۔",
          "ان کے پانچ نکاتی منصوبے میں خطرناک اے آئی صلاحیتوں پر قانونی پابندیاں، جدید ماڈلز کے اجرا سے پہلے لازمی حکومتی جانچ، اور کلاؤڈ سروسز کے لیے بہتر نگرانی شامل ہے۔",
          "اس سے چند روز قبل 3 دسمبر کو اوپن اے آئی، اینتھروپک اور مائیکروسافٹ نے مشترکہ طور پر جدید انکرپشن کی طرف فوری منتقلی پر زور دیا تاکہ عوامی اعتماد اور ڈیجیٹل تحفظ کو یقینی بنایا جا سکے۔"
        ]
      }
    },
    {
      id: "ai-cyber-banking",
      date: "Dec 19, 2026",
      tag: { en: "Cybersecurity", hi: "साइबर सुरक्षा", ur: "سائبر سیکیورٹی" },
      title: {
        en: "AI-Enabled Cyberattacks Strain Defense Teams as Major Banks Restrict AI Agents",
        hi: "एआई-संचालित साइबर हमलों से सुरक्षा कंपनियाँ दबाव में, प्रमुख बैंकों ने एआई एजेंटों पर लगाई रोक",
        ur: "اے آئی سائبر حملوں سے سیکیورٹی اداروں پر دباؤ، بڑے بینکوں کی اے آئی ایجنٹس پر پابندی"
      },
      summary: {
        en: "Cybersecurity firms report being stretched to capacity by AI-assisted intrusions, while HSBC moved to block third-party AI agents from accessing customer accounts.",
        hi: "साइबर सुरक्षा कंपनियों ने एआई-आधारित हमलों के कारण भारी दबाव की सूचना दी है, वहीं HSBC ने ग्राहक खातों तक एआई एजेंटों की पहुँच पर रोक लगा दी है।",
        ur: "سائبر سیکیورٹی فرموں نے اے آئی کے ذریعے ہونے والے حملوں پر تشویش ظاہر کی ہے، جبکہ ایچ ایس بی سی نے صارفین کے اکاؤنٹس تک اے آئی ایجنٹس کی رسائی روک دی ہے۔"
      },
      body: {
        en: [
          "As autonomous AI agents become more capable at writing code and automating workflows, defenders face a wave of faster, more tailored cyber threats. Industry reports in mid-December 2026 note that cybersecurity response teams are increasingly stretched thin.",
          "In the financial sector, institutions are drawing firm boundaries around agentic automation. HSBC announced measures preventing external AI agents from directly accessing customer bank accounts, prioritizing authentication integrity and fraud prevention.",
          "Security experts emphasize that organizations now need layered defenses: phishing-resistant passkeys, strict permission scoping for AI assistants, and continuous anomaly monitoring."
        ],
        hi: [
          "जैसे-जैसे स्वायत्त एआई एजेंट कोडिंग और कार्य स्वचालन में अधिक सक्षम हो रहे हैं, साइबर सुरक्षा विशेषज्ञों के सामने अधिक तेज और लक्षित हमलों की चुनौती खड़ी हो गई है। दिसंबर 2026 के मध्य की रिपोर्टों के अनुसार साइबर डिफेंस टीमें अत्यधिक दबाव में हैं।",
          "वित्तीय क्षेत्र में बैंक अब एआई एजेंटों के लिए सख्त सीमाएँ तय कर रहे हैं। HSBC ने बाहरी एआई एजेंटों को ग्राहकों के बैंक खातों तक सीधे पहुँचने से रोकने के कदम उठाए हैं, ताकि धोखाधड़ी से सुरक्षा सुनिश्चित हो सके।",
          "विशेषज्ञों का मानना है कि अब बहु-स्तरीय सुरक्षा—जैसे पासकी प्रमाणीकरण, सीमित अनुमतियाँ और निरंतर निगरानी—हर संगठन के लिए अनिवार्य हो गई है।"
        ],
        ur: [
          "جوں جوں خودمختار اے آئی ایجنٹس کوڈنگ اور روزمرہ کاموں میں زیادہ ماہر ہو رہے ہیں، سائبر سیکیورٹی ماہرین کو زیادہ تیز اور پیچیدہ حملوں کا سامنا ہے۔ دسمبر 2026 کی رپورٹس کے مطابق دفاعی ٹیمیں شدید دباؤ کا شکار ہیں۔",
          "مالیاتی شعبے میں بینک اب سخت حدود مقرر کر رہے ہیں۔ ایچ ایس بی سی نے بیرونی اے آئی ایجنٹس کو صارفین کے بینک اکاؤنٹس تک رسائی سے روکنے کے اقدامات کیے ہیں تاکہ دھوکہ دہی کو روکا جا سکے۔",
          "ماہرین کا کہنا ہے کہ اب پاس کیز، محدود اجازت نامے اور مسلسل نگرانی ہر ادارے کے لیے بنیادی ضرورت بن چکی ہے۔"
        ]
      }
    },
    {
      id: "ai-un-igf-nairobi",
      date: "Dec 18, 2026",
      tag: { en: "Global Policy", hi: "वैश्विक मंच", ur: "عالمی فورم" },
      title: {
        en: "UN Internet Governance Forum in Nairobi Calls for Inclusive, Human-Centered AI",
        hi: "नैरोबी में संयुक्त राष्ट्र इंटरनेट गवर्नेंस फोरम का समापन: समावेशी और मानव-केंद्रित एआई पर जोर",
        ur: "نیروبی میں اقوامِ متحدہ انٹرنیٹ گورننس فورم کا اختتام: جامع اور انسان دوست اے آئی کا مطالبہ"
      },
      summary: {
        en: "Delegates closing the Nairobi forum highlighted the digital divide—urging accountable AI frameworks that serve communities still coming online.",
        hi: "नैरोबी फोरम के समापन पर प्रतिनिधियों ने डिजिटल असमानता को रेखांकित किया और जवाबदेह एआई ढाँचे की वकालत की।",
        ur: "نیروبی فورم کے اختتام پر مندوبین نے ڈیجیٹل خلیج کی نشاندہی کی اور جوابدہ اے آئی اصولوں پر زور دیا۔"
      },
      body: {
        en: [
          "The United Nations Internet Governance Forum concluded in Nairobi on December 18, 2026, bringing together policymakers, engineers, and civil society leaders.",
          "A central theme was balancing rapid AI innovation with global equity: billions of people worldwide still lack reliable internet access, raising concerns that AI benefits could concentrate unevenly.",
          "Participants advocated for transparent governance standards, multilingual AI tools that support local languages, and investment in foundational digital infrastructure."
        ],
        hi: [
          "संयुक्त राष्ट्र इंटरनेट गवर्नेंस फोरम का 18 दिसंबर 2026 को नैरोबी में समापन हुआ, जिसमें नीति-निर्माताओं, इंजीनियरों और नागरिक समाज के प्रतिनिधियों ने भाग लिया।",
          "सम्मेलन का मुख्य विषय एआई नवाचार और वैश्विक समानता के बीच संतुलन बनाना था, क्योंकि दुनिया में करोड़ों लोग अभी भी विश्वसनीय इंटरनेट से वंचित हैं।",
          "प्रतिभागियों ने पारदर्शी नियमों, स्थानीय भाषाओं का समर्थन करने वाले बहुभाषी एआई टूल्स और बुनियादी डिजिटल ढाँचे में निवेश पर बल दिया।"
        ],
        ur: [
          "اقوامِ متحدہ کا انٹرنیٹ گورننس فورم 18 دسمبر 2026 کو نیروبی میں اختتام پذیر ہوا، جس میں پالیسی سازوں، ماہرین اور سول سوسائٹی کے نمائندوں نے شرکت کی۔",
          "اجلاس کا مرکزی موضوع تیز رفتار اے آئی ترقی اور عالمی مساوات میں توازن تھا، کیونکہ دنیا میں اربوں افراد اب بھی معیاری انٹرنیٹ سے محروم ہیں۔",
          "شرکاء نے شفاف قوانین، مقامی زبانوں کو سہارا دینے والے کثیر لسانی اے آئی ٹولز اور ڈیجیٹل انفراسٹرکچر میں سرمایہ کاری کی حمایت کی۔"
        ]
      }
    }
  ],

  psychology: [
    {
      id: "psych-cognitive-biases",
      date: "Evergreen Guide",
      tag: { en: "Decision Science", hi: "निर्णय विज्ञान", ur: "فیصلہ سازی" },
      title: {
        en: "Cognitive Biases: The Invisible Shortcuts Shaping Everyday Choices",
        hi: "संज्ञानात्मक पूर्वाग्रह: वे अदृश्य शॉर्टकट जो हमारे दैनिक निर्णयों को दिशा देते हैं",
        ur: "ذہنی تعصبات: وہ پوشیدہ شارٹ کٹس جو ہمارے روزمرہ فیصلوں پر اثر انداز ہوتے ہیں"
      },
      summary: {
        en: "How confirmation bias, anchoring, and the availability heuristic save mental energy—and how simple habits help you catch them.",
        hi: "पुष्टिकरण पूर्वाग्रह, एंकरिंग और उपलब्धता ह्यूरिस्टिक कैसे मानसिक ऊर्जा बचाते हैं और उन्हें पहचानने के सरल तरीके।",
        ur: "تصدیقی تعصب، اینکرنگ اور دستیابی کے اندازے ذہنی توانائی کیسے بچاتے ہیں اور ان سے بچنے کے آسان طریقے۔"
      },
      body: {
        en: [
          "The human brain processes thousands of sensory cues every second. To avoid overwhelm, it relies on mental shortcuts called heuristics—fast pattern-matching rules that work well most of the time but systematically misfire in complex situations.",
          "Confirmation bias leads us to notice evidence that supports our existing beliefs while quietly filtering out contradictions. Anchoring makes the very first number we hear—like a retail price or an opening bid—disproportionately influence our sense of value.",
          "Practical antidote: before making a high-stakes decision, write down one credible reason why your initial instinct might be wrong, and compare options against objective criteria rather than the first figure presented."
        ],
        hi: [
          "मानव मस्तिष्क हर सेकंड हजारों संकेतों को संसाधित करता है। मानसिक थकान से बचने के लिए यह 'ह्यूरिस्टिक्स' नामक तेज शॉर्टकट का उपयोग करता है, जो सामान्य परिस्थितियों में मददगार होते हैं पर जटिल फैसलों में चूक कर सकते हैं।",
          "पुष्टिकरण पूर्वाग्रह (Confirmation Bias) हमें केवल वही प्रमाण देखने को प्रेरित करता है जो हमारे पहले के विश्वास से मेल खाते हों। वहीं एंकरिंग (Anchoring) के कारण पहली सुनी हुई संख्या हमारे मूल्यांकन पर गहरा असर डालती है।",
          "व्यावहारिक उपाय: किसी भी बड़े निर्णय से पहले कम से कम एक ठोस कारण लिखें कि आपका पहला अनुमान गलत क्यों हो सकता है, और केवल पहले आँकड़े के बजाय वस्तुनिष्ठ मानकों पर तुलना करें।"
        ],
        ur: [
          "انسانی دماغ ہر سیکنڈ ہزاروں اشاروں کا تجزیہ کرتا ہے۔ ذہنی بوجھ کم کرنے کے لیے یہ تیز شارٹ کٹس (ہیورسٹکس) استعمال کرتا ہے، جو عام حالات میں مفید ہوتے ہیں مگر پیچیدہ فیصلوں میں غلطی کا سبب بن سکتے ہیں۔",
          "تصدیقی تعصب (Confirmation Bias) ہمیں صرف وہی ثبوت دکھاتا ہے جو ہمارے پہلے سے موجود خیالات کی تائید کریں، جبکہ اینکرنگ کی وجہ سے پہلا سنا ہوا عدد ہمارے اندازے پر گہرا اثر ڈالتا ہے۔",
          "عملی حل: کسی بھی اہم فیصلے سے پہلے کم از کم ایک معقول وجہ لکھیں کہ آپ کا ابتدائی اندازہ غلط کیوں ہو سکتا ہے، اور صرف پہلے نمبر کے بجائے ٹھوس معیار پر غور کریں۔"
        ]
      }
    },
    {
      id: "psych-neuroplasticity",
      date: "Neuroscience",
      tag: { en: "Brain Science", hi: "मस्तिष्क विज्ञान", ur: "دماغی سائنس" },
      title: {
        en: "Neuroplasticity: How Your Brain Rewires Through Deliberate Practice",
        hi: "न्यूरोप्लास्टिसिटी: निरंतर अभ्यास से आपका मस्तिष्क खुद को कैसे नया रूप देता है",
        ur: "نیوروپلاسٹیسٹی: مستقل مشق کے ذریعے دماغ خود کو کیسے از سرِ نو ترتیب دیتا ہے"
      },
      summary: {
        en: "Modern neuroscience proves adult brains remain adaptable—learning new languages, skills, and habits physically strengthens neural pathways.",
        hi: "आधुनिक न्यूरोसाइंस बताता है कि वयस्क मस्तिष्क भी जीवन भर बदल सकता है—नई भाषाएँ और कौशल सीखना तंत्रिका पथों को मजबूत बनाता है।",
        ur: "جدید نیورو سائنس ثابت کرتی ہے کہ بالغ دماغ بھی زندگی بھر نیا سیکھنے اور اعصابی راستے مضبوط کرنے کی صلاحیت رکھتا ہے۔"
      },
      body: {
        en: [
          "For decades, scientists assumed brain architecture became mostly fixed after early adulthood. Functional imaging overturned that view: the brain exhibits lifelong neuroplasticity, reorganizing synaptic connections in response to repeated experience.",
          "Two ingredients accelerate rewiring: focused attention during practice and restorative sleep afterward. Attention signals the brain that a skill matters, while deep sleep consolidates newly formed neural circuits.",
          "Even 20 minutes of daily, distraction-free practice—whether learning a language, playing an instrument, or training memory—compounds measurably over weeks."
        ],
        hi: [
          "दशकों तक माना जाता था कि वयस्क होने के बाद मस्तिष्क की संरचना लगभग स्थिर हो जाती है। आधुनिक इमेजिंग ने इसे गलत सिद्ध किया: मस्तिष्क में आजीवन न्यूरोप्लास्टिसिटी होती है, यानी यह नए अनुभवों के अनुसार अपने सिनैप्टिक जुड़ाव बदलता रहता है।",
          "मस्तिष्क की रीवायरिंग को दो चीजें सबसे अधिक गति देती हैं—अभ्यास के दौरान पूर्ण एकाग्रता और उसके बाद गहरी नींद। एकाग्रता मस्तिष्क को संकेत देती है कि कौशल महत्वपूर्ण है, और नींद नए तंत्रिका पथों को स्थायी बनाती है।",
          "प्रतिदिन केवल 20 मिनट का एकाग्र अभ्यास—चाहे नई भाषा सीखना हो या कोई नया कौशल—कुछ ही हफ्तों में स्पष्ट बदलाव लाता है।"
        ],
        ur: [
          "دہائیوں تک یہ سمجھا جاتا تھا کہ بلوغت کے بعد دماغ کی ساخت مستقل ہو جاتی ہے، لیکن جدید سائنس نے ثابت کیا ہے کہ دماغ زندگی بھر نیوروپلاسٹیسٹی کے ذریعے اپنے اعصابی روابط بدلنے کی صلاحیت رکھتا ہے۔",
          "اس تبدیلی کو دو چیزیں تیز کرتی ہیں: مشق کے دوران مکمل توجہ اور اس کے بعد پرسکون نیند۔ توجہ دماغ کو اہمیت کا پیغام دیتی ہے اور گہری نیند نئے اعصابی راستوں کو پختہ کرتی ہے۔",
          "روزانہ محض 20 منٹ کی بھرپور توجہ سے کی گئی مشق—چاہے نئی زبان سیکھنا ہو یا کوئی ہنر—چند ہفتوں میں نمایاں فرق پیدا کر دیتی ہے۔"
        ]
      }
    },
    {
      id: "psych-deep-focus",
      date: "Behavioral",
      tag: { en: "Attention & Flow", hi: "एकाग्रता और फ़्लो", ur: "توجہ اور فلو" },
      title: {
        en: "The Psychology of Deep Focus & Entering the Flow State",
        hi: "गहरी एकाग्रता और 'फ़्लो स्टेट' में प्रवेश करने का मनोविज्ञान",
        ur: "گہری توجہ اور 'فلو اسٹیٹ' میں داخل ہونے کی نفسیات"
      },
      summary: {
        en: "Why constant task-switching creates attention residue, and how matching challenge with skill unlocks effortless concentration.",
        hi: "बार-बार काम बदलने से 'अटेंशन रेसिड्यू' क्यों बनता है और चुनौती व कौशल के संतुलन से सहज एकाग्रता कैसे मिलती है।",
        ur: "بار بار کام بدلنے سے توجہ کیوں بکھرتی ہے، اور چیلنج و مہارت کے توازن سے گہری یکسوئی کیسے حاصل ہوتی ہے۔"
      },
      body: {
        en: [
          "Every time you glance at a notification mid-task, part of your working memory stays stuck on the interruption—a phenomenon psychologists call attention residue. Rebuilding full depth can take 15 to 25 minutes.",
          "Psychologist Mihaly Csikszentmihalyi described 'flow' as the state of complete absorption where a task is challenging enough to stretch your skill without triggering anxiety.",
          "To trigger flow reliably, define one clear goal for a 45-minute block, silence non-essential alerts, and keep a scratchpad nearby to park stray thoughts without switching tabs."
        ],
        hi: [
          "जब आप किसी काम के बीच में नोटिफिकेशन देखते हैं, तो आपकी कार्यशील स्मृति का एक हिस्सा उसी व्यवधान में अटका रह जाता है। मनोवैज्ञानिक इसे 'अटेंशन रेसिड्यू' कहते हैं, जिससे पूरी गहराई वापस पाने में 15 से 25 मिनट लग सकते हैं।",
          "मनोवैज्ञानिक मिहाली सिक्सेंटमिहाली ने 'फ़्लो' को पूर्ण तल्लीनता की उस अवस्था के रूप में वर्णित किया जहाँ चुनौती आपके कौशल को निखारती है पर तनाव नहीं बढ़ाती।",
          "फ़्लो पाने के लिए 45 मिनट का एक स्पष्ट लक्ष्य तय करें, अनावश्यक अलर्ट बंद रखें और भटकते विचारों को लिखने के लिए पास में एक नोटपैड रखें।"
        ],
        ur: [
          "جب آپ کسی کام کے دوران بار بار نوٹیفکیشن دیکھتے ہیں تو آپ کے ذہن کا ایک حصہ اسی خلل میں الجھا رہتا ہے۔ ماہرینِ نفسیات اسے 'اٹینشن ریزیڈیو' کہتے ہیں، اور دوبارہ گہری توجہ بحال کرنے میں 15 سے 25 منٹ لگ سکتے ہیں۔",
          "ماہرِ نفسیات میہالی سکسینٹمیہالی کے مطابق 'فلو' وہ حالت ہے جہاں کام آپ کی مہارت کو چیلنج کرتا ہے لیکن ذہنی دباؤ پیدا نہیں کرتا۔",
          "فلو حاصل کرنے کے لیے 45 منٹ کا ایک واضح ہدف مقرر کریں، غیر ضروری الرٹس بند کر دیں اور منتشر خیالات لکھنے کے لیے قریب ایک کاغذ رکھیں۔"
        ]
      }
    }
  ],

  cricket: [
    {
      id: "cricket-nepal-qualifier-2026",
      date: "Dec 4–21, 2026",
      tag: { en: "ICC Qualifier", hi: "ICC क्वालिफायर", ur: "آئی سی سی کوالیفائر" },
      title: {
        en: "2026 ICC Men's CWC Qualifier Play-off in Nepal Delivers Historic ODI Debuts",
        hi: "नेपाल में 2026 ICC पुरुष विश्व कप क्वालिफायर प्ले-ऑफ: इटली, युगांडा और कुवैत के ऐतिहासिक ODI डेब्यू",
        ur: "نیپال میں 2026 آئی سی سی ورلڈ کپ کوالیفائر پلے آف: اٹلی، یوگنڈا اور کویت کے تاریخی ون ڈے ڈیبیو"
      },
      summary: {
        en: "Hosted at Kathmandu's TU and Mulpani grounds, December's tournament saw Italy, Uganda, and Kuwait play their first-ever ODIs, highlighted by JJ Smuts's 110* for Italy.",
        hi: "काठमांडू के टीयू और मुलपानी मैदानों पर आयोजित टूर्नामेंट में इटली, युगांडा और कुवैत ने अपने पहले वनडे मैच खेले; जेजे स्मट्स ने इटली का पहला वनडे शतक (110*) जड़ा।",
        ur: "کھٹمنڈو کے ٹی یو اور ملپانی گراؤنڈز میں ہونے والے ٹورنامنٹ میں اٹلی، یوگنڈا اور کویت نے اپنے پہلے ون ڈے میچ کھیلے، جبکہ جے جے اسمٹس نے اٹلی کی پہلی ون ڈے سنچری (110*) اسکور کی۔"
      },
      body: {
        en: [
          "Nepal hosted the 2026 ICC Men's Cricket World Cup Qualifier Play-off from December 4 to 21, 2026 across two vibrant Kathmandu venues: Tribhuvan University International Cricket Ground in Kirtipur and Mulpani International Cricket Ground.",
          "The tournament delivered landmark moments for associate cricket. Italy, Uganda, and Kuwait each contested their first-ever One Day International matches, signaling cricket's expanding global footprint.",
          "Standout performances included JJ Smuts hitting an unbeaten 110* off 123 balls to become the first player to score an ODI century for Italy, Namibia's Ruben Trumpelmann reaching 100 ODI wickets, and strong home bowling displays from Nepal's Lalit Rajbanshi (4/38)."
        ],
        hi: [
          "नेपाल ने 4 से 21 दिसंबर 2026 तक काठमांडू के त्रिभुवन यूनिवर्सिटी इंटरनेशनल क्रिकेट ग्राउंड (कीर्तिपुर) और मुलपानी इंटरनेशनल क्रिकेट ग्राउंड में 2026 ICC पुरुष क्रिकेट विश्व कप क्वालिफायर प्ले-ऑफ की मेजबानी की।",
          "इस टूर्नामेंट ने एसोसिएट क्रिकेट को कई ऐतिहासिक क्षण दिए। इटली, युगांडा और कुवैत ने अपने-अपने पहले अंतरराष्ट्रीय वनडे (ODI) मैच खेले, जो क्रिकेट के वैश्विक विस्तार को दर्शाता है।",
          "प्रमुख प्रदर्शनों में इटली के जेजे स्मट्स ने 123 गेंदों पर नाबाद 110* रन बनाकर इटली का पहला वनडे शतक जड़ा, नामीबिया के रुबेन ट्रम्पेलमैन ने 100 वनडे विकेट पूरे किए, और नेपाल के ललित राजबंशी (4/38) ने शानदार गेंदबाजी की।"
        ],
        ur: [
          "نیپال نے 4 سے 21 دسمبر 2026 تک کھٹمنڈو کے تری بھون یونیورسٹی گراؤنڈ اور ملپانی انٹرنیشنل کرکٹ گراؤنڈ میں 2026 آئی سی سی مینز کرکٹ ورلڈ کپ کوالیفائر پلے آف کی میزبانی کی۔",
          "اس ٹورنامنٹ نے ایسوسی ایٹ کرکٹ کو یادگار لمحات دیے، جہاں اٹلی، یوگنڈا اور کویت نے اپنے پہلے ایک روزہ بین الاقوامی (ODI) میچ کھیلے۔",
          "نمایاں کارکردگی میں اٹلی کے جے جے اسمٹس نے 123 گیندوں پر ناقابلِ شکست 110* رنز بنا کر اٹلی کی پہلی ون ڈے سنچری اسکور کی، نمیبیا کے روبن ٹرمپلمین نے 100 ون ڈے وکٹیں مکمل کیں، اور نیپال کے للت راج بنشی نے 4/38 کی شاندار بولنگ کی۔"
        ]
      }
    },
    {
      id: "cricket-dec-tours-2026",
      date: "Dec 2026",
      tag: { en: "International Calendar", hi: "अंतरराष्ट्रीय सीरीज", ur: "بین الاقوامی سیریز" },
      title: {
        en: "Packed December 2026 Calendar: Sri Lanka in India, Trans-Tasman Clash & BBL",
        hi: "दिसंबर 2026 का व्यस्त क्रिकेट कैलेंडर: भारत में श्रीलंका, ऑस्ट्रेलिया-न्यूजीलैंड सीरीज और बिग बैश",
        ur: "دسمبر 2026 کا مصروف کرکٹ شیڈول: سری لنکا کا دورۂ بھارت، آسٹریلیا-نیوزی لینڈ اور بگ بیش لیگ"
      },
      summary: {
        en: "Cricket fans enjoy non-stop action with Sri Lanka's tour of India (Dec 13–27), New Zealand's tour of Australia (Dec 9–Jan 8), and Big Bash League action.",
        hi: "क्रिकेट प्रशंसकों के लिए श्रीलंका का भारत दौरा (13–27 दिसंबर), न्यूजीलैंड का ऑस्ट्रेलिया दौरा (9 दिसंबर–8 जनवरी) और बिग बैश लीग मुख्य आकर्षण हैं।",
        ur: "شائقینِ کرکٹ کے لیے سری لنکا کا دورۂ بھارت (13–27 دسمبر)، نیوزی لینڈ کا دورۂ آسٹریلیا (9 دسمبر–8 جنوری) اور بگ بیش لیگ توجہ کا مرکز ہیں۔"
      },
      body: {
        en: [
          "December 2026 features one of the richest bilateral and franchise schedules of the season. In the subcontinent, Sri Lanka's tour of India runs from December 13 to December 27, testing both sides' white-ball depth.",
          "In the Southern Hemisphere, Australia hosts New Zealand from December 9, 2026 through January 8, 2027, alongside the Big Bash League running from December 12 to January 26.",
          "Together with regional T20I contests and domestic four-day competitions, the winter window highlights how year-round global cricket continues to evolve."
        ],
        hi: [
          "दिसंबर 2026 में अंतरराष्ट्रीय और फ्रैंचाइज़ी क्रिकेट का बेहद रोमांचक कार्यक्रम चल रहा है। उपमहाद्वीप में श्रीलंका का भारत दौरा 13 से 27 दिसंबर तक आयोजित हो रहा है, जिसमें दोनों टीमों की बेंच स्ट्रेंथ की परीक्षा हो रही है।",
          "दक्षिणी गोलार्ध में न्यूजीलैंड का ऑस्ट्रेलिया दौरा 9 दिसंबर 2026 से 8 जनवरी 2027 तक जारी है, और इसके साथ ही बिग बैश लीग (12 दिसंबर से 26 जनवरी) भी रोमांच बढ़ा रही है।",
          "इन सीरीजों के साथ क्षेत्रीय T20I मुकाबलों ने दिसंबर को क्रिकेट प्रेमियों के लिए यादगार बना दिया है।"
        ],
        ur: [
          "دسمبر 2026 میں بین الاقوامی اور لیگ کرکٹ کا نہایت مصروف شیڈول جاری ہے۔ برصغیر میں سری لنکا کا دورۂ بھارت 13 سے 27 دسمبر تک جاری ہے جہاں دونوں ٹیمیں اپنی بھرپور صلاحیتیں آزما رہی ہیں۔",
          "دوسری جانب آسٹریلیا میں نیوزی لینڈ کی سیریز 9 دسمبر 2026 سے 8 جنوری 2027 تک جاری ہے، جبکہ بگ بیش لیگ 12 دسمبر سے 26 جنوری تک شائقین کو محظوظ کر رہی ہے۔",
          "یہ سلسلہ عالمی کرکٹ کی سال بھر جاری رہنے والی رونقوں کو نمایاں کرتا ہے۔"
        ]
      }
    },
    {
      id: "cricket-womens-spotlight",
      date: "Dec 9–23, 2026",
      tag: { en: "Women's Cricket", hi: "महिला क्रिकेट", ur: "ویمنز کرکٹ" },
      title: {
        en: "Women's Cricket Momentum: ACC U19 Asia Cup & India Women in South Africa",
        hi: "महिला क्रिकेट की चमक: ACC अंडर-19 एशिया कप और भारतीय महिला टीम का दक्षिण अफ्रीका दौरा",
        ur: "ویمنز کرکٹ کا عروج: اے سی سی انڈر 19 ایشیا کپ اور بھارتی ویمنز ٹیم کا دورۂ جنوبی افریقہ"
      },
      summary: {
        en: "Rising stars compete in the ACC Women's U19 Asia Cup (Dec 11–20), while India Women tour South Africa (Dec 9–23) and Pakistan Women face West Indies.",
        hi: "ACC महिला अंडर-19 एशिया कप (11–20 दिसंबर) में उभरती प्रतिभाएँ चमक रही हैं, वहीं भारत दक्षिण अफ्रीका में और पाकिस्तान वेस्टइंडीज में खेल रहा है।",
        ur: "اے سی سی ویمنز انڈر 19 ایشیا کپ (11–20 دسمبر) میں نئے ستارے چمک رہے ہیں، جبکہ بھارت جنوبی افریقہ اور پاکستان ویسٹ انڈیز کے خلاف میدان میں ہے۔"
      },
      body: {
        en: [
          "Women's international cricket commands center stage in December 2026 with multiple concurrent tours and youth tournaments.",
          "The ACC Women's U19 Asia Cup (December 11–20) showcases emerging Asian talent, while senior bilateral series see India Women touring South Africa (December 9–23), Bangladesh Women in New Zealand (December 10–23), and Pakistan Women in the West Indies (December 8–21).",
          "Expanded competitive calendars at both youth and senior levels continue to elevate fielding standards, pace bowling depth, and global broadcast viewership."
        ],
        hi: [
          "दिसंबर 2026 में महिला अंतरराष्ट्रीय क्रिकेट कई प्रमुख दौरों और युवा टूर्नामेंटों के साथ सुर्खियों में है।",
          "ACC महिला अंडर-19 एशिया कप (11–20 दिसंबर) में एशिया की उभरती खिलाड़ी अपनी प्रतिभा दिखा रही हैं, जबकि सीनियर स्तर पर भारतीय महिला टीम दक्षिण अफ्रीका में (9–23 दिसंबर), बांग्लादेश न्यूजीलैंड में और पाकिस्तान वेस्टइंडीज में खेल रही है।",
          "युवा और सीनियर स्तर पर लगातार बढ़ते मुकाबलों से महिला क्रिकेट की गुणवत्ता और लोकप्रियता नई ऊँचाइयों पर पहुँच रही है।"
        ],
        ur: [
          "دسمبر 2026 میں ویمنز انٹرنیشنل کرکٹ متعدد اہم سیریز اور یوتھ ٹورنامنٹس کے باعث توجہ کا مرکز ہے۔",
          "اے سی سی ویمنز انڈر 19 ایشیا کپ (11–20 دسمبر) ایشیائی نوجوان کھلاڑیوں کا ٹیلنٹ اجاگر کر رہا ہے، جبکہ سینیئر سطح پر بھارت جنوبی افریقہ، بنگلہ دیش نیوزی لینڈ اور پاکستان ویسٹ انڈیز کے خلاف کھیل رہا ہے۔",
          "مسلسل بین الاقوامی مقابلوں سے ویمنز کرکٹ کا معیار اور عالمی مقبولیت تیزی سے بڑھ رہی ہے۔"
        ]
      }
    }
  ],

  crypto: [
    {
      id: "crypto-btc-2026-reset",
      date: "Dec 20, 2026",
      tag: { en: "Bitcoin", hi: "बिटकॉइन", ur: "بٹ کوائن" },
      title: {
        en: "Bitcoin's 2026 Reset: Navigating $46.3K After a 20% December Pullback",
        hi: "बिटकॉइन का 2026 रीसेट: दिसंबर की गिरावट के बाद $46,360 के स्तर पर बाज़ार की स्थिति",
        ur: "بٹ کوائن کا 2026 ری سیٹ: دسمبر کی کمی کے بعد 46,360 ڈالر پر مارکیٹ کی صورتحال"
      },
      summary: {
        en: "Trading near $46,360 on Dec 20, 2026—down from its 2025 year-end close of $87,498—Bitcoin faces defensive derivatives positioning and ETF outflows.",
        hi: "20 दिसंबर 2026 को लगभग $46,360 पर ट्रेड करता बिटकॉइन (2025 के अंत के $87,498 से नीचे) ETF निकासी और सतर्क पोजीशनिंग का सामना कर रहा है।",
        ur: "20 دسمبر 2026 کو تقریباً 46,360 ڈالر پر ٹریڈ کرتا بٹ کوائن (2025 کے اختتامی 87,498 ڈالر سے کم) ای ٹی ایف آؤٹ فلو اور محتاط پوزیشننگ کا سامنا کر رہا ہے۔"
      },
      body: {
        en: [
          "As of December 20, 2026, Bitcoin trades near $46,360 USD, capping a steep 2026 correction that erased roughly half of its value from the 2025 year-end close of $87,498 and pushed total crypto market capitalization below $2 trillion.",
          "According to Coinbase Institutional's December 2026 Crypto Market Positioning report, US spot Bitcoin ETFs recorded their largest monthly net outflow since launch, while BTC funding rates eased to a defensive 3.6%.",
          "Despite near-term caution, order-book data showed bids on major venues reaching roughly 1.85x asks—suggesting long-term spot buyers are selectively accumulating while leverage unwinds across altcoins."
        ],
        hi: [
          "20 दिसंबर 2026 तक बिटकॉइन लगभग $46,360 USD के आसपास ट्रेड कर रहा है। 2025 के अंत के $87,498 के स्तर से यह बड़ी गिरावट है, जिसके चलते कुल क्रिप्टो मार्केट कैप 2 ट्रिलियन डॉलर से नीचे आ गया है।",
          "कॉइनबेस इंस्टीट्यूशनल की दिसंबर 2026 रिपोर्ट के अनुसार, अमेरिकी स्पॉट बिटकॉइन ETF से अब तक की सबसे बड़ी मासिक निकासी दर्ज की गई और BTC फंडिंग दर घटकर 3.6% के सतर्क स्तर पर आ गई।",
          "हालांकि, ऑर्डर-बुक डेटा में बड़े एक्सचेंजों पर खरीद ऑर्डर (bids) बिक्री ऑर्डर (asks) से लगभग 1.85 गुना देखे गए—जो संकेत देता है कि दीर्घकालिक निवेशक गिरावट में धीरे-धीरे खरीदारी कर रहे हैं।"
        ],
        ur: [
          "20 دسمبر 2026 تک بٹ کوائن تقریباً 46,360 امریکی ڈالر کے قریب ٹریڈ کر رہا ہے، جو 2025 کے اختتام پر 87,498 ڈالر کے مقابلے میں بڑی کمی ہے اور مجموعی کرپٹو مارکیٹ کیپ 2 ٹریلین ڈالر سے نیچے آ گئی ہے۔",
          "کوائن بیس کی دسمبر 2026 رپورٹ کے مطابق امریکی اسپاٹ بٹ کوائن ای ٹی ایفز سے ریکارڈ ماہانہ اخراج دیکھا گیا جبکہ فنڈنگ ریٹ محتاط سطح 3.6 فیصد پر آ گیا۔",
          "اس کے باوجود بڑے ایکسچینجز پر خریداری کے آرڈرز فروخت کے مقابلے میں تقریباً 1.85 گنا رہے، جو ظاہر کرتا ہے کہ طویل مدتی سرمایہ کار محتاط انداز میں خریداری کر رہے ہیں۔"
        ]
      }
    },
    {
      id: "crypto-eth-leverage-2026",
      date: "Dec 20, 2026",
      tag: { en: "Ethereum", hi: "एथेरियम", ur: "ایتھریم" },
      title: {
        en: "Ethereum Around $1,543: Key $1,300 Support and Futures Leverage Watch",
        hi: "एथेरियम $1,543 के करीब: $1,300 सपोर्ट स्तर और फ्यूचर्स लीवरेज पर नज़र",
        ur: "ایتھریم تقریباً 1,543 ڈالر پر: 1,300 ڈالر سپورٹ اور فیوچرز لیوریج پر نگاہیں"
      },
      summary: {
        en: "After dipping to an early December low of $1,250, ETH rebounded toward $1,543 (BTC/ETH ~30.03) as analysts monitor heavy derivatives open interest.",
        hi: "दिसंबर की शुरुआत में $1,250 के निचले स्तर से उबरकर ETH $1,543 के आसपास पहुँचा (BTC/ETH ~30.03), जबकि डेरिवेटिव्स ओपन इंटरेस्ट ऊँचा बना हुआ है।",
        ur: "دسمبر کے آغاز میں 1,250 ڈالر کی کم ترین سطح سے سنبھل کر ایتھریم 1,543 ڈالر کے قریب آ گیا ہے (BTC/ETH ~30.03)، جبکہ فیوچرز مارکیٹ میں سرگرمی زیادہ ہے۔"
      },
      body: {
        en: [
          "Ethereum trades near $1,543 on December 20, 2026—with the BTC/ETH ratio at roughly 30.03—recovering modestly from its early December low of $1,250.",
          "Market analysts highlight $1,300 as a pivotal support zone; holding above it keeps a technical relief move toward $1,800 in view, while overhead resistance sits near the 50-day moving average around $1,770.",
          "Derivatives metrics remain a crucial risk factor: high futures open interest and a low spot-to-futures ratio mean sharp volatility can trigger cascading liquidations in either direction."
        ],
        hi: [
          "20 दिसंबर 2026 को एथेरियम लगभग $1,543 के स्तर पर ट्रेड कर रहा है—जहाँ BTC/ETH अनुपात लगभग 30.03 है—जो दिसंबर की शुरुआत के $1,250 के निचले स्तर से हल्की रिकवरी दर्शाता है।",
          "विश्लेषकों के अनुसार $1,300 एक निर्णायक सपोर्ट स्तर है; इसके ऊपर टिके रहने पर $1,800 की ओर तकनीकी उछाल संभव हो सकता है, जबकि 50-दिवसीय मूविंग एवरेज (~$1,770) पर प्रतिरोध बना हुआ है।",
          "डेरिवेटिव्स बाज़ार में उच्च लीवरेज के कारण तेज उतार-चढ़ाव में लिक्विडेशन का जोखिम अभी भी बना हुआ है, इसलिए जोखिम प्रबंधन अत्यंत आवश्यक है।"
        ],
        ur: [
          "20 دسمبر 2026 کو ایتھریم تقریباً 1,543 ڈالر پر ٹریڈ کر رہا ہے اور BTC/ETH تناسب تقریباً 30.03 ہے، جو دسمبر کے آغاز کی 1,250 ڈالر سطح سے معمولی بحالی ہے۔",
          "ماہرین کے مطابق 1,300 ڈالر ایک اہم سپورٹ لیول ہے؛ اس سے اوپر برقرار رہنے کی صورت میں 1,800 ڈالر کی جانب ریلیف ریلی ممکن ہو سکتی ہے، جبکہ 1,770 ڈالر کے قریب مزاحمت موجود ہے۔",
          "فیوچرز مارکیٹ میں زیادہ لیوریج کی وجہ سے قیمتوں میں اچانک اتار چڑھاؤ لیکویڈیشن کا خطرہ بڑھا سکتا ہے۔"
        ]
      }
    },
    {
      id: "crypto-self-custody-guide",
      date: "Fundamentals",
      tag: { en: "Web3 Basics", hi: "वेब3 मूल बातें", ur: "ویب 3 بنیادیات" },
      title: {
        en: "Self-Custody & Risk Hygiene: Core Principles for Digital Asset Security",
        hi: "सेल्फ-कस्टडी और सुरक्षा नियम: डिजिटल संपत्ति सुरक्षित रखने के मूल सिद्धांत",
        ur: "سیلف کسٹڈی اور تحفظ: ڈیجیٹل اثاثوں کی حفاظت کے بنیادی اصول"
      },
      summary: {
        en: "Hardware wallets, seed-phrase safety, and why separating trading funds from long-term storage reduces systemic risk.",
        hi: "हार्डवेयर वॉलेट, सीड-फ्रेज़ की सुरक्षा और ट्रेडिंग व दीर्घकालिक बचत को अलग रखने का महत्व।",
        ur: "ہارڈویئر والیٹس، سیڈ فریز کی حفاظت اور طویل مدتی اثاثوں کو الگ رکھنے کی اہمیت۔"
      },
      body: {
        en: [
          "Whether markets rally or correct, security fundamentals never change. Storing recovery seed phrases offline on durable media—never in cloud notes or screenshots—remains the golden rule of self-custody.",
          "Experienced users split their holdings: minimal liquidity on regulated exchanges for active use, and long-term reserves in hardware-backed wallets with multi-factor authentication.",
          "Before signing any on-chain transaction, always verify contract addresses independently and treat unsolicited links or guaranteed-yield promises as red flags."
        ],
        hi: [
          "बाज़ार में तेजी हो या मंदी, डिजिटल सुरक्षा के मूल नियम कभी नहीं बदलते। अपने रिकवरी सीड-फ्रेज़ को हमेशा ऑफलाइन सुरक्षित रखें—कभी भी क्लाउड नोट्स या स्क्रीनशॉट में सेव न करें।",
          "अनुभवी उपयोगकर्ता अपनी संपत्ति को दो हिस्सों में बाँटते हैं: सक्रिय उपयोग के लिए सीमित राशि और दीर्घकालिक बचत के लिए हार्डवेयर वॉलेट।",
          "किसी भी ऑन-चेन लेनदेन को मंजूरी देने से पहले हमेशा कॉन्ट्रैक्ट एड्रेस की जाँच करें और अनजान लिंक या गारंटीड रिटर्न के दावों से सावधान रहें।"
        ],
        ur: [
          "مارکیٹ اوپر جائے یا نیچے، ڈیجیٹل تحفظ کے بنیادی اصول ہمیشہ ایک جیسے رہتے ہیں۔ اپنے ریکوری سیڈ فریز کو ہمیشہ آف لائن محفوظ رکھیں اور کبھی کلاؤڈ یا اسکرین شاٹ میں محفوظ نہ کریں۔",
          "تجربہ کار صارفین روزمرہ ٹریڈنگ کی رقم کو طویل مدتی اثاثوں سے الگ ہارڈویئر والیٹ میں محفوظ رکھتے ہیں۔",
          "کسی بھی ٹرانزیکشن کی تصدیق سے پہلے ایڈریس خود جانچیں اور غیر مصدقہ لنکس یا یقینی منافع کے وعدوں سے ہوشیار رہیں۔"
        ]
      }
    }
  ],

  news: [
    {
      id: "news-el-nino-2026",
      date: "Dec 18, 2026",
      tag: { en: "Climate & Economy", hi: "जलवायु और अर्थव्यवस्था", ur: "ماحولیات اور معیشت" },
      title: {
        en: "El Niño Preparedness Alert: Climate Risks Across Latin America & Inflation Caution in India",
        hi: "अल नीनो चेतावनी: लैटिन अमेरिका में जलवायु संकट की तैयारी और भारत में महंगाई को लेकर RBI की सतर्कता",
        ur: "ایل نینو الرٹ: لاطینی امریکہ میں موسمیاتی خطرات اور بھارت میں مہنگائی پر آر بی آئی کا انتباہ"
      },
      summary: {
        en: "Scientists urge early action as El Niño threatens agriculture across Latin America and the Caribbean, while India's RBI flags El Niño inflation risks near 6%.",
        hi: "लैटिन अमेरिका और कैरेबियन में कृषि पर अल नीनो के खतरे के बीच वैज्ञानिकों ने समय रहते कदम उठाने को कहा, वहीं भारत में RBI ने महंगाई के जोखिम पर चेताया।",
        ur: "لاطینی امریکہ اور کیریبین میں ایل نینو کے خطرات پر ماہرین نے فوری اقدامات کی اپیل کی ہے، جبکہ بھارت کے آر بی آئی نے مہنگائی کے خطرات سے خبردار کیا ہے۔"
      },
      body: {
        en: [
          "Climate and economic officials issued coordinated warnings in mid-December 2026 regarding strengthening El Niño conditions.",
          "In a December 18 Inter Press Service report from Rome, experts stressed that Latin America and the Caribbean face major agricultural and weather threats—yet modern forecasting gives governments a critical window to act before losses cascade into food crises.",
          "In South Asia, the Reserve Bank of India (RBI) similarly flagged El Niño risks to crop yields and food prices, noting inflation could hover near 6% if weather disruptions intensify."
        ],
        hi: [
          "दिसंबर 2026 के मध्य में जलवायु और आर्थिक विशेषज्ञों ने अल नीनो के बढ़ते प्रभाव को लेकर महत्वपूर्ण चेतावनियाँ जारी की हैं।",
          "रोम से 18 दिसंबर की रिपोर्ट में विशेषज्ञों ने कहा कि लैटिन अमेरिका और कैरेबियन क्षेत्र बड़े मौसमी खतरे का सामना कर रहे हैं, लेकिन आधुनिक विज्ञान की मदद से समय रहते खाद्य संकट को रोका जा सकता है।",
          "उधर भारत में भारतीय रिज़र्व बैंक (RBI) ने भी अल नीनो के कारण फसल उत्पादन और खाद्य महंगाई पर संभावित दबाव की चेतावनी दी है, जिससे महंगाई दर 6% के आसपास रह सकती है।"
        ],
        ur: [
          "دسمبر 2026 کے وسط میں موسمیاتی اور معاشی ماہرین نے ایل نینو کے بڑھتے اثرات پر اہم انتباہات جاری کیے ہیں۔",
          "روم سے 18 دسمبر کی رپورٹ کے مطابق لاطینی امریکہ اور کیریبین کو بڑے موسمیاتی خطرات کا سامنا ہے، تاہم جدید پیش گوئی کے ذریعے بروقت اقدامات کر کے غذائی بحران سے بچا جا سکتا ہے۔",
          "دوسری جانب بھارت میں ریزرو بینک آف انڈیا (RBI) نے بھی ایل نینو کے باعث مہنگائی 6 فیصد کے قریب رہنے کے خدشے کا اظہار کیا ہے۔"
        ]
      }
    },
    {
      id: "news-un80-reform",
      date: "Dec 18, 2026",
      tag: { en: "United Nations", hi: "संयुक्त राष्ट्र", ur: "اقوامِ متحدہ" },
      title: {
        en: "Guterres Presents Final UN80 Reform Report, Urges Sustained Multilateral Renewal",
        hi: "गुटेरेस ने अंतिम UN80 सुधार रिपोर्ट पेश की, संयुक्त राष्ट्र को अधिक प्रभावी बनाने का आह्वान",
        ur: "گوتریس نے حتمی UN80 اصلاحاتی رپورٹ پیش کی، اقوامِ متحدہ کو مضبوط بنانے پر زور"
      },
      summary: {
        en: "Preparing to leave office, UN Secretary-General António Guterres urged Member States to sustain institutional reforms so global crises don't dictate the UN's future.",
        hi: "अपना कार्यकाल पूरा करने से पहले महासचिव एंटोनियो गुटेरेस ने सदस्य देशों से संयुक्त राष्ट्र सुधारों को जारी रखने की अपील की।",
        ur: "اپنا عہدہ چھوڑنے سے قبل سیکریٹری جنرل انتونیو گوتریس نے رکن ممالک سے اقوامِ متحدہ کی اصلاحات جاری رکھنے کی اپیل کی۔"
      },
      body: {
        en: [
          "Presenting his final UN80 progress report on December 18, 2026, United Nations Secretary-General António Guterres called on Member States not to lose momentum on institutional reform.",
          "As the organization navigates humanitarian funding pressures—from winter displacement in Gaza to clinic closures in Afghanistan—Guterres warned that the UN cannot afford to let successive emergencies dictate its future.",
          "The report highlights streamlining peace operations, strengthening humanitarian coordination, and modernizing digital and climate diplomacy."
        ],
        hi: [
          "18 दिसंबर 2026 को अपनी अंतिम UN80 प्रगति रिपोर्ट पेश करते हुए संयुक्त राष्ट्र महासचिव एंटोनियो गुटेरेस ने सदस्य देशों से संस्थागत सुधारों की गति बनाए रखने का आग्रह किया।",
          "गाज़ा में सर्दी से विस्थापित परिवारों से लेकर अफ़ग़ानिस्तान में स्वास्थ्य क्लीनिकों की फंडिंग कमी तक, कई मानवीय चुनौतियों के बीच गुटेरेस ने चेतावनी दी कि संयुक्त राष्ट्र को लगातार संकटों के सामने निष्क्रिय नहीं होना चाहिए।",
          "रिपोर्ट में शांति अभियानों को प्रभावी बनाने, मानवीय सहायता समन्वय को मजबूत करने और आधुनिक जलवायु व डिजिटल कूटनीति पर जोर दिया गया है।"
        ],
        ur: [
          "18 دسمبر 2026 کو اپنی حتمی UN80 پیش رفت رپورٹ پیش کرتے ہوئے اقوامِ متحدہ کے سیکریٹری جنرل انتونیو گوتریس نے رکن ممالک سے اصلاحات کا سلسلہ جاری رکھنے کا مطالبہ کیا۔",
          "غزہ میں شدید سردی سے متاثرہ خاندانوں اور افغانستان میں کلینکس کی بندش جیسے انسانی بحرانوں کے دوران انہوں نے خبردار کیا کہ ادارے کو مستقبل کے چیلنجز کے لیے خود کو مؤثر بنانا ہوگا۔",
          "رپورٹ میں امن مشنز کی بہتری، انسانی امداد کے مربوط نظام اور جدید موسمیاتی و ڈیجیٹل سفارت کاری پر زور دیا گیا ہے۔"
        ]
      }
    },
    {
      id: "news-spain-coalition",
      date: "Dec 18, 2026",
      tag: { en: "Europe", hi: "यूरोप", ur: "یورپ" },
      title: {
        en: "Spain Coalition Talks Intensify Ahead of December 23 Parliamentary Opening",
        hi: "स्पेन में 23 दिसंबर को नई संसद के सत्र से पहले गठबंधन वार्ता तेज",
        ur: "اسپین میں 23 دسمبر کو نئی پارلیمنٹ کے اجلاس سے قبل مخلوط حکومت کے مذاکرات تیز"
      },
      summary: {
        en: "Following Spain's November 29 election, the People's Party (PP) and Vox are negotiating a governing agreement before the new parliament convenes on December 23.",
        hi: "29 नवंबर के चुनाव के बाद पीपुल्स पार्टी (PP) और वॉक्स (Vox) 23 दिसंबर को संसद सत्र से पहले सरकार गठन पर चर्चा कर रहे हैं।",
        ur: "29 نومبر کے انتخابات کے بعد پیپلز پارٹی (PP) اور ووکس (Vox) 23 دسمبر کو پارلیمنٹ کے اجلاس سے قبل حکومت سازی کے مذاکرات کر رہے ہیں۔"
      },
      body: {
        en: [
          "Spain's political landscape is undergoing a major shift following the November 29, 2026 general election, marking the end of outgoing Prime Minister Pedro Sánchez's progressive government.",
          "The conservative People's Party (PP) opened coalition negotiations with the far-right Vox party in early December, aiming to finalize an accord before the newly elected parliament convenes on December 23.",
          "Observers across Europe are watching closely, as the talks could place the far right inside Spain's national cabinet for the first time since the end of the Franco era in 1975."
        ],
        hi: [
          "29 नवंबर 2026 के आम चुनाव के बाद स्पेन के राजनीतिक परिदृश्य में बड़ा बदलाव आया है, जिससे निवर्तमान प्रधानमंत्री पेड्रो सांचेज़ की प्रगतिशील सरकार का दौर समाप्त हो गया है।",
          "रूढ़िवादी पीपुल्स पार्टी (PP) ने दिसंबर की शुरुआत में धुर-दक्षिणपंथी वॉक्स (Vox) पार्टी के साथ गठबंधन वार्ता शुरू की, जिसका लक्ष्य 23 दिसंबर को नई संसद के सत्र से पहले समझौता करना है।",
          "पूरे यूरोप के विश्लेषकों की नज़र इन वार्ताओं पर है, क्योंकि 1975 के बाद पहली बार धुर-दक्षिणपंथी दल स्पेन की राष्ट्रीय सरकार में शामिल हो सकता है।"
        ],
        ur: [
          "29 نومبر 2026 کے عام انتخابات کے بعد اسپین کی سیاست میں بڑی تبدیلی آئی ہے اور پیڈرو سانچیز کی ترقی پسند حکومت کا دور ختم ہو گیا ہے۔",
          "قدامت پسند پیپلز پارٹی (PP) نے دسمبر کے آغاز میں ووکس (Vox) کے ساتھ مخلوط حکومت کے مذاکرات شروع کیے ہیں تاکہ 23 دسمبر کو نئی پارلیمنٹ کے اجلاس سے پہلے معاہدہ طے پا سکے۔",
          "یورپ بھر کے مبصرین ان مذاکرات پر گہری نظر رکھے ہوئے ہیں کیونکہ 1975 کے بعد پہلی بار انتہائی دائیں بازو کی جماعت قومی کابینہ کا حصہ بن سکتی ہے۔"
        ]
      }
    },
    {
      id: "news-global-arms-record",
      date: "Dec 18, 2026",
      tag: { en: "Global Security", hi: "वैश्विक सुरक्षा", ur: "عالمی سلامتی" },
      title: {
        en: "Global Arms Revenues Hit Record High as Conflicts Persist Worldwide",
        hi: "वैश्विक संघर्षों के बीच दुनिया की शीर्ष 100 रक्षा कंपनियों की बिक्री 7.7% बढ़कर रिकॉर्ड स्तर पर",
        ur: "عالمی تنازعات کے باعث دنیا کی 100 بڑی دفاعی کمپنیوں کی فروخت 7.7 فیصد اضافے سے ریکارڈ سطح پر"
      },
      summary: {
        en: "A UN-cited report shows revenues of the world's 100 largest arms-producing companies rose 7.7% to a new record amid prolonged conflicts.",
        hi: "संयुक्त राष्ट्र में चर्चित रिपोर्ट के अनुसार, लगातार संघर्षों के बीच दुनिया की 100 सबसे बड़ी हथियार निर्माता कंपनियों का राजस्व 7.7% बढ़ा।",
        ur: "ایک عالمی رپورٹ کے مطابق جاری تنازعات کے دوران دنیا کی 100 بڑی اسلحہ ساز کمپنیوں کی آمدنی 7.7 فیصد اضافے کے ساتھ نئی ریکارڈ سطح پر پہنچ گئی۔"
      },
      body: {
        en: [
          "Revenues from arms sales and military services by the world's 100 largest arms-producing companies climbed 7.7% to a new record, according to figures highlighted at the United Nations on December 18, 2026.",
          "Ongoing conflicts—including in Ukraine, Gaza, and multiple regional crises across Asia and Africa—drove surging defense procurement and replenishment orders.",
          "At the same time, humanitarian agencies warned that rising military budgets are colliding with sharp funding shortfalls for civilian relief and healthcare."
        ],
        hi: [
          "18 दिसंबर 2026 को संयुक्त राष्ट्र में उद्धृत आंकड़ों के अनुसार, दुनिया की 100 सबसे बड़ी हथियार निर्माता कंपनियों का राजस्व 7.7% बढ़कर नए रिकॉर्ड पर पहुँच गया है।",
          "यूक्रेन, गाज़ा तथा एशिया और अफ्रीका के विभिन्न क्षेत्रीय संघर्षों के कारण रक्षा खरीद और सैन्य आपूर्ति के ऑर्डर तेजी से बढ़े हैं।",
          "दूसरी ओर, मानवीय सहायता संगठनों ने चिंता जताई कि बढ़ते रक्षा बजट के बीच नागरिक राहत और स्वास्थ्य सेवाओं के लिए फंडिंग में भारी कमी आ रही है।"
        ],
        ur: [
          "18 دسمبر 2026 کو اقوامِ متحدہ میں پیش کردہ اعداد و شمار کے مطابق دنیا کی 100 بڑی اسلحہ ساز کمپنیوں کی آمدنی 7.7 فیصد اضافے کے ساتھ ریکارڈ سطح پر پہنچ گئی۔",
          "یوکرین، غزہ اور ایشیا و افریقہ کے مختلف علاقائی تنازعات کی وجہ سے دفاعی خریداری میں تیزی آئی ہے۔",
          "دوسری جانب انسانی ہمدردی کے اداروں نے خبردار کیا ہے کہ بڑھتے دفاعی اخراجات کے مقابلے میں انسانی امداد کے فنڈز کم ہو رہے ہیں۔"
        ]
      }
    }
  ]
};

/* --- HISTORY BY COUNTRY A TO Z (All 26 Letters, Trilingual EN / HI / UR) --- */
const COUNTRIES_AZ = [
  {
    letter: "A", flag: "🇦🇷",
    name: { en: "Argentina", hi: "अर्जेंटीना", ur: "ارجنٹینا" },
    region: { en: "South America", hi: "दक्षिण अमेरिका", ur: "جنوبی امریکہ" },
    eras: [
      { year: "1516", en: "Spanish arrival at Río de la Plata", hi: "रियो डी ला प्लाटा में स्पेन का आगमन", ur: "ریو ڈی لا پلاٹا میں ہسپانوی آمد" },
      { year: "1816", en: "Independence declared at Tucumán", hi: "टुकुमैन में स्वतंत्रता की घोषणा", ur: "توکومان میں آزادی کا اعلان" },
      { year: "1983", en: "Return to democratic governance", hi: "लोकतांत्रिक शासन की वापसी", ur: "جمہوری حکومت کی بحالی" }
    ],
    history: {
      en: "Before European exploration, Argentina was home to diverse Indigenous cultures including the Diaguita, Guaraní, and Mapuche. After centuries under the Spanish Viceroyalty of the Río de la Plata, patriots led by José de San Martín secured independence in 1816. Massive European immigration in the late 19th century transformed Buenos Aires into a cultural powerhouse of literature, architecture, and tango, while the modern era saw Argentina restore enduring democracy in 1983.",
      hi: "यूरोपीय आगमन से पहले अर्जेंटीना में गुआरानी और मापुचे जैसी समृद्ध मूल संस्कृतियाँ थीं। स्पेन के शासन के बाद जोस डी सैन मार्टिन के नेतृत्व में 1816 में देश ने स्वतंत्रता प्राप्त की। 19वीं सदी के अंत में यूरोपीय प्रवासन ने ब्यूनस आयर्स को साहित्य, वास्तुकला और टैंगो का प्रमुख केंद्र बना दिया, और 1983 में देश ने स्थायी लोकतंत्र बहाल किया।",
      ur: "یورپی آمد سے قبل ارجنٹینا میں قدیم مقامی قبائل آباد تھے۔ ہسپانوی دورِ حکومت کے بعد 1816 میں جوزے ڈی سان مارٹن کی قیادت میں آزادی حاصل کی گئی۔ انیسویں صدی کے آخر میں بیونس آئرس ادب اور ثقافت کا بڑا مرکز بن گیا، اور 1983 میں ملک میں جمہوریت بحال ہوئی۔"
    }
  },
  {
    letter: "B", flag: "🇧🇷",
    name: { en: "Brazil", hi: "ब्राज़ील", ur: "برازیل" },
    region: { en: "South America", hi: "दक्षिण अमेरिका", ur: "جنوبی امریکہ" },
    eras: [
      { year: "1500", en: "Pedro Álvares Cabral lands in Bahia", hi: "पेड्रो अल्वारेस कैब्राल का आगमन", ur: "پرتگالی مہم جوؤں کی آمد" },
      { year: "1822", en: "Independence & Empire of Brazil", hi: "स्वतंत्रता और ब्राज़ील साम्राज्य", ur: "آزادی اور برازیلی سلطنت" },
      { year: "1889", en: "Proclamation of the Republic", hi: "गणराज्य की घोषणा", ur: "جمہوریہ کا اعلان" }
    ],
    history: {
      en: "Inhabited for millennia by Indigenous peoples of the Amazon and Atlantic coast, Brazil was claimed by Portugal in 1500. Sugar, gold, and coffee shaped its colonial economy alongside African cultural heritage that profoundly enriched Brazilian music and traditions. Dom Pedro I declared independence in 1822, leading to a unique South American empire before Brazil became a federal republic in 1889 and built its modernist capital Brasília in 1960.",
      hi: "अमेज़न और अटलांटिक तट के मूल निवासियों की इस भूमि पर 1500 में पुर्तगालियों ने कदम रखा। चीनी, सोने और कॉफी ने औपनिवेशिक अर्थव्यवस्था को आकार दिया। 1822 में डोम पेड्रो प्रथम ने स्वतंत्रता की घोषणा की, 1889 में ब्राज़ील गणराज्य बना और 1960 में आधुनिक राजधानी ब्रासीलिया की स्थापना हुई।",
      ur: "ایمیزون کے قدیم باشندوں کی اس سرزمین پر 1500 میں پرتگالی پہنچے۔ 1822 میں آزادی کا اعلان ہوا، 1889 میں برازیل جمہوریہ بنا اور 1960 میں جدید دارالحکومت برازیلیا قائم کیا گیا۔"
    }
  },
  {
    letter: "C", flag: "🇨🇳",
    name: { en: "China", hi: "चीन", ur: "چین" },
    region: { en: "East Asia", hi: "पूर्वी एशिया", ur: "مشرقی ایشیا" },
    eras: [
      { year: "221 BCE", en: "Qin Shi Huang unifies China", hi: "चिन शी हुआंग द्वारा एकीकरण", ur: "چن شی ہوانگ کے تحت اتحاد" },
      { year: "618–907", en: "Tang Dynasty Golden Age & Silk Road", hi: "तांग राजवंश और रेशम मार्ग का स्वर्ण युग", ur: "تانگ خاندان اور شاہراہِ ریشم کا سنہری دور" },
      { year: "1949", en: "Founding of the People's Republic", hi: "पीपुल्स रिपब्लिक ऑफ चाइना की स्थापना", ur: "عوامی جمہوریہ چین کا قیام" }
    ],
    history: {
      en: "One of the world's oldest continuous civilizations, China arose along the Yellow and Yangtze rivers through the Shang, Zhou, Han, Tang, Song, Ming, and Qing dynasties. Chinese scholars gave the world papermaking, printing, the compass, and gunpowder, while the Silk Road linked East Asia to the Mediterranean. Following the 20th-century revolution and late-1970s economic reforms, China emerged as a leading global industrial and technological power.",
      hi: "विश्व की सबसे प्राचीन निरंतर सभ्यताओं में से एक, चीन का विकास पीली और यांग्त्ज़ी नदियों के किनारे हुआ। कागज़, मुद्रण, कम्पास और बारूद जैसी खोजों ने विश्व इतिहास बदल दिया। रेशम मार्ग ने एशिया को यूरोप से जोड़ा और आधुनिक सुधारों के बाद चीन एक प्रमुख वैश्विक आर्थिक व तकनीकी शक्ति बन गया।",
      ur: "دنیا کی قدیم ترین تہذیبوں میں شامل چین نے کاغذ، چھپائی، قطب نما اور بارود جیسی ایجادات دنیا کو دیں۔ شاہراہِ ریشم نے مشرق و مغرب کو جوڑا اور جدید معاشی اصلاحات کے بعد چین ایک بڑی عالمی طاقت بن کر ابھرا۔"
    }
  },
  {
    letter: "D", flag: "🇩🇰",
    name: { en: "Denmark", hi: "डेनमार्क", ur: "ڈنمارک" },
    region: { en: "Northern Europe", hi: "उत्तरी यूरोप", ur: "شمالی یورپ" },
    eras: [
      { year: "8th–11th c.", en: "Viking Age maritime expansion", hi: "वाइकिंग युग का समुद्री विस्तार", ur: "وائکنگ دور کی بحری فتوحات" },
      { year: "1397", en: "Kalmar Union unites Scandinavia", hi: "कलमार संघ द्वारा स्कैंडिनेविया का एकीकरण", ur: "کلمار یونین کا قیام" },
      { year: "1849", en: "Constitutional monarchy established", hi: "संवैधानिक राजतंत्र की स्थापना", ur: "آئینی بادشاہت کا آغاز" }
    ],
    history: {
      en: "Unified under King Harald Bluetooth in the 10th century, Denmark became a dominant maritime power during the Viking Age and later led the Kalmar Union uniting Denmark, Norway, and Sweden. Adopting a democratic constitution in 1849, modern Denmark pioneered renewable wind energy, cooperative agriculture, and Nordic social welfare.",
      hi: "10वीं शताब्दी में राजा हेराल्ड ब्लूटूथ के अधीन एकीकृत डेनमार्क वाइकिंग युग की प्रमुख समुद्री शक्ति था। 1849 में लोकतांत्रिक संविधान अपनाने के बाद आधुनिक डेनमार्क पवन ऊर्जा, डिज़ाइन और सामाजिक कल्याण का अग्रणी मॉडल बन गया।",
      ur: "دسویں صدی میں متحد ہونے والا ڈنمارک وائکنگ دور کی بڑی بحری طاقت تھا۔ 1849 کے جمہوری آئین کے بعد جدید ڈنمارک قابلِ تجدید توانائی اور فلاحی نظام کی عالمی مثال بن چکا ہے۔"
    }
  },
  {
    letter: "E", flag: "🇪🇬",
    name: { en: "Egypt", hi: "मिस्र", ur: "مصر" },
    region: { en: "North Africa", hi: "उत्तरी अफ्रीका", ur: "شمالی افریقہ" },
    eras: [
      { year: "c. 3100 BCE", en: "Unification of Upper & Lower Egypt", hi: "ऊपरी और निचले मिस्र का एकीकरण", ur: "بالائی اور زیریں مصر کا اتحاد" },
      { year: "c. 2560 BCE", en: "Great Pyramid of Giza completed", hi: "गीज़ा के महान पिरामिड का निर्माण", ur: "اہرامِ جیزہ کی تکمیل" },
      { year: "1952", en: "Modern Egyptian Republic era", hi: "आधुनिक मिस्र गणराज्य का उदय", ur: "جدید مصری جمہوریہ کا آغاز" }
    ],
    history: {
      en: "Nurtured by the Nile River, Ancient Egypt flourished for over three millennia, leaving behind the Pyramids of Giza, hieroglyphic writing, and monumental temples at Luxor and Karnak. Later shaped by Ptolemaic Alexandria, Roman rule, and the Islamic Golden Age with Cairo's Al-Azhar University, Egypt remains a cultural and strategic bridge between Africa and the Middle East, anchored by the Suez Canal.",
      hi: "नील नदी के किनारे फली-फूली प्राचीन मिस्र की सभ्यता ने गीज़ा के पिरामिड, चित्रलिपि और भव्य मंदिरों का निर्माण किया। सिकंदरिया, रोमन काल और काहिरा के अल-अज़हर के स्वर्ण युग से गुजरते हुए आज मिस्र स्वेज़ नहर के साथ अफ्रीका और मध्य पूर्व का महत्वपूर्ण सेतु है।",
      ur: "دریائے نیل کے کنارے پروان چڑھنے والی قدیم مصری تہذیب نے اہرامِ جیزہ اور عظیم مندر تعمیر کیے۔ اسکندریہ اور قاہرہ کی جامعہ الازہر کے علمی دور کے بعد آج مصر نہرِ سویز کے ساتھ افریقہ اور مشرقِ وسطیٰ کا اہم سنگم ہے۔"
    }
  },
  {
    letter: "F", flag: "🇫🇷",
    name: { en: "France", hi: "फ्रांस", ur: "فرانس" },
    region: { en: "Western Europe", hi: "पश्चिमी यूरोप", ur: "مغربی یورپ" },
    eras: [
      { year: "800 CE", en: "Charlemagne crowned Emperor", hi: "शार्लमेन का राज्याभिषेक", ur: "شارلیمین کی تاجپوشی" },
      { year: "1789", en: "French Revolution & Rights of Man", hi: "फ्रांसीसी क्रांति और मानवाधिकार घोषणा", ur: "انقلابِ فرانس اور انسانی حقوق کا منشور" },
      { year: "1958", en: "Fifth Republic established", hi: "पाँचवें गणराज्य की स्थापना", ur: "پانچویں جمہوریہ کا قیام" }
    ],
    history: {
      en: "From ancient Gaul and the Frankish kingdom of Charlemagne to the Enlightenment salons of Paris, France has deeply shaped global philosophy, law, and art. The French Revolution of 1789 championed liberty and citizenship worldwide, followed by the Napoleonic legal code. After two world wars, France helped co-found European integration and remains a global center of science, diplomacy, and culture.",
      hi: "प्राचीन गॉल और शार्लमेन के साम्राज्य से लेकर पेरिस के प्रबोधन काल तक, फ्रांस ने विश्व दर्शन, कला और कानून को गहराई से प्रभावित किया। 1789 की फ्रांसीसी क्रांति ने स्वतंत्रता और समानता के विचारों को दुनिया भर में फैलाया, और आधुनिक फ्रांस यूरोपीय एकता का प्रमुख स्तंभ है।",
      ur: "قدیم گال اور شارلیمین کی سلطنت سے لے کر 1789 کے انقلابِ فرانس تک، فرانس نے عالمی فلسفے، قانون اور فنون پر گہرا اثر ڈالا۔ جدید فرانس یورپی اتحاد، سائنس اور سفارت کاری کا اہم مرکز ہے۔"
    }
  },
  {
    letter: "G", flag: "🇬🇷",
    name: { en: "Greece", hi: "ग्रीस (यूनान)", ur: "یونان" },
    region: { en: "Southern Europe", hi: "दक्षिणी यूरोप", ur: "جنوبی یورپ" },
    eras: [
      { year: "5th c. BCE", en: "Classical Athens, Democracy & Philosophy", hi: "शास्त्रीय एथेंस, लोकतंत्र और दर्शन", ur: "قدیم ایتھنز، جمہوریت اور فلسفہ" },
      { year: "336 BCE", en: "Hellenistic Age under Alexander", hi: "सिकंदर का हेलेनिस्टिक युग", ur: "سکندرِ اعظم کا دور" },
      { year: "1821", en: "Greek War of Independence", hi: "यूनानी स्वतंत्रता संग्राम", ur: "یونانی جنگِ آزادی" }
    ],
    history: {
      en: "Widely regarded as the cradle of Western philosophy, drama, and democratic governance, Classical Greece produced Socrates, Plato, Aristotle, and the Olympic Games. Following the Hellenistic and Byzantine empires—which preserved Greek scholarship for a millennium—modern Greece won independence in 1821 and bridges Mediterranean heritage with contemporary Europe.",
      hi: "पश्चिमी दर्शन, नाटक और लोकतंत्र के जन्मस्थान के रूप में प्रसिद्ध ग्रीस ने सुकरात, प्लेटो, अरस्तू और ओलंपिक खेलों को जन्म दिया। बाइज़ेंटाइन साम्राज्य की समृद्ध परंपरा के बाद 1821 में आधुनिक ग्रीस ने स्वतंत्रता हासिल की।",
      ur: "فلسفے، ڈرامے اور جمہوریت کا گہوارہ کہلانے والے یونان نے سقراط، افلاطون، ارسطو اور اولمپک کھیل دنیا کو دیے۔ بازنطینی دور کے بعد 1821 میں جدید یونان نے آزادی حاصل کی۔"
    }
  },
  {
    letter: "H", flag: "🇭🇺",
    name: { en: "Hungary", hi: "हंगरी", ur: "ہنگری" },
    region: { en: "Central Europe", hi: "मध्य यूरोप", ur: "وسطی یورپ" },
    eras: [
      { year: "895 CE", en: "Magyar settlement in Carpathian Basin", hi: "कार्पेथियन बेसिन में मैग्यार बसावट", ur: "میگیار قبائل کی آبادکاری" },
      { year: "1867", en: "Austro-Hungarian Dual Monarchy", hi: "ऑस्ट्रो-हंगेरियन साम्राज्य", ur: "آسٹرو ہنگرین سلطنت" },
      { year: "1989", en: "Transition to parliamentary democracy", hi: "संसदीय लोकतंत्र की ओर संक्रमण", ur: "پارلیمانی جمہوریت کی بحالی" }
    ],
    history: {
      en: "Founded by Magyar tribes in 895 and crowned a kingdom under St. Stephen in 1000 CE, Hungary became a pivotal Central European realm along the Danube. From the Renaissance court of Matthias Corvinus and the 1867 Dual Monarchy that built Budapest's grand boulevards to the 1956 uprising and 1989 democratic transition, Hungary boasts a rich legacy in music, mathematics, and science.",
      hi: "895 ईस्वी में मैग्यार जनजातियों द्वारा स्थापित हंगरी डेन्यूब नदी के किनारे मध्य यूरोप का प्रमुख राज्य बना। बुडापेस्ट की भव्य वास्तुकला, 1956 के विद्रोह और 1989 के लोकतांत्रिक परिवर्तन के साथ हंगरी की संगीत और गणित में समृद्ध विरासत है।",
      ur: "895 عیسوی میں قائم ہونے والا ہنگری دریائے ڈینیوب کے کنارے وسطی یورپ کی اہم مملکت رہا۔ بوڈاپیسٹ کی شاندار عمارتوں اور 1989 کی جمہوری تبدیلی کے ساتھ ہنگری موسیقی اور ریاضی میں نمایاں مقام رکھتا ہے۔"
    }
  },
  {
    letter: "I", flag: "🇮🇳",
    name: { en: "India", hi: "भारत", ur: "بھارت" },
    region: { en: "South Asia", hi: "दक्षिण एशिया", ur: "جنوبی ایشیا" },
    eras: [
      { year: "c. 2600 BCE", en: "Indus Valley Civilization", hi: "सिंधु घाटी सभ्यता", ur: "تہذیبِ وادیِ سندھ" },
      { year: "322 BCE–1707 CE", en: "Maurya, Gupta, Chola & Mughal Eras", hi: "मौर्य, गुप्त, चोल और मुगल काल", ur: "موریہ، گپتا، چولہ اور مغل ادوار" },
      { year: "1947", en: "Independence & World's Largest Democracy", hi: "स्वतंत्रता और विश्व का सबसे बड़ा लोकतंत्र", ur: "آزادی اور دنیا کی سب سے بڑی جمہوریت" }
    ],
    history: {
      en: "From the planned cities of the Indus Valley Civilization to the Maurya Empire of Ashoka, the mathematical and astronomical achievements of the Gupta era (including the concept of zero), the maritime Chola dynasty, and the architectural splendor of the Mughal Empire, India's history spans five millennia. Achieving independence in 1947 through a landmark mass movement, India adopted a secular republic constitution in 1950 and has grown into a global hub of space exploration, digital public infrastructure, and culture.",
      hi: "सिंधु घाटी सभ्यता के सुनियोजित नगरों से लेकर सम्राट अशोक के मौर्य साम्राज्य, गुप्त काल में शून्य और खगोल विज्ञान की खोजों, चोल साम्राज्य और मुगल वास्तुकला तक भारत का इतिहास पाँच सहस्राब्दियों में फैला है। 1947 में स्वतंत्रता और 1950 में संविधान अपनाने के बाद आज भारत अंतरिक्ष विज्ञान, डिजिटल नवाचार और लोकतंत्र का वैश्विक केंद्र है।",
      ur: "وادیِ سندھ کی قدیم شہری تہذیب سے لے کر موریہ، گپتا (جہاں صفر کا تصور پروان چڑھا)، چولہ اور مغل دورِ فنِ تعمیر تک بھارت کی تاریخ پانچ ہزار سال پر محیط ہے۔ 1947 میں آزادی اور 1950 کے آئین کے بعد آج بھارت خلائی تحقیق، ٹیکنالوجی اور جمہوریت کا بڑا عالمی مرکز ہے۔"
    }
  },
  {
    letter: "J", flag: "🇯🇵",
    name: { en: "Japan", hi: "जापान", ur: "جاپان" },
    region: { en: "East Asia", hi: "पूर्वी एशिया", ur: "مشرقی ایشیا" },
    eras: [
      { year: "794–1185", en: "Heian Period classical arts", hi: "हेयान काल की शास्त्रीय कला", ur: "ہیان دور کے کلاسیکی فنون" },
      { year: "1603–1868", en: "Edo Period peace & samurai culture", hi: "एडो काल की शांति और समुराई संस्कृति", ur: "ایڈو دور اور سمورائی ثقافت" },
      { year: "1868", en: "Meiji Restoration modernization", hi: "मीजी पुनर्स्थापना और आधुनिकीकरण", ur: "میجی بحالی اور جدیدیت" }
    ],
    history: {
      en: "An archipelago shaped by Jōmon pottery, Heian court literature, and centuries of samurai shogunates, Japan enjoyed over 250 years of artistic flourishing during the Edo period. The 1868 Meiji Restoration sparked rapid industrialization, and after 1945 Japan achieved an extraordinary postwar recovery—becoming a global leader in robotics, high-speed rail, craftsmanship, and cinema.",
      hi: "जोमोन संस्कृति, हेयान साहित्य और समुराई शोगुन काल से गुजरते हुए जापान ने एडो युग में 250 से अधिक वर्षों की सांस्कृतिक समृद्धि देखी। 1868 की मीजी क्रांति ने तीव्र औद्योगीकरण किया, और 1945 के बाद जापान रोबोटिक्स, बुलेट ट्रेन और तकनीक में विश्व अग्रणी बना।",
      ur: "قدیم جومون ثقافت، سمورائی ادوار اور 1868 کی میجی بحالی کے بعد جاپان نے تیز رفتار صنعتی ترقی کی۔ 1945 کے بعد جاپان نے شاندار معاشی بحالی حاصل کی اور آج روبوٹکس اور ٹیکنالوجی میں عالمی رہنما ہے۔"
    }
  },
  {
    letter: "K", flag: "🇰🇪",
    name: { en: "Kenya", hi: "केन्या", ur: "کینیا" },
    region: { en: "East Africa", hi: "पूर्वी अफ्रीका", ur: "مشرقی افریقہ" },
    eras: [
      { year: "Prehistory", en: "Rift Valley cradle of early humanity", hi: "रिफ्ट वैली: प्रारंभिक मानवता का पालना", ur: "رفٹ ویلی: ابتدائی انسانیت کا گہوارہ" },
      { year: "1st–15th c.", en: "Swahili Coast Indian Ocean trade", hi: "स्वाहिली तट का हिंद महासागर व्यापार", ur: "سواحلی ساحل کی بحرِ ہند تجارت" },
      { year: "1963", en: "Independence under Jomo Kenyatta", hi: "जोमो केन्याटा के नेतृत्व में स्वतंत्रता", ur: "جومو کینیاٹا کی قیادت میں آزادی" }
    ],
    history: {
      en: "Kenya's Great Rift Valley holds some of the earliest fossil evidence of human ancestors. Along its coast, historic Swahili trading cities like Mombasa and Lamu linked East Africa with Arabia, India, and China for centuries. Achieving independence from British rule in 1963, modern Kenya is celebrated for wildlife conservation, mobile-money innovation (M-Pesa), and Nairobi's role as a UN diplomatic hub.",
      hi: "केन्या की ग्रेट रिफ्ट वैली में प्रारंभिक मानव पूर्वजों के सबसे पुराने जीवाश्म मिले हैं। मोम्बासा और लामू जैसे स्वाहिली बंदरगाह सदियों तक भारत और अरब से जुड़े रहे। 1963 में स्वतंत्रता के बाद आज केन्या वन्यजीव संरक्षण और मोबाइल फिनटेक का प्रमुख केंद्र है।",
      ur: "کینیا کی گریٹ رفٹ ویلی انسانی ارتقا کے قدیم ترین آثار رکھتی ہے۔ ممباسا اور لامو صدیوں تک بحرِ ہند کی تجارت کے مرکز رہے۔ 1963 میں آزادی کے بعد آج کینیا موبائل فنانس اور عالمی سفارت کاری کا اہم مرکز ہے۔"
    }
  },
  {
    letter: "L", flag: "🇱🇧",
    name: { en: "Lebanon", hi: "लेबनान", ur: "لبنان" },
    region: { en: "Middle East", hi: "मध्य पूर्व", ur: "مشرقِ وسطیٰ" },
    eras: [
      { year: "c. 1500 BCE", en: "Phoenician seafarers & alphabet", hi: "फ़ोनीशियन नाविक और वर्णमाला", ur: "فونیشین ملاح اور حروفِ تہجی" },
      { year: "1st–6th c.", en: "Roman Baalbek & Beirut law school", hi: "रोमन बालबेक और बेरूत लॉ स्कूल", ur: "رومی بعلبک اور بیروت کا قانون سکول" },
      { year: "1943", en: "Modern Lebanese Independence", hi: "आधुनिक लेबनान की स्वतंत्रता", ur: "جدید لبنان کی آزادی" }
    ],
    history: {
      en: "Ancient Lebanon was the heartland of the Phoenicians, master mariners of Tyre, Sidon, and Byblos who spread the phonetic alphabet across the Mediterranean. Later influenced by Roman, Arab, and Ottoman eras, Lebanon gained independence in 1943 and has long been renowned for its cedar forests, literary heritage, and resilient multicultural identity.",
      hi: "प्राचीन लेबनान फ़ोनीशियन सभ्यता का केंद्र था, जिन्होंने भूमध्य सागर में वर्णमाला और समुद्री व्यापार का प्रसार किया। रोमन, अरब और ओटोमन युग के बाद 1943 में स्वतंत्र हुआ लेबनान अपने देवदार के जंगलों और साहित्यिक विरासत के लिए जाना जाता है।",
      ur: "قدیم لبنان فونیشین تہذیب کا مرکز تھا جنہوں نے بحیرۂ روم میں حروفِ تہجی کو فروغ دیا۔ 1943 میں آزادی کے بعد لبنان اپنی ادبی روایت، دیودار کے جنگلات اور کثیر الثقافتی شناخت کے لیے جانا جاتا ہے۔"
    }
  },
  {
    letter: "M", flag: "🇲🇽",
    name: { en: "Mexico", hi: "मेक्सिको", ur: "میکسیکو" },
    region: { en: "North America", hi: "उत्तरी अमेरिका", ur: "شمالی امریکہ" },
    eras: [
      { year: "1200 BCE–1521", en: "Olmec, Maya & Aztec civilizations", hi: "ओल्मेक, माया और एज़्टेक सभ्यताएँ", ur: "اولمیک، مایا اور ایزٹیک تہذیبیں" },
      { year: "1810–1821", en: "Mexican War of Independence", hi: "मेक्सिको स्वतंत्रता संग्राम", ur: "میکسیکو کی جنگِ آزادی" },
      { year: "1910", en: "Mexican Revolution & social reforms", hi: "मेक्सिकन क्रांति और सामाजिक सुधार", ur: "میکسیکن انقلاب اور اصلاحات" }
    ],
    history: {
      en: "Mesoamerica's Olmec, Teotihuacan, Maya, and Aztec civilizations built towering pyramids, precise astronomical calendars, and the island capital of Tenochtitlan. Following three centuries as New Spain, Mexico won independence in 1821 and forged a vibrant modern nation through the 1910 Revolution, blending Indigenous and Hispanic art, cuisine, and architecture.",
      hi: "माया और एज़्टेक सभ्यताओं ने भव्य पिरामिड, सटीक खगोलीय कैलेंडर और तेनोच्तितलान नगर का निर्माण किया। 1821 में स्वतंत्रता और 1910 की क्रांति के बाद आधुनिक मेक्सिको अपनी समृद्ध कला, स्थापत्य और संस्कृति के लिए विश्व प्रसिद्ध है।",
      ur: "مایا اور ایزٹیک تہذیبوں نے شاندار اہرام اور فلکیاتی تقویمیں تخلیق کیں۔ 1821 میں آزادی اور 1910 کے انقلاب کے بعد میکسیکو اپنی منفرد ثقافت، فن اور طعام کے لیے دنیا بھر میں مشہور ہے۔"
    }
  },
  {
    letter: "N", flag: "🇳🇬",
    name: { en: "Nigeria", hi: "नाइजीरिया", ur: "نائجیریا" },
    region: { en: "West Africa", hi: "पश्चिमी अफ्रीका", ur: "مغربی افریقہ" },
    eras: [
      { year: "c. 500 BCE", en: "Nok terracotta & ironworking", hi: "नोक टेराकोटा और लौह कला", ur: "نوک تہذیب اور لوہے کی صنعت" },
      { year: "11th–18th c.", en: "Benin, Oyo & Kanem-Bornu Kingdoms", hi: "बेनिन, ओयो और कानेम-बोर्नू साम्राज्य", ur: "بینن، اویو اور کانیم بورنو سلطنتیں" },
      { year: "1960", en: "Independence & Federal Republic", hi: "स्वतंत्रता और संघीय गणराज्य", ur: "آزادی اور وفاقی جمہوریہ" }
    ],
    history: {
      en: "Nigeria's rich history includes the ancient Nok civilization, the bronze-casting mastery of the Kingdom of Benin, the Oyo Empire, and the trans-Saharan Hausa and Kanem-Bornu trading states. Gaining independence in 1960, Africa's most populous nation has become a continental engine of literature, Afrobeats music, Nollywood cinema, and tech startups.",
      hi: "नाइजीरिया का इतिहास प्राचीन नोक सभ्यता, बेनिन साम्राज्य की कांस्य कला और ओयो साम्राज्य से समृद्ध है। 1960 में स्वतंत्र हुआ अफ्रीका का सबसे अधिक आबादी वाला यह देश साहित्य, संगीत और तकनीक का प्रमुख केंद्र है।",
      ur: "نائجیریا کی تاریخ قدیم نوک تہذیب اور بینن کی کانسی کی فنکاری سے مالا مال ہے۔ 1960 میں آزادی کے بعد افریقہ کا یہ سب سے بڑا ملک ادب، موسیقی اور ٹیکنالوجی کا اہم مرکز بن چکا ہے۔"
    }
  },
  {
    letter: "O", flag: "🇴🇲",
    name: { en: "Oman", hi: "ओमान", ur: "عمان" },
    region: { en: "Middle East", hi: "मध्य पूर्व", ur: "مشرقِ وسطیٰ" },
    eras: [
      { year: "c. 2000 BCE", en: "Magan copper & frankincense trade", hi: "मगन तांबा और लोबान व्यापार", ur: "تانبے اور لوبان کی قدیم تجارت" },
      { year: "17th–19th c.", en: "Omani Maritime Empire to Zanzibar", hi: "ज़ांज़ीबार तक ओमानी समुद्री साम्राज्य", ur: "زنجبار تک عمانی بحری سلطنت" },
      { year: "1970", en: "Modern Omani Renaissance", hi: "आधुनिक ओमान का नवजागरण", ur: "جدید عمان کی نشاۃِ ثانیہ" }
    ],
    history: {
      en: "Known in antiquity as Magan for its copper and frankincense trade, Oman developed one of the Indian Ocean's greatest seafaring traditions. In the 18th and 19th centuries, Omani fleets linked Muscat with East Africa and Zanzibar. Since 1970, Oman has balanced rapid modernization with historic forts, falaj irrigation heritage, and quiet regional diplomacy.",
      hi: "प्राचीन काल में तांबे और लोबान के व्यापार के लिए प्रसिद्ध ओमान ने हिंद महासागर में एक महान समुद्री परंपरा विकसित की। 1970 के बाद ओमान ने ऐतिहासिक किलों और आधुनिक विकास के बीच सुंदर संतुलन बनाया है।",
      ur: "قدیم زمانے میں تانبے اور لوبان کی تجارت کے لیے مشہور عمان نے بحرِ ہند میں شاندار بحری سلطنت قائم کی۔ 1970 کے بعد عمان نے اپنی تاریخی روایات اور جدید ترقی میں مثالی توازن قائم کیا۔"
    }
  },
  {
    letter: "P", flag: "🇵🇪",
    name: { en: "Peru", hi: "पेरू", ur: "پیرو" },
    region: { en: "South America", hi: "दक्षिण अमेरिका", ur: "جنوبی امریکہ" },
    eras: [
      { year: "c. 3000 BCE", en: "Caral-Supe, oldest city in Americas", hi: "कैरल-सूप: अमेरिका का सबसे प्राचीन नगर", ur: "کارال سوپ: امریکہ کا قدیم ترین شہر" },
      { year: "1438–1533", en: "Inca Empire & Machu Picchu", hi: "इंका साम्राज्य और माचू पिच्चू", ur: "انکا سلطنت اور ماچو پیچو" },
      { year: "1821", en: "Independence declared in Lima", hi: "लीमा में स्वतंत्रता की घोषणा", ur: "لیما میں آزادی کا اعلان" }
    ],
    history: {
      en: "Peru is home to Caral, the oldest known civilization in the Americas, followed by the Chavín, Nazca, and Moche cultures. In the 15th century, the Inca Empire unified the Andes with terraced agriculture, stone highways, and Machu Picchu. After Spanish colonial rule centered in Lima, Peru achieved independence in 1821 and today celebrates one of the world's richest archaeological and culinary heritages.",
      hi: "पेरू में अमेरिका की सबसे प्राचीन कैरल सभ्यता के बाद नाज़्का और इंका साम्राज्य का उदय हुआ, जिन्होंने एंडीज़ पर्वतों में माचू पिच्चू का निर्माण किया। 1821 में स्वतंत्रता के बाद आज पेरू अपनी पुरातात्विक धरोहर के लिए विश्व प्रसिद्ध है।",
      ur: "پیرو میں قدیم کارال تہذیب اور بعد ازاں عظیم انکا سلطنت نے اینڈیز کے پہاڑوں میں ماچو پیچو تعمیر کیا۔ 1821 میں آزادی کے بعد پیرو آج اپنے آثارِ قدیمہ اور ثقافت کے لیے دنیا بھر میں جانا جاتا ہے۔"
    }
  },
  {
    letter: "Q", flag: "🇶🇦",
    name: { en: "Qatar", hi: "कतर", ur: "قطر" },
    region: { en: "Middle East", hi: "मध्य पूर्व", ur: "مشرقِ وسطیٰ" },
    eras: [
      { year: "18th–19th c.", en: "Pearl diving & coastal trade hubs", hi: "मोती गोताखोरी और तटीय व्यापार", ur: "موتیوں کی غوطہ خوری اور تجارت" },
      { year: "1971", en: "Full Independence as sovereign state", hi: "संप्रभु राष्ट्र के रूप में स्वतंत्रता", ur: "خودمختار ریاست کے طور پر آزادی" },
      { year: "2022", en: "First Middle East FIFA World Cup host", hi: "मध्य पूर्व में पहला FIFA विश्व कप", ur: "مشرقِ وسطیٰ میں پہلا فیفا ورلڈ کپ" }
    ],
    history: {
      en: "For centuries, Qatari coastal towns like Al Zubarah thrived on pearl diving and Gulf maritime commerce. After gaining full independence in 1971, Qatar developed vast natural gas reserves into a modern economy invested in museums, international education hubs, global aviation, and major sporting events.",
      hi: "सदियों तक कतर के तटीय नगर मोती व्यापार और समुद्री वाणिज्य के केंद्र रहे। 1971 में पूर्ण स्वतंत्रता के बाद प्राकृतिक गैस संसाधनों के साथ कतर ने शिक्षा, संग्रहालयों और वैश्विक खेल आयोजनों में बड़ी पहचान बनाई।",
      ur: "صدیوں تک قطر کے ساحلی شہر موتیوں کی تجارت کے لیے مشہور رہے۔ 1971 میں آزادی کے بعد قدرتی گیس کی دولت سے قطر نے تعلیم، ثقافت اور عالمی کھیلوں میں نمایاں مقام حاصل کیا۔"
    }
  },
  {
    letter: "R", flag: "🇷🇺",
    name: { en: "Russia", hi: "रूस", ur: "روس" },
    region: { en: "Eurasia", hi: "यूरेशिया", ur: "یوریشیا" },
    eras: [
      { year: "1547–1721", en: "Tsardom & Russian Empire under Peter I", hi: "पीटर महान और रूसी साम्राज्य", ur: "پیٹر اعظم اور روسی سلطنت" },
      { year: "1917–1991", en: "Soviet Era & First Human in Space (1961)", hi: "सोवियत युग और अंतरिक्ष में पहला मानव (1961)", ur: "سوویت دور اور خلا میں پہلا انسان (1961)" },
      { year: "1991", en: "Russian Federation established", hi: "रूसी संघ की स्थापना", ur: "روسی فیڈریشن کا قیام" }
    ],
    history: {
      en: "Spanning eleven time zones across Europe and Asia, Russia grew from medieval Muscovy into a vast empire modernized by Peter the Great and renowned for classical literature, ballet, and scientific breakthroughs. In the 20th century, the Soviet Union launched Sputnik (1957) and Yuri Gagarin into orbit (1961) before dissolving in 1991 into the modern Russian Federation.",
      hi: "यूरोप और एशिया में फैले रूस ने पीटर महान के समय से साहित्य, विज्ञान और अंतरिक्ष खोज में बड़ा योगदान दिया। 1957 में स्पुतनिक और 1961 में यूरी गागरिन के अंतरिक्ष मिशन ऐतिहासिक रहे, और 1991 में आधुनिक रूसी संघ की स्थापना हुई।",
      ur: "یورپ اور ایشیا پر پھیلے روس نے ادب، سائنس اور خلائی تحقیق میں نمایاں کردار ادا کیا۔ 1957 میں اسپوتنک اور 1961 میں یوری گاگرین کی خلائی پرواز تاریخی سنگِ میل تھے، اور 1991 میں جدید روسی فیڈریشن قائم ہوئی۔"
    }
  },
  {
    letter: "S", flag: "🇪🇸",
    name: { en: "Spain", hi: "स्पेन", ur: "اسپین" },
    region: { en: "Southern Europe", hi: "दक्षिणी यूरोप", ur: "جنوبی یورپ" },
    eras: [
      { year: "711–1492", en: "Al-Andalus scholarship & Reconquista", hi: "अल-अंदलुस का ज्ञान युग और एकीकरण", ur: "اندلس کا علمی دور اور اتحاد" },
      { year: "1492", en: "Global maritime voyages & Golden Age", hi: "समुद्री यात्राएँ और स्वर्ण युग", ur: "عالمی بحری مہمات اور سنہری دور" },
      { year: "1978", en: "Modern Democratic Constitution", hi: "आधुनिक लोकतांत्रिक संविधान", ur: "جدید جمہوری آئین" }
    ],
    history: {
      en: "Shaped by Iberians, Romans, and nearly eight centuries of Al-Andalus—when Córdoba and Granada shone as centers of astronomy, medicine, and architecture—Spain unified in 1492 and built a global maritime empire that spread the Spanish language across continents. Transitioning peacefully to democracy with its 1978 constitution, Spain is a cornerstone of European culture and tourism.",
      hi: "रोमन विरासत और अल-अंदलुस के आठ शताब्दियों के वैज्ञानिक व स्थापत्य गौरव के बाद 1492 में एकीकृत स्पेन ने विश्व भर में स्पेनिश भाषा और संस्कृति का प्रसार किया। 1978 के संविधान के साथ स्पेन एक जीवंत यूरोपीय लोकतंत्र बना।",
      ur: "رومی ورثے اور اندلس کے آٹھ صدیوں پر محیط علمی و تعمیراتی دور کے بعد 1492 میں متحد ہونے والے اسپین نے دنیا بھر میں ہسپانوی زبان پھیلائی۔ 1978 کے آئین کے ساتھ اسپین جدید جمہوری دور میں داخل ہوا۔"
    }
  },
  {
    letter: "T", flag: "🇹🇷",
    name: { en: "Turkey", hi: "तुर्की", ur: "ترکیہ" },
    region: { en: "Eurasia", hi: "यूरेशिया", ur: "یوریشیا" },
    eras: [
      { year: "c. 9600 BCE", en: "Göbekli Tepe ancient sanctuary", hi: "गोबेकली टेपे का प्राचीन स्थल", ur: "گوبیکلی ٹیپے کے قدیم آثار" },
      { year: "1453", en: "Ottoman Empire & Istanbul", hi: "ओटोमन साम्राज्य और इस्तांबुल", ur: "سلطنتِ عثمانیہ اور استنبول" },
      { year: "1923", en: "Republic founded by Mustafa Kemal Atatürk", hi: "मुस्तफा कमाल अतातुर्क द्वारा गणराज्य स्थापना", ur: "مصطفیٰ کمال اتاترک کے ہاتھوں جمہوریہ کا قیام" }
    ],
    history: {
      en: "Anatolia hosts humanity's oldest monumental site at Göbekli Tepe, followed by the Hittites, Troy, and the Byzantine capital of Constantinople. Becoming the heart of the Ottoman Empire in 1453, the region shaped three continents for centuries before Mustafa Kemal Atatürk founded the modern Republic of Turkey in 1923.",
      hi: "अनातोलिया में मानव इतिहास का सबसे प्राचीन स्थल गोबेकली टेपे स्थित है। बाइज़ेंटाइन और 1453 के बाद ओटोमन साम्राज्य का केंद्र रहने के पश्चात 1923 में मुस्तफा कमाल अतातुर्क ने आधुनिक तुर्की गणराज्य की स्थापना की।",
      ur: "اناطولیہ میں انسانی تاریخ کے قدیم ترین آثار گوبیکلی ٹیپے موجود ہیں۔ بازنطینی اور 1453 کے بعد سلطنتِ عثمانیہ کا مرکز رہنے کے بعد 1923 میں مصطفیٰ کمال اتاترک نے جدید جمہوریہ ترکیہ کی بنیاد رکھی۔"
    }
  },
  {
    letter: "U", flag: "🇬🇧",
    name: { en: "United Kingdom", hi: "यूनाइटेड किंगडम", ur: "برطانیہ" },
    region: { en: "Western Europe", hi: "पश्चिमी यूरोप", ur: "مغربی یورپ" },
    eras: [
      { year: "1215", en: "Magna Carta limits royal power", hi: "मैग्ना कार्टा: कानून के शासन की नींव", ur: "میگنا کارٹا اور قانون کی بالادستی" },
      { year: "18th c.", en: "Industrial Revolution begins", hi: "औद्योगिक क्रांति की शुरुआत", ur: "صنعتی انقلاب کا آغاز" },
      { year: "1948", en: "Modern NHS & Commonwealth era", hi: "आधुनिक NHS और राष्ट्रमंडल युग", ur: "جدید این ایچ ایس اور کامن ویلتھ دور" }
    ],
    history: {
      en: "Uniting England, Scotland, Wales, and Northern Ireland, the United Kingdom evolved from Roman Britain and medieval parliamentary traditions like the 1215 Magna Carta into the birthplace of the 18th-century Industrial Revolution. Its scientific, literary, and legal institutions—from Newton and Darwin to Shakespeare—left a lasting global imprint.",
      hi: "1215 के मैग्ना कार्टा से संसदीय परंपरा की नींव रखते हुए यूनाइटेड किंगडम 18वीं सदी की औद्योगिक क्रांति का जन्मस्थान बना। न्यूटन, डार्विन और शेक्सपियर जैसी हस्तियों ने विज्ञान और साहित्य को विश्व स्तर पर प्रभावित किया।",
      ur: "1215 کے میگنا کارٹا سے پارلیمانی روایت کی بنیاد رکھنے والا برطانیہ اٹھارویں صدی کے صنعتی انقلاب کا مرکز بنا۔ نیوٹن، ڈارون اور شیکسپیئر نے سائنس اور ادب پر گہرے نقوش چھوڑے۔"
    }
  },
  {
    letter: "V", flag: "🇻🇳",
    name: { en: "Vietnam", hi: "वियतनाम", ur: "ویتنام" },
    region: { en: "Southeast Asia", hi: "दक्षिण-पूर्व एशिया", ur: "جنوب مشرقی ایشیا" },
    eras: [
      { year: "938 CE", en: "Independence won at Bach Dang River", hi: "बाख डांग नदी पर स्वतंत्रता", ur: "باخ ڈانگ کے مقام پر آزادی" },
      { year: "1945–1975", en: "Struggle for independence & reunification", hi: "स्वतंत्रता और एकीकरण का संघर्ष", ur: "آزادی اور اتحاد کی جدوجہد" },
      { year: "1986", en: "Đổi Mới economic transformation", hi: "दोई मोई आर्थिक सुधार", ur: "معاشی اصلاحات کا نیا دور" }
    ],
    history: {
      en: "Rooted in the ancient Red River Delta and the bronze-drum Dong Son culture, Vietnam fiercely defended its sovereignty across centuries of imperial dynasties. Following 20th-century struggles for independence and reunification in 1975, the 1986 Đổi Mới reforms transformed Vietnam into one of Southeast Asia's fastest-growing manufacturing and cultural hubs.",
      hi: "रेड रिवर डेल्टा की प्राचीन डोंग सोन संस्कृति से जुड़े वियतनाम ने सदियों तक अपनी संप्रभुता की रक्षा की। 1975 में एकीकरण और 1986 के आर्थिक सुधारों के बाद आज वियतनाम दक्षिण-पूर्व एशिया की सबसे तेज़ी से बढ़ती अर्थव्यवस्थाओं में से एक है।",
      ur: "قدیم ڈونگ سون تہذیب کے وارث ویتنام نے صدیوں تک اپنی خودمختاری کا دفاع کیا۔ 1975 میں اتحاد اور 1986 کی معاشی اصلاحات کے بعد آج ویتنام جنوب مشرقی ایشیا کی تیز رفتار ترقی کرتی معیشت ہے۔"
    }
  },
  {
    letter: "W", flag: "🇼🇸",
    name: { en: "Western Samoa (Samoa)", hi: "वेस्टर्न समोआ (समोआ)", ur: "مغربی سمووا (سمووا)" },
    region: { en: "Polynesia / Oceania", hi: "पोलिनेशिया / ओशिनिया", ur: "اوشیانا" },
    eras: [
      { year: "c. 1000 BCE", en: "Lapita voyagers settle Samoa", hi: "लापिटा नाविकों द्वारा बसावट", ur: "لاپیتا ملاحوں کی آبادکاری" },
      { year: "1920s", en: "Mau peaceful independence movement", hi: "माउ शांतिपूर्ण स्वतंत्रता आंदोलन", ur: "ماؤ پُرامن تحریکِ آزادی" },
      { year: "1962", en: "First Pacific Island nation to win independence", hi: "स्वतंत्र होने वाला पहला प्रशांत द्वीपीय राष्ट्र", ur: "آزادی حاصل کرنے والا پہلا بحرالکاہل جزیرہ" }
    ],
    history: {
      en: "Known historically as Western Samoa until 1997, Samoa is revered as a cradle of Polynesian navigation and 'Fa'a Samoa' (the Samoan Way) of community governance. Through the non-violent Mau movement, it became the first Pacific Island nation to achieve modern independence in 1962.",
      hi: "1997 तक वेस्टर्न समोआ के नाम से जाना जाने वाला समोआ पोलिनेशियाई नौवहन और सामुदायिक परंपरा का केंद्र है। अहिंसक 'माउ' आंदोलन के बाद यह 1962 में स्वतंत्र होने वाला पहला प्रशांत द्वीपीय राष्ट्र बना।",
      ur: "1997 تک مغربی سمووا کہلانے والا یہ ملک پولینیشیائی بحری ثقافت کا گہوارہ ہے۔ پُرامن ماؤ تحریک کے نتیجے میں 1962 میں یہ آزادی پانے والا پہلا بحرالکاہل ملک بنا۔"
    }
  },
  {
    letter: "X", flag: "🏛️",
    name: { en: "Xiongnu & Xia (Historical X-Polities)", hi: "शियॉन्ग्नू व शिया (ऐतिहासिक X-सभ्यता)", ur: "شیونگنو اور شیا (تاریخی تہذیب)" },
    region: { en: "East & Inner Asia (Historical)", hi: "पूर्वी व मध्य एशिया (ऐतिहासिक)", ur: "مشرقی و وسطی ایشیا (تاریخی)" },
    eras: [
      { year: "c. 2070 BCE", en: "Xia Dynasty traditions along Yellow River", hi: "पीली नदी के किनारे शिया राजवंश", ur: "زرد دریا کے کنارے شیا خاندان" },
      { year: "209 BCE", en: "Xiongnu Confederation unites the Steppe", hi: "शियॉन्ग्नू महासंघ का उदय", ur: "شیونگنو کنفیڈریشن کا قیام" },
      { year: "Note", en: "No modern UN state starts with X — honoring historic X-realms", hi: "कोई आधुनिक UN देश X से नहीं शुरू होता — ऐतिहासिक राज्य शामिल", ur: "کوئی جدید ملک X سے شروع نہیں ہوتا — تاریخی سلطنت شامل" }
    ],
    history: {
      en: "Because no sovereign country in the modern United Nations begins with the letter X, EraShift honors two pivotal historical polities: the bronze-age Xia tradition of early China and the Xiongnu Confederation (founded 209 BCE), whose steppe horsemanship reshaped Eurasian trade and inspired the construction of early frontier walls along the Silk Road.",
      hi: "चूँकि आधुनिक संयुक्त राष्ट्र में कोई भी देश 'X' अक्षर से शुरू नहीं होता, EraShift दो प्रमुख ऐतिहासिक सभ्यताओं को शामिल करता है—प्रारंभिक चीन का शिया राजवंश और 209 ईसा पूर्व का शियॉन्ग्नू महासंघ, जिसने रेशम मार्ग के इतिहास को गहराई से प्रभावित किया।",
      ur: "چونکہ جدید اقوامِ متحدہ میں کوئی ملک حرف X سے شروع نہیں ہوتا، اس لیے یہاں دو اہم تاریخی تہذیبوں—شیا خاندان اور شیونگنو کنفیڈریشن (209 قبل مسیح)—کا ذکر ہے جنہوں نے شاہراہِ ریشم کی تاریخ بدل دی۔"
    }
  },
  {
    letter: "Y", flag: "🇾🇪",
    name: { en: "Yemen", hi: "यमन", ur: "یمن" },
    region: { en: "Middle East", hi: "मध्य पूर्व", ur: "مشرقِ وسطیٰ" },
    eras: [
      { year: "c. 1000 BCE", en: "Kingdom of Saba & Marib Dam", hi: "सबा साम्राज्य और मारिब बाँध", ur: "مملکتِ سبا اور مآرب ڈیم" },
      { year: "15th c.", en: "Mocha port pioneers global coffee trade", hi: "मोका बंदरगाह से विश्व कॉफी व्यापार", ur: "مخا بندرگاہ سے عالمی کافی تجارت" },
      { year: "1990", en: "Unification of North and South Yemen", hi: "उत्तरी और दक्षिणी यमन का एकीकरण", ur: "شمالی اور جنوبی یمن کا اتحاد" }
    ],
    history: {
      en: "Ancient Yemen—famed as 'Arabia Felix'—flourished under the Sabaean and Himyarite kingdoms, engineering the monumental Marib Dam and controlling frankincense routes. Centuries later, Yemen's port of Mocha introduced brewed coffee to global trade, while its mud-brick skyscrapers of Shibam and island of Socotra remain world treasures.",
      hi: "प्राचीन सबा साम्राज्य और मारिब बाँध की अभियांत्रिकी के लिए प्रसिद्ध यमन लोबान व्यापार का प्रमुख केंद्र था। बाद में यमन के मोका बंदरगाह ने पूरी दुनिया को कॉफी से परिचित कराया, और शिबाम की मिट्टी की गगनचुंबी इमारतें आज भी अद्भुत हैं।",
      ur: "قدیم مملکتِ سبا اور مآرب ڈیم کے لیے مشہور یمن صدیوں تک تجارت کا مرکز رہا۔ بعد میں یمن کی بندرگاہ مخا نے دنیا کو کافی سے روشناس کرایا اور شبام کی قدیم بلند عمارتیں عالمی ورثہ ہیں۔"
    }
  },
  {
    letter: "Z", flag: "🇿🇼",
    name: { en: "Zimbabwe", hi: "ज़िम्बाब्वे", ur: "زمبابوے" },
    region: { en: "Southern Africa", hi: "दक्षिणी अफ्रीका", ur: "جنوبی افریقہ" },
    eras: [
      { year: "11th–15th c.", en: "Great Zimbabwe stone kingdom", hi: "ग्रेट ज़िम्बाब्वे का पाषाण साम्राज्य", ur: "گریٹ زمبابوے کی پتھریلی سلطنت" },
      { year: "15th–17th c.", en: "Mutapa Empire gold & ivory trade", hi: "मुतापा साम्राज्य का स्वर्ण व्यापार", ur: "موتاپا سلطنت کی تجارت" },
      { year: "1980", en: "Independence & modern Zimbabwe", hi: "स्वतंत्रता और आधुनिक ज़िम्बाब्वे", ur: "آزادی اور جدید زمبابوے" }
    ],
    history: {
      en: "Named after Great Zimbabwe—the magnificent mortarless stone city built between the 11th and 15th centuries—the region anchored southern Africa's gold trade with the Indian Ocean coast. After the Mutapa and Rozvi empires and a long liberation struggle, modern Zimbabwe achieved independence in 1980 and is famed for Victoria Falls (Mosi-oa-Tunya).",
      hi: "11वीं से 15वीं सदी के बीच बिना गारे के पत्थरों से बने भव्य नगर 'ग्रेट ज़िम्बाब्वे' के नाम पर बसा यह देश दक्षिणी अफ्रीका के स्वर्ण व्यापार का केंद्र था। 1980 में स्वतंत्रता प्राप्त करने वाला ज़िम्बाब्वे विक्टोरिया फॉल्स के लिए भी विश्व प्रसिद्ध है।",
      ur: "گیارہویں سے پندرہویں صدی کے دوران تعمیر ہونے والے عظیم پتھریلے شہر 'گریٹ زمبابوے' سے منسوب یہ خطہ سونے کی تجارت کا مرکز تھا۔ 1980 میں آزادی پانے والا زمبابوے وکٹوریہ فالز کے لیے دنیا بھر میں مشہور ہے۔"
    }
  }
];

/* --- TRIVIA QUIZ & FACTS (Trilingual) --- */
const TRIVIA_QUIZ = [
  {
    q: {
      en: "What is the boundary around a black hole beyond which not even light can escape?",
      hi: "ब्लैक होल के चारों ओर की वह सीमा क्या कहलाती है जिसके पार प्रकाश भी बाहर नहीं निकल सकता?",
      ur: "بلیک ہول کے گرد وہ حد کیا کہلاتی ہے جس سے روشنی بھی باہر نہیں نکل سکتی؟"
    },
    opts: {
      en: ["Photon Sphere", "Event Horizon", "Oort Cloud", "Kuiper Belt"],
      hi: ["फोटॉन स्फीयर", "इवेंट होराइज़न", "ऊर्ट क्लाउड", "काइपर बेल्ट"],
      ur: ["فوٹون اسفیئر", "ایونٹ ہورائزن", "اورٹ کلاؤڈ", "کائپر بیلٹ"]
    },
    ans: 1,
    exp: {
      en: "The Event Horizon is the point of no return where escape velocity exceeds the speed of light.",
      hi: "इवेंट होराइज़न वह बिंदु है जहाँ पलायन वेग प्रकाश की गति से अधिक हो जाता है।",
      ur: "ایونٹ ہورائزن وہ نقطہ ہے جہاں کشش اتنی شدید ہوتی ہے کہ روشنی بھی فرار نہیں ہو سکتی۔"
    }
  },
  {
    q: {
      en: "Which country hosted the 2026 ICC Men's Cricket World Cup Qualifier Play-off in December 2026?",
      hi: "दिसंबर 2026 में 2026 ICC पुरुष क्रिकेट विश्व कप क्वालिफायर प्ले-ऑफ की मेजबानी किस देश ने की?",
      ur: "دسمبر 2026 میں 2026 آئی سی سی مینز ورلڈ کپ کوالیفائر پلے آف کی میزبانی کس ملک نے کی؟"
    },
    opts: {
      en: ["Nepal", "Namibia", "United Arab Emirates", "Kenya"],
      hi: ["नेपाल", "नामीबिया", "संयुक्त अरब अमीरात", "केन्या"],
      ur: ["نیپال", "نمیبیا", "متحدہ عرب امارات", "کینیا"]
    },
    ans: 0,
    exp: {
      en: "Nepal hosted the tournament in Kathmandu at the Tribhuvan University and Mulpani cricket grounds.",
      hi: "नेपाल ने काठमांडू के त्रिभुवन यूनिवर्सिटी और मुलपानी मैदानों में इस टूर्नामेंट की मेजबानी की।",
      ur: "نیپال نے کھٹمنڈو کے تری بھون یونیورسٹی اور ملپانی گراؤنڈز میں اس کی میزبانی کی۔"
    }
  },
  {
    q: {
      en: "In psychology, what is the tendency to favor information that confirms your existing beliefs?",
      hi: "मनोविज्ञान में उस प्रवृत्ति को क्या कहते हैं जिसमें हम केवल अपने पहले के विश्वास की पुष्टि करने वाली जानकारी चुनते हैं?",
      ur: "نفسیات میں اپنے پہلے سے موجود خیالات کی تائید کرنے والی معلومات کو ترجیح دینے کو کیا کہتے ہیں؟"
    },
    opts: {
      en: ["Placebo Effect", "Confirmation Bias", "Halo Effect", "Bystander Effect"],
      hi: ["प्लैसिबो प्रभाव", "पुष्टिकरण पूर्वाग्रह (Confirmation Bias)", "हेलो प्रभाव", "बाइस्टैंडर प्रभाव"],
      ur: ["پلیسیبو اثر", "تصدیقی تعصب (Confirmation Bias)", "ہیلو اثر", "بائی اسٹینڈر اثر"]
    },
    ans: 1,
    exp: {
      en: "Confirmation bias makes us seek out agreeing viewpoints and overlook contradictory evidence.",
      hi: "पुष्टिकरण पूर्वाग्रह के कारण हम सहमति वाले तर्कों को महत्व देते हैं और विपरीत तथ्यों की अनदेखी कर देते हैं।",
      ur: "تصدیقی تعصب کی وجہ سے ہم اپنے خیالات سے ملتی ہوئی باتوں کو زیادہ اہمیت دیتے ہیں۔"
    }
  },
  {
    q: {
      en: "Which ancient civilization built the planned cities of Mohenjo-daro and Harappa?",
      hi: "मोहनजोदड़ो और हड़प्पा के सुनियोजित नगर किस प्राचीन सभ्यता ने बसाए थे?",
      ur: "موہنجو دڑو اور ہڑپہ کے منظم شہر کس قدیم تہذیب نے بسائے تھے؟"
    },
    opts: {
      en: ["Mesopotamian", "Indus Valley Civilization", "Minoan", "Inca"],
      hi: ["मेसोपोटामिया", "सिंधु घाटी सभ्यता", "मिनोअन", "इंका"],
      ur: ["میسوپوٹیمیا", "تہذیبِ وادیِ سندھ", "منوئن", "انکا"]
    },
    ans: 1,
    exp: {
      en: "The Indus Valley Civilization flourished around 2600–1900 BCE with advanced drainage and urban grids.",
      hi: "सिंधु घाटी सभ्यता लगभग 2600–1900 ईसा पूर्व उन्नत जल निकासी और नगर नियोजन के लिए जानी जाती थी।",
      ur: "تہذیبِ وادیِ سندھ تقریباً 2600 سے 1900 قبل مسیح میں اپنے جدید نکاسیِ آب اور شہری منصوبہ بندی کے لیے مشہور تھی۔"
    }
  },
  {
    q: {
      en: "Approximately how many minutes does light take to travel from the Sun to Earth?",
      hi: "सूर्य से पृथ्वी तक प्रकाश को पहुँचने में लगभग कितने मिनट लगते हैं?",
      ur: "سورج سے روشنی کو زمین تک پہنچنے میں تقریباً کتنے منٹ لگتے ہیں؟"
    },
    opts: {
      en: ["About 8 minutes 20 seconds", "About 1 minute", "About 42 minutes", "Instantaneous"],
      hi: ["लगभग 8 मिनट 20 सेकंड", "लगभग 1 मिनट", "लगभग 42 मिनट", "तुरंत"],
      ur: ["تقریباً 8 منٹ 20 سیکنڈ", "تقریباً 1 منٹ", "تقریباً 42 منٹ", "فوری طور پر"]
    },
    ans: 0,
    exp: {
      en: "At ~299,792 km/s across ~150 million km, sunlight takes roughly 8 minutes and 20 seconds to reach us.",
      hi: "लगभग 15 करोड़ किलोमीटर की दूरी तय करने में सूर्य के प्रकाश को ~8 मिनट 20 सेकंड लगते हैं।",
      ur: "تقریباً 15 کروڑ کلومیٹر کا فاصلہ طے کرنے میں سورج کی روشنی کو تقریباً 8 منٹ 20 سیکنڈ لگتے ہیں۔"
    }
  },
  {
    q: {
      en: "Which city hosted the UN Internet Governance Forum that closed on December 18, 2026?",
      hi: "18 दिसंबर 2026 को समाप्त हुए संयुक्त राष्ट्र इंटरनेट गवर्नेंस फोरम की मेजबानी किस शहर ने की?",
      ur: "18 دسمبر 2026 کو ختم ہونے والے اقوامِ متحدہ انٹرنیٹ گورننس فورم کی میزبانی کس شہر نے کی؟"
    },
    opts: {
      en: ["Geneva", "Nairobi", "Tokyo", "Vienna"],
      hi: ["जिनेवा", "नैरोबी", "टोक्यो", "वियना"],
      ur: ["جنیوا", "نیروبی", "ٹوکیو", "ویانا"]
    },
    ans: 1,
    exp: {
      en: "The forum concluded in Nairobi, Kenya with calls for inclusive and accountable AI governance.",
      hi: "यह फोरम केन्या के नैरोबी शहर में समावेशी और जवाबदेह एआई नीति के आह्वान के साथ संपन्न हुआ।",
      ur: "یہ فورم کینیا کے شہر نیروبی میں جامع اور جوابدہ اے آئی پالیسی کے مطالبے کے ساتھ اختتام پذیر ہوا۔"
    }
  }
];

const TRIVIA_FACTS = [
  {
    icon: "🌌",
    title: { en: "Neutron Star Density", hi: "न्यूट्रॉन तारे का घनत्व", ur: "نیوٹران ستارے کی کثافت" },
    text: {
      en: "A single teaspoon of neutron star material would weigh billions of metric tons on Earth due to extreme gravitational compression.",
      hi: "अत्यधिक गुरुत्वाकर्षण संपीड़न के कारण न्यूट्रॉन तारे के एक चम्मच पदार्थ का वजन पृथ्वी पर अरबों टन होगा।",
      ur: "شدید کششِ ثقل کی وجہ سے نیوٹران ستارے کے محض ایک چمچ مادے کا وزن زمین پر اربوں ٹن کے برابر ہوگا۔"
    }
  },
  {
    icon: "🧠",
    title: { en: "20% Energy Powerhouse", hi: "20% ऊर्जा का केंद्र", ur: "20 فیصد توانائی کا مرکز" },
    text: {
      en: "Although the human brain accounts for only about 2% of body weight, it consumes roughly 20% of the body's resting energy.",
      hi: "हालांकि मानव मस्तिष्क शरीर के वजन का केवल लगभग 2% होता है, लेकिन यह शरीर की लगभग 20% ऊर्जा का उपयोग करता है।",
      ur: "اگرچہ انسانی دماغ جسم کے وزن کا صرف 2 فیصد ہوتا ہے، مگر یہ جسم کی تقریباً 20 فیصد توانائی استعمال کرتا ہے۔"
    }
  },
  {
    icon: "🏏",
    title: { en: "Historic 2026 ODI Firsts", hi: "2026 के ऐतिहासिक वनडे डेब्यू", ur: "2026 کے تاریخی ون ڈے ڈیبیو" },
    text: {
      en: "In December 2026 in Nepal, Italy, Uganda, and Kuwait all played their very first One Day International matches, and JJ Smuts scored Italy's maiden ODI century (110*).",
      hi: "दिसंबर 2026 में नेपाल में इटली, युगांडा और कुवैत ने अपने पहले वनडे अंतरराष्ट्रीय मैच खेले, और जेजे स्मट्स ने इटली का पहला वनडे शतक (110*) बनाया।",
      ur: "دسمبر 2026 میں نیپال میں اٹلی، یوگنڈا اور کویت نے اپنے پہلے ون ڈے میچ کھیلے، اور جے جے اسمٹس نے اٹلی کی پہلی ون ڈے سنچری (110*) اسکور کی۔"
    }
  },
  {
    icon: "⏳",
    title: { en: "Time Slows Near Black Holes", hi: "ब्लैक होल के पास समय धीमा", ur: "بلیک ہول کے قریب وقت سست" },
    text: {
      en: "According to Einstein's General Relativity, intense gravity slows down time—a clock near a black hole ticks far slower than one far away in space.",
      hi: "आइंस्टीन के सापेक्षता सिद्धांत के अनुसार, तीव्र गुरुत्वाकर्षण समय को धीमा कर देता है—ब्लैक होल के पास घड़ी बहुत धीमी चलती है।",
      ur: "آئن اسٹائن کے نظریۂ اضافیت کے مطابق شدید کششِ ثقل وقت کی رفتار کو سست کر دیتی ہے۔"
    }
  }
];


/* --- EXTENDED 15-ARTICLE LIBRARIES & 10-DECADE COUNTRY CHRONICLES --- */
const EXTRA_ARTICLES = {"ai": [{"id": "ai-transformers-explained", "date": "Core Tech", "tag": {"en": "Architecture", "hi": "आर्किटेक्चर", "ur": "آرکیٹیکچر"}, "title": {"en": "Inside the Transformer: How Self-Attention Rebuilt Artificial Intelligence", "hi": "ट्रांसफॉर्मर आर्किटेक्चर: सेल्फ-अटेंशन ने एआई को कैसे बदला", "ur": "ٹرانسفارمر آرکیٹیکچر: سیلف اٹینشن نے اے آئی کو کیسے بدلا"}, "summary": {"en": "How parallel attention layers replaced sequential networks and unlocked modern language, vision, and reasoning models.", "hi": "कैसे पैरेलल अटेंशन लेयर्स ने आधुनिक भाषा और विज़न मॉडल का मार्ग खोला।", "ur": "پیرلل اٹینشن لیئرز نے جدید لینگویج اور وژن ماڈلز کو کیسے ممکن بنایا۔"}, "body": {"en": ["Introduced in 2017, the Transformer architecture replaced slow word-by-word recurrence with self-attention—allowing a model to weigh every token against every other token simultaneously.", "This parallel design unlocked massive scaling on GPUs and TPUs, enabling models to learn deep grammar, code structure, and cross-lingual semantics across trillions of tokens.", "Today, variants of the Transformer power text generation, protein folding, audio synthesis, and real-time multimodal assistants."], "hi": ["2017 में आए ट्रांसफॉर्मर आर्किटेक्चर ने सेल्फ-अटेंशन के माध्यम से मॉडल को पूरे वाक्य के संदर्भ को एक साथ समझने की क्षमता दी।", "इस समानांतर डिज़ाइन ने GPU पर बड़े पैमाने पर प्रशिक्षण को संभव बनाया, जिससे आज के बहुभाषी और कोडिंग एआई मॉडल तैयार हुए।"], "ur": ["2017 میں متعارف ہونے والے ٹرانسفارمر آرکیٹیکچر نے سیلف اٹینشن کے ذریعے ماڈلز کو پورے سیاق و سباق کو بیک وقت سمجھنے کے قابل بنایا۔", "آج یہی ٹیکنالوجی کثیر لسانی اے آئی، کوڈنگ اور سائنسی تحقیق کی بنیاد ہے۔"]}}, {"id": "ai-healthcare-diagnostics", "date": "2026 Focus", "tag": {"en": "Healthcare", "hi": "स्वास्थ्य सेवा", "ur": "صحت"}, "title": {"en": "AI in Medicine: Early Cancer Screening & Accelerated Drug Discovery", "hi": "चिकित्सा में एआई: कैंसर की शुरुआती पहचान और नई दवाओं की खोज", "ur": "طب میں اے آئی: بیماریوں کی بروقت تشخیص اور نئی ادویات"}, "summary": {"en": "Clinical decision support and protein-structure AI models are trimming years off early-stage molecular research.", "hi": "क्लीनिकल इमेजिंग और प्रोटीन-स्ट्रक्चर एआई नई दवाओं की खोज में वर्षों का समय बचा रहे हैं।", "ur": "طبی امیجنگ اور پروٹین ماڈلز نئی ادویات کی تیاری میں برسوں کی بچت کر رہے ہیں۔"}, "body": {"en": ["Radiology and pathology teams increasingly pair specialist clinicians with AI screening models trained to spot subtle anomalies in mammograms, CT scans, and retinal images.", "In pharmaceutical laboratories, generative molecular models predict protein-ligand binding before a single compound is synthesized, cutting early discovery timelines dramatically.", "Hospitals emphasize human-in-the-loop oversight, strict clinical trials, and patient privacy protections before deploying any diagnostic tool."], "hi": ["रेडियोलॉजी और पैथोलॉजी में विशेषज्ञ डॉक्टर सीटी स्कैन और रेटिना इमेज में सूक्ष्म संकेतों की पहचान के लिए एआई सहायता का उपयोग कर रहे हैं।", "दवा शोध में मॉलिक्यूलर एआई मॉडल संभावित यौगिकों की सटीक भविष्यवाणी कर शोध समय घटा रहे हैं, जबकि डॉक्टरों की निगरानी अनिवार्य बनी हुई है।"], "ur": ["طبی ماہرین سی ٹی اسکین اور ایکس رے میں باریک علامات کی شناخت کے لیے اے آئی کی مدد لے رہے ہیں۔", "ادویات کی تیاری میں اے آئی ماڈلز تحقیق کا وقت کم کر رہے ہیں جبکہ حتمی فیصلہ ہمیشہ ڈاکٹروں کے ہاتھ میں رہتا ہے۔"]}}, {"id": "ai-multimodal-systems", "date": "2026 Focus", "tag": {"en": "Multimodal", "hi": "मल्टीमॉडल", "ur": "ملٹی موڈل"}, "title": {"en": "Multimodal AI: Unifying Text, Vision, Audio & Live Video", "hi": "मल्टीमॉडल एआई: टेक्स्ट, चित्र, ऑडियो और वीडियो की एकीकृत समझ", "ur": "ملٹی موڈل اے آئی: متن، تصویر، آواز اور ویڈیو کا حسین امتزاج"}, "summary": {"en": "Native multimodal models process speech, diagrams, and camera feeds together for real-time tutoring and accessibility.", "hi": "नेटिव मल्टीमॉडल मॉडल आवाज़, चित्र और वीडियो को एक साथ समझकर शिक्षा और सुलभता में क्रांति ला रहे हैं।", "ur": "ملٹی موڈل ماڈلز آواز، تصاویر اور ویڈیو کو بیک وقت سمجھ کر تعلیم اور رسائی کو آسان بنا رہے ہیں۔"}, "body": {"en": ["Earlier AI pipelines stitched separate speech-to-text, vision, and language models together, losing nuance at every handoff. Native multimodal architectures encode audio, images, and text into shared latent spaces.", "This enables low-latency voice tutoring, live visual assistance for people with low vision, and instant interpretation of engineering blueprints or handwritten math."], "hi": ["नेटिव मल्टीमॉडल एआई आवाज़, छवि और टेक्स्ट को एक ही सिस्टम में संसाधित करता है।", "इससे रियल-टाइम वॉइस ट्यूटरिंग, दृष्टिबाधित लोगों के लिए लाइव सहायता और जटिल डायग्राम की त्वरित व्याख्या संभव हुई है।"], "ur": ["جدید ملٹی موڈل اے آئی آواز، تصویر اور تحریر کو ایک ہی نظام میں سمجھتا ہے، جس سے لائیو تعلیم اور بصارت سے محروم افراد کے لیے بے پناہ آسانیاں پیدا ہوئی ہیں۔"]}}, {"id": "ai-robotics-embodied", "date": "2026 Focus", "tag": {"en": "Robotics", "hi": "रोबोटिक्स", "ur": "روبوٹکس"}, "title": {"en": "Embodied AI: General-Purpose Robots Enter Warehouses & Labs", "hi": "एम्बॉडीड एआई: गोदामों और प्रयोगशालाओं में स्मार्ट रोबोट्स की दस्तक", "ur": "ایمباڈیڈ اے آئی: گوداموں اور لیبارٹریوں میں ذہین روبوٹس"}, "summary": {"en": "Vision-language-action models allow robots to adapt to unfamiliar objects instead of repeating rigid factory scripts.", "hi": "विज़न-लैंग्वेज-एक्शन मॉडल रोबोट्स को नई वस्तुओं और बदलते वातावरण के अनुसार काम करना सिखा रहे हैं।", "ur": "جدید وژن اور ایکشن ماڈلز روبوٹس کو بدلتے ماحول میں نئے کام سیکھنے کے قابل بنا رہے ہیں۔"}, "body": {"en": ["For decades, industrial robots excelled only inside safety cages executing fixed coordinates. Vision-language-action (VLA) models now translate natural instructions into dexterous manipulation.", "Logistics centers, agricultural greenhouses, and hazardous inspection sites are piloting mobile manipulators that learn new tasks from brief demonstrations."], "hi": ["अब विज़न-लैंग्वेज-एक्शन मॉडल की मदद से रोबोट केवल निश्चित मूवमेंट तक सीमित नहीं हैं, बल्कि वे निर्देश समझकर नई वस्तुएँ संभाल सकते हैं।"], "ur": ["اب روبوٹس محض مقررہ حرکتوں تک محدود نہیں رہے بلکہ وہ ہدایات سمجھ کر نئے ماحول میں مختلف اشیاء کو سنبھال سکتے ہیں۔"]}}, {"id": "ai-education-tutoring", "date": "Society", "tag": {"en": "Education", "hi": "शिक्षा", "ur": "تعلیم"}, "title": {"en": "Personalized AI Tutors & Multilingual Classrooms", "hi": "पर्सनलाइज़्ड एआई ट्यूटर और बहुभाषी कक्षाएँ", "ur": "ذاتی اے آئی ٹیوٹرز اور کثیر لسانی تعلیم"}, "summary": {"en": "Adaptive tutoring systems help students master math, science, and coding at their own pace in native languages.", "hi": "अनुकूली एआई ट्यूटर छात्रों को अपनी मातृभाषा में गणित, विज्ञान और कोडिंग सीखने में मदद कर रहे हैं।", "ur": "ذہین تعلیمی نظام طلبہ کو اپنی مادری زبان میں ریاضی، سائنس اور کوڈنگ سیکھنے میں مدد دے رہے ہیں۔"}, "body": {"en": ["Well-designed AI tutors use Socratic questioning rather than handing out direct answers—guiding learners step by step through algebra, physics, or language practice.", "In multilingual countries like India, high-quality Hindi, Urdu, Tamil, and Bengali AI support bridges long-standing textbook and coaching gaps."], "hi": ["उत्तम एआई ट्यूटर सीधे उत्तर देने के बजाय प्रश्नोत्तर विधि से छात्रों की समझ मजबूत करते हैं। भारत जैसे बहुभाषी देश में हिंदी, उर्दू और क्षेत्रीय भाषाओं में गुणवत्तापूर्ण शिक्षा तक पहुँच बढ़ रही है।"], "ur": ["معیاری اے آئی ٹیوٹرز طلبہ کو مرحلہ وار سمجھاتے ہیں اور اردو، ہندی و دیگر مقامی زبانوں میں معیاری تعلیم تک رسائی آسان بنا رہے ہیں۔"]}}, {"id": "ai-open-weights-ecosystem", "date": "Industry", "tag": {"en": "Open Source", "hi": "ओपन सोर्स", "ur": "اوپن سورس"}, "title": {"en": "Open-Weight AI Models & Local On-Device Intelligence", "hi": "ओपन-वेट एआई मॉडल और लोकल ऑन-डिवाइस इंटेलिजेंस", "ur": "اوپن ویٹ اے آئی ماڈلز اور مقامی ڈیوائس پر انٹیلیجنس"}, "summary": {"en": "Quantized open-weight models let developers and small businesses run capable AI privately on laptops and workstations.", "hi": "क्वांटाइज़्ड ओपन-वेट मॉडल डेवलपर्स और छोटे व्यवसायों को अपने कंप्यूटर पर निजी एआई चलाने की सुविधा देते हैं।", "ur": "اوپن ویٹ ماڈلز صارفین اور کاروباروں کو اپنے کمپیوٹر پر نجی طور پر اے آئی چلانے کی آزادی دیتے ہیں۔"}, "body": {"en": ["Advances in quantization and distillation have shrunk capable language models to fit inside consumer GPUs and modern laptops.", "Running models locally lowers recurring cloud bills, preserves strict data privacy, and empowers researchers globally to audit and customize AI systems."], "hi": ["क्वांटाइज़ेशन और डिस्टिलेशन तकनीकों से अब शक्तिशाली एआई मॉडल साधारण लैपटॉप पर भी चल सकते हैं, जिससे डेटा गोपनीयता और लागत दोनों में लाभ होता है।"], "ur": ["جدید تکنیکوں کے باعث اب طاقتور اے آئی ماڈلز عام لیپ ٹاپ پر بھی چل سکتے ہیں جس سے ڈیٹا پرائیویسی اور لاگت میں بڑی بچت ہوتی ہے۔"]}}, {"id": "ai-energy-datacenters", "date": "Infrastructure", "tag": {"en": "Energy", "hi": "ऊर्जा और ढाँचा", "ur": "توانائی"}, "title": {"en": "AI Data Centers & The Clean Energy Challenge", "hi": "एआई डेटा सेंटर और स्वच्छ ऊर्जा की चुनौती", "ur": "اے آئی ڈیٹا سینٹرز اور صاف توانائی کا چیلنج"}, "summary": {"en": "Surging compute demand is driving innovation in liquid cooling, custom silicon, and renewable power grids.", "hi": "बढ़ती कंप्यूटिंग मांग ने लिक्विड कूलिंग, कस्टम चिप्स और नवीकरणीय ऊर्जा ग्रिड में नवाचार को तेज किया है।", "ur": "بڑھتی کمپیوٹنگ طلب نے لیکوڈ کولنگ اور قابلِ تجدید توانائی کے منصوبوں کو تیز کر دیا ہے۔"}, "body": {"en": ["Training and serving frontier AI models requires megawatts of reliable electricity and precision thermal management.", "Tech operators are investing heavily in custom inference chips, direct-to-chip liquid cooling, solar-plus-storage plants, and grid-scale efficiency to keep AI growth sustainable."], "hi": ["फ्रंटियर एआई मॉडल चलाने के लिए भारी बिजली और कूलिंग की आवश्यकता होती है, जिसके समाधान हेतु लिक्विड कूलिंग और सौर-ऊर्जा परियोजनाओं में बड़ा निवेश हो रहा है।"], "ur": ["جدید اے آئی ڈیٹا سینٹرز کے لیے توانائی کی بڑھتی طلب کو پورا کرنے کے لیے لیکوڈ کولنگ اور شمسی توانائی میں بڑے پیمانے پر سرمایہ کاری ہو رہی ہے۔"]}}, {"id": "ai-deepfakes-provenance", "date": "Trust & Safety", "tag": {"en": "Digital Trust", "hi": "डिजिटल विश्वास", "ur": "ڈیجیٹل اعتماد"}, "title": {"en": "Fighting Deepfakes: Cryptographic Watermarks & Content Provenance", "hi": "डीपफेक से मुकाबला: क्रिप्टोग्राफिक वॉटरमार्क और कंटेंट प्रमाणिकता", "ur": "ڈیپ فیکس کا مقابلہ: کرپٹو گرافک واٹر مارکس اور تصدیق"}, "summary": {"en": "Why C2PA credentials, invisible watermarks, and media literacy are essential in an era of synthetic video and voice.", "hi": "सिंथेटिक वीडियो और आवाज़ के युग में डिजिटल वॉटरमार्क और मीडिया साक्षरता क्यों अनिवार्य हैं।", "ur": "مصنوعی ویڈیو اور آواز کے دور میں ڈیجیٹل واٹر مارکس اور میڈیا آگاہی کیوں ضروری ہے۔"}, "body": {"en": ["Realistic voice cloning and synthetic video have made visual verification harder than ever. Cryptographic provenance standards like C2PA attach tamper-evident origin metadata at capture or generation time.", "Combined with invisible neural watermarking and public digital-literacy habits, provenance standards help journalists and citizens verify authentic footage."], "hi": ["वॉइस क्लोनिंग और सिंथेटिक वीडियो के दौर में C2PA जैसे क्रिप्टोग्राफिक मानक और अदृश्य वॉटरमार्क असली सामग्री की पहचान में महत्वपूर्ण भूमिका निभा रहे हैं।"], "ur": ["آواز اور ویڈیو کی نقل کے اس دور میں کرپٹو گرافک تصدیقی معیارات اور خفیہ واٹر مارکس اصل مواد کی پہچان میں مددگار ثابت ہو رہے ہیں۔"]}}, {"id": "ai-scientific-discovery", "date": "Science", "tag": {"en": "Research", "hi": "वैज्ञानिक शोध", "ur": "سائنسی تحقیق"}, "title": {"en": "AI Co-Scientists: Accelerating Materials, Climate & Fusion Research", "hi": "एआई सह-वैज्ञानिक: नई सामग्री, जलवायु और फ्यूजन शोध को गति", "ur": "اے آئی سائنسدان: نئے مواد اور موسمیاتی تحقیق میں تیزی"}, "summary": {"en": "From discovering stable battery materials to forecasting extreme weather days earlier, AI is becoming science's newest instrument.", "hi": "नई बैटरी सामग्री की खोज से लेकर सटीक मौसम पूर्वानुमान तक, एआई विज्ञान का नया उपकरण बन रहा है।", "ur": "نئی بیٹری میٹریلز کی دریافت سے لے کر درست موسمیاتی پیش گوئی تک اے آئی سائنس کا نیا اوزار بن چکا ہے۔"}, "body": {"en": ["Graph neural networks and physics-informed models now simulate fluid dynamics, weather cyclones, and crystal structures orders of magnitude faster than classical supercomputer codes.", "Rather than replacing scientists, these tools narrow millions of candidate experiments down to the most promising dozen for real-world lab testing."], "hi": ["भौतिकी-आधारित एआई मॉडल चक्रवात पूर्वानुमान और नई बैटरी सामग्री की पहचान को पारंपरिक तरीकों की तुलना में कई गुना तेज बना रहे हैं।"], "ur": ["سائنسی اے آئی ماڈلز موسمیاتی پیش گوئی اور نئے مواد کی جانچ کو روایتی طریقوں سے کئی گنا تیز بنا رہے ہیں۔"]}}, {"id": "ai-quantum-synergy", "date": "Frontier", "tag": {"en": "Quantum + AI", "hi": "क्वांटम + एआई", "ur": "کوانٹم + اے آئی"}, "title": {"en": "Where Quantum Computing Meets Machine Learning", "hi": "जहाँ क्वांटम कंप्यूटिंग और मशीन लर्निंग मिलते हैं", "ur": "کوانٹم کمپیوٹنگ اور مشین لرننگ کا سنگم"}, "summary": {"en": "How neural decoders already improve quantum error correction, and what hybrid quantum-AI workflows could solve next.", "hi": "कैसे न्यूरल डिकोडर क्वांटम त्रुटि सुधार में मदद कर रहे हैं और भविष्य के हाइब्रिड सिस्टम क्या हल कर सकते हैं।", "ur": "نیورل ڈیکوڈرز کوانٹم غلطیوں کو کیسے کم کر رہے ہیں اور مستقبل میں اس کے کیا اثرات ہوں گے۔"}, "body": {"en": ["One of the earliest real-world synergies between AI and quantum hardware is using fast machine-learning decoders to identify and correct qubit noise in real time.", "Looking ahead, hybrid quantum-classical pipelines aim to model complex chemical catalysts and optimization problems intractable for classical bits alone."], "hi": ["एआई पहले से ही क्वांटम कंप्यूटरों में क्यूबिट त्रुटियों को सुधारने में मदद कर रहा है, और भविष्य में यह जटिल रासायनिक सिमुलेशन को संभव बनाएगा।"], "ur": ["اے آئی پہلے ہی کوانٹم کمپیوٹرز میں غلطیوں کی اصلاح میں مدد دے رہا ہے اور مستقبل میں پیچیدہ کیمیائی مسائل حل کرنے میں معاون ہوگا۔"]}}, {"id": "ai-creative-workflows", "date": "Culture", "tag": {"en": "Creativity", "hi": "रचनात्मकता", "ur": "تخلیقی فن"}, "title": {"en": "Human-AI Co-Creation in Design, Film & Music", "hi": "डिज़ाइन, फिल्म और संगीत में मानव-एआई सह-निर्माण", "ur": "ڈیزائن، فلم اور موسیقی میں انسان اور اے آئی کا اشتراک"}, "summary": {"en": "How independent creators use generative tools for storyboarding and prototyping while keeping human taste at the helm.", "hi": "स्वतंत्र क्रिएटर्स स्टोरीबोर्डिंग और प्रोटोटाइपिंग के लिए एआई का उपयोग कैसे कर रहे हैं।", "ur": "آزاد فنکار اسٹوری بورڈنگ اور ڈیزائن کے لیے اے آئی کو انسانی تخلیقی ذوق کے ساتھ کیسے استعمال کر رہے ہیں۔"}, "body": {"en": ["Independent filmmakers, game studios, and architects increasingly use generative AI to explore lighting moods, concept sketches, and soundscapes in hours instead of weeks.", "The most resonant works still rely on human narrative intent, cultural authenticity, and editorial restraint."], "hi": ["स्वतंत्र फिल्मकार और डिज़ाइनर कॉन्सेप्ट स्केच और प्रोटोटाइप बनाने में एआई का उपयोग कर रहे हैं, जबकि मूल भावना और कहानी हमेशा मानवीय दृष्टिकोण से आती है।"], "ur": ["آزاد فلم ساز اور ڈیزائنر ابتدائی خاکوں کے لیے اے آئی استعمال کر رہے ہیں، جبکہ اصل کہانی اور جذبات ہمیشہ انسانی تخلیقیت سے آتے ہیں۔"]}}, {"id": "ai-workforce-skills", "date": "Career", "tag": {"en": "Future of Work", "hi": "करियर और कौशल", "ur": "مستقبل کے ہنر"}, "title": {"en": "Thriving in the AI Era: High-Leverage Human Skills", "hi": "एआई युग में सफलता: वे मानवीय कौशल जिनकी मांग सबसे अधिक है", "ur": "اے آئی کے دور میں کامیابی: سب سے قیمتی انسانی مہارتیں"}, "summary": {"en": "Why problem framing, domain judgment, verification, and empathetic leadership matter more than ever.", "hi": "समस्या की सही पहचान, सत्यापन कौशल और सहानुभूतिपूर्ण नेतृत्व पहले से अधिक महत्वपूर्ण क्यों हैं।", "ur": "مسئلے کی درست شناخت، تصدیقی صلاحیت اور انسانی قیادت پہلے سے زیادہ اہم کیوں ہو گئی ہے۔"}, "body": {"en": ["As routine drafting and boilerplate coding become automated, career value shifts upward toward defining the right problem, auditing AI outputs critically, and collaborating across teams.", "Continuous learners who pair domain mastery with practical AI fluency gain an enduring multiplier across every profession."], "hi": ["जब सामान्य ड्राफ्टिंग स्वचालित हो रही है, तो सही समस्या को परिभाषित करने, एआई आउटपुट की सटीक जाँच करने और मानवीय नेतृत्व का महत्व पहले से कहीं अधिक बढ़ गया है।"], "ur": ["جوں جوں روزمرہ کام خودکار ہو رہے ہیں، درست تجزیہ، اے آئی نتائج کی جانچ اور انسانی قیادت کی قدر پہلے سے کہیں زیادہ بڑھ گئی ہے۔"]}}], "psychology": [{"id": "psych-emotional-intelligence", "date": "Self-Mastery", "tag": {"en": "EQ", "hi": "भावनात्मक बुद्धिमत्ता", "ur": "جذباتی ذہانت"}, "title": {"en": "Emotional Intelligence: Mastering Cognitive Reappraisal Under Stress", "hi": "भावनात्मक बुद्धिमत्ता: तनाव में भावनाओं को संतुलित रखने की कला", "ur": "جذباتی ذہانت: دباؤ کے دوران جذبات پر قابو پانے کا فن"}, "summary": {"en": "How labeling emotions and reframing setbacks calm the amygdala and improve relationships.", "hi": "भावनाओं को सही नाम देना और दृष्टिकोण बदलना कैसे तनाव को शांत करता है।", "ur": "جذبات کی درست شناخت اور مثبت زاویۂ نظر کیسے ذہنی دباؤ کو کم کرتا ہے۔"}, "body": {"en": ["Emotional intelligence is not suppressing feelings—it is noticing them early and choosing a constructive response. Neuroscience shows that simply naming an emotion ('affect labeling') reduces amygdala reactivity.", "Cognitive reappraisal—asking what can be learned or controlled in a tough moment—builds lasting resilience in leadership and personal life."], "hi": ["भावनात्मक बुद्धिमत्ता का अर्थ भावनाओं को दबाना नहीं, बल्कि उन्हें समय पर पहचान कर रचनात्मक प्रतिक्रिया देना है।"], "ur": ["جذباتی ذہانت کا مطلب جذبات کو دبانا نہیں بلکہ انہیں سمجھ کر مثبت اور متوازن ردِعمل دینا ہے۔"]}}, {"id": "psych-sleep-memory", "date": "Neuroscience", "tag": {"en": "Sleep Science", "hi": "नींद और स्मृति", "ur": "نیند اور یادداشت"}, "title": {"en": "Sleep & Memory Consolidation: Why Rest Makes You Smarter", "hi": "नींद और स्मृति: गहरी नींद आपके दिमाग को तेज कैसे बनाती है", "ur": "نیند اور یادداشت: پرسکون نیند دماغ کو کیسے مضبوط بناتی ہے"}, "summary": {"en": "Inside slow-wave and REM sleep, where the brain replays learning, clears metabolic waste, and sparks creative links.", "hi": "गहरी और REM नींद में मस्तिष्क नई सीख को स्थायी बनाता है और रचनात्मक जुड़ाव पैदा करता है।", "ur": "گہری نیند کے دوران دماغ دن بھر سیکھی ہوئی باتوں کو محفوظ کرتا ہے اور تازہ دم ہوتا ہے۔"}, "body": {"en": ["Sleep is not passive downtime; it is an active biological maintenance cycle. During deep slow-wave sleep, the hippocampus transfers fragile short-term memories into durable cortical storage.", "REM sleep then weaves new facts into existing knowledge networks—explaining why a good night's sleep often solves problems that felt stuck the night before."], "hi": ["नींद निष्क्रिय अवस्था नहीं है—गहरी नींद में हिप्पोकैम्पस नई यादों को दीर्घकालिक स्मृति में सुरक्षित करता है और REM नींद रचनात्मक समाधान खोजने में मदद करती है।"], "ur": ["نیند محض آرام نہیں بلکہ ایک فعال حیاتیاتی عمل ہے جس میں دماغ نئی معلومات کو طویل مدتی یادداشت میں منتقل کرتا ہے۔"]}}, {"id": "psych-habit-loops", "date": "Behavior", "tag": {"en": "Habits", "hi": "आदतों का विज्ञान", "ur": "عادات کی سائنس"}, "title": {"en": "The Architecture of Habits: Cue, Routine, Reward", "hi": "आदतों की संरचना: संकेत, दिनचर्या और पुरस्कार का चक्र", "ur": "عادات کا ڈھانچہ: اشارہ، معمول اور انعام"}, "summary": {"en": "Why environment design beats raw willpower when building healthy routines or breaking bad ones.", "hi": "अच्छी आदतें बनाने में केवल इच्छाशक्ति के बजाय पर्यावरण डिज़ाइन अधिक प्रभावी क्यों होता है।", "ur": "اچھی عادات اپنانے میں محض قوتِ ارادی کے بجائے ماحول کی ترتیب زیادہ مؤثر کیوں ہوتی ہے۔"}, "body": {"en": ["Nearly forty percent of daily actions run on automatic habit loops encoded in the basal ganglia. Relying purely on willpower fails when you are tired.", "Instead, make good habits obvious and frictionless—place a book on your pillow or running shoes by the door—and add friction to unwanted distractions."], "hi": ["हमारे दैनिक कार्यों का बड़ा हिस्सा स्वचालित आदतों पर चलता है। अच्छी आदतों को आसान और स्पष्ट बनाना तथा बुरी आदतों में अवरोध डालना सबसे कारगर रणनीति है।"], "ur": ["ہمارے روزمرہ کاموں کا بڑا حصہ خودکار عادات پر مبنی ہوتا ہے؛ اچھی عادات کو آسان بنانا کامیابی کی کنجی ہے۔"]}}, {"id": "psych-growth-mindset", "date": "Learning", "tag": {"en": "Mindset", "hi": "मानसिकता", "ur": "ذہنی رویہ"}, "title": {"en": "Growth Mindset: Turning Feedback & Failure Into Fuel", "hi": "ग्रोथ माइंडसेट: असफलता और फीडबैक को प्रगति की ऊर्जा बनाना", "ur": "گروتھ مائنڈ سیٹ: ناکامی اور تنقید کو ترقی کا زینہ بنانا"}, "summary": {"en": "Carol Dweck's research on why praising effort and strategy outperforms praising innate talent.", "hi": "प्रयास और रणनीति की सराहना जन्मजात प्रतिभा की प्रशंसा से अधिक प्रभावी क्यों होती है।", "ur": "محنت اور حکمتِ عملی کی تعریف محض فطری ذہانت کی تعریف سے زیادہ مؤثر کیوں ہے۔"}, "body": {"en": ["People with a fixed mindset treat mistakes as proof of personal limitation, often avoiding hard challenges. A growth mindset views ability as a muscle developed through strategy, coaching, and persistence.", "Adding the single word 'yet'—'I haven't mastered this yet'—shifts the brain from defensiveness to curiosity."], "hi": ["ग्रोथ माइंडसेट वाले व्यक्ति गलतियों को अपनी सीमा नहीं बल्कि सीखने के अवसर के रूप में देखते हैं और लगातार अभ्यास से कौशल निखारते हैं।"], "ur": ["گروتھ مائنڈ سیٹ رکھنے والے افراد غلطیوں کو اپنی کمی نہیں بلکہ سیکھنے کا موقع سمجھتے ہیں اور مسلسل کوشش سے مہارت حاصل کرتے ہیں۔"]}}, {"id": "psych-decision-fatigue", "date": "Cognition", "tag": {"en": "Clarity", "hi": "मानसिक स्पष्टता", "ur": "ذہنی وضاحت"}, "title": {"en": "Decision Fatigue: Protecting Your Best Mental Hours", "hi": "डिसीजन फटीग: अपने सर्वोत्तम मानसिक समय की रक्षा कैसे करें", "ur": "فیصلہ سازی کی تھکاوٹ: اپنی بہترین ذہنی توانائی بچائیں"}, "summary": {"en": "Why hundreds of tiny choices drain judgment by evening—and how simple defaults restore clarity.", "hi": "दिन भर के छोटे-छोटे निर्णय शाम तक हमारी निर्णय क्षमता को कैसे थका देते हैं।", "ur": "دن بھر کے سیکڑوں چھوٹے فیصلے شام تک ہماری سوچنے کی صلاحیت کو کیسے کم کر دیتے ہیں۔"}, "body": {"en": ["Every choice—from what to eat to which email to answer first—consumes finite executive energy. By late afternoon, decision fatigue nudges people toward impulsive defaults or procrastination.", "Automate trivial routines and schedule your most important analytical decisions early in the day when prefrontal bandwidth is freshest."], "hi": ["छोटे निर्णयों की अधिकता मानसिक ऊर्जा कम कर देती है। सामान्य दिनचर्या को सरल बनाएँ और महत्वपूर्ण निर्णय सुबह के ताज़ा समय में लें।"], "ur": ["غیر ضروری چھوٹے فیصلوں کو سادہ بنائیں اور اپنے اہم ترین فیصلے صبح کے تازہ ذہن کے ساتھ کریں۔"]}}, {"id": "psych-social-conformity", "date": "Social Psych", "tag": {"en": "Group Dynamics", "hi": "समूह व्यवहार", "ur": "سماجی نفسیات"}, "title": {"en": "Social Conformity & Independent Thinking in Groups", "hi": "सामाजिक अनुरूपता और समूह में स्वतंत्र चिंतन का साहस", "ur": "سماجی مطابقت اور گروہ میں آزاد سوچ کی اہمیت"}, "summary": {"en": "Lessons from Solomon Asch's classic experiments on why groups silence dissent—and how teams prevent groupthink.", "hi": "सोलोमन ऐश के प्रयोगों से सीखें कि समूह में असहमति क्यों दब जाती है और स्वतंत्र सोच कैसे बचाएँ।", "ur": "گروہ کے دباؤ میں آزاد رائے کیوں دب جاتی ہے اور ٹیمیں بہتر فیصلے کیسے کر سکتی ہیں۔"}, "body": {"en": ["In Solomon Asch's famous line-length experiments, many participants agreed with an obviously wrong group answer simply to avoid standing out.", "High-performing teams counter groupthink by collecting anonymous opinions before open debate and assigning a rotating 'devil's advocate' to test assumptions."], "hi": ["सोलोमन ऐश के प्रयोग ने दिखाया कि सामाजिक दबाव में लोग स्पष्ट गलती से भी सहमत हो जाते हैं। खुली चर्चा से पहले स्वतंत्र विचार लिखना इससे बचने का श्रेष्ठ उपाय है।"], "ur": ["سماجی دباؤ اکثر لوگوں کو واضح غلطی پر بھی خاموش کر دیتا ہے۔ بحث سے پہلے انفرادی آراء تحریر کرنا اس کا بہترین حل ہے۔"]}}, {"id": "psych-procrastination", "date": "Productivity", "tag": {"en": "Motivation", "hi": "प्रेरणा", "ur": "تحریک"}, "title": {"en": "The Real Cause of Procrastination: Emotion, Not Laziness", "hi": "टालमटोल का असली कारण: आलस्य नहीं, बल्कि भावनात्मक प्रबंधन", "ur": "ٹال مٹول کی اصل وجہ: سستی نہیں بلکہ جذباتی دباؤ"}, "summary": {"en": "Psychologists reveal procrastination is a short-term mood-repair trap—and how the 5-minute start breaks it.", "hi": "टालमटोल आलस्य नहीं बल्कि असहज भावनाओं से बचने की प्रवृत्ति है—5-मिनट का नियम इसे कैसे तोड़ता है।", "ur": "ٹال مٹول دراصل مشکل کام سے جڑے ذہنی دباؤ سے فرار ہے، اور 5 منٹ کا اصول اسے کیسے توڑتا ہے۔"}, "body": {"en": ["Research shows procrastination is rarely about poor time management; it is about avoiding uncomfortable feelings like ambiguity, boredom, or fear of imperfection.", "Shrinking the first step to a tiny five-minute action—opening the document and writing three rough bullet points—disarms the emotional barrier immediately."], "hi": ["शोध बताते हैं कि टालमटोल समय प्रबंधन से अधिक अनिश्चितता और पूर्णता के डर से जुड़ा है। किसी काम को केवल 5 मिनट शुरू करने का लक्ष्य इस बाधा को तुरंत तोड़ देता है।"], "ur": ["تحقیق کے مطابق ٹال مٹول سستی نہیں بلکہ ناکامی کے خوف سے جڑی ہے۔ کام کو محض پانچ منٹ شروع کرنے کا ہدف یہ رکاوٹ فوراً توڑ دیتا ہے۔"]}}, {"id": "psych-empathy-connection", "date": "Relationships", "tag": {"en": "Empathy", "hi": "सहानुभूति", "ur": "ہمدردی"}, "title": {"en": "Active Listening & The Science of Human Empathy", "hi": "सक्रिय श्रवण और मानवीय सहानुभूति का मनोविज्ञान", "ur": "بھرپور توجہ سے سننا اور انسانی ہمدردی کی سائنس"}, "summary": {"en": "Why feeling genuinely heard lowers physiological stress and builds deeper trust than quick advice.", "hi": "तुरंत सलाह देने के बजाय ध्यानपूर्वक सुनना विश्वास और संबंधों को अधिक गहरा क्यों बनाता है।", "ur": "فوری مشورے کے بجائے غور سے سننا اعتماد اور تعلقات کو کیوں مضبوط کرتا ہے۔"}, "body": {"en": ["When someone shares a problem, most listeners immediately jump into problem-solving mode. Yet psychological studies show that reflective listening—paraphrasing what you heard and validating feelings—creates far stronger trust.", "Once a person feels understood, their nervous system relaxes and collaborative solutions emerge naturally."], "hi": ["किसी की समस्या सुनते समय तुरंत सलाह देने के बजाय पहले उनकी बात को पूरी सहानुभूति से समझना गहरा विश्वास और बेहतर संवाद बनाता है।"], "ur": ["کسی کی بات غور سے سننا اور ان کے جذبات کو سمجھنا فوری نصیحت کرنے سے کہیں زیادہ اعتماد پیدا کرتا ہے۔"]}}, {"id": "psych-creativity-incubation", "date": "Cognition", "tag": {"en": "Creativity", "hi": "रचनात्मकता", "ur": "تخلیقی سوچ"}, "title": {"en": "Why Your Best Ideas Arrive in the Shower: The Default Mode Network", "hi": "सर्वश्रेष्ठ विचार चलते या नहाते समय क्यों आते हैं? डिफ़ॉल्ट मोड नेटवर्क", "ur": "بہترین خیالات چہل قدمی یا آرام کے وقت کیوں آتے ہیں؟"}, "summary": {"en": "How alternating intense focus with quiet mind-wandering unlocks sudden 'Aha!' breakthroughs.", "hi": "गहरी एकाग्रता के बाद शांत मन से टहलना कैसे अचानक रचनात्मक समाधान देता है।", "ur": "گہری توجہ کے بعد پرسکون وقفہ اچانک تخلیقی حل کیسے پیدا کرتا ہے۔"}, "body": {"en": ["When you step away from a hard problem to take a walk, your brain activates the Default Mode Network—quietly recombining distant memories and concepts in the background.", "Creative breakthroughs rarely happen under frantic screen scrolling; they flourish when deep preparation is paired with deliberate, screen-free incubation."], "hi": ["कठिन समस्या से थोड़ा विराम लेकर टहलने पर मस्तिष्क का डिफ़ॉल्ट मोड नेटवर्क सक्रिय होकर विचारों को नए तरीके से जोड़ता है और अचानक समाधान सूझता है।"], "ur": ["مشکل کام سے مختصر وقفہ لے کر چہل قدمی کرنے پر دماغ کا ڈیفالٹ موڈ نیٹ ورک نئے اور تخلیقی حل تلاش کرتا ہے۔"]}}, {"id": "psych-resilience-stoicism", "date": "Wellbeing", "tag": {"en": "Resilience", "hi": "मानसिक दृढ़ता", "ur": "ذہنی استقامت"}, "title": {"en": "Psychological Resilience & Modern Cognitive Behavioral Therapy", "hi": "मानसिक दृढ़ता और आधुनिक संज्ञानात्मक व्यवहार थेरेपी (CBT)", "ur": "ذہنی استقامت اور جدید سی بی ٹی (CBT) کے اصول"}, "summary": {"en": "How ancient Stoic wisdom inspired evidence-based CBT techniques for challenging catastrophic thoughts.", "hi": "प्राचीन दर्शन और आधुनिक CBT तकनीकें नकारात्मक विचारों को संतुलित करने में कैसे मदद करती हैं।", "ur": "قدیم حکمت اور جدید نفسیاتی طریقے منفی سوچ کو متوازن کرنے میں کیسے مدد کرتے ہیں۔"}, "body": {"en": ["Cognitive Behavioral Therapy (CBT)—one of psychology's most extensively validated frameworks—echoes the Stoic insight that our interpretation of events heavily shapes our distress.", "By spotting distortions like 'all-or-nothing thinking' or catastrophizing and testing them against real evidence, people regain agency and calm."], "hi": ["CBT हमें सिखाता है कि घटनाओं से अधिक उनके प्रति हमारी व्याख्या तनाव पैदा करती है; अतिशयोक्तिपूर्ण विचारों की तथ्यों से जाँच करने पर मन शांत होता है।"], "ur": ["سی بی ٹی سکھاتا ہے کہ منفی اور انتہا پسند خیالات کو حقائق کی کسوٹی پر پرکھنے سے ذہنی سکون اور توازن واپس آتا ہے۔"]}}, {"id": "psych-memory-palace", "date": "Learning", "tag": {"en": "Memory", "hi": "स्मरण शक्ति", "ur": "حافظہ"}, "title": {"en": "Spaced Repetition & The Method of Loci: Upgrading Memory", "hi": "स्पेस्ड रिपीटिशन और मेमोरी पैलेस: याददाश्त बढ़ाने के वैज्ञानिक तरीके", "ur": "اسپیسڈ ریپیٹیشن اور میموری پیلس: حافظہ تیز کرنے کے سائنسی طریقے"}, "summary": {"en": "Why active recall beats passive rereading by a wide margin—and how spatial imagery anchors facts.", "hi": "बार-बार पढ़ने के बजाय सक्रिय स्मरण (Active Recall) और विज़ुअल इमेजरी याददाश्त को क्यों कई गुना बढ़ाते हैं।", "ur": "محض دوبارہ پڑھنے کے بجائے ایکٹو ریکال اور تصویری یادداشت سیکھنے کی رفتار کیسے بڑھاتی ہے۔"}, "body": {"en": ["Highlighting textbooks feels productive but produces weak retention. Cognitive science proves that testing yourself at expanding intervals (spaced repetition) strengthens retrieval pathways dramatically.", "Pairing tough lists with vivid rooms in a familiar place—the ancient Method of Loci—harnesses the brain's extraordinary spatial memory."], "hi": ["नोट्स को केवल हाइलाइट करने के बजाय नियमित अंतराल पर स्वयं से प्रश्न पूछना (Active Recall) और तथ्यों को परिचित स्थानों से जोड़ना याददाश्त को कई गुना मजबूत करता है।"], "ur": ["خود کو آزمانا (ایکٹو ریکال) اور وقفے وقفے سے دہرائی کرنا معلومات کو طویل عرصے تک یاد رکھنے کا سب سے مؤثر سائنسی طریقہ ہے۔"]}}, {"id": "psych-positive-gratitude", "date": "Wellbeing", "tag": {"en": "Positive Psych", "hi": "सकारात्मक मनोविज्ञान", "ur": "مثبت نفسیات"}, "title": {"en": "The Neuroscience of Gratitude & Meaningful Purpose", "hi": "कृतज्ञता और जीवन के उद्देश्य का न्यूरोसाइंस", "ur": "شکر گزاری اور بامقصد زندگی کی نفسیات"}, "summary": {"en": "How specific gratitude practices counteract the brain's evolutionary negativity bias.", "hi": "कृतज्ञता का नियमित अभ्यास मस्तिष्क के स्वाभाविक नकारात्मक पूर्वाग्रह को कैसे संतुलित करता है।", "ur": "شکر گزاری کی عادت دماغ کے قدرتی منفی رجحان کو متوازن کر کے خوشی کیسے بڑھاتی ہے۔"}, "body": {"en": ["Human brains evolved with a negativity bias—scanning for threats more vigilantly than rewards. While useful for survival, it can erode everyday contentment.", "Writing down three specific moments of gratitude or appreciation several times a week measurably improves mood, sleep quality, and social warmth."], "hi": ["मानव मस्तिष्क स्वाभाविक रूप से खतरों पर अधिक ध्यान देता है। सप्ताह में कुछ बार कृतज्ञता के तीन विशिष्ट क्षण लिखने से मानसिक शांति और नींद की गुणवत्ता में सुधार होता है।"], "ur": ["ہفتے میں چند بار شکر گزاری کے تین خاص لمحات تحریر کرنے سے ذہنی سکون، نیند اور سماجی خوشگواری میں نمایاں اضافہ ہوتا ہے۔"]}}], "cricket": [{"id": "cricket-test-history", "date": "Heritage", "tag": {"en": "Test Cricket", "hi": "टेस्ट क्रिकेट", "ur": "ٹیسٹ کرکٹ"}, "title": {"en": "The Enduring Majesty of Test Cricket: Five Days of Pure Strategy", "hi": "टेस्ट क्रिकेट की महानता: पाँच दिनों की धैर्य और रणनीति की परीक्षा", "ur": "ٹیسٹ کرکٹ کی عظمت: پانچ دن کی صبر اور حکمتِ عملی کی آزمائش"}, "summary": {"en": "From the inaugural 1877 Melbourne Test to the World Test Championship, why red-ball cricket remains the ultimate exam.", "hi": "1877 के पहले मेलबर्न टेस्ट से वर्ल्ड टेस्ट चैंपियनशिप तक, लाल गेंद का क्रिकेट आज भी सर्वोच्च परीक्षा क्यों है।", "ur": "1877 کے پہلے میلبورن ٹیسٹ سے ورلڈ ٹیسٹ چیمپئن شپ تک، ٹیسٹ کرکٹ آج بھی اصل امتحان کیوں ہے۔"}, "body": {"en": ["First played between Australia and England at the Melbourne Cricket Ground in March 1877, Test cricket demands every dimension of skill: technique against the moving new ball, endurance across five days, and reading a deteriorating pitch.", "With the World Test Championship adding context to every bilateral series, Test cricket continues to deliver unforgettable fourth-innings thrillers."], "hi": ["मार्च 1877 में मेलबर्न से शुरू हुआ टेस्ट क्रिकेट तकनीक, धैर्य और बदलती पिच पर रणनीति की सर्वोच्च कसौटी है, जिसे वर्ल्ड टेस्ट चैंपियनशिप ने नया रोमांच दिया है।"], "ur": ["مارچ 1877 میں میلبورن سے شروع ہونے والی ٹیسٹ کرکٹ آج بھی تکنیک، صبر اور حکمتِ عملی کا سب سے بڑا امتحان ہے۔"]}}, {"id": "cricket-odi-evolution", "date": "Formats", "tag": {"en": "ODI Cricket", "hi": "वनडे क्रिकेट", "ur": "ون ڈے کرکٹ"}, "title": {"en": "Evolution of One-Day Internationals: From 1971 to Modern 350+ Chases", "hi": "वनडे क्रिकेट का विकास: 1971 से आधुनिक 350+ रनों के रोमांचक लक्ष्यों तक", "ur": "ون ڈے کرکٹ کا ارتقا: 1971 سے 350+ کے جدید ہدف تک"}, "summary": {"en": "How colored kits, day-night floodlights, powerplays, and fearless batting reshaped the 50-over game.", "hi": "रंगीन जर्सी, डे-नाइट मैचों और पावरप्ले ने 50 ओवर के प्रारूप को कैसे बदल दिया।", "ur": "رنگین کٹس، ڈے نائٹ میچز اور پاور پلے نے 50 اوور کی کرکٹ کو کیسے نئی شکل دی۔"}, "body": {"en": ["Born accidentally when rain washed out the 1971 Melbourne Test, 50-over ODI cricket grew into a global spectacle anchored by the quadrennial ICC Cricket World Cup.", "Modern ODIs blend Test-match innings building in the middle overs with T20-style finishing explosions at the death."], "hi": ["1971 में बारिश से प्रभावित टेस्ट के विकल्प के रूप में जन्मे वनडे क्रिकेट ने विश्व कप के माध्यम से करोड़ों नए प्रशंसक जोड़े और आज धैर्य व आक्रामकता का अद्भुत संतुलन है।"], "ur": ["1971 میں اتفاقاً شروع ہونے والی ون ڈے کرکٹ آج ورلڈ کپ کے ذریعے اربوں شائقین کی توجہ کا مرکز ہے۔"]}}, {"id": "cricket-t20-revolution", "date": "Modern Era", "tag": {"en": "T20 & Leagues", "hi": "T20 क्रांति", "ur": "ٹی 20 انقلاب"}, "title": {"en": "The T20 Revolution: How 20-Over Cricket Redefined Global Sport", "hi": "T20 क्रांति: कैसे 20 ओवर के क्रिकेट ने वैश्विक खेल अर्थव्यवस्था बदली", "ur": "ٹی 20 انقلاب: بیس اوور کی کرکٹ نے کھیل کا منظرنامہ کیسے بدلا"}, "summary": {"en": "From the 2007 inaugural T20 World Cup and IPL to global franchise leagues and Olympic inclusion.", "hi": "2007 के पहले T20 विश्व कप और IPL से लेकर वैश्विक फ्रैंचाइज़ी लीग और ओलंपिक वापसी तक की यात्रा।", "ur": "2007 کے پہلے ٹی 20 ورلڈ کپ اور آئی پی ایل سے لے کر عالمی لیگز تک کا سفر۔"}, "body": {"en": ["In three hours of nonstop drama, Twenty20 cricket introduced scoop shots, yorker mastery, data-driven matchups, and electric stadium atmospheres.", "Franchise tournaments such as the IPL, Big Bash League, and regional leagues have transformed player livelihoods and accelerated cricket's reach into new countries."], "hi": ["तीन घंटे के रोमांच ने स्कूप शॉट्स, सटीक यॉर्कर और डेटा-आधारित रणनीति को जन्म दिया, और IPL व बिग बैश जैसी लीग ने क्रिकेट को नई ऊँचाई दी।"], "ur": ["تین گھنٹے کے سنسنی خیز فارمیٹ اور عالمی لیگز نے کرکٹ کی مقبولیت اور کھلاڑیوں کے مواقع میں بے پناہ اضافہ کیا۔"]}}, {"id": "cricket-swing-aerodynamics", "date": "Science", "tag": {"en": "Fast Bowling", "hi": "तेज गेंदबाजी", "ur": "فاسٹ بولنگ"}, "title": {"en": "The Physics of Swing & Reverse Swing Bowling", "hi": "स्विंग और रिवर्स स्विंग गेंदबाजी का विज्ञान", "ur": "سوئنگ اور ریورس سوئنگ بولنگ کی سائنس"}, "summary": {"en": "How seam angle, asymmetric shine, and boundary-layer airflow make a leather cricket ball curve in mid-air.", "hi": "सीम कोण, गेंद की चमक और वायु प्रवाह कैसे क्रिकेट गेंद को हवा में घुमाते हैं।", "ur": "گیند کی چمک، سیم کا زاویہ اور ہوا کا دباؤ کرکٹ کی گیند کو ہوا میں کیسے موڑتے ہیں۔"}, "body": {"en": ["Conventional swing occurs with a shiny new ball when smooth airflow on one side and turbulent flow across the angled seam create a sideways pressure difference.", "Reverse swing—pioneered into an art form by legends like Sarfaraz Nawaz, Imran Khan, Wasim Akram, and Waqar Younis—happens at high pace with an older, rough-on-one-side ball that curves dramatically toward the shiny side."], "hi": ["नई गेंद की चमक और सीम के कोण से पारंपरिक स्विंग होती है, जबकि पुरानी गेंद पर एक तरफ खुरदरापन और उच्च गति रिवर्स स्विंग की घातक कला पैदा करती है।"], "ur": ["نئی گیند کی چمک سے روایتی سوئنگ ہوتی ہے جبکہ پرانی گیند پر تیز رفتار سے ریورس سوئنگ کا فن کرکٹ کے سب سے دلکش ہنروں میں سے ہے۔"]}}, {"id": "cricket-spin-artistry", "date": "Craft", "tag": {"en": "Spin Bowling", "hi": "स्पिन गेंदबाजी", "ur": "اسپن بولنگ"}, "title": {"en": "The Art of Spin: Flight, Drift, Dip & Deception", "hi": "स्पिन की कला: फ्लाइट, ड्रिफ्ट, डिप और चकमा", "ur": "اسپن بولنگ کا فن: فلائٹ، ڈرفٹ اور چال"}, "summary": {"en": "Why great off-spinners and wrist-spinners beat batters in the air long before the ball pitches.", "hi": "महान स्पिनर पिच पर टप्पा खाने से पहले ही हवा में बल्लेबाज को कैसे चकमा देते हैं।", "ur": "عظیم اسپنرز گیند کے پچ ہونے سے پہلے ہی ہوا میں بلے باز کو کیسے الجھاتے ہیں۔"}, "body": {"en": ["Through the Magnus effect, heavy revolutions cause a spun cricket ball to drift sideways in flight and dip sharply before pitching—forcing batters to misjudge length.", "From Muttiah Muralitharan and Shane Warne to Anil Kumble, Rashid Khan, and Ravichandran Ashwin, spin remains cricket's ultimate chess match."], "hi": ["मैग्नस प्रभाव के कारण तेज घूमती गेंद हवा में मुड़ती और अचानक नीचे गिरती है, जिससे स्पिन गेंदबाजी क्रिकेट का सबसे चतुर मानसिक खेल बन जाती है।"], "ur": ["میگنس ایفیکٹ کے باعث گھومتی گیند ہوا میں اپنا رخ بدلتی ہے، اور اسپن بولنگ آج بھی کرکٹ کی سب سے ذہین شطرنج ہے۔"]}}, {"id": "cricket-drs-analytics", "date": "Technology", "tag": {"en": "Tech & Data", "hi": "तकनीक व डेटा", "ur": "ٹیکنالوجی"}, "title": {"en": "DRS, Hawk-Eye & UltraEdge: How Technology Transformed Umpiring", "hi": "DRS, हॉक-आई और अल्ट्राएज: तकनीक ने अंपायरिंग को कैसे सटीक बनाया", "ur": "ڈی آر ایس اور ہاک آئی: ٹیکنالوجی نے امپائرنگ کو کیسے بدلا"}, "summary": {"en": "High-speed cameras, acoustic microphones, and ball-tracking models now settle match-defining moments in seconds.", "hi": "हाई-स्पीड कैमरे, ऑडियो सेंसर और बॉल-ट्रैकिंग ने निर्णायक फैसलों को अधिक निष्पक्ष बनाया है।", "ur": "ہائی اسپیڈ کیمروں اور بال ٹریکنگ نے میچ کے اہم فیصلوں کو زیادہ منصفانہ بنا دیا ہے۔"}, "body": {"en": ["The Decision Review System (DRS) combines multi-camera Hawk-Eye trajectory tracking, UltraEdge acoustic waveforms, and thermal imaging to eliminate clear umpiring errors.", "Beyond umpiring, analysts use ball-by-ball launch-angle and matchup telemetry to craft fielding rings and batting orders."], "hi": ["DRS प्रणाली हॉक-आई ट्रैकिंग और अल्ट्राएज ध्वनि सेंसर की मदद से स्पष्ट त्रुटियों को दूर करती है, जबकि डेटा एनालिटिक्स टीमों की रणनीति तय करता है।"], "ur": ["ڈی آر ایس نظام ہاک آئی اور الٹرا ایج کے ذریعے بڑی غلطیوں کو روکتا ہے اور ڈیٹا تجزیہ ٹیموں کی حکمتِ عملی بناتا ہے۔"]}}, {"id": "cricket-world-cup-finals", "date": "Classics", "tag": {"en": "World Cups", "hi": "विश्व कप इतिहास", "ur": "ورلڈ کپ کلاسکس"}, "title": {"en": "Greatest World Cup Finals: 1983, 1992, 2011 & 2019", "hi": "क्रिकेट विश्व कप के सबसे यादगार फाइनल: 1983, 1992, 2011 और 2019", "ur": "کرکٹ ورلڈ کپ کے یادگار ترین فائنلز: 1983، 1992، 2011 اور 2019"}, "summary": {"en": "Reliving the pressure-cooker matches that turned cricket champions into eternal folklore.", "hi": "उन ऐतिहासिक फाइनल मुकाबलों की याद जिन्होंने क्रिकेट इतिहास को अमर कर दिया।", "ur": "ان تاریخی فائنل میچوں کی یاد جنہوں نے کرکٹ کو ہمیشہ کے لیے امر کر دیا۔"}, "body": {"en": ["From India's shock 1983 defense of 183 against mighty West Indies and Imran Khan's 'cornered tigers' in 1992, to MS Dhoni's iconic 2011 winning six in Mumbai and the tied 2019 Super Over thriller at Lord's, World Cup finals showcase sport's purest drama."], "hi": ["1983 में लॉर्ड्स पर भारत की चमत्कारिक जीत, 1992 में पाकिस्तान की वापसी, 2011 में मुंबई में धोनी का विजयी छक्का और 2019 का सुपर ओवर फाइनल क्रिकेट के स्वर्णिम अध्याय हैं।"], "ur": ["1983 میں بھارت کی حیران کن فتح، 1992 میں پاکستان کی واپسی، 2011 کا فائنل اور 2019 کا سنسنی خیز سپر اوور کرکٹ کی سنہری یادیں ہیں۔"]}}, {"id": "cricket-associate-rise", "date": "Global Growth", "tag": {"en": "Global Game", "hi": "वैश्विक विस्तार", "ur": "عالمی ترقی"}, "title": {"en": "The Rise of Associate Nations: Nepal, Italy, Uganda & USA", "hi": "एसोसिएट देशों का उदय: नेपाल, इटली, युगांडा और अमेरिका में क्रिकेट का उभार", "ur": "ایسوسی ایٹ ممالک کا عروج: نیپال، اٹلی اور یوگنڈا میں کرکٹ کا فروغ"}, "summary": {"en": "Packed crowds in Kathmandu and historic 2026 ODI debuts prove cricket's next wave is truly worldwide.", "hi": "काठमांडू के भरे स्टेडियम और 2026 के ऐतिहासिक ODI डेब्यू क्रिकेट के वैश्विक विस्तार के प्रमाण हैं।", "ur": "کھٹمنڈو کے پرجوش شائقین اور 2026 کے تاریخی ون ڈے ڈیبیو کرکٹ کی عالمی توسیع کا ثبوت ہیں۔"}, "body": {"en": ["Cricket's fastest growth is happening beyond traditional Full Members. Nepal's passionate Kathmandu crowds, Afghanistan's meteoric rise, and December 2026's historic ODI debuts by Italy, Uganda, and Kuwait show an exciting new generation of competitive nations."], "hi": ["नेपाल के उत्साही दर्शक, अफ़ग़ानिस्तान की तेज़ प्रगति और दिसंबर 2026 में इटली, युगांडा व कुवैत के पहले वनडे मैच बताते हैं कि क्रिकेट अब सचमुच वैश्विक खेल बन रहा है।"], "ur": ["نیپال کے شائقین اور دسمبر 2026 میں اٹلی، یوگنڈا اور کویت کے پہلے ون ڈے میچ ثابت کرتے ہیں کہ کرکٹ تیزی سے دنیا بھر میں پھیل رہی ہے۔"]}}, {"id": "cricket-fitness-science", "date": "Performance", "tag": {"en": "Sports Science", "hi": "फिटनेस विज्ञान", "ur": "فٹنس سائنس"}, "title": {"en": "Modern Cricket Fitness: Yo-Yo Tests, Biomechanics & Workload", "hi": "आधुनिक क्रिकेट फिटनेस: बायोमैकेनिक्स और वर्कलोड प्रबंधन", "ur": "جدید کرکٹ فٹنس: بائیو مکینکس اور ورک لوڈ مینجمنٹ"}, "summary": {"en": "How GPS trackers, nutrition, and workload analytics elevated athletic fielding and extended fast-bowler careers.", "hi": "GPS ट्रैकर, पोषण और वर्कलोड प्रबंधन ने आधुनिक फील्डिंग और खिलाड़ियों के करियर को कैसे निखारा।", "ur": "جی پی ایس ٹریکرز اور جدید فٹنس نے فیلڈنگ کے معیار اور کھلاڑیوں کے کیریئر کو کیسے بہتر بنایا۔"}, "body": {"en": ["Boundary-rope relay catches and lightning-fast running between wickets are products of modern sports science. Teams monitor bowler workloads using wearable GPS vests to reduce stress fractures during packed international calendars."], "hi": ["बाउंड्री पर शानदार कैच और तेज रनिंग आधुनिक फिटनेस विज्ञान की देन हैं; GPS सेंसर तेज गेंदबाजों को चोटों से बचाने में मदद करते हैं।"], "ur": ["جدید اسپورٹس سائنس اور جی پی ایس مانیٹرنگ نے فیلڈنگ کو نئی بلندیوں پر پہنچا دیا ہے اور فاسٹ بولرز کو انجریز سے بچانے میں مدد دی ہے۔"]}}, {"id": "cricket-captaincy-tactics", "date": "Strategy", "tag": {"en": "Leadership", "hi": "कप्तानी", "ur": "قیادت"}, "title": {"en": "The Chessboard of Captaincy: Field Placements & Bowler Rotation", "hi": "कप्तानी की शतरंज: फील्ड सेटिंग और गेंदबाजों का सटीक उपयोग", "ur": "کپتانی کی شطرنج: فیلڈ سیٹنگ اور بولنگ تبدیلیاں"}, "summary": {"en": "Why great captains read match momentum two overs ahead and inspire calm under extreme pressure.", "hi": "महान कप्तान दो ओवर आगे की रणनीति कैसे पढ़ते हैं और दबाव में टीम को शांत रखते हैं।", "ur": "عظیم کپتان میچ کا رخ پہلے سے کیسے بھانپ لیتے ہیں اور دباؤ میں درست فیصلے کرتے ہیں۔"}, "body": {"en": ["Unlike many sports where coaches call plays from the sidelines, cricket hands tactical command directly to the on-field captain. Balancing attacking slips with defensive boundary protection—and knowing when to gamble with a part-timer—often decides close contests."], "hi": ["क्रिकेट में मैदान के भीतर कप्तान ही मुख्य रणनीतिकार होता है; सही समय पर गेंदबाजी परिवर्तन और आक्रामक फील्डिंग अक्सर करीबी मैचों का रुख बदल देते हैं।"], "ur": ["کرکٹ میں میدان کے اندر کپتان ہی اصل حکمتِ عملی بناتا ہے؛ بروقت بولنگ تبدیلی اور فیلڈنگ سیٹنگ میچ کا پانسہ پلٹ دیتی ہے۔"]}}, {"id": "cricket-pitch-science", "date": "Curating", "tag": {"en": "Pitches", "hi": "पिच विज्ञान", "ur": "پچ کی سائنس"}, "title": {"en": "Reading the 22 Yards: Clay, Grass, Moisture & Weather", "hi": "22 गज की पिच का रहस्य: मिट्टी, घास, नमी और मौसम", "ur": "22 گز کی پچ کا راز: مٹی، گھاس، نمی اور موسم"}, "summary": {"en": "Why Perth bounces, Lord's slopes and swings, and Chennai spins on Day 4.", "hi": "पर्थ की उछाल, लॉर्ड्स की स्विंग और चेन्नई में चौथे दिन स्पिन क्यों अलग होती है।", "ur": "پرتھ کا باؤنس، لارڈز کی سوئنگ اور چنئی کا اسپن ایک دوسرے سے مختلف کیوں ہوتے ہیں۔"}, "body": {"en": ["No other sport depends so intimately on soil geology. High-clay Australian drop-in surfaces produce steep bounce, green English seams aid lateral movement, and dry subcontinental red-soil pitches crack to assist turn and variable bounce."], "hi": ["क्रिकेट में पिच की मिट्टी और मौसम खेल की दिशा तय करते हैं—ऑस्ट्रेलिया में उछाल, इंग्लैंड में स्विंग और उपमहाद्वीप में स्पिन गेंदबाजों को मदद मिलती है।"], "ur": ["کرکٹ میں پچ کی مٹی اور موسم کھیل پر گہرا اثر ڈالتے ہیں—آسٹریلیا میں باؤنس، انگلینڈ میں سوئنگ اور برصغیر میں اسپن نمایاں ہوتا ہے۔"]}}, {"id": "cricket-iconic-rivalries", "date": "Rivalries", "tag": {"en": "Rivalries", "hi": "महान प्रतिद्वंद्विताएँ", "ur": "عظیم مقابلے"}, "title": {"en": "Cricket's Greatest Rivalries: The Ashes, Border-Gavaskar & Subcontinent Clashes", "hi": "क्रिकेट की महान प्रतिद्वंद्विताएँ: एशेज, बॉर्डर-गावस्कर और एशियाई मुकाबले", "ur": "کرکٹ کے عظیم مقابلے: ایشز، بارڈر-گواسکر اور برصغیر کے ٹاکرے"}, "summary": {"en": "How historic rivalries turn bilateral series and ICC knockouts into unforgettable cultural events.", "hi": "ऐतिहासिक प्रतिद्वंद्विताएँ कैसे क्रिकेट मैचों को अविस्मरणीय सांस्कृतिक उत्सव बना देती हैं।", "ur": "تاریخی مقابلے کیسے کرکٹ سیریز کو ناقابلِ فراموش عالمی تہوار بنا دیتے ہیں۔"}, "body": {"en": ["Whether it is the 140-year-old Ashes urn, the fierce red-ball intensity of the Border-Gavaskar Trophy, or packed stadiums during India-Pakistan ICC fixtures, great rivalries bring out cricket's highest skill and emotion."], "hi": ["एशेज की 140 वर्ष पुरानी परंपरा, बॉर्डर-गावस्कर ट्रॉफी की कड़ी प्रतिस्पर्धा और ICC टूर्नामेंटों में भारत-पाकिस्तान मुकाबले विश्व खेल के सबसे रोमांचक क्षण हैं।"], "ur": ["ایشز کی قدیم روایت، بارڈر-گواسکر ٹرافی اور پاک بھارت آئی سی سی مقابلے دنیا کے سب سے زیادہ دیکھے جانے والے کھیلوں میں شامل ہیں۔"]}}], "crypto": [{"id": "crypto-bitcoin-halving", "date": "Tokenomics", "tag": {"en": "Bitcoin", "hi": "बिटकॉइन", "ur": "بٹ کوائن"}, "title": {"en": "Bitcoin's 21 Million Cap & Halving Supply Mechanics", "hi": "बिटकॉइन की 2.1 करोड़ सीमा और हाल्विंग का अर्थशास्त्र", "ur": "بٹ کوائن کی 2.1 کروڑ حد اور ہالونگ کا نظام"}, "summary": {"en": "How Bitcoin's programmed issuance schedule halves mining rewards every 210,000 blocks.", "hi": "हर 210,000 ब्लॉक पर माइनिंग इनाम आधा होने की प्रक्रिया आपूर्ति को कैसे नियंत्रित करती है।", "ur": "ہر 210,000 بلاکس کے بعد مائننگ انعام آدھا ہونے کا نظام رسد کو کیسے کنٹرول کرتا ہے۔"}, "body": {"en": ["Unlike fiat currencies whose supply central banks can expand, Bitcoin enforces a hard protocol limit of 21 million coins. Every ~4 years (210,000 blocks), the block subsidy paid to miners cuts in half.", "While scarcity underpins Bitcoin's 'digital gold' thesis, market prices remain heavily influenced by global liquidity, interest rates, and ETF flows."], "hi": ["फिएट मुद्राओं के विपरीत बिटकॉइन की अधिकतम आपूर्ति 2.1 करोड़ तय है और हर चार वर्ष में माइनिंग इनाम आधा हो जाता है, हालांकि कीमतें वैश्विक तरलता और बाज़ार मांग से प्रभावित होती हैं।"], "ur": ["بٹ کوائن کی کل تعداد 2.1 کروڑ تک محدود ہے اور ہر چار سال بعد مائننگ انعام آدھا ہو جاتا ہے، تاہم قیمتوں پر عالمی معاشی حالات کا گہرا اثر رہتا ہے۔"]}}, {"id": "crypto-smart-contracts", "date": "Protocol", "tag": {"en": "Ethereum", "hi": "स्मार्ट कॉन्ट्रैक्ट", "ur": "اسمارٹ کنٹریکٹس"}, "title": {"en": "Smart Contracts Explained: Programmable Money on Ethereum", "hi": "स्मार्ट कॉन्ट्रैक्ट्स क्या हैं? एथेरियम पर प्रोग्रामेबल फाइनेंस", "ur": "اسمارٹ کنٹریکٹس کیا ہیں؟ ایتھریم پر خودکار لین دین"}, "summary": {"en": "How self-executing blockchain code enables decentralized exchanges, lending, and digital ownership.", "hi": "स्वयं निष्पादित होने वाला ब्लॉकचेन कोड कैसे विकेंद्रीकृत वित्त और डिजिटल स्वामित्व को संभव बनाता है।", "ur": "خودکار بلاک چین کوڈ کس طرح ڈی سینٹرلائزڈ فنانس اور ڈیجیٹل ملکیت کو ممکن بناتا ہے۔"}, "body": {"en": ["Smart contracts are deterministic programs deployed on a blockchain that execute automatically when predefined conditions are met—without needing a traditional intermediary.", "Because deployed code is often immutable, rigorous security audits and formal verification are vital to prevent exploits."], "hi": ["स्मार्ट कॉन्ट्रैक्ट ब्लॉकचेन पर चलने वाले स्वचालित प्रोग्राम हैं जो तय शर्तें पूरी होने पर बिना मध्यस्थ के लेनदेन पूरा करते हैं। इनकी सुरक्षा के लिए ऑडिट अनिवार्य होता है।"], "ur": ["اسمارٹ کنٹریکٹس بلاک چین پر خودکار پروگرام ہیں جو شرائط پوری ہونے پر بغیر کسی ثالث کے لین دین مکمل کرتے ہیں۔"]}}, {"id": "crypto-layer2-scaling", "date": "Scaling", "tag": {"en": "Layer 2", "hi": "लेयर-2 स्केलिंग", "ur": "لیئر 2 اسکیلنگ"}, "title": {"en": "Layer-2 Rollups: Making Blockchains Fast & Affordable", "hi": "लेयर-2 रोलअप्स: ब्लॉकचेन को तेज और सस्ता बनाने की तकनीक", "ur": "لیئر 2 رول اپس: بلاک چین کو تیز اور سستا بنانے کا طریقہ"}, "summary": {"en": "How Optimistic and Zero-Knowledge rollups batch thousands of transactions while inheriting mainnet security.", "hi": "ऑप्टिमिस्टिक और ज़ीरो-नॉलेज रोलअप्स हजारों लेनदेन को एक साथ प्रोसेस कर शुल्क कैसे घटाते हैं।", "ur": "رول اپس ہزاروں ٹرانزیکشنز کو یکجا کر کے فیس کیسے کم کرتے ہیں اور سیکیورٹی برقرار رکھتے ہیں۔"}, "body": {"en": ["Base blockchains prioritize decentralization and security, which limits raw throughput. Layer-2 networks execute transactions off-chain in bundles and post compact cryptographic proofs back to Layer 1.", "This architecture cuts user fees from dollars to fractions of a cent while preserving settlement finality."], "hi": ["लेयर-2 नेटवर्क हजारों लेनदेन को ऑफ-चेन प्रोसेस कर उनका क्रिप्टोग्राफिक प्रमाण मुख्य ब्लॉकचेन पर दर्ज करते हैं, जिससे शुल्क अत्यंत कम हो जाता है।"], "ur": ["لیئر 2 نیٹ ورکس ٹرانزیکشنز کو تیز اور نہایت کم فیس میں مکمل کر کے ان کا تحفظ بنیادی بلاک چین سے جوڑے رکھتے ہیں۔"]}}, {"id": "crypto-stablecoins", "date": "Payments", "tag": {"en": "Stablecoins", "hi": "स्टेबलकॉइन", "ur": "اسٹیبل کوائنز"}, "title": {"en": "Stablecoins: Bridging Traditional Currencies & 24/7 Blockchains", "hi": "स्टेबलकॉइन: पारंपरिक मुद्रा और 24/7 ब्लॉकचेन के बीच सेतु", "ur": "اسٹیبل کوائنز: روایتی کرنسی اور بلاک چین کے درمیان پل"}, "summary": {"en": "Understanding fiat-backed vs. crypto-collateralized stablecoins, reserve transparency, and global remittances.", "hi": "फिएट-समर्थित स्टेबलकॉइन, रिज़र्व पारदर्शिता और त्वरित अंतरराष्ट्रीय भुगतान की कार्यप्रणाली।", "ur": "اسٹیبل کوائنز کی اقسام، شفاف ذخائر اور عالمی ترسیلاتِ زر میں ان کا کردار۔"}, "body": {"en": ["Stablecoins peg their value to assets like the US dollar, allowing traders and businesses to settle value on-chain around the clock without extreme price swings.", "Regulators worldwide now emphasize 1:1 liquid reserves—such as cash and short-term Treasury bills—and independent monthly attestations."], "hi": ["स्टेबलकॉइन डॉलर जैसी स्थिर मुद्रा से जुड़े होते हैं और 24/7 त्वरित भुगतान की सुविधा देते हैं। दुनिया भर के नियामक इनके 1:1 रिज़र्व और पारदर्शिता पर जोर दे रहे हैं।"], "ur": ["اسٹیبل کوائنز ڈالر جیسی مستحکم کرنسی سے منسلک ہوتے ہیں اور چوبیس گھنٹے تیز عالمی ادائیگیوں میں استعمال ہوتے ہیں۔"]}}, {"id": "crypto-defi-explained", "date": "Finance", "tag": {"en": "DeFi", "hi": "डीफाई (DeFi)", "ur": "ڈی فائی (DeFi)"}, "title": {"en": "Decentralized Finance (DeFi): Opportunities & Smart-Contract Risks", "hi": "विकेंद्रीकृत वित्त (DeFi): अवसर और प्रमुख जोखिम", "ur": "ڈی سینٹرلائزڈ فنانس (DeFi): مواقع اور خطرات"}, "summary": {"en": "Automated market makers, liquidity pools, collateralized lending, and why impermanent loss matters.", "hi": "लिक्विडिटी पूल, ऑटोमेटेड मार्केट मेकर और इम्परमानेंट लॉस को समझना।", "ur": "لیکویڈیٹی پولز، خودکار لین دین اور سرمایہ کاری کے ممکنہ خطرات کی سمجھ۔"}, "body": {"en": ["DeFi replaces order-book brokers with open-source liquidity pools and collateralized lending protocols accessible from any self-custody wallet.", "However, smart-contract bugs, oracle manipulation, and rapid collateral liquidations during market crashes make risk sizing indispensable."], "hi": ["DeFi ओपन-सोर्स प्रोटोकॉल के माध्यम से सीधे उधार और स्वैप की सुविधा देता है, लेकिन बाज़ार गिरावट में लिक्विडेशन और कोड त्रुटियों के जोखिम को समझना आवश्यक है।"], "ur": ["ڈی فائی بغیر بینک کے لین دین کی سہولت دیتا ہے، لیکن کوڈ کی کمزوریوں اور مارکیٹ کے اتار چڑھاؤ کے خطرات سے آگاہ رہنا ضروری ہے۔"]}}, {"id": "crypto-zk-proofs", "date": "Cryptography", "tag": {"en": "ZK Tech", "hi": "क्रिप्टोग्राफी", "ur": "کرپٹوگرافی"}, "title": {"en": "Zero-Knowledge Proofs: Verifying Truth Without Revealing Secrets", "hi": "ज़ीरो-नॉलेज प्रूफ: गोपनीयता खोए बिना सत्य की पुष्टि", "ur": "زیرو نالج پروف: راز افشا کیے بغیر تصدیق کی ٹیکنالوجی"}, "summary": {"en": "How ZK cryptography powers both blockchain privacy and ultra-fast rollup verification.", "hi": "ZK क्रिप्टोग्राफी कैसे गोपनीयता और तेज़ ब्लॉकचेन सत्यापन दोनों को संभव बनाती है।", "ur": "زیرو نالج کرپٹوگرافی کس طرح پرائیویسی اور تیز تصدیق دونوں کو ممکن بناتی ہے۔"}, "body": {"en": ["A Zero-Knowledge proof lets one party mathematically prove a statement is true—such as being over 18 or having sufficient funds—without exposing underlying private data.", "ZK-SNARKs and ZK-STARKs are now core pillars of next-generation scaling and digital identity."], "hi": ["ज़ीरो-नॉलेज प्रूफ से आप निजी डेटा साझा किए बिना किसी तथ्य की गणितीय पुष्टि कर सकते हैं, जो डिजिटल पहचान और स्केलिंग का भविष्य है।"], "ur": ["زیرو نالج پروف کے ذریعے نجی معلومات ظاہر کیے بغیر کسی بات کی ریاضیاتی تصدیق کی جا سکتی ہے۔"]}}, {"id": "crypto-rwa-tokenization", "date": "Adoption", "tag": {"en": "Tokenization", "hi": "टोकनाइज़ेशन", "ur": "ٹوکنائزیشن"}, "title": {"en": "Real-World Asset (RWA) Tokenization: Bonds & Funds On-Chain", "hi": "रियल-वर्ल्ड एसेट टोकनाइज़ेशन: बॉन्ड और फंड ब्लॉकचेन पर", "ur": "حقیقی اثاثوں کی ٹوکنائزیشن: بانڈز اور فنڈز بلاک چین پر"}, "summary": {"en": "Why major asset managers are issuing tokenized Treasury bills and money-market funds on public and permissioned ledgers.", "hi": "बड़े वित्तीय संस्थान सरकारी बॉन्ड और फंड को ब्लॉकचेन पर टोकन के रूप में क्यों जारी कर रहे हैं।", "ur": "بڑے مالیاتی ادارے سرکاری بانڈز اور فنڈز کو بلاک چین پر کیوں منتقل کر رہے ہیں۔"}, "body": {"en": ["Tokenizing traditional securities—like government bonds, gold, or real estate shares—enables faster settlement, programmable compliance, and fractional access.", "Institutional adoption bridges legacy capital markets with modern digital rails."], "hi": ["सरकारी बॉन्ड और रियल एस्टेट को डिजिटल टोकन में बदलने से त्वरित निपटान और पारदर्शिता बढ़ती है।"], "ur": ["سرکاری بانڈز اور حقیقی اثاثوں کی ٹوکنائزیشن سے لین دین تیز اور شفاف ہو رہا ہے۔"]}}, {"id": "crypto-pow-vs-pos", "date": "Consensus", "tag": {"en": "Consensus", "hi": "कंसेंसस", "ur": "کنسینسس"}, "title": {"en": "Proof of Work vs. Proof of Stake: Securing Decentralized Networks", "hi": "प्रूफ ऑफ वर्क बनाम प्रूफ ऑफ स्टेक: ब्लॉकचेन सुरक्षा के दो मॉडल", "ur": "پروف آف ورک بمقابلہ پروف آف اسٹیک: نیٹ ورک تحفظ کے دو ماڈل"}, "summary": {"en": "Comparing Bitcoin's energy-backed mining security with Ethereum's capital-staked validator consensus.", "hi": "बिटकॉइन की माइनिंग सुरक्षा और एथेरियम के स्टेकिंग मॉडल की तुलना।", "ur": "بٹ کوائن کی مائننگ سیکیورٹی اور ایتھریم کے اسٹیکنگ نظام کا موازنہ۔"}, "body": {"en": ["Proof of Work anchors ledger immutability to real-world hardware and electricity expenditure, making historical rewrites prohibitively expensive.", "Proof of Stake slashes energy usage by over 99% by requiring validators to lock native tokens as economic collateral that can be penalized for dishonest behavior."], "hi": ["प्रूफ ऑफ वर्क हार्डवेयर और ऊर्जा के बल पर सुरक्षा देता है, जबकि प्रूफ ऑफ स्टेक 99% से अधिक ऊर्जा बचाकर वैलिडेटर स्टेकिंग के माध्यम से नेटवर्क सुरक्षित रखता है।"], "ur": ["پروف آف ورک ہارڈویئر اور توانائی سے تحفظ دیتا ہے جبکہ پروف آف اسٹیک 99 فیصد کم توانائی استعمال کر کے نیٹ ورک محفوظ رکھتا ہے۔"]}}, {"id": "crypto-spot-etfs", "date": "Markets", "tag": {"en": "Institutional", "hi": "संस्थागत निवेश", "ur": "ادارہ جاتی سرمایہ کاری"}, "title": {"en": "How Spot Crypto ETFs Changed Market Liquidity & Flows", "hi": "स्पॉट क्रिप्टो ETF ने बाज़ार की तरलता और निवेश प्रवाह को कैसे बदला", "ur": "اسپاٹ کرپٹو ای ٹی ایف نے مارکیٹ کے رجحانات کیسے بدلے"}, "summary": {"en": "Understanding how regulated exchange-traded funds connect retirement accounts to crypto—and amplify macro inflows and outflows.", "hi": "नियमित ETF कैसे पारंपरिक निवेशकों को क्रिप्टो से जोड़ते हैं और बाज़ार प्रवाह को प्रभावित करते हैं।", "ur": "ریگولیٹڈ ای ٹی ایف روایتی سرمایہ کاروں کو کرپٹو سے کیسے جوڑتے ہیں۔"}, "body": {"en": ["Spot Bitcoin and Ethereum ETFs let wealth managers gain exposure inside standard brokerage accounts without managing private keys.", "As seen during December 2026's record ETF outflows, institutional allocations also mean crypto reacts faster than ever to Federal Reserve interest-rate expectations."], "hi": ["स्पॉट ETF पारंपरिक निवेशकों के लिए क्रिप्टो तक आसान पहुँच देते हैं, लेकिन जैसा दिसंबर 2026 में देखा गया, इससे क्रिप्टो बाज़ार वैश्विक ब्याज दरों के प्रति अधिक संवेदनशील हो गया है।"], "ur": ["اسپاٹ ای ٹی ایف روایتی سرمایہ کاروں کو آسان رسائی دیتے ہیں، تاہم دسمبر 2026 میں دیکھا گیا کہ اس سے مارکیٹ عالمی شرحِ سود پر زیادہ ردِعمل دیتی ہے۔"]}}, {"id": "crypto-cbdc-payments", "date": "Policy", "tag": {"en": "CBDCs", "hi": "डिजिटल मुद्रा", "ur": "ڈیجیٹل کرنسی"}, "title": {"en": "Central Bank Digital Currencies (CBDCs) & Instant Rail Innovation", "hi": "सेंट्रल बैंक डिजिटल करेंसी (CBDC) और त्वरित भुगतान प्रणालियाँ", "ur": "سینٹرل بینک ڈیجیٹل کرنسی (CBDC) اور تیز ادائیگیاں"}, "summary": {"en": "How central banks including India's e-Rupee pilot are testing digital cash alongside instant payment networks.", "hi": "भारत के ई-रूपी पायलट सहित विश्व के केंद्रीय बैंक डिजिटल नकदी का परीक्षण कैसे कर रहे हैं।", "ur": "دنیا کے مرکزی بینک بشمول ای روپیہ پائلٹ ڈیجیٹل کرنسی کے تجربات کیسے کر رہے ہیں۔"}, "body": {"en": ["Unlike decentralized cryptocurrencies, CBDCs are sovereign digital liabilities issued directly by central banks to streamline wholesale interbank settlement and retail cash efficiency.", "Key design debates focus on offline usability, privacy safeguards, and coexistence with commercial banks."], "hi": ["CBDC केंद्रीय बैंकों द्वारा जारी डिजिटल मुद्रा है, जिसमें ऑफलाइन उपयोग और गोपनीयता संतुलन प्रमुख प्राथमिकताएँ हैं।"], "ur": ["سی بی ڈی سی مرکزی بینکوں کی جاری کردہ سرکاری ڈیجیٹل کرنسی ہے جس میں پرائیویسی اور آف لائن استعمال اہم نکات ہیں۔"]}}, {"id": "crypto-onchain-analytics", "date": "Research", "tag": {"en": "Analytics", "hi": "ऑन-चेन डेटा", "ur": "آن چین تجزیہ"}, "title": {"en": "Reading On-Chain Metrics: Exchange Reserves, Funding & Open Interest", "hi": "ऑन-चेन डेटा कैसे पढ़ें: एक्सचेंज रिज़र्व, फंडिंग दर और ओपन इंटरेस्ट", "ur": "آن چین ڈیٹا کا تجزیہ: ایکسچینج ریزرو اور اوپن انٹرسٹ"}, "summary": {"en": "A practical primer on public ledger indicators that reveal trader leverage and accumulation.", "hi": "सार्वजनिक ब्लॉकचेन संकेतकों के माध्यम से बाज़ार की स्थिति और लीवरेज को समझना।", "ur": "بلاک چین کے کھلے ڈیٹا سے مارکیٹ کے رجحان اور لیوریج کو سمجھنے کی رہنمائی۔"}, "body": {"en": ["Because public blockchains record every transfer transparently, analysts track exchange inflows (potential selling pressure) versus cold-wallet withdrawals (long-term holding).", "Combining on-chain flows with derivatives open interest and funding rates helps gauge when markets are overheated or washed out."], "hi": ["सार्वजनिक ब्लॉकचेन पर एक्सचेंज इनफ्लो और डेरिवेटिव्स ओपन इंटरेस्ट को समझकर निवेशक बाज़ार के जोखिम का बेहतर आकलन कर सकते हैं।"], "ur": ["ایکسچینج ان فلو اور اوپن انٹرسٹ جیسے اشاروں سے سرمایہ کار مارکیٹ کے خطرات کا بہتر اندازہ لگا سکتے ہیں۔"]}}, {"id": "crypto-global-regulation", "date": "Regulation", "tag": {"en": "Global Rules", "hi": "वैश्विक नियम", "ur": "عالمی قوانین"}, "title": {"en": "Global Crypto Regulation: MiCA, Tax Clarity & Consumer Protection", "hi": "वैश्विक क्रिप्टो नियम: पारदर्शिता, कर स्पष्टता और निवेशक सुरक्षा", "ur": "عالمی کرپٹو قوانین: شفافیت اور صارفین کا تحفظ"}, "summary": {"en": "How Europe's MiCA framework, US regulatory debates, and G20 standards are shaping compliant digital asset markets.", "hi": "यूरोप के MiCA ढाँचे और G20 मानकों से डिजिटल एसेट बाज़ार कैसे अधिक सुरक्षित बन रहे हैं।", "ur": "یورپی قوانین اور عالمی معیارات ڈیجیٹل اثاثوں کی مارکیٹ کو کیسے منظم کر رہے ہیں۔"}, "body": {"en": ["Clear licensing rules for exchanges, segregated customer custody, and transparent reserve audits are replacing the 'wild west' era of early crypto.", "Balanced regulation aims to deter fraud while allowing genuine financial and software innovation to flourish."], "hi": ["एक्सचेंज लाइसेंसिंग, ग्राहक फंड की सुरक्षा और स्पष्ट कर नियम क्रिप्टो बाज़ार को अधिक उत्तरदायी और सुरक्षित बना रहे हैं।"], "ur": ["ایکسچینجز کے لیے واضح قوانین اور صارفین کے فنڈز کا تحفظ کرپٹو مارکیٹ کو زیادہ محفوظ بنا رہا ہے۔"]}}], "trivia": [{"id": "triv-black-hole-time", "date": "Cosmos", "tag": {"en": "Space", "hi": "अंतरिक्ष", "ur": "خلا"}, "title": {"en": "Why Time Practically Freezes at a Black Hole's Event Horizon", "hi": "ब्लैक होल के इवेंट होराइज़न पर समय लगभग थम क्यों जाता है?", "ur": "بلیک ہول کے ایونٹ ہورائزن پر وقت کیوں تھم جاتا ہے؟"}, "summary": {"en": "Einstein's gravitational time dilation means an hour near a supermassive black hole can equal years far away.", "hi": "आइंस्टीन के सापेक्षता सिद्धांत के अनुसार तीव्र गुरुत्वाकर्षण समय की गति को नाटकीय रूप से धीमा कर देता है।", "ur": "آئن اسٹائن کے نظریۂ اضافیت کے مطابق شدید کششِ ثقل وقت کو انتہائی سست کر دیتی ہے۔"}, "body": {"en": ["General relativity reveals that gravity warps both space and time. Even GPS satellites orbiting Earth must correct for tiny microsecond time differences every day—near a black hole, that effect becomes extreme."], "hi": ["सापेक्षता सिद्धांत के अनुसार गुरुत्वाकर्षण अंतरिक्ष और समय दोनों को मोड़ता है। पृथ्वी के GPS उपग्रहों को भी प्रतिदिन सूक्ष्म समय सुधार करना पड़ता है।"], "ur": ["کششِ ثقل زمان و مکان دونوں کو موڑتی ہے، یہاں تک کہ زمین کے گرد جی پی ایس سیٹلائٹس کو بھی روزانہ وقت کی باریک تصحیح کرنی پڑتی ہے۔"]}}, {"id": "triv-deep-ocean", "date": "Earth", "tag": {"en": "Oceans", "hi": "महासागर", "ur": "سمندر"}, "title": {"en": "The Mariana Trench: Deeper Than Mount Everest Is Tall", "hi": "मारियाना ट्रेंच: माउंट एवरेस्ट की ऊँचाई से भी अधिक गहरा सागर", "ur": "ماریانا ٹرینچ: ماؤنٹ ایورسٹ کی بلندی سے بھی زیادہ گہرا سمندر"}, "summary": {"en": "At nearly 11,000 meters deep, Challenger Deep exerts pressure over 1,000 times sea level—yet hosts thriving life.", "hi": "लगभग 11,000 मीटर की गहराई और अत्यधिक दबाव के बावजूद यहाँ अनोखे समुद्री जीव रहते हैं।", "ur": "تقریباً 11,000 میٹر گہرائی اور شدید دباؤ کے باوجود یہاں منفرد آبی حیات موجود ہے۔"}, "body": {"en": ["If you placed Mount Everest at the bottom of the Mariana Trench, its summit would still lie more than two kilometers underwater. Bioluminescent creatures and pressure-adapted microbes thrive in total darkness there."], "hi": ["यदि माउंट एवरेस्ट को मारियाना ट्रेंच में रख दिया जाए, तो भी उसकी चोटी दो किलोमीटर पानी के नीचे रहेगी।"], "ur": ["اگر ماؤنٹ ایورسٹ کو ماریانا ٹرینچ کی تہہ میں رکھا جائے تو اس کی چوٹی پھر بھی دو کلومیٹر پانی کے نیچے ہوگی۔"]}}, {"id": "triv-venus-day", "date": "Astronomy", "tag": {"en": "Planets", "hi": "ग्रह", "ur": "سیارے"}, "title": {"en": "On Venus, a Single Day Is Longer Than an Entire Year", "hi": "शुक्र ग्रह पर एक दिन उसके पूरे एक वर्ष से भी लंबा होता है", "ur": "زہرہ سیارے پر ایک دن اس کے پورے سال سے بھی طویل ہوتا ہے"}, "summary": {"en": "Venus spins backward so slowly that it completes an orbit around the Sun before finishing one full rotation.", "hi": "शुक्र ग्रह इतनी धीमी गति से उल्टी दिशा में घूमता है कि एक चक्कर पूरा होने से पहले उसका वर्ष पूरा हो जाता है।", "ur": "زہرہ اپنے محور پر اتنی آہستہ اور الٹی سمت گھومتا ہے کہ اس کا سال دن سے پہلے مکمل ہو جاتا ہے۔"}, "body": {"en": ["Venus takes about 243 Earth days to rotate once on its axis, but only 225 Earth days to orbit the Sun—and because it rotates retrograde, the Sun rises in the west and sets in the east."], "hi": ["शुक्र को अपनी धुरी पर घूमने में 243 पृथ्वी दिवस लगते हैं जबकि सूर्य की परिक्रमा 225 दिनों में पूरी हो जाती है।"], "ur": ["زہرہ کو اپنے محور پر ایک چکر مکمل کرنے میں 243 زمینی دن جبکہ سورج کے گرد چکر لگانے میں صرف 225 دن لگتے ہیں۔"]}}, {"id": "triv-human-dna", "date": "Biology", "tag": {"en": "Human Body", "hi": "मानव शरीर", "ur": "انسانی جسم"}, "title": {"en": "Your Body's DNA Could Stretch Across the Solar System", "hi": "आपके शरीर का डीएनए सौरमंडल के पार तक फैल सकता है", "ur": "آپ کے جسم کا ڈی این اے نظامِ شمسی کے پار تک پھیل سکتا ہے"}, "summary": {"en": "Uncoiling the ~2 meters of DNA inside each of your trillions of cells would span billions of kilometers.", "hi": "मानव शरीर की खरबों कोशिकाओं के डीएनए को सीधा जोड़ने पर वह अरबों किलोमीटर लंबा होगा।", "ur": "انسانی جسم کے کھربوں خلیات کا ڈی این اے اگر سیدھا جوڑا جائے تو اربوں کلومیٹر طویل ہو جائے۔"}, "body": {"en": ["Every human cell packs roughly two meters of tightly coiled DNA into a microscopic nucleus. Multiplied across roughly 30 trillion cells, that microscopic archive holds astonishing information density."], "hi": ["प्रत्येक कोशिका के सूक्ष्म केंद्रक में लगभग 2 मीटर लंबा डीएनए बेहद सटीक ढंग से लिपटा होता है।"], "ur": ["ہر انسانی خلیے کے اندر تقریباً دو میٹر طویل ڈی این اے نہایت نفاست سے لپٹا ہوتا ہے۔"]}}, {"id": "triv-oxford-aztec", "date": "History", "tag": {"en": "Timelines", "hi": "इतिहास", "ur": "تاریخ"}, "title": {"en": "Oxford University Is Older Than the Aztec Empire", "hi": "ऑक्सफोर्ड विश्वविद्यालय एज़्टेक साम्राज्य से भी पुराना है", "ur": "آکسفورڈ یونیورسٹی ایزٹیک سلطنت سے بھی قدیم ہے"}, "summary": {"en": "Teaching began at Oxford around 1096 CE—more than 300 years before the Aztec Triple Alliance formed in 1428.", "hi": "ऑक्सफोर्ड में 1096 ईस्वी में शिक्षण शुरू हुआ, जो 1428 के एज़्टेक साम्राज्य से 300 वर्ष पहले की बात है।", "ur": "آکسفورڈ میں تدریس 1096 عیسوی میں شروع ہوئی جو 1428 کی ایزٹیک سلطنت سے تین صدی پہلے ہے۔"}, "body": {"en": ["Historical timelines often surprise our intuition: Morocco's University of al-Qarawiyyin (859 CE) and Cairo's Al-Azhar (970 CE) are even older, and Nalanda University in India flourished centuries earlier."], "hi": ["मोरक्को का अल-करविय्यिन (859 ई.), काहिरा का अल-अज़हर (970 ई.) और भारत का प्राचीन नालंदा विश्वविद्यालय इससे भी पुराने हैं।"], "ur": ["مراکش کی جامعہ القرویین (859) اور قاہرہ کی جامعہ الازہر (970) اس سے بھی قدیم تعلیمی ادارے ہیں۔"]}}, {"id": "triv-honey-immortal", "date": "Food Science", "tag": {"en": "Nature", "hi": "प्रकृति", "ur": "فطرت"}, "title": {"en": "Why Pure Honey Almost Never Spoils—Even After 3,000 Years", "hi": "शुद्ध शहद 3,000 वर्षों बाद भी खराब क्यों नहीं होता?", "ur": "خالص شہد ہزاروں سال بعد بھی خراب کیوں نہیں ہوتا؟"}, "summary": {"en": "Low moisture, natural acidity, and trace hydrogen peroxide make sealed honey hostile to bacteria.", "hi": "कम नमी, प्राकृतिक अम्लता और एंजाइम शुद्ध शहद को बैक्टीरिया से सुरक्षित रखते हैं।", "ur": "کم نمی اور قدرتی تیزابیت خالص شہد کو بیکٹیریا سے محفوظ رکھتی ہے۔"}, "body": {"en": ["Archaeologists have uncovered sealed pots of ancient Egyptian honey still chemically preserved millennia later—though honey should still never be given to infants under one year old."], "hi": ["पुरातत्वविदों को मिस्र के प्राचीन मकबरों में हजारों वर्ष पुराना सुरक्षित शहद मिला है।"], "ur": ["ماہرینِ آثارِ قدیمہ کو قدیم مصری مقبروں سے ہزاروں سال پرانا محفوظ شہد ملا ہے۔"]}}, {"id": "triv-octopus-brains", "date": "Marine Life", "tag": {"en": "Animals", "hi": "जीव विज्ञान", "ur": "حیوانات"}, "title": {"en": "Octopuses Have Three Hearts, Blue Blood & Nine Brains", "hi": "ऑक्टोपस के पास तीन हृदय, नीला रक्त और नौ मस्तिष्क होते हैं", "ur": "آکٹوپس کے تین دل، نیلا خون اور نو دماغ ہوتے ہیں"}, "summary": {"en": "With distributed neural clusters in every arm and copper-based hemocyanin blood, octopuses are masters of problem-solving.", "hi": "हर भुजा में न्यूरॉन्स और कॉपर-आधारित नीले रक्त के साथ ऑक्टोपस अद्भुत बुद्धिमान जीव हैं।", "ur": "ہر بازو میں اعصابی نظام اور تانبے پر مبنی نیلے خون کے ساتھ آکٹوپس نہایت ذہین سمندری مخلوق ہیں۔"}, "body": {"en": ["Two hearts pump blood to the gills while a third circulates it to the body, and roughly two-thirds of an octopus's neurons reside in its eight arms—letting each arm taste and explore independently."], "hi": ["ऑक्टोपस के लगभग दो-तिहाई न्यूरॉन्स उसकी आठ भुजाओं में होते हैं, जिससे हर भुजा स्वतंत्र रूप से काम कर सकती है।"], "ur": ["آکٹوپس کے دو تہائی نیورونز اس کے آٹھ بازوؤں میں ہوتے ہیں جو آزادانہ طور پر کام کر سکتے ہیں۔"]}}, {"id": "triv-voyager-golden-record", "date": "Space", "tag": {"en": "Exploration", "hi": "अंतरिक्ष खोज", "ur": "خلائی کھوج"}, "title": {"en": "Voyager's Golden Record: Humanity's Message in Interstellar Space", "hi": "वॉयेजर का गोल्डन रिकॉर्ड: अंतरतारकीय अंतरिक्ष में मानवता का संदेश", "ur": "وائجر کا گولڈن ریکارڈ: بین الستاروی خلا میں انسانیت کا پیغام"}, "summary": {"en": "Launched in 1977, Voyager 1 carries greetings in 55 languages—including Hindi and Urdu—and music by Kesarbai Kerkar and Bach.", "hi": "1977 में भेजे गए वॉयेजर यान में हिंदी व उर्दू सहित 55 भाषाओं में अभिवादन और भारतीय शास्त्रीय संगीत शामिल है।", "ur": "1977 میں بھیجے گئے وائجر پر اردو اور ہندی سمیت 55 زبانوں میں سلام اور عالمی موسیقی محفوظ ہے۔"}, "body": {"en": ["Curated by Carl Sagan's committee, the gold-plated copper phonograph record includes whale songs, Chuck Berry, Beethoven, and Hindustani classical vocalist Kesarbai Kerkar's 'Jaat Kahan Ho.'"], "hi": ["कार्ल सागन की टीम द्वारा तैयार इस रिकॉर्ड में केसरबाई केरकर के राग भैरवी से लेकर बीथोवन तक की धुनें शामिल हैं।"], "ur": ["کارل ساگان کی ٹیم کے تیار کردہ اس ریکارڈ میں عالمی موسیقی اور 55 زبانوں کے پیغامات محفوظ ہیں۔"]}}, {"id": "triv-zero-india", "date": "Math", "tag": {"en": "Mathematics", "hi": "गणित", "ur": "ریاضی"}, "title": {"en": "How the Invention of Zero Unlocked Modern Science & Computing", "hi": "शून्य (Zero) के आविष्कार ने आधुनिक विज्ञान और कंप्यूटर को कैसे जन्म दिया", "ur": "صفر (Zero) کی ایجاد نے جدید سائنس اور کمپیوٹنگ کا دروازہ کیسے کھولا"}, "summary": {"en": "From Aryabhata and Brahmagupta's 628 CE arithmetic rules to Al-Khwarizmi's transmission to Europe.", "hi": "आर्यभट्ट और ब्रह्मगुप्त से लेकर अल-ख्वारिज़्मी के माध्यम से शून्य ने विश्व गणित को बदल दिया।", "ur": "آریہ بھٹ اور برہما گپتا سے لے کر الخوارزمی تک، صفر نے عالمی ریاضی کی بنیاد بدلی۔"}, "body": {"en": ["In 628 CE, Indian mathematician Brahmagupta formalized arithmetic operations with zero and negative numbers. Combined with positional decimal notation and spread through Baghdad's House of Wisdom, zero made algebra, calculus, and binary computers possible."], "hi": ["628 ईस्वी में ब्रह्मगुप्त ने शून्य और ऋणात्मक संख्याओं के नियम लिखे, जिसने बीजगणित, कैलकुलस और बाइनरी कंप्यूटर का मार्ग खोला।"], "ur": ["628 عیسوی میں صفر کے ریاضیاتی اصول مرتب ہوئے جو بعد میں بغداد کے بیت الحکمت کے ذریعے دنیا بھر میں پھیلے۔"]}}, {"id": "triv-world-languages", "date": "Culture", "tag": {"en": "Languages", "hi": "भाषाएँ", "ur": "زبانیں"}, "title": {"en": "Over 7,000 Living Languages—And Papua New Guinea Leads With 840+", "hi": "दुनिया में 7,000 से अधिक जीवित भाषाएँ—पापुआ न्यू गिनी में सर्वाधिक 840+", "ur": "دنیا میں 7,000 سے زائد زندہ زبانیں—پاپوا نیو گنی سرفہرست"}, "summary": {"en": "Why mountain geography creates linguistic diversity and why preserving mother tongues matters.", "hi": "भौगोलिक विविधता भाषाई समृद्धि को कैसे जन्म देती है और मातृभाषाओं का संरक्षण क्यों जरूरी है।", "ur": "جغرافیائی تنوع زبانوں کی کثرت کیسے پیدا کرتا ہے اور مادری زبانوں کا تحفظ کیوں اہم ہے۔"}, "body": {"en": ["Earth hosts more than 7,000 spoken languages, with Papua New Guinea, Indonesia, Nigeria, and India among the most linguistically diverse nations on the planet."], "hi": ["पापुआ न्यू गिनी, इंडोनेशिया, नाइजीरिया और भारत विश्व के सर्वाधिक भाषाई विविधता वाले देश हैं।"], "ur": ["پاپوا نیو گنی، انڈونیشیا، نائجیریا اور بھارت دنیا کے سب سے زیادہ لسانی تنوع رکھنے والے ممالک ہیں۔"]}}, {"id": "triv-lightning-hotter-sun", "date": "Physics", "tag": {"en": "Weather", "hi": "मौसम विज्ञान", "ur": "موسمیات"}, "title": {"en": "A Lightning Bolt Is Five Times Hotter Than the Sun's Surface", "hi": "आकाशीय बिजली सूर्य की सतह से पाँच गुना अधिक गर्म होती है", "ur": "آسمانی بجلی سورج کی سطح سے پانچ گنا زیادہ گرم ہوتی ہے"}, "summary": {"en": "Reaching ~30,000°C in a fraction of a second, lightning superheats air to create the shockwave we hear as thunder.", "hi": "लगभग 30,000°C के तापमान पर बिजली हवा को अचानक फैलाकर गड़गड़ाहट की ध्वनि उत्पन्न करती है।", "ur": "تقریباً 30,000 ڈگری سینٹی گریڈ درجہ حرارت ہوا کو پھیلا کر گرج کی آواز پیدا کرتا ہے۔"}, "body": {"en": ["While the Sun's visible surface is roughly 5,500°C, a single bolt of lightning spikes near 30,000°C—rapidly expanding the surrounding air channel faster than the speed of sound."], "hi": ["सूर्य की सतह ~5,500°C होती है, जबकि बिजली की चमक क्षण भर में 30,000°C तक पहुँच जाती है।"], "ur": ["سورج کی سطح تقریباً 5,500 ڈگری ہوتی ہے جبکہ آسمانی بجلی لمحے بھر میں 30,000 ڈگری تک پہنچ جاتی ہے۔"]}}, {"id": "triv-sahara-green", "date": "Climate History", "tag": {"en": "Geology", "hi": "भूविज्ञान", "ur": "ارضیات"}, "title": {"en": "The Sahara Desert Was Once a Lush Green Land of Lakes", "hi": "सहारा मरुस्थल कभी हरे-भरे मैदानों और झीलों की भूमि था", "ur": "صحرائے اعظم کبھی سرسبز میدانوں اور جھیلوں کی سرزمین تھا"}, "summary": {"en": "Just 6,000 to 10,000 years ago, rock art and fossilized hippos reveal a thriving 'African Humid Period.'", "hi": "लगभग 6,000 से 10,000 वर्ष पहले सहारा में झीलें, नदियाँ और समृद्ध वन्यजीव मौजूद थे।", "ur": "تقریباً 6 سے 10 ہزار سال قبل صحرائے اعظم میں جھیلیں اور سرسبز چراگاہیں موجود تھیں۔"}, "body": {"en": ["Subtle cycles in Earth's axial tilt shifted West African monsoons northward, turning today's arid dunes into grasslands dotted with giant Mega-Lake Chad and prehistoric rock paintings."], "hi": ["पृथ्वी के अक्षीय झुकाव के चक्रों ने मानसून को उत्तर की ओर खिसकाया था, जिसका प्रमाण सहारा के प्राचीन शैलचित्र देते हैं।"], "ur": ["زمین کے جھکاؤ کے قدرتی چکر نے مون سون کو شمال کی طرف منتقل کر دیا تھا جس کے شواہد قدیم چٹانی نقوش میں ملتے ہیں۔"]}}, {"id": "triv-space-smell", "date": "Astronauts", "tag": {"en": "Space", "hi": "अंतरिक्ष यात्री", "ur": "خلا نورد"}, "title": {"en": "What Does Outer Space 'Smell' Like to Returning Astronauts?", "hi": "अंतरिक्ष यात्रियों के अनुसार बाहरी अंतरिक्ष की गंध कैसी होती है?", "ur": "خلا نوردوں کے مطابق بیرونی خلا کی خوشبو کیسی ہوتی ہے؟"}, "summary": {"en": "After spacewalks, astronauts report a distinct scent of hot metal and seared steak clinging to their suits.", "hi": "स्पेसवॉक के बाद अंतरिक्ष यात्रियों को अपने सूट से गर्म धातु जैसी अनोखी गंध महसूस होती है।", "ur": "اسپیس واک کے بعد خلا نوردوں کو اپنے لباس سے گرم دھات جیسی منفرد مہک محسوس ہوتی ہے۔"}, "body": {"en": ["Though space is a vacuum, atomic oxygen and polycyclic aromatic hydrocarbons clinging to spacesuits react with cabin air inside the airlock, creating a memorable metallic aroma."], "hi": ["एयरलॉक में लौटने पर सूट से चिपके ऑक्सीजन परमाणु केबिन की हवा से प्रतिक्रिया कर धात्विक गंध पैदा करते हैं।"], "ur": ["ائیر لاک میں واپسی پر لباس سے چپکے ذرات کیبن کی ہوا سے مل کر دھاتی مہک پیدا کرتے ہیں۔"]}}, {"id": "triv-chess-positions", "date": "Games", "tag": {"en": "Chess", "hi": "शतरंज", "ur": "شطرنج"}, "title": {"en": "More Possible Chess Games Than Atoms in the Observable Universe", "hi": "शतरंज के संभावित खेलों की संख्या ब्रह्मांड के परमाणुओं से भी अधिक है", "ur": "شطرنج کی ممکنہ چالیں کائنات کے ایٹموں سے بھی زیادہ ہیں"}, "summary": {"en": "Claude Shannon estimated roughly 10^120 possible chess games—dwarfing the ~10^80 atoms in the observable cosmos.", "hi": "क्लॉड शैनन के अनुसार शतरंज के लगभग 10^120 संभावित खेल हैं, जो दृश्यमान ब्रह्मांड के ~10^80 परमाणुओं से कहीं अधिक हैं।", "ur": "شطرنج کے ممکنہ کھیلوں کی تعداد تقریباً 10^120 ہے جو مشاہداتی کائنات کے ایٹموں سے کہیں زیادہ ہے۔"}, "body": {"en": ["Originating as Chaturanga in ancient India around the 6th century CE, chess combines simple rules with virtually bottomless strategic depth."], "hi": ["छठी शताब्दी में प्राचीन भारत में 'चतुरंग' के रूप में जन्मे शतरंज के नियम सरल हैं पर रणनीतिक गहराई अनंत है।"], "ur": ["قدیم ہندوستان میں 'چترنگ' کے نام سے شروع ہونے والی شطرنج سادہ اصولوں کے باوجود لامحدود گہرائی رکھتی ہے۔"]}}, {"id": "triv-coffee-origin", "date": "Origins", "tag": {"en": "World Culture", "hi": "विश्व संस्कृति", "ur": "عالمی ثقافت"}, "title": {"en": "From Ethiopian Highlands to Yemeni Mocha: The Global Journey of Coffee", "hi": "इथियोपिया से यमन के मोका बंदरगाह तक: कॉफी की विश्व यात्रा", "ur": "ایتھوپیا سے یمن کی مخا بندرگاہ تک: کافی کا عالمی سفر"}, "summary": {"en": "How a wild forest berry from Ethiopia became brewed in 15th-century Yemen and sparked coffeehouse culture worldwide.", "hi": "कैसे इथियोपिया के जंगलों की कॉफी 15वीं सदी में यमन पहुँची और विश्व भर में कॉफीहाउस संस्कृति बनी।", "ur": "ایتھوپیا سے شروع ہو کر پندرہویں صدی میں یمن کے ذریعے کافی نے پوری دنیا کی ثقافت کیسے بدلی۔"}, "body": {"en": ["Native to Ethiopia, coffee beans were roasted and brewed in Sufi monasteries of Yemen before spreading through Cairo, Istanbul, Venice, and London—where coffeehouses became incubators of science, journalism, and finance."], "hi": ["इथियोपिया से यमन, काहिरा, इस्तांबुल और यूरोप पहुँचे कॉफीहाउस विचारों, पत्रकारिता और व्यापार के केंद्र बने।"], "ur": ["یمن، قاہرہ، استنبول اور یورپ کے قہوہ خانے علم، صحافت اور تجارت کے اہم مراکز بن گئے۔"]}}], "news": [{"id": "news-igf-nairobi-2026", "date": "Dec 18, 2026", "tag": {"en": "Tech & UN", "hi": "संयुक्त राष्ट्र", "ur": "اقوامِ متحدہ"}, "title": {"en": "UN Internet Governance Forum Closes in Nairobi With Push for Inclusive AI", "hi": "नैरोबी में संयुक्त राष्ट्र इंटरनेट गवर्नेंस फोरम का समापन: समावेशी एआई पर बल", "ur": "نیروبی میں یو این انٹرنیٹ گورننس فورم کا اختتام: جامع اے آئی کا مطالبہ"}, "summary": {"en": "Global delegates called for accountable, human-centered technology governance while addressing the billions still offline.", "hi": "वैश्विक प्रतिनिधियों ने डिजिटल असमानता दूर करने और मानव-केंद्रित एआई नियमों की अपील की।", "ur": "عالمی مندوبین نے ڈیجیٹل خلیج کم کرنے اور انسان دوست اے آئی قوانین پر زور دیا۔"}, "body": {"en": ["Concluding in Nairobi on December 18, 2026, the UN Internet Governance Forum emphasized bridging global connectivity gaps alongside transparent AI oversight."], "hi": ["18 दिसंबर 2026 को नैरोबी में संपन्न फोरम में वैश्विक कनेक्टिविटी और पारदर्शी एआई नीति पर सहमति जताई गई।"], "ur": ["18 دسمبر 2026 کو نیروبی میں ختم ہونے والے اجلاس میں انٹرنیٹ تک مساوی رسائی اور شفاف اے آئی قوانین پر زور دیا گیا۔"]}}, {"id": "news-gaza-winter-ocha", "date": "Dec 18, 2026", "tag": {"en": "Humanitarian", "hi": "मानवीय सहायता", "ur": "انسانی امداد"}, "title": {"en": "UN OCHA Flags Urgent Winter Shelter Needs as Storms Hit Gaza Displacement Sites", "hi": "गाज़ा के विस्थापन शिविरों में कड़ाके की सर्दी और तूफान पर UN OCHA की तत्काल चेतावनी", "ur": "غزہ کے کیمپوں میں شدید سردی اور طوفان پر اقوامِ متحدہ کا فوری انتباہ"}, "summary": {"en": "UN aid officials reported a second infant death from extreme cold this winter, calling for immediate winterization supplies.", "hi": "संयुक्त राष्ट्र सहायता कार्यालय ने अत्यधिक ठंड से शिशु की मृत्यु पर चिंता जताते हुए तत्काल गर्म सहायता की अपील की।", "ur": "اقوامِ متحدہ کے امدادی ادارے نے شدید سردی کے باعث فوری پناہ اور گرم سامان کی فراہمی کی اپیل کی۔"}, "body": {"en": ["The UN Office for the Coordination of Humanitarian Affairs (OCHA) reported on December 18, 2026 that winter storms battering displacement sites in Gaza claimed the life of an 11-day-old newborn on December 10, underscoring urgent shelter and heating needs."], "hi": ["18 दिसंबर 2026 को UN OCHA ने बताया कि भारी सर्दी और तूफान के बीच विस्थापित परिवारों के लिए तत्काल आश्रय और चिकित्सा सहायता आवश्यक है।"], "ur": ["18 دسمبر 2026 کو یو این او سی ایچ اے نے متاثرہ خاندانوں کے لیے فوری گرم خیموں اور امدادی رسائی کا مطالبہ کیا۔"]}}, {"id": "news-lebanon-unifil", "date": "Dec 18, 2026", "tag": {"en": "Middle East", "hi": "मध्य पूर्व", "ur": "مشرقِ وسطیٰ"}, "title": {"en": "UN Security Council Shapes Final Phase of Peacekeeping Mission in Southern Lebanon", "hi": "दक्षिणी लेबनान में UN शांति मिशन के अंतिम चरण पर सुरक्षा परिषद का मतदान", "ur": "جنوبی لبنان میں اقوامِ متحدہ کے امن مشن کے حتمی مرحلے پر سلامتی کونسل کا فیصلہ"}, "summary": {"en": "Peacekeepers will continue explosive clearance and Lebanese Navy support during a year-long transition of the mission begun in 1978.", "hi": "1978 से कार्यरत मिशन के आगामी वर्ष में समापन के दौरान विस्फोटक हटाने और नौसेना सहयोग जारी रहेगा।", "ur": "1978 سے جاری مشن کے آئندہ سال اختتام کے دوران بارودی مواد کی صفائی اور بحری تعاون جاری رہے گا۔"}, "body": {"en": ["On December 18, 2026, the UN Security Council voted to guide the final phase of its southern Lebanon peacekeeping mission over the coming year as Lebanese leaders cautioned against leaving a security vacuum."], "hi": ["18 दिसंबर 2026 को सुरक्षा परिषद ने दक्षिणी लेबनान से शांति मिशन की चरणबद्ध वापसी और स्थिरता बनाए रखने के कदमों को मंजूरी दी।"], "ur": ["18 دسمبر 2026 کو سلامتی کونسل نے جنوبی لبنان میں امن مشن کے آخری مرحلے کی منظوری دی جبکہ لبنان نے حفاظتی خلا سے بچنے پر زور دیا۔"]}}, {"id": "news-afghanistan-unicef", "date": "Dec 18, 2026", "tag": {"en": "Global Health", "hi": "वैश्विक स्वास्थ्य", "ur": "عالمی صحت"}, "title": {"en": "UNICEF Warns Funding Cuts Are Closing Vital Health Clinics in Afghanistan", "hi": "अफ़ग़ानिस्तान में फंडिंग कटौती से स्वास्थ्य क्लीनिक बंद होने पर UNICEF की गंभीर चेतावनी", "ur": "افغانستان میں فنڈز کی کمی سے ہیلتھ کلینکس بند ہونے پر یونیسیف کا انتباہ"}, "summary": {"en": "Even after treating a record one million children for acute malnutrition in 2026, clinic closures threaten fragile gains.", "hi": "2026 में रिकॉर्ड 10 लाख बच्चों के कुपोषण उपचार के बावजूद फंडिंग कमी से स्वास्थ्य केंद्र बंद हो रहे हैं।", "ur": "2026 میں ریکارڈ دس لاکھ بچوں کے علاج کے باوجود فنڈز کی کمی سے کلینکس بند ہونے کا خطرہ ہے۔"}, "body": {"en": ["UNICEF warned on December 18, 2026 that donor funding shortfalls are forcing primary health clinics in Afghanistan to shut down, putting vulnerable children at heightened risk during winter."], "hi": ["18 दिसंबर 2026 को UNICEF ने अंतरराष्ट्रीय दानदाताओं से सर्दियों में बच्चों के जीवन की रक्षा हेतु स्वास्थ्य फंडिंग बहाल करने की अपील की।"], "ur": ["18 دسمبر 2026 کو یونیسیف نے عالمی برادری سے سردیوں میں بچوں کی جان بچانے کے لیے ہنگامی فنڈنگ کی اپیل کی۔"]}}, {"id": "news-iom-migration", "date": "Dec 18, 2026", "tag": {"en": "Global Society", "hi": "वैश्विक समाज", "ur": "عالمی معاشرہ"}, "title": {"en": "IOM Chief Flags Rising Anti-Migrant Sentiment & Tighter Border Policies Worldwide", "hi": "प्रवासियों के प्रति बढ़ती सख्त नीतियों पर संयुक्त राष्ट्र प्रवासन प्रमुख (IOM) की चिंता", "ur": "دنیا بھر میں مہاجرین کے خلاف سخت پالیسیوں پر اقوامِ متحدہ کی تشویش"}, "summary": {"en": "The UN migration agency warned that both refugees fleeing conflict and labor migrants face increasingly restrictive rules.", "hi": "संयुक्त राष्ट्र प्रवासन संगठन ने कहा कि युद्ध से विस्थापित और कामगार प्रवासी दोनों कड़ी नीतियों का सामना कर रहे हैं।", "ur": "اقوامِ متحدہ کے ادارۂ مہاجرت نے خبردار کیا کہ متاثرہ اور محنت کش مہاجرین کو سخت پابندیوں کا سامنا ہے۔"}, "body": {"en": ["Speaking on December 18, 2026, the head of the International Organization for Migration urged balanced, humane migration pathways that recognize economic contributions alongside border order."], "hi": ["18 दिसंबर 2026 को IOM प्रमुख ने मानवीय और संतुलित प्रवासन नीतियों की आवश्यकता पर जोर दिया।"], "ur": ["18 دسمبر 2026 کو آئی او ایم سربراہ نے انسانی ہمدردی پر مبنی اور متوازن امیگریشن پالیسیوں کی اپیل کی۔"]}}, {"id": "news-india-direct-tax", "date": "Dec 2026", "tag": {"en": "India Economy", "hi": "भारतीय अर्थव्यवस्था", "ur": "بھارتی معیشت"}, "title": {"en": "India's Net Direct Tax Collections Cross ₹19 Lakh Crore With 12.16% Growth", "hi": "भारत का शुद्ध प्रत्यक्ष कर संग्रह ₹19 लाख करोड़ के पार, 12.16% की मजबूत वृद्धि", "ur": "بھارت کی خالص براہِ راست ٹیکس وصولی 19 لاکھ کروڑ روپے سے تجاوز کر گئی"}, "summary": {"en": "Strong corporate and personal tax compliance pushed India's direct tax mop-up past ₹19 lakh crore in December 2026.", "hi": "मजबूत कॉर्पोरेट और व्यक्तिगत कर अनुपालन के बल पर दिसंबर 2026 में भारत का कर संग्रह ₹19 लाख करोड़ पार कर गया।", "ur": "مضبوط معاشی سرگرمی کے باعث دسمبر 2026 میں ٹیکس وصولی میں 12.16 فیصد اضافہ ریکارڈ کیا گیا۔"}, "body": {"en": ["Business news figures in December 2026 highlighted resilient domestic economic momentum in India as net direct tax collections crossed ₹19 lakh crore, expanding 12.16% year-on-year."], "hi": ["दिसंबर 2026 के आर्थिक आंकड़ों के अनुसार 12.16% वार्षिक वृद्धि के साथ भारत का प्रत्यक्ष कर संग्रह ₹19 लाख करोड़ के पार पहुँच गया।"], "ur": ["دسمبر 2026 کے معاشی اعداد و شمار کے مطابق سالانہ 12.16 فیصد اضافے سے ٹیکس آمدنی 19 لاکھ کروڑ روپے سے بڑھ گئی۔"]}}, {"id": "news-india-trade-ftas", "date": "Dec 2026", "tag": {"en": "Global Trade", "hi": "अंतरराष्ट्रीय व्यापार", "ur": "عالمی تجارت"}, "title": {"en": "India Advances Trade Deal Momentum With US, EU & Canada Markets", "hi": "अमेरिका, यूरोपीय संघ और कनाडा के साथ भारत के व्यापार समझौतों में तेजी", "ur": "امریکہ، یورپی یونین اور کनाडा کے ساتھ بھارت کے تجارتی مذاکرات میں پیش رفت"}, "summary": {"en": "New Delhi's multi-region FTA push aims to unlock broader export access across North America and Europe.", "hi": "उत्तरी अमेरिका और यूरोप के बड़े बाज़ारों तक निर्यात बढ़ाने के लिए भारत के मुक्त व्यापार समझौतों पर जोर।", "ur": "شمالی امریکہ اور یورپی منڈیوں تک برآمدات بڑھانے کے لیے آزاد تجارتی معاہدوں پر کام تیز ہو گیا۔"}, "body": {"en": ["Trade analysts in December 2026 noted India's parallel engagement on free trade frameworks with the United States, European Union, and Canada as global supply chains diversify."], "hi": ["वैश्विक आपूर्ति श्रृंखला के विविधीकरण के बीच अमेरिका, यूरोपीय संघ और कनाडा के साथ व्यापार समझौतों से नए निर्यात अवसर खुलने की उम्मीद है।"], "ur": ["عالمی سپلائی چین میں تبدیلیوں کے دوران امریکہ، یورپ اور کینیڈا کے ساتھ تجارتی معاہدے نئے مواقع کھول رہے ہیں۔"]}}, {"id": "news-psu-banks-fdi", "date": "Dec 2026", "tag": {"en": "Banking", "hi": "बैंकिंग", "ur": "بینکنگ"}, "title": {"en": "India Weighs Raising Foreign Direct Investment Limit in PSU Banks to 49%", "hi": "सरकारी बैंकों में FDI सीमा बढ़ाकर 49% करने पर विचार", "ur": "سرکاری بینکوں میں غیر ملکی سرمایہ کاری کی حد 49 فیصد کرنے پر غور"}, "summary": {"en": "Policy discussions explore higher foreign capital ceilings to strengthen public-sector bank balance sheets.", "hi": "सार्वजनिक क्षेत्र के बैंकों की पूँजी बढ़ाने के लिए विदेशी निवेश सीमा बढ़ाने पर नीतिगत विचार।", "ur": "سرکاری بینکوں کی مالی مضبوطی کے لیے غیر ملکی سرمایہ کاری کی حد بڑھانے پر مشاورت جاری ہے۔"}, "body": {"en": ["Financial reports in December 2026 indicated policymakers are weighing a potential 49% foreign direct investment ceiling in public-sector banks alongside FY27 disinvestment targets."], "hi": ["दिसंबर 2026 की वित्तीय रिपोर्टों के अनुसार सरकारी बैंकों में पूँजी सुदृढ़ीकरण हेतु 49% FDI सीमा पर विचार किया जा रहा है।"], "ur": ["دسمبر 2026 کی مالیاتی رپورٹس کے مطابق پبلک سیکٹر بینکوں میں 49 فیصد ایف ڈی آئی کی حد زیرِ غور ہے۔"]}}, {"id": "news-cyber-mahakumbh-ai", "date": "Dec 2026", "tag": {"en": "Cyber Safety", "hi": "साइबर सुरक्षा", "ur": "سائبر تحفظ"}, "title": {"en": "Cybersecurity Leaders Warn on Deepfakes, Digital Arrest Scams & AI Fraud", "hi": "डीपफेक और 'डिजिटल अरेस्ट' ठगी पर साइबर सुरक्षा विशेषज्ञों की बड़ी चेतावनी", "ur": "ڈیپ فیکس اور آن لائن دھوکہ دہی پر سائبر سیکیورٹی ماہرین کا انتباہ"}, "summary": {"en": "Experts at India's Cybersecurity Mahakumbh urged stronger citizen awareness and corporate cyber readiness.", "hi": "साइबर सुरक्षा महाकुंभ में विशेषज्ञों ने नागरिकों और कंपनियों से डिजिटल सुरक्षा मजबूत करने की अपील की।", "ur": "ماہرین نے شہریوں اور اداروں کو ڈیجیٹل دھوکہ دہی سے بچاؤ کے لیے فوری حفاظتی اقدامات کی تلقین کی۔"}, "body": {"en": ["Panels in December 2026 examined how criminals weaponize voice cloning and fake video calls, urging multi-factor authentication, zero-trust verification, and rapid cyber-police coordination."], "hi": ["दिसंबर 2026 के पैनल में वॉइस क्लोनिंग और फर्जी वीडियो कॉल से होने वाली ठगी से बचने के लिए सतर्कता और मजबूत डिजिटल सुरक्षा पर जोर दिया गया।"], "ur": ["دسمبر 2026 کے مباحثوں میں جعلی ویڈیو کالز اور آواز کی نقل سے بچاؤ کے لیے سخت تصدیقی نظام اپنانے پر زور دیا گیا۔"]}}, {"id": "news-encryption-alliance", "date": "Dec 3, 2026", "tag": {"en": "Tech Security", "hi": "तकनीकी सुरक्षा", "ur": "ٹیک سیکیورٹی"}, "title": {"en": "OpenAI, Anthropic & Microsoft Urge Urgent Transition to Advanced Encryption", "hi": "OpenAI, Anthropic और Microsoft ने उन्नत एन्क्रिप्शन की ओर तुरंत बढ़ने की अपील की", "ur": "اوپن اے آئی، اینتھروپک اور مائیکروسافٹ کی جدید انکرپشن اپنانے کی فوری اپیل"}, "summary": {"en": "Leading AI labs warned that organizations must harden encryption protocols before frontier capabilities outpace legacy defenses.", "hi": "प्रमुख एआई कंपनियों ने चेताया कि पुरानी सुरक्षा प्रणालियों को तुरंत आधुनिक एन्क्रिप्शन से बदला जाए।", "ur": "بڑی اے آئی کمپنیوں نے خبردار کیا کہ پرانے حفاظتی نظام کو فوری جدید انکرپشن میں تبدیل کیا جائے۔"}, "body": {"en": ["On December 3, 2026, OpenAI, Anthropic, and Microsoft jointly called the upgrade 'no longer a drill,' urging governments and enterprises to accelerate migration to advanced encryption standards."], "hi": ["3 दिसंबर 2026 को तीनों दिग्गज कंपनियों ने सरकारों और उद्यमों से उन्नत एन्क्रिप्शन मानकों को तेजी से लागू करने का आग्रह किया।"], "ur": ["3 دسمبر 2026 کو تینوں بڑی کمپنیوں نے حکومتوں اور اداروں سے جدید انکرپشن معیارات فوری نافذ کرنے کا مطالبہ کیا۔"]}}, {"id": "news-crypto-cap-reset", "date": "Dec 20, 2026", "tag": {"en": "Global Markets", "hi": "वैश्विक बाज़ार", "ur": "عالمی منڈیاں"}, "title": {"en": "Global Crypto Market Cap Drops Below $2 Trillion Amid December Deleveraging", "hi": "दिसंबर की गिरावट में वैश्विक क्रिप्टो मार्केट कैप 2 ट्रिलियन डॉलर से नीचे फिसला", "ur": "دسمبر کی مندی کے باعث عالمی کرپٹو مارکیٹ کیپ 2 ٹریلین ڈالر سے نیچے آ گئی"}, "summary": {"en": "With Bitcoin near $46,360 and Ethereum around $1,543, traders await upcoming central-bank policy signals.", "hi": "बिटकॉइन के $46,360 और एथेरियम के $1,543 के करीब रहने के बीच निवेशक केंद्रीय बैंक नीतियों पर नज़र रखे हुए हैं।", "ur": "بٹ کوائن 46,360 اور ایتھریم 1,543 ڈالر کے قریب ہونے کے بعد سرمایہ کار مرکزی بینک پالیسیوں کے منتظر ہیں۔"}, "body": {"en": ["Total cryptocurrency market capitalization slid below $2 trillion in December 2026 following steep monthly declines in Bitcoin and Ether and record spot BTC ETF outflows."], "hi": ["दिसंबर 2026 में बिटकॉइन और एथेरियम में गिरावट तथा स्पॉट ETF निकासी के बाद कुल क्रिप्टो मार्केट कैप 2 ट्रिलियन डॉलर से नीचे आ गया।"], "ur": ["دسمبر 2026 میں بٹ کوائن اور ایتھریم میں کمی کے بعد مجموعی کرپٹو مارکیٹ کیپ 2 ٹریلین ڈالر سے نیچے آ گئی۔"]}}]};
Object.keys(EXTRA_ARTICLES).forEach(sec => {
  if (!ARTICLES[sec]) ARTICLES[sec] = [];
  ARTICLES[sec] = ARTICLES[sec].concat(EXTRA_ARTICLES[sec]);
});

const GLOBAL_DECADES = [{"id": "1920s", "years": "1920 – 1929", "icon": "🎷", "title": {"en": "The 1920s — The Roaring Twenties & Modern Awakening", "hi": "1920 का दशक — रोअरिंग ट्वेंटीज़ और आधुनिक जागृति", "ur": "1920 کی دہائی — جدید دور کی بیداری اور ثقافتی انقلاب"}, "subtitle": {"en": "Post-war reconstruction, jazz culture, radio broadcasting, scientific breakthroughs, and the fragile boom before 1929.", "hi": "प्रथम विश्व युद्ध के बाद पुनर्निर्माण, जैज़ संस्कृति, रेडियो प्रसारण, वैज्ञानिक खोजें और 1929 का आर्थिक संकट।", "ur": "پہلی جنگِ عظیم کے بعد تعمیرِ نو، ریڈیو کی آمد، سائنسی پیش رفت اور 1929 کا معاشی بحران۔"}, "highlights": [{"year": "1920", "en": "League of Nations holds its first session in Geneva", "hi": "जिनेवा में राष्ट्र संघ (League of Nations) का पहला सत्र", "ur": "جنیوا میں لیگ آف نیشنز کا پہلا اجلاس"}, {"year": "1922", "en": "Howard Carter discovers Tutankhamun's tomb in Egypt", "hi": "मिस्र में हॉवर्ड कार्टर द्वारा तूतनखामुन के मकबरे की खोज", "ur": "مصر میں توتن خامون کے مقبرے کی دریافت"}, {"year": "1928", "en": "Alexander Fleming discovers penicillin", "hi": "अलेक्जेंडर फ्लेमिंग द्वारा पेनिसिलिन की खोज", "ur": "الیگزینڈر فلیمنگ نے پینسلین دریافت کی"}, {"year": "1929", "en": "Wall Street Crash triggers global economic shock", "hi": "वॉल स्ट्रीट क्रैश ने वैश्विक आर्थिक संकट शुरू किया", "ur": "وال اسٹریٹ کریش سے عالمی معاشی بحران کا آغاز"}], "chapters": [{"heading": {"en": "1. Emerging from the Shadow of the Great War", "hi": "1. प्रथम विश्व युद्ध की छाया से बाहर निकलना", "ur": "1. پہلی جنگِ عظیم کے سائے سے نکلنا"}, "paragraphs": {"en": ["The decade of the 1920s opened upon a world fundamentally altered by the devastation of the First World War and the 1918–1919 influenza pandemic. Across Europe, four centuries-old dynasties—the Romanovs in Russia, the Hohenzollerns in Germany, the Habsburgs in Austria-Hungary, and the Ottomans in Anatolia and the Middle East—had collapsed or were in their final moments. New national borders were drawn across Central Europe and the Middle East through the Treaty of Versailles and subsequent settlements, creating independent states such as Poland, Czechoslovakia, and Finland while simultaneously planting territorial and economic grievances that would haunt international diplomacy for decades.", "In January 1920, the League of Nations officially came into existence in Geneva as humanity's first permanent intergovernmental organization dedicated to collective security and dispute resolution. Although its authority was weakened from the outset by the United States Senate's refusal to join and by the absence of an independent enforcement arm, the League pioneered international cooperation in public health, refugee relief, labor standards, and minority protections. Meanwhile, in 1923, Mustafa Kemal Atatürk proclaimed the Republic of Turkey out of the ashes of the Ottoman Empire, launching sweeping legal, educational, and linguistic reforms that reshaped the eastern Mediterranean.", "Beyond Europe, anti-colonial movements gathered unprecedented momentum. In India, Mahatma Gandhi transformed the Indian National Congress into a mass movement through the Non-Cooperation Movement (1920–1922), championing swadeshi self-reliance and non-violent civil resistance. In China, the May Fourth intellectual awakening fueled a struggle between the Nationalist Kuomintang and the newly founded Chinese Communist Party (1921). Across Egypt, Ireland, and parts of Africa, demands for self-determination challenged imperial hierarchies, proving that the 1920s was not merely a Western jazz-age celebration but a truly global contest over the meaning of sovereignty and modernity."], "hi": ["1920 का दशक प्रथम विश्व युद्ध और 1918–1919 की फ्लू महामारी के बाद एक पूरी तरह बदल चुके विश्व में शुरू हुआ। यूरोप में सदियों पुराने चार बड़े साम्राज्य—रूस का रोमानोव, जर्मनी का होहेनज़ोलर्न, ऑस्ट्रो-हंगेरियन हैब्सबर्ग और ओटोमन साम्राज्य—पतन की ओर जा चुके थे। नई राष्ट्रीय सीमाएँ खींची गईं, जिससे पोलैंड, चेकोस्लोवाकिया और फिनलैंड जैसे नए राष्ट्र उभरे।", "जनवरी 1920 में जिनेवा में राष्ट्र संघ (League of Nations) की स्थापना हुई, जिसका उद्देश्य भविष्य के युद्धों को रोकना और अंतरराष्ट्रीय सहयोग बढ़ाना था। 1923 में मुस्तफा कमाल अतातुर्क ने आधुनिक तुर्की गणराज्य की स्थापना की। उधर भारत में महात्मा गांधी के नेतृत्व में असहयोग आंदोलन (1920–1922) ने स्वतंत्रता संग्राम को जन-आंदोलन का रूप दे दिया।"], "ur": ["1920 کی دہائی کا آغاز پہلی جنگِ عظیم اور عالمی وبا کے بعد ایک بدلی ہوئی دنیا میں ہوا۔ یورپ اور مشرقِ وسطیٰ میں صدیوں پرانی چار بڑی سلطنتیں ختم ہو چکی تھیں اور نئی قومی سرحدیں وجود میں آئیں۔ جنوری 1920 میں جنیوا میں لیگ آف نیشنز قائم ہوئی تاکہ عالمی امن کو برقرار رکھا جا سکے۔", "1923 میں مصطفیٰ کمال اتاترک نے جدید جمہوریہ ترکیہ کی بنیاد رکھی، جبکہ برصغیر میں تحریکِ عدم تعاون اور سیاسی بیداری نے آزادی کی جدوجہد کو عوامی شکل دے دی۔ یہ دہائی محض مغربی ثقافت ہی نہیں بلکہ عالمی خودارادیت کی تحریکوں کا دور تھی۔"]}}, {"heading": {"en": "2. Geopolitics, Ideological Fault Lines & Fragile Peace", "hi": "2. भू-राजनीति, वैचारिक टकराव और नाज़ुक शांति", "ur": "2. جغرافیائی سیاست اور نظریاتی کشمکش"}, "paragraphs": {"en": ["Politically, the 1920s oscillated between genuine hopes for permanent disarmament and the ominous rise of authoritarian ideologies. On the optimistic side, diplomats signed the Washington Naval Treaty of 1922 to limit battleship construction among major naval powers, followed by the Locarno Treaties of 1925 that briefly stabilized Franco-German relations and brought Weimar Germany into the League of Nations. In 1928, sixty-two nations signed the Kellogg-Briand Pact, formally renouncing war as an instrument of national policy—a noble aspiration that nevertheless lacked binding enforcement mechanisms.", "Beneath the surface of diplomatic handshakes, however, radical political transformations were reshaping Eurasia. In Italy, Benito Mussolini's Fascist Party marched on Rome in October 1922 and systematically dismantled parliamentary democracy by the mid-decade, establishing a corporatist dictatorship that glorified nationalism and state control. In the former Russian Empire, the Bolsheviks emerged victorious from a brutal civil war and formally established the Union of Soviet Socialist Republics (USSR) in December 1922. After Vladimir Lenin's death in 1924, Joseph Stalin outmaneuvered his rivals, launching the first Five-Year Plan in 1928 to force rapid heavy industrialization and agricultural collectivization at immense human cost.", "In Germany, the young Weimar Republic endured hyperinflation in 1923—when wheelbarrows of banknotes were needed to buy a loaf of bread—before American loans under the Dawes Plan (1924) restored temporary stability. Yet the reliance of European recovery on short-term American capital created a tightly coupled financial web. While Japan expanded its parliamentary 'Taishō Democracy' during the early twenties, economic shocks and rising military nationalism began eroding civilian authority by the decade's close."], "hi": ["राजनीतिक रूप से 1920 का दशक स्थायी शांति की उम्मीदों और अधिनायकवादी विचारधाराओं के उदय के बीच झूलता रहा। 1922 की वाशिंगटन नौसैनिक संधि, 1925 के लोकार्नो समझौते और 1928 के केलॉग-ब्रियांड समझौते ने युद्ध को रोकने का प्रयास किया।", "दूसरी ओर, 1922 में इटली में बेनिटो मुसोलिनी ने फासीवादी शासन की नींव रखी और दिसंबर 1922 में सोवियत संघ (USSR) की स्थापना हुई। 1924 में लेनिन के निधन के बाद जोसेफ स्टालिन ने सत्ता संभाली और 1928 में पहली पंचवर्षीय योजना शुरू की। जर्मनी का वाइमर गणराज्य 1923 की अति-मुद्रास्फीति से उबरकर अमेरिकी ऋणों के सहारे अस्थायी स्थिरता तक पहुँचा।"], "ur": ["سیاسی طور پر 1920 کی دہائی امن کی کوششوں اور آمریت کے ابھار کے درمیان بٹی رہی۔ 1925 کے لوکارنو معاہدوں اور 1928 کے امن معاہدے نے عالمی تعاون کی امید جگائی۔", "تاہم 1922 میں اٹلی میں فاشزم کا آغاز ہوا اور اسی سال سوویت یونین قائم ہوا۔ لینن کی وفات کے بعد جوزف اسٹالن نے 1928 میں پہلا پانچ سالہ منصوبہ شروع کیا، جبکہ جرمنی کی وائمر جمہوریہ شدید مہنگائی کے بعد امریکی قرضوں کے سہارے عارضی طور پر سنبھلی۔"]}}, {"heading": {"en": "3. Science, Medicine & The Expanding Universe", "hi": "3. विज्ञान, चिकित्सा और विस्तारित ब्रह्मांड", "ur": "3. سائنس، طب اور پھیلتی ہوئی کائنات"}, "paragraphs": {"en": ["Few decades in human history witnessed such revolutionary leaps in fundamental science and practical medicine as the 1920s. In physics, the decade was the golden age of quantum mechanics. Building on Max Planck and Albert Einstein's early work, Werner Heisenberg formulated matrix mechanics and the uncertainty principle (1927), Erwin Schrödinger published his wave equation (1926), and Niels Bohr led the Copenhagen interpretation—forever changing how humanity understood matter, energy, and probability at the subatomic scale.", "In astronomy, Edwin Hubble shattered the long-held assumption that the Milky Way comprised the entire cosmos. Using the 100-inch Hooker telescope at Mount Wilson Observatory, Hubble proved in 1924 that the Andromeda 'nebula' was in fact a separate galaxy far beyond our own. By 1929, he demonstrated that distant galaxies are receding at speeds proportional to their distance, providing the decisive observational foundation for the expanding universe and the Big Bang theory.", "Medical science experienced equally life-saving breakthroughs. In 1921–1922, Frederick Banting, Charles Best, John Macleod, and James Collip isolated insulin in Toronto, transforming Type 1 diabetes from an almost certain death sentence into a manageable chronic condition. In September 1928, Scottish bacteriologist Alexander Fleming returned to his London laboratory to find a mold—Penicillium notatum—killing surrounding bacteria on a Petri dish. Though mass production would await the 1940s, the discovery of penicillin inaugurated the antibiotic era, destined to save hundreds of millions of lives. Meanwhile, in aviation, Charles Lindbergh completed the first solo nonstop transatlantic flight from New York to Paris in May 1927 aboard the Spirit of St. Louis, shrinking global perceptions of distance overnight."], "hi": ["वैज्ञानिक खोजों के लिहाज से 1920 का दशक असाधारण था। भौतिकी में वर्नर हाइजेनबर्ग, इरविन श्रोडिंगर और नील्स बोहर ने क्वांटम मैकेनिक्स की नींव को परिपक्व किया। खगोल विज्ञान में एडविन हबल ने 1924 में सिद्ध किया कि हमारी आकाशगंगा के बाहर भी अनगिनत आकाशगंगाएँ हैं और 1929 में ब्रह्मांड के विस्तार का प्रमाण दिया।", "चिकित्सा के क्षेत्र में 1921–1922 में इंसुलिन की खोज ने मधुमेह रोगियों को नया जीवन दिया, और सितंबर 1928 में अलेक्जेंडर फ्लेमिंग ने पेनिसिलिन की खोज करके एंटीबायोटिक युग का द्वार खोला। मई 1927 में चार्ल्स लिंडबर्ग ने न्यूयॉर्क से पेरिस तक पहली एकल नॉन-स्टॉप अटलांटिक उड़ान भरी।"], "ur": ["سائنس اور طب کے میدان میں 1920 کی دہائی غیر معمولی کامیابیوں کا دور تھی۔ فزکس میں ہائزن برگ، شروڈنگر اور نیلز بوہر نے کوانٹم مکینکس کی بنیادیں مضبوط کیں۔ فلکیات میں ایڈون ہبل نے 1924 میں ثابت کیا کہ ہماری کہکشاں کے باہر بھی کہکشائیں موجود ہیں اور 1929 میں کائنات کے پھیلاؤ کا ثبوت پیش کیا۔", "طب میں 1921–1922 میں انسولین کی دریافت نے ذیابیطس کے مریضوں کی زندگیاں بچائیں، جبکہ ستمبر 1928 میں الیگزینڈر فلیمنگ نے پینسلین دریافت کر کے اینٹی بائیوٹک دور کی شروعات کی۔ 1927 میں چارلس لنڈبرگ نے بحرِ اوقیانوس کے پار پہلی تنہا نان اسٹاپ پرواز مکمل کی۔"]}}, {"heading": {"en": "4. Consumer Capitalism, Automobiles & The 1929 Crash", "hi": "4. उपभोक्ता अर्थव्यवस्था, ऑटोमोबाइल और 1929 का महासंकट", "ur": "4. صارف معیشت، آٹوموبائل اور 1929 کا معاشی بحران"}, "paragraphs": {"en": ["In North America and parts of Western Europe, electrification and assembly-line manufacturing ushered in the first true consumer economy. Henry Ford's Model T—and later the Model A—democratized personal mobility, prompting governments to pave highway networks, build bridges, and reshape suburban geography. Household appliances such as electric refrigerators, vacuum cleaners, and washing machines began transforming domestic labor, while installment credit plans allowed middle-class families to purchase durable goods on monthly payments rather than paying cash upfront.", "At the same time, commercial radio broadcasting emerged as the first instantaneous mass medium. Stations like KDKA in Pittsburgh (1920) and the British Broadcasting Corporation (BBC, founded 1922) linked millions of living rooms to live news, classical concerts, sports broadcasts, and political speeches. Advertising evolved into a sophisticated psychological industry, selling not just utility but aspiration and lifestyle.", "Yet the decade's prosperity was dangerously uneven. Farmers across the American Midwest, Canada, and Europe suffered from falling crop prices and mounting debt throughout the twenties. In the United States, speculative fever swept the New York Stock Exchange, fueled by margin buying where investors borrowed up to ninety percent of a stock's price. In October 1929—culminating in 'Black Thursday' (October 24) and 'Black Tuesday' (October 29)—the speculative bubble burst catastrophically. Billions of dollars in paper wealth vanished within days, exposing bank fragility and triggering the chain reaction that would become the Great Depression."], "hi": ["उत्तरी अमेरिका और पश्चिमी यूरोप में बिजली और असेंबली-लाइन उत्पादन ने आधुनिक उपभोक्ता अर्थव्यवस्था को जन्म दिया। हेनरी फोर्ड की कारों ने व्यक्तिगत यात्रा को सुलभ बनाया, और रेफ्रिजरेटर व वाशिंग मशीन जैसे उपकरण घरों का हिस्सा बने। 1920 में वाणिज्यिक रेडियो और 1922 में BBC की स्थापना ने जनसंचार में क्रांति ला दी।", "हालांकि यह समृद्धि असमान थी। कृषि क्षेत्र कर्ज और गिरती कीमतों से जूझ रहा था, जबकि शेयर बाज़ार में उधार के पैसों पर सट्टेबाज़ी चरम पर थी। अक्टूबर 1929 में वॉल स्ट्रीट क्रैश ('ब्लैक थर्सडे' और 'ब्लैक ट्यूज़डे') ने इस बुलबुले को फोड़ दिया और विश्व को महामंदी (Great Depression) के कगार पर ला खड़ा किया।"], "ur": ["شمالی امریکہ اور مغربی یورپ میں بجلی اور فیکٹریوں کی تیز پیداوار نے جدید صارف معیشت کو جنم دیا۔ ہینری فورڈ کی گاڑیوں نے آمدورفت بدل دی اور 1922 میں بی بی سی جیسے ریڈیو نیٹ ورکس نے اطلاعات کو گھر گھر پہنچایا۔", "تاہم یہ خوشحالی غیر متوازن تھی۔ اکتوبر 1929 میں وال اسٹریٹ اسٹاک مارکیٹ کے زوال نے اربوں ڈالر کی دولت پل بھر میں ختم کر دی اور دنیا ایک شدید عالمی کساد بازاری (گریٹ ڈپریشن) کی لپیٹ میں چلی گئی۔"]}}, {"heading": {"en": "5. Jazz, Cinema, Literature & Cultural Liberation", "hi": "5. जैज़, सिनेमा, साहित्य और सांस्कृतिक परिवर्तन", "ur": "5. جاز، سنیما، ادب اور ثقافتی آزادی"}, "paragraphs": {"en": ["Culturally, the 1920s broke decisively with Victorian conventions. In the United States, African American musicians migrating northward during the Great Migration propelled jazz from New Orleans to Chicago and New York. Virtuosos such as Louis Armstrong, Duke Ellington, and Bessie Smith revolutionized modern harmony and rhythm, while the Harlem Renaissance celebrated Black literature, poetry, and visual art through figures like Langston Hughes and Zora Neale Hurston.", "Cinema evolved from silent slapstick mastery—epitomized by Charlie Chaplin, Buster Keaton, and German Expressionist classics like Fritz Lang's Metropolis (1927)—into the era of synchronized sound with The Jazz Singer in 1927. In India, silent-era studios laid the groundwork for Bombay and Calcutta's thriving film industries. Literature reflected both postwar disillusionment and modernist experimentation: T. S. Eliot published The Waste Land (1922), James Joyce released Ulysses (1922), Virginia Woolf pioneered stream-of-consciousness fiction, and F. Scott Fitzgerald captured the glittering emptiness of excess in The Great Gatsby (1925).", "Social norms shifted visibly as well. Women won the right to vote in the United States (19th Amendment, 1920) and expanded full suffrage in the United Kingdom (1928), entering universities and white-collar professions in growing numbers. Art Deco architecture—with its bold geometric symmetry and chrome accents—began rising across skylines from Paris to New York, while Howard Carter's 1922 discovery of King Tutankhamun's intact tomb in Egypt sparked a worldwide fascination with ancient design and archaeology."], "hi": ["सांस्कृतिक रूप से 1920 के दशक ने पुरानी रूढ़ियों को तोड़ दिया। अमेरिका में लुई आर्मस्ट्रांग और ड्यूक एलिंग्टन ने जैज़ संगीत को विश्व स्तर पर लोकप्रिय बनाया, वहीं हार्लेम रेनेसां ने साहित्य और कला को नई ऊर्जा दी। सिनेमा में चार्ली चैपलिन के मूक युग से आगे बढ़कर 1927 में 'द जैज़ सिंगर' के साथ बोलती फिल्मों (टॉकीज़) का दौर शुरू हुआ।", "साहित्य में टी. एस. एलियट, जेम्स जॉयस, वर्जीनिया वुल्फ और एफ. स्कॉट फिट्ज़गेराल्ड ('द ग्रेट गैट्सबी', 1925) ने आधुनिकतावाद को परिभाषित किया। महिलाओं को अमेरिका (1920) और ब्रिटेन (1928) में मताधिकार मिला, और 1922 में मिस्र में तूतनखामुन के मकबरे की खोज ने पूरी दुनिया में पुरातत्व के प्रति रोमांच जगा दिया।"], "ur": ["ثقافتی لحاظ سے 1920 کی دہائی نے قدیم روایتوں سے ہٹ کر جدیدیت کو اپنایا۔ لوئس آرمسٹرانگ نے جاز موسیقی کو عالمی مقبولیت دی، اور 1927 میں آواز والی فلموں (ٹاکیز) کا آغاز ہوا۔", "ادب میں ٹی ایس ایلیٹ، ورجینیا وولف اور 'دی گریٹ گیٹسبی' (1925) نے جدید ادب کو نئی سمت دی۔ امریکہ (1920) اور برطانیہ (1928) میں خواتین کو ووٹ کا حق ملا، جبکہ 1922 میں مصر میں توتن خامون کے مقبرے کی دریافت نے دنیا بھر میں آثارِ قدیمہ کے شوق کو جلا بخشی۔"]}}, {"heading": {"en": "6. The Enduring Legacy of the 1920s", "hi": "6. 1920 के दशक की स्थायी विरासत", "ur": "6. 1920 کی دہائی کا دیرپا ورثہ"}, "paragraphs": {"en": ["Looking back from a century later, the 1920s stands as the true blueprint of modern life. Nearly every pillar of contemporary civilization—quantum physics, relativistic cosmology, antibiotic medicine, commercial aviation, mass broadcast media, consumer credit, modern cinema, and global anti-colonial politics—took recognizable shape during those ten turbulent years.", "At the same time, the decade delivered a sobering historical warning: technological brilliance and dazzling cultural vitality cannot substitute for financial regulation, equitable prosperity, and resilient democratic institutions. When the stock market collapsed in late 1929, the world discovered just how interconnected—and vulnerable—the modern era had become, setting the stage for the profound trials of the 1930s."], "hi": ["एक सदी बाद देखने पर 1920 का दशक आधुनिक जीवन की वास्तविक नींव प्रतीत होता है। क्वांटम भौतिकी, एंटीबायोटिक चिकित्सा, वाणिज्यिक विमानन, रेडियो प्रसारण और आधुनिक सिनेमा इसी दशक की देन हैं।", "साथ ही इस दशक ने यह भी सिखाया कि तकनीकी और सांस्कृतिक चमक के बावजूद वित्तीय संतुलन और मजबूत लोकतांत्रिक संस्थाएँ कितनी आवश्यक हैं—जिसकी कड़ी परीक्षा अगले दशक 1930 में हुई।"], "ur": ["ایک صدی بعد پیچھے مڑ کر دیکھیں تو 1920 کی دہائی جدید زندگی کا اصل نقشہ نظر آتی ہے۔ کوانٹم سائنس، اینٹی بائیوٹکس، فضائی سفر، ریڈیو اور جدید سنیما سب اسی دور کی دین ہیں۔", "تاہم اس دہائی نے یہ سبق بھی دیا کہ مالیاتی نظم و ضبط اور مضبوط جمہوری اداروں کے بغیر معاشی خوشحالی ناپائیدار ہوتی ہے—جس کا سخت امتحان 1930 کی دہائی میں سامنے آیا۔"]}}]}, {"id": "1930s", "years": "1930 – 1939", "icon": "📻", "title": {"en": "The 1930s — The Great Depression & Storm Clouds Over Earth", "hi": "1930 का दशक — महामंदी और विश्व युद्ध के गहराते बादल", "ur": "1930 کی دہائی — عظیم کساد بازاری اور عالمی جنگ کے سائے"}, "subtitle": {"en": "Global economic collapse, the New Deal, India's Salt March, totalitarian expansion, and the fateful road to September 1939.", "hi": "वैश्विक आर्थिक मंदी, न्यू डील, भारत का नमक सत्याग्रह, तानाशाही का विस्तार और 1939 की ओर बढ़ता विश्व।", "ur": "عالمی معاشی بحران، نیو ڈیل، برصغیر کی آزادی کی تحریکیں اور ستمبر 1939 کی جنگ کا آغاز۔"}, "highlights": [{"year": "1930", "en": "Mahatma Gandhi leads the 240-mile Dandi Salt March", "hi": "महात्मा गांधी ने ऐतिहासिक दांडी नमक सत्याग्रह किया", "ur": "مہاتما گاندھی کا تاریخی ڈانڈی نمک مارچ"}, {"year": "1933", "en": "FDR launches the New Deal; Hitler becomes German Chancellor", "hi": "रूजवेल्ट की 'न्यू डील'; हिटलर जर्मनी का चांसलर बना", "ur": "روزویلٹ کی 'نیو ڈیل'؛ ہٹلر جرمنی کا چانسلر بنا"}, {"year": "1936", "en": "Jesse Owens wins four gold medals at the Berlin Olympics", "hi": "बर्लिन ओलंपिक में जेसी ओवेन्स ने चार स्वर्ण पदक जीते", "ur": "برلن اولمپکس میں جیسی اوونز نے چار طلائی تمغے جیتے"}, {"year": "1939", "en": "World War II begins with the invasion of Poland", "hi": "पोलैंड पर आक्रमण के साथ द्वितीय विश्व युद्ध की शुरुआत", "ur": "پولینڈ پر حملے کے ساتھ دوسری جنگِ عظیم کا آغاز"}], "chapters": [{"heading": {"en": "1. The Great Depression Reshapes the Global Economy", "hi": "1. महामंदी ने विश्व अर्थव्यवस्था को झकझोर दिया", "ur": "1. عظیم کساد بازاری اور عالمی معیشت کا بحران"}, "paragraphs": {"en": ["The 1930s was defined above all by the Great Depression, the deepest and longest economic contraction in modern industrial history. Triggered by the 1929 Wall Street collapse and compounded by bank failures, deflation, and rigid adherence to the gold standard, the crisis rapidly crossed oceans. International trade shrank by nearly two-thirds after the United States passed the protectionist Smoot-Hawley Tariff Act of 1930 and trading partners retaliated with tariffs of their own. Commodity-exporting nations across Latin America, Africa, and Asia saw prices for coffee, rubber, tin, and cotton collapse overnight.", "By 1932–1933, unemployment soared to roughly 25 percent in the United States and even higher in Germany, leaving tens of millions dependent on breadlines and municipal relief. Compounding human misery on the North American Great Plains, years of over-plowing and severe drought produced the ecological catastrophe of the Dust Bowl, forcing hundreds of thousands of farming families to migrate westward in search of survival.", "In response, economic orthodoxy was rewritten. British economist John Maynard Keynes published The General Theory of Employment, Interest and Money (1936), arguing that during severe slumps governments must actively stimulate demand through public spending. In the United States, President Franklin D. Roosevelt launched the New Deal in 1933—reforming banking through deposit insurance, employing millions in public works like the Tennessee Valley Authority and bridges, and establishing Social Security in 1935 to create a permanent safety net."], "hi": ["1930 का दशक आधुनिक इतिहास की सबसे गहरी आर्थिक मंदी—ग्रेट डिप्रेशन—से परिभाषित हुआ। 1929 के शेयर बाज़ार पतन और बैंकों के दिवालिया होने से अंतरराष्ट्रीय व्यापार लगभग दो-तिहाई सिकुड़ गया। 1932–1933 तक अमेरिका में बेरोज़गारी 25% के करीब और जर्मनी में इससे भी अधिक पहुँच गई।", "अर्थशास्त्री जॉन मेनार्ड कीन्स ने 1936 में सरकारी व्यय के माध्यम से मांग बढ़ाने का सिद्धांत दिया। अमेरिका में राष्ट्रपति फ्रैंकलिन डी. रूजवेल्ट ने 1933 में 'न्यू डील' शुरू की, बैंकिंग सुधार किए और 1935 में सोशल सिक्योरिटी लागू की।"], "ur": ["1930 کی دہائی جدید تاریخ کی شدید ترین معاشی کساد بازاری (گریٹ ڈپریشن) کے نام سے جانی جاتی ہے۔ بینکوں کے دیوالیہ ہونے اور عالمی تجارت سکڑنے سے کروڑوں افراد بے روزگار ہو گئے۔", "ماہرِ معاشیات جان مینارڈ کینز نے حکومتی اخراجات کے ذریعے معیشت کو سہارا دینے کا نظریہ پیش کیا، جبکہ امریکی صدر فرینکلن ڈی روزویلٹ نے 1933 میں 'نیو ڈیل' اور 1935 میں سوشل سیکیورٹی کا نظام متعارف کرایا۔"]}}, {"heading": {"en": "2. Anti-Colonial Movements & The Awakening of Asia and Africa", "hi": "2. उपनिवेशवाद-विरोधी आंदोलन और एशिया-अफ्रीका की जागृति", "ur": "2. استعمار مخالف تحریکیں اور ایشیا و افریقہ کی بیداری"}, "paragraphs": {"en": ["While Western capitals wrestled with economic despair, colonized peoples across Asia and Africa intensified their campaigns for freedom. In March–April 1930, Mahatma Gandhi led the iconic 240-mile Dandi Salt March to the Arabian Sea, defying the British salt monopoly with a simple pinch of sea salt. The act ignited the nationwide Civil Disobedience Movement, drawing women, students, and villagers into peaceful resistance and forcing the British government to convene the Round Table Conferences in London and pass the Government of India Act of 1935.", "In East Asia, China's internal struggle intensified alongside foreign aggression. Following Japan's invasion of Manchuria in 1931 and the creation of the puppet state of Manchukuo, Chinese Nationalist forces encircled Communist bases, prompting Mao Zedong and the Red Army to embark on the grueling 6,000-mile Long March (1934–1935). When full-scale war erupted between Japan and China in July 1937—marked by the devastation of Shanghai and Nanjing—the Asian theater of World War II had effectively already begun.", "In Africa, Italy's brutal 1935–1936 invasion of Ethiopia exposed the League of Nations' paralysis when Emperor Haile Selassie's impassioned plea in Geneva failed to produce effective sanctions. Across the Middle East and North Africa, Arab nationalist and reformist movements also gained strength as economic hardship deepened resentment of colonial mandates."], "hi": ["जहाँ पश्चिमी देश आर्थिक संकट से जूझ रहे थे, वहीं एशिया और अफ्रीका में स्वतंत्रता आंदोलन और तेज हो गए। मार्च–अप्रैल 1930 में महात्मा गांधी ने 240 मील की ऐतिहासिक दांडी यात्रा कर नमक कानून तोड़ा, जिससे सविनय अवज्ञा आंदोलन पूरे देश में फैल गया।", "पूर्वी एशिया में 1931 में जापान ने मंचूरिया पर आक्रमण किया और 1937 में चीन-जापान पूर्ण युद्ध शुरू हो गया। 1934–1935 में चीन में माओ ज़ेडॉन्ग का ऐतिहासिक 'लॉन्ग मार्च' हुआ। उधर 1935–1936 में इटली के इथियोपिया पर हमले ने राष्ट्र संघ की कमजोरी को उजागर कर दिया।"], "ur": ["1930 میں مہاتما گاندھی نے 240 میل طویل ڈانڈی نمک مارچ کر کے برطانوی نمک ٹیکس کے خلاف سول نافرمانی کی تحریک شروع کی، جس کے نتیجے میں گول میز کانفرنسیں اور 1935 کا گورنمنٹ آف انڈیا ایکٹ سامنے آیا۔", "مشرقی ایشیا میں 1931 میں جاپان نے منچوریا پر قبضہ کیا اور 1937 میں چین-جاپان جنگ چھڑ گئی، جبکہ 1935 میں اٹلی کے ایتھوپیا پر حملے نے لیگ آف نیشنز کی بے بسی کو بے نقاب کر دیا۔"]}}, {"heading": {"en": "3. The Rise of Totalitarianism & Collapse of Collective Security", "hi": "3. तानाशाही का उदय और सामूहिक सुरक्षा का पतन", "ur": "3. آمریت کا عروج اور عالمی امن کی ناکامی"}, "paragraphs": {"en": ["Economic catastrophe proved fertile ground for political extremism. In Germany, mass unemployment and fear of communism propelled Adolf Hitler's Nazi Party from the fringes to the center of power. Appointed Chancellor in January 1933, Hitler swiftly abolished opposition parties, crushed trade unions, established concentration camps, and enacted the antisemitic Nuremberg Laws (1935), culminating in the state-orchestrated Kristallnacht pogrom of November 1938.", "In the Soviet Union, Joseph Stalin consolidated absolute control through the Great Purge (1936–1938), executing or imprisoning hundreds of thousands of party officials, Red Army officers, intellectuals, and ordinary citizens in the Gulag system, while the catastrophic Holodomor famine devastated Soviet Ukraine in 1932–1933.", "Meanwhile, the Spanish Civil War (1936–1939) became an ideological testing ground for Europe: Nazi Germany and Fascist Italy supplied aircraft and troops to General Francisco Franco's Nationalists—infamously bombing the Basque town of Guernica in 1937—while the Soviet Union and international volunteers backed the Spanish Republic. Hoping to avoid another continental war, Britain and France pursued appeasement, signing the Munich Agreement in September 1938 that ceded Czechoslovakia's Sudetenland to Hitler. Less than a year later, following the shock Nazi-Soviet Non-Aggression Pact of August 1939, Germany invaded Poland on September 1, 1939, plunging the world into World War II."], "hi": ["आर्थिक संकट ने यूरोप में चरमपंथी राजनीति को बढ़ावा दिया। जनवरी 1933 में एडॉल्फ हिटलर जर्मनी का चांसलर बना और उसने लोकतंत्र समाप्त कर नाज़ी तानाशाही स्थापित की। सोवियत संघ में स्टालिन ने 1936–1938 के दौरान कठोर दमन अभियान चलाया।", "स्पेनिश गृहयुद्ध (1936–1939) यूरोप की विचारधाराओं का युद्धक्षेत्र बन गया। ब्रिटेन और फ्रांस की तुष्टीकरण नीति और 1938 के म्यूनिख समझौते के बावजूद, 1 सितंबर 1939 को जर्मनी ने पोलैंड पर आक्रमण कर दिया और द्वितीय विश्व युद्ध प्रारंभ हो गया।"], "ur": ["معاشی تباہی نے یورپ میں انتہا پسندی کو ہوا دی۔ جنوری 1933 میں ایڈولف ہٹلر جرمنی کا چانسلر بنا اور نازی آمریت قائم کر دی، جبکہ سوویت یونین میں اسٹالن نے سخت سیاسی پکڑ دھکڑ کی۔", "اسپین کی خانہ جنگی (1936–1939) اور 1938 کے میونخ معاہدے کے بعد بالآخر 1 ستمبر 1939 کو جرمنی کے پولینڈ پر حملے کے ساتھ دوسری جنگِ عظیم کا آغاز ہو گیا۔"]}}, {"heading": {"en": "4. Breakthroughs in Physics, Computing Theory & Engineering", "hi": "4. भौतिकी, कंप्यूटिंग सिद्धांत और अभियांत्रिकी में क्रांति", "ur": "4. فزکس، کمپیوٹنگ نظریات اور انجینئرنگ کے کارنامے"}, "paragraphs": {"en": ["Even amid depression and gathering war clouds, the 1930s produced scientific breakthroughs that shaped the entire next century. In 1930, Clyde Tombaugh discovered Pluto; in 1932, James Chadwick discovered the neutron; and in December 1938, Otto Hahn, Fritz Strassmann, Lise Meitner, and Otto Frisch discovered and explained nuclear fission—unlocking both nuclear energy and the terrifying prospect of atomic weapons.", "In 1936, British mathematician Alan Turing published his landmark paper 'On Computable Numbers,' introducing the theoretical Turing machine—the mathematical foundation of every modern computer. Around the same time, Robert Watson-Watt's team in Britain developed practical radar, while Frank Whittle and Hans von Ohain independently pioneered early jet engines. Public works and industrial ambition also produced architectural marvels: New York's Empire State Building (1931), the Hoover Dam (1936), and San Francisco's Golden Gate Bridge (1937) stood as symbols of engineering resilience during hard times."], "hi": ["कठिन आर्थिक परिस्थितियों के बावजूद 1930 के दशक में विज्ञान ने बड़ी छलांग लगाई। 1930 में प्लूटो और 1932 में न्यूट्रॉन की खोज हुई, जबकि दिसंबर 1938 में परमाणु विखंडन (Nuclear Fission) की खोज ने परमाणु युग का द्वार खोला।", "1936 में एलन ट्यूरिंग ने 'ट्यूरिंग मशीन' का सिद्धांत दिया जो आधुनिक कंप्यूटर विज्ञान की नींव बना। रडार और जेट इंजन का प्रारंभिक विकास हुआ, तथा एम्पायर स्टेट बिल्डिंग (1931), हूवर डैम (1936) और गोल्डन गेट ब्रिज (1937) जैसे अभियांत्रिकी चमत्कार तैयार हुए।"], "ur": ["مشکل حالات کے باوجود 1930 کی دہائی میں سائنس نے اہم سنگِ میل عبور کیے۔ 1930 میں پلوٹو، 1932 میں نیوٹران اور دسمبر 1938 میں نیوکلیئر فیشن دریافت ہوا۔", "1936 میں ایلن ٹیورنگ نے جدید کمپیوٹر سائنس کا بنیادی نظریہ پیش کیا، ریڈار اور جیٹ انجن پر کام شروع ہوا، اور ایمپائر اسٹیٹ بلڈنگ (1931) و گولڈن گیٹ برج (1937) جیسے عظیم شاہکار تعمیر ہوئے۔"]}}, {"heading": {"en": "5. Golden Age of Radio, Cinema & Sports as Escapism", "hi": "5. रेडियो, सिनेमा का स्वर्ण युग और खेलों का रोमांच", "ur": "5. ریڈیو، سنیما کا سنہری دور اور کھیل"}, "paragraphs": {"en": ["When wallets were thin, culture offered comfort, solidarity, and escape. Radio reached into the vast majority of urban homes, turning news broadcasts, comedy shows, swing music, and Roosevelt's 'Fireside Chats' into shared national rituals. In October 1938, Orson Welles's radio adaptation of The War of the Worlds demonstrated the extraordinary emotional power of live broadcasting.", "Hollywood entered its Golden Age, culminating in 1939's legendary slate including The Wizard of Oz and Gone with the Wind, while Walt Disney released Snow White and the Seven Dwarfs (1937), the first full-length cel-animated feature. In India, Ardeshir Irani's Alam Ara (1931) inaugurated the era of Indian sound cinema, transforming South Asian popular music and storytelling forever. In literature, John Steinbeck chronicled migrant dignity in The Grapes of Wrath (1939), and Pablo Picasso painted Guernica (1937) as a timeless indictment of war.", "In sports, Uruguay hosted and won the inaugural FIFA World Cup in 1930, launching football's greatest global spectacle. At the 1936 Berlin Olympics, African American sprinter Jesse Owens won four gold medals in front of Hitler's regime, while India's Dhyan Chand led the hockey team to a third consecutive Olympic gold—moments of athletic brilliance that transcended political propaganda."], "hi": ["आर्थिक तंगी के बीच रेडियो और सिनेमा ने लोगों को संबल और मनोरंजन दिया। 1931 में आर्देशिर ईरानी की 'आलम आरा' ने भारतीय बोलती फिल्मों के युग की शुरुआत की। हॉलीवुड में 1937 में 'स्नो व्हाइट' और 1939 में 'द विज़ार्ड ऑफ ओज़' जैसी कालजयी फिल्में आईं।", "खेलों में 1930 में उरुग्वे में पहला FIFA फुटबॉल विश्व कप आयोजित हुआ। 1936 के बर्लिन ओलंपिक में जेसी ओवेन्स ने चार स्वर्ण पदक जीते और मेजर ध्यानचंद के नेतृत्व में भारत ने हॉकी का लगातार तीसरा ओलंपिक स्वर्ण पदक अपने नाम किया।"], "ur": ["معاشی دباؤ کے دور میں ریڈیو اور سنیما عوام کے لیے امید کا ذریعہ بنے۔ 1931 میں 'عالم آرا' سے برصغیر میں بولتی فلموں کا آغاز ہوا، جبکہ ہالی ووڈ اپنے سنہری دور میں داخل ہوا۔", "کھیلوں میں 1930 میں پہلا فیفا ورلڈ کپ منعقد ہوا۔ 1936 کے برلن اولمپکس میں جیسی اوونز نے چار طلائی تمغے جیتے اور دھیان چند کی قیادت میں بھارت نے ہاکی کا مسلسل تیسرا اولمپک گولڈ میڈل حاصل کیا۔"]}}, {"heading": {"en": "6. Lessons Forged in Adversity", "hi": "6. संकट से मिले स्थायी सबक", "ur": "6. کٹھن دور کے دائمی اسباق"}, "paragraphs": {"en": ["The 1930s proved that economic depression and political silence in the face of aggression carry devastating global consequences. Out of the decade's hardships grew modern macroeconomic policy, deposit insurance, social safety nets, and a painful recognition that isolationism and appeasement cannot contain expansionist regimes.", "By December 1939, Europe was already at war and Asia had been fighting for years. The generation tempered by the Great Depression now faced the ultimate test of survival and freedom in the 1940s."], "hi": ["1930 के दशक ने साबित किया कि आर्थिक असमानता और आक्रामकता के प्रति उदासीनता के परिणाम विनाशकारी होते हैं। इसी दौर से आधुनिक आर्थिक नीतियाँ और सामाजिक सुरक्षा प्रणालियाँ विकसित हुईं।", "दिसंबर 1939 तक विश्व एक महायुद्ध के मुहाने पर खड़ा था, जिसने 1940 के दशक की दिशा तय कर दी।"], "ur": ["1930 کی دہائی نے ثابت کیا کہ معاشی بحران اور جارحیت کے سامنے خاموشی کے نتائج تباہ کن ہوتے ہیں۔ اسی دور سے جدید فلاحی اور مالیاتی نظام ابھرے۔", "دسمبر 1939 تک دنیا ایک عظیم جنگ میں داخل ہو چکی تھی، جس نے 1940 کی دہائی کی تاریخ رقم کی۔"]}}]}, {"id": "1940s", "years": "1940 – 1949", "icon": "🕊️", "title": {"en": "The 1940s — World War II, Decolonization & The Atomic Dawn", "hi": "1940 का दशक — द्वितीय विश्व युद्ध, स्वतंत्रता और परमाणु युग", "ur": "1940 کی دہائی — دوسری جنگِ عظیم، آزادی اور ایٹمی دور کا آغاز"}, "subtitle": {"en": "Humanity's deadliest war, the Holocaust, the birth of the United Nations, South Asian independence, and the start of the Cold War.", "hi": "विश्व युद्ध, संयुक्त राष्ट्र का गठन, भारत-पाकिस्तान स्वतंत्रता, मानवाधिकार घोषणा और शीत युद्ध की शुरुआत।", "ur": "دوسری جنگِ عظیم، اقوامِ متحدہ کا قیام، برصغیر کی آزادی، انسانی حقوق کا منشور اور سرد جنگ کا آغاز۔"}, "highlights": [{"year": "1945", "en": "World War II ends; United Nations founded", "hi": "द्वितीय विश्व युद्ध समाप्त; संयुक्त राष्ट्र की स्थापना", "ur": "دوسری جنگِ عظیم کا اختتام؛ اقوامِ متحدہ کا قیام"}, {"year": "1947", "en": "Independence of India and Pakistan; Transistor invented", "hi": "भारत और पाकिस्तान की स्वतंत्रता; ट्रांजिस्टर का आविष्कार", "ur": "بھارت اور پاکستان کی آزادی؛ ٹرانزسٹر کی ایجاد"}, {"year": "1948", "en": "Universal Declaration of Human Rights adopted", "hi": "मानवाधिकारों की सार्वभौम घोषणा अपनाई गई", "ur": "انسانی حقوق کا عالمی منشور منظور ہوا"}, {"year": "1949", "en": "NATO established; People's Republic of China founded", "hi": "NATO का गठन; पीपुल्स रिपब्लिक ऑफ चाइना की स्थापना", "ur": "نیٹو کا قیام؛ عوامی جمہوریہ چین وجود میں آیا"}], "chapters": [{"heading": {"en": "1. Total War Across Every Continent and Ocean", "hi": "1. हर महाद्वीप और महासागर में महायुद्ध", "ur": "1. عالمی جنگ کا پھیلاؤ"}, "paragraphs": {"en": ["No decade in recorded history reshaped the human condition as violently or decisively as the 1940s. Between 1940 and 1945, World War II engulfed Europe, Asia, North Africa, and the Pacific, claiming an estimated 70 to 85 million lives. In 1940, German blitzkrieg forces overran Western Europe, prompting the miraculous Dunkirk evacuation and the Royal Air Force's defiant stand in the Battle of Britain. In June 1941, Germany launched Operation Barbarossa against the Soviet Union, opening the largest and deadliest land theater in history; months later, on December 7, 1941, Japan's attack on Pearl Harbor brought the United States fully into the global conflict.", "The tide turned across monumental battles between 1942 and 1944: the naval clash at Midway in the Pacific, El Alamein in North Africa, and the grueling Soviet victory at Stalingrad (1942–1943), which shattered the myth of Axis invincibility. On June 6, 1944 (D-Day), Allied forces landed in Normandy to liberate Western Europe as Soviet armies advanced from the east. Amid the war, the Nazi regime perpetrated the Holocaust—the systematic industrial genocide of six million European Jews alongside millions of Romani people, Soviet prisoners, disabled individuals, and political dissidents.", "Germany surrendered unconditionally in May 1945 (V-E Day). In the Pacific, after fierce island campaigns at Iwo Jima and Okinawa, the United States dropped atomic bombs on Hiroshima (August 6) and Nagasaki (August 9, 1945), while the Soviet Union entered the war against Japan. Japan surrendered on August 15, formally signing capitulation on September 2, 1945—closing the war while opening the nuclear age."], "hi": ["इतिहास में किसी भी दशक ने मानवता को उतनी गहराई से नहीं बदला जितना 1940 के दशक ने। 1940 से 1945 तक द्वितीय विश्व युद्ध ने यूरोप, एशिया, उत्तरी अफ्रीका और प्रशांत क्षेत्र को झकझोर दिया, जिसमें अनुमानतः 7 से 8.5 करोड़ लोगों की जान गई। स्टालिनग्राद, मिडवे और 6 जून 1944 के डी-डे (नॉर्मंडी लैंडिंग) ने युद्ध का रुख मित्र राष्ट्रों के पक्ष में मोड़ दिया।", "युद्ध के दौरान नाज़ी शासन ने होलोकॉस्ट जैसा अमानवीय नरसंहार किया। मई 1945 में जर्मनी ने आत्मसमर्पण किया और अगस्त 1945 में हिरोशिमा व नागासाकी पर परमाणु बम गिराए जाने के बाद जापान के आत्मसमर्पण से युद्ध समाप्त हुआ।"], "ur": ["1940 سے 1945 تک دوسری جنگِ عظیم نے یورپ، ایشیا، شمالی افریقہ اور بحرالکاہل کو لپیٹ میں لے لیا، جس میں تقریباً 7 سے 8.5 کروڑ انسان ہلاک ہوئے۔ اسٹالن گراڈ، مڈوے اور 1944 کے ڈی ڈے نے جنگ کا رخ اتحادیوں کے حق میں موڑ دیا۔", "مئی 1945 میں جرمنی نے ہتھیار ڈالے، اور اگست 1945 میں ہیروشیما اور ناگاساکی پر ایٹم بم گرائے جانے کے بعد جاپان کے ہتھیار ڈالنے سے جنگ ختم ہوئی اور ایٹمی دور کا آغاز ہوا۔"]}}, {"heading": {"en": "2. Rebuilding World Order: The UN, Bretton Woods & Human Rights", "hi": "2. नई विश्व व्यवस्था: संयुक्त राष्ट्र और मानवाधिकार", "ur": "2. نیا عالمی نظام: اقوامِ متحدہ اور انسانی حقوق"}, "paragraphs": {"en": ["Determined never to repeat the catastrophe of two world wars, Allied leaders designed a new institutional architecture for global governance. At the 1944 Bretton Woods Conference in New Hampshire, delegates created the International Monetary Fund (IMF) and the World Bank to stabilize currencies and finance postwar reconstruction. In October 1945, fifty-one founding nations ratified the United Nations Charter in San Francisco, replacing the failed League of Nations with the UN General Assembly and Security Council.", "Legal accountability also entered a new era during the Nuremberg Trials (1945–1946) and Tokyo Trials, which established that individuals—even heads of state—could be prosecuted for war crimes and crimes against humanity. On December 10, 1948, guided by a drafting committee chaired by Eleanor Roosevelt and including global voices such as Hansa Mehta of India, the UN General Assembly adopted the Universal Declaration of Human Rights—a foundational global covenant affirming dignity and equality for every person."], "hi": ["दो विश्व युद्धों की त्रासदी के बाद विश्व नेताओं ने 1944 के ब्रेटन वुड्स सम्मेलन में IMF और विश्व बैंक की स्थापना की। अक्टूबर 1945 में 51 संस्थापक देशों ने संयुक्त राष्ट्र (UN) चार्टर को मंजूरी दी।", "नूर्नबर्ग मुकदमों ने युद्ध अपराधों के लिए व्यक्तिगत जवाबदेही तय की। 10 दिसंबर 1948 को संयुक्त राष्ट्र महासभा ने मानवाधिकारों की सार्वभौम घोषणा (UDHR) को अपनाया, जिसमें भारत की हंसा मेहता सहित कई वैश्विक प्रतिनिधियों का योगदान रहा।"], "ur": ["دو عالمی جنگوں کی تباہی کے بعد 1944 میں آئی ایم ایف اور ورلڈ بینک قائم کیے گئے، اور اکتوبر 1945 میں 51 ممالک نے اقوامِ متحدہ کا چارٹر منظور کیا۔", "10 دسمبر 1948 کو اقوامِ متحدہ کی جنرل اسمبلی نے انسانی حقوق کا عالمی منشور (UDHR) منظور کیا، جو آج بھی انسانی وقار اور مساوات کی بنیادی دستاویز ہے۔"]}}, {"heading": {"en": "3. The Wave of Decolonization & Birth of New Nations", "hi": "3. उपनिवेशवाद का अंत और नए राष्ट्रों का उदय", "ur": "3. استعمار کا خاتمہ اور نئے ممالک کا قیام"}, "paragraphs": {"en": ["World War II fatally weakened European colonial empires. Nowhere was the historic shift more dramatic than in South Asia. Following the 1942 Quit India Movement and intense postwar negotiations, British rule ended in August 1947 with the independence and partition of British India into two sovereign nations: India and Pakistan. While independence fulfilled generations of struggle, the partition triggered one of the largest mass migrations and communal tragedies in human history, leaving profound geopolitical legacies across the subcontinent.", "Across Asia, the decolonization tide swept rapidly forward: the Philippines gained independence in 1946, Burma (Myanmar) and Ceylon (Sri Lanka) in 1948, and Indonesia achieved formal recognition of its independence from the Netherlands in 1949. In the Middle East, the State of Israel was declared in May 1948, sparking the first Arab-Israeli war and the displacement of hundreds of thousands of Palestinians—initiating a conflict that remains central to global diplomacy. In October 1949, following victory in the Chinese Civil War, Mao Zedong proclaimed the People's Republic of China in Beijing."], "hi": ["द्वितीय विश्व युद्ध ने यूरोपीय उपनिवेशवाद की कमर तोड़ दी। 1942 के भारत छोड़ो आंदोलन के बाद अगस्त 1947 में ब्रिटिश शासन समाप्त हुआ और भारत व पाकिस्तान दो स्वतंत्र राष्ट्र बने—हालांकि विभाजन ने भयंकर विस्थापन और त्रासदी को भी जन्म दिया।", "फिलीपींस (1946), बर्मा व श्रीलंका (1948) और इंडोनेशिया (1949) भी स्वतंत्र हुए। मई 1948 में इज़राइल की स्थापना हुई और अक्टूबर 1949 में माओ ज़ेडॉन्ग ने बीजिंग में पीपुल्स रिपब्लिक ऑफ चाइना की घोषणा की।"], "ur": ["دوسری جنگِ عظیم نے یورپی نوآبادیاتی نظام کو کمزور کر دیا۔ اگست 1947 میں برطانوی راج کے خاتمے کے ساتھ بھارت اور پاکستان دو آزاد ریاستیں بنیں، تاہم تقسیم کے دوران تاریخ کی سب سے بڑی ہجرت اور جانی نقصان پیش آیا۔", "فلپائن (1946)، برما و سری لنکا (1948) اور انڈونیشیا (1949) آزاد ہوئے، جبکہ مئی 1948 میں اسرائیل کا قیام اور اکتوبر 1949 میں عوامی جمہوریہ چین کا اعلان ہوا۔"]}}, {"heading": {"en": "4. Dawn of the Cold War & Divided Europe", "hi": "4. शीत युद्ध का उदय और विभाजित यूरोप", "ur": "4. سرد جنگ کا آغاز اور تقسیم شدہ یورپ"}, "paragraphs": {"en": ["The wartime alliance between the United States and the Soviet Union dissolved almost as soon as Nazi Germany fell. Winston Churchill warned in 1946 that an 'Iron Curtain' had descended across Europe, dividing Soviet-aligned Eastern Europe from democratic Western Europe. In 1947, President Harry S. Truman articulated the Truman Doctrine of containing Soviet expansion, accompanied by the Marshall Plan—an ambitious American aid program that poured over $13 billion into rebuilding Western European economies.", "Tensions peaked during the Berlin Blockade (1948–1949), when Western Allies airlifted millions of tons of food and fuel into West Berlin for nearly a year. In April 1949, Western nations formed the North Atlantic Treaty Organization (NATO) for collective defense, and Germany formally split into West Germany and East Germany. When the Soviet Union tested its first atomic bomb in August 1949, the superpower nuclear arms race had officially begun."], "hi": ["युद्ध के तुरंत बाद अमेरिका और सोवियत संघ के बीच वैचारिक टकराव शीत युद्ध (Cold War) में बदल गया। 1947 में अमेरिका ने पश्चिमी यूरोप के पुनर्निर्माण के लिए मार्शल प्लान शुरू किया।", "1948–1949 की बर्लिन नाकेबंदी के बाद अप्रैल 1949 में NATO की स्थापना हुई, जर्मनी पूर्वी और पश्चिमी भागों में बँट गया, और अगस्त 1949 में सोवियत परमाणु परीक्षण के साथ परमाणु हथियारों की होड़ शुरू हो गई।"], "ur": ["جنگ کے فوراً بعد امریکہ اور سوویت یونین کے درمیان سرد جنگ شروع ہو گئی۔ 1947 میں امریکہ نے مغربی یورپ کی بحالی کے لیے مارشل پلان شروع کیا۔", "1948–1949 کے برلن بحران کے بعد اپریل 1949 میں نیٹو قائم ہوا، جرمنی دو حصوں میں بٹ گیا اور اگست 1949 میں سوویت ایٹمی تجربے سے ایٹمی دوڑ شروع ہو گئی۔"]}}, {"heading": {"en": "5. Wartime Innovation: Computers, Penicillin & The Transistor", "hi": "5. कंप्यूटर, पेनिसिलिन और ट्रांजिस्टर का आविष्कार", "ur": "5. کمپیوٹر، پینسلین اور ٹرانزسٹر کی ایجاد"}, "paragraphs": {"en": ["Wartime urgency accelerated science at breathtaking speed. Codebreaking at Britain's Bletchley Park—featuring Alan Turing and the Colossus electronic computer—alongside America's ENIAC (1945) launched the modern digital computing era. Mass production of penicillin transformed battlefield and civilian medicine, slashing mortality from bacterial infections.", "In December 1947, John Bardeen, Walter Brattain, and William Shockley at Bell Labs invented the transistor—arguably the single most important invention of the 20th century, destined to shrink room-sized computers into pocket smartphones. Meanwhile, aerospace leaped forward with operational jet aircraft, German V-2 rockets that laid the technical groundwork for future spaceflight, and Chuck Yeager breaking the sound barrier in October 1947."], "hi": ["युद्धकालीन आवश्यकताओं ने विज्ञान को अभूतपूर्व गति दी। ब्लेचले पार्क में कोलोसस और 1945 में ENIAC ने इलेक्ट्रॉनिक कंप्यूटर युग शुरू किया। पेनिसिलिन के बड़े पैमाने पर उत्पादन ने लाखों जानें बचाईं।", "दिसंबर 1947 में बेल लैब्स में ट्रांजिस्टर का आविष्कार हुआ, जिसने भविष्य के स्मार्टफोन और माइक्रोचिप्स की नींव रखी। अक्टूबर 1947 में चक येगर ने ध्वनि की गति की बाधा को तोड़ा।"], "ur": ["جنگ کے دوران سائنسی ایجادات میں تیزی آئی۔ 1945 میں ENIAC کمپیوٹر اور پینسلین کی بڑے پیمانے پر تیاری نے نئے دور کا آغاز کیا۔", "دسمبر 1947 میں بیل لیبز میں ٹرانزسٹر ایجاد ہوا، جو جدید الیکٹرانکس اور اسمارٹ فونز کی بنیاد بنا، جبکہ اکتوبر 1947 میں آواز کی رفتار کا ریکارڈ ٹوٹا۔"]}}, {"heading": {"en": "6. Culture, Resilience & The Hinge of Modern History", "hi": "6. संस्कृति, मानवीय साहस और आधुनिक इतिहास का मोड़", "ur": "6. ثقافت اور جدید تاریخ کا فیصلہ کن موڑ"}, "paragraphs": {"en": ["Culture in the 1940s wrestled with trauma, courage, and hope. Film noir captured postwar shadows alongside timeless classics like Casablanca (1942) and Italian Neorealism's Bicycle Thieves (1948). In literature, Anne Frank's diary (published 1947) preserved an unforgettable human voice from the Holocaust, while George Orwell warned of totalitarian surveillance in Animal Farm (1945) and Nineteen Eighty-Four (1949).", "In sports, Jackie Robinson broke Major League Baseball's color barrier in 1947, advancing the struggle for civil rights. By the end of 1949, humanity stood battered yet transformed—armed with international human rights norms, electronic computers, and newly independent nations ready to chart the second half of the twentieth century."], "hi": ["1940 के दशक की कला और साहित्य ने युद्ध की पीड़ा और मानवीय आशा को व्यक्त किया। 'कैसाब्लांका' (1942), ऐनी फ्रैंक की डायरी (1947) और जॉर्ज ऑरवेल के '1984' (1949) ने विश्व साहित्य को अमर कृतियाँ दीं।", "1949 के अंत तक विश्व मानवाधिकार मानकों, नए स्वतंत्र देशों और डिजिटल कंप्यूटरों के साथ 20वीं सदी के नए अध्याय में प्रवेश कर चुका था।"], "ur": ["1940 کی دہائی کے ادب اور سنیما نے جنگ کے زخموں اور امید کو بیان کیا۔ این فرینک کی ڈائری (1947) اور جارج آرویل کا ناول '1984' (1949) عالمی ادب کا لازوال حصہ بنے۔", "1949 کے اختتام تک دنیا نئی آزاد ریاستوں، انسانی حقوق کے منشور اور جدید کمپیوٹنگ کے ساتھ نئے دور میں داخل ہو چکی تھی۔"]}}]}, {"id": "1950s", "years": "1950 – 1959", "icon": "🛰️", "title": {"en": "The 1950s — Postwar Boom, DNA, Civil Rights & Sputnik", "hi": "1950 का दशक — युद्धोत्तर समृद्धि, डीएनए और अंतरिक्ष युग की शुरुआत", "ur": "1950 کی دہائی — معاشی ترقی، ڈی این اے اور خلائی دور کا آغاز"}, "subtitle": {"en": "The Korean War, Bandung Non-Aligned solidarity, the DNA double helix, Mount Everest, rock 'n' roll, and the launch of Sputnik.", "hi": "कोरियाई युद्ध, बांडुंग सम्मेलन, डीएनए की खोज, एवरेस्ट विजय, रॉक एंड रोल और स्पुतनिक उपग्रह।", "ur": "کوریائی جنگ، بانڈنگ کانفرنس، ڈی این اے کی دریافت، ماؤنٹ ایورسٹ کی فتح اور اسپوتنک سیٹلائٹ۔"}, "highlights": [{"year": "1950", "en": "India adopts its Republican Constitution; Korean War begins", "hi": "भारत का संविधान लागू; कोरियाई युद्ध की शुरुआत", "ur": "بھارت کا آئین نافذ؛ کوریائی جنگ کا آغاز"}, {"year": "1953", "en": "DNA double helix revealed; Hillary & Tenzing summit Everest", "hi": "डीएनए संरचना की खोज; हिलेरी व तेनजिंग की एवरेस्ट विजय", "ur": "ڈی این اے کی ساخت دریافت؛ ایورسٹ سر ہوا"}, {"year": "1955", "en": "Bandung Conference & Montgomery Bus Boycott", "hi": "बांडुंग सम्मेलन और मोंटगोमरी बस बहिष्कार", "ur": "بانڈنگ کانفرنس اور شہری حقوق کی تحریک"}, {"year": "1957", "en": "Sputnik 1 launches the Space Age; Treaty of Rome signed", "hi": "स्पुतनिक-1 से अंतरिक्ष युग शुरू; रोम की संधि", "ur": "اسپوتنک-1 سے خلائی دور شروع؛ یورپی معاہدہ"}], "chapters": [{"heading": {"en": "1. Cold War Flashpoints & The Birth of the Non-Aligned World", "hi": "1. शीत युद्ध के मोर्चे और गुटनिरपेक्ष आंदोलन की नींव", "ur": "1. سرد جنگ کے محاذ اور غیر جانبدار تحریک"}, "paragraphs": {"en": ["The 1950s cemented the bipolar structure of the Cold War while simultaneously witnessing newly independent nations assert an independent voice. In June 1950, the Korean War erupted when North Korean forces crossed the 38th parallel, drawing United Nations troops led by the United States and later Chinese forces into three years of devastating combat before the 1953 armistice left the peninsula divided. In Europe, the Soviet Union responded to West Germany's entry into NATO by forming the Warsaw Pact in 1955, and crushed the Hungarian Revolution of 1956 with tanks—demonstrating the rigid limits of the Eastern Bloc.", "Yet the decade was equally defined by the rise of the Global South. On January 26, 1950, India inaugurated its democratic constitution, holding the largest free election in history in 1951–1952. In April 1955, leaders of twenty-nine Asian and African nations—including Jawaharlal Nehru, Sukarno, Zhou Enlai, and Gamal Abdel Nasser—gathered at the Bandung Conference in Indonesia, championing decolonization, peaceful coexistence, and independence from both superpower blocs. In 1956, Nasser's nationalization of the Suez Canal and the ensuing Suez Crisis signaled the decisive twilight of British and French imperial power in the Middle East, while Ghana became sub-Saharan Africa's first newly independent nation in 1957 under Kwame Nkrumah. In January 1959, Fidel Castro's revolution triumphed in Cuba, bringing Cold War rivalry into the Western Hemisphere."], "hi": ["1950 के दशक में शीत युद्ध की दो ध्रुवीय व्यवस्था मजबूत हुई। 1950–1953 के कोरियाई युद्ध ने कोरियाई प्रायद्वीप को विभाजित रखा और 1955 में सोवियत संघ ने वारसा पैक्ट बनाया।", "वहीं 26 जनवरी 1950 को भारत का संविधान लागू हुआ। अप्रैल 1955 में इंडोनेशिया के बांडुंग सम्मेलन में एशिया और अफ्रीका के 29 देशों ने गुटनिरपेक्षता और उपनिवेशवाद-विरोधी एकता की नींव रखी। 1956 का स्वेज़ संकट, 1957 में घाना की स्वतंत्रता और 1959 की क्यूबा क्रांति इस दशक की प्रमुख राजनीतिक घटनाएँ रहीं।"], "ur": ["1950 کی دہائی میں سرد جنگ مزید گہری ہوئی اور 1950–1953 کی کوریائی جنگ کے بعد جزیرہ نما کوریا تقسیم رہا۔ 1955 میں سوویت یونین نے وارسا پیکٹ تشکیل دیا۔", "دوسری جانب 26 جنوری 1950 کو بھارت کا آئین نافذ ہوا اور اپریل 1955 کی بانڈنگ کانفرنس نے ایشیا و افریقہ کے نئے آزاد ممالک کو متحد کیا۔ 1956 کا سویز بحران، 1957 میں گھانا کی آزادی اور 1959 کا کیوبن انقلاب نمایاں واقعات تھے۔"]}}, {"heading": {"en": "2. Decoding Life & Conquering Earth's Highest Peak", "hi": "2. जीवन के रहस्य (डीएनए) और एवरेस्ट पर विजय", "ur": "2. ڈی این اے کا راز اور ماؤنٹ ایورسٹ کی فتح"}, "paragraphs": {"en": ["Scientific and exploratory triumphs electrified the human imagination throughout the 1950s. In April 1953, James Watson and Francis Crick published the double-helix structure of DNA, building crucially upon Rosalind Franklin's X-ray diffraction Photo 51 and Maurice Wilkins's work—unlocking the molecular code of heredity and laying the foundation for modern genetics and biotechnology.", "Just weeks later, on May 29, 1953, New Zealand mountaineer Edmund Hillary and Nepali-Indian Sherpa Tenzing Norgay stood atop Mount Everest (8,848 meters), achieving one of exploration's ultimate milestones. In medicine, Jonas Salk introduced the inactivated polio vaccine in 1955, followed by Albert Sabin's oral vaccine, rescuing millions of children worldwide from paralysis. Meanwhile, in 1958, Jack Kilby and Robert Noyce independently invented the integrated circuit (microchip), setting electronics on an exponential trajectory."], "hi": ["अप्रैल 1953 में रोजालिंड फ्रैंकलिन के एक्स-रे डेटा के आधार पर जेम्स वाटसन और फ्रांसिस क्रिक ने डीएनए की डबल-हेलिक्स संरचना प्रकाशित की, जिससे आधुनिक आनुवंशिकी का जन्म हुआ।", "29 मई 1953 को एडमंड हिलेरी और तेनजिंग नोर्गे ने माउंट एवरेस्ट फतह किया। 1955 में जोनास साल्क का पोलियो टीका लाखों बच्चों के लिए वरदान बना, और 1958 में इंटीग्रेटेड सर्किट (माइक्रोचिप) का आविष्कार हुआ।"], "ur": ["اپریل 1953 میں روزالینڈ فرینکلن کے ڈیٹا کی مدد سے واٹسن اور کرک نے ڈی این اے کی دوہری ساخت دریافت کی، جس نے جدید جینیات کی بنیاد رکھی۔", "29 مئی 1953 کو ایڈمنڈ ہلیری اور تینزنگ نورگے نے ماؤنٹ ایورسٹ سر کیا۔ 1955 میں پولیو ویکسین متعارف ہوئی اور 1958 میں انٹیگریٹڈ سرکٹ (مائیکرو چپ) ایجاد ہوا۔"]}}, {"heading": {"en": "3. Sputnik & The Opening of the Space Age", "hi": "3. स्पुतनिक और अंतरिक्ष युग का शुभारंभ", "ur": "3. اسپوتنک اور خلائی دور کا آغاز"}, "paragraphs": {"en": ["On October 4, 1957, a beach-ball-sized polished metal sphere emitting steady radio beeps orbited Earth every ninety-six minutes. Launched by the Soviet Union, Sputnik 1 became humanity's first artificial satellite, stunning the world and igniting the Space Race. A month later, Sputnik 2 carried the dog Laika into orbit. In 1958, the United States launched Explorer 1—which discovered Earth's Van Allen radiation belts—and established NASA to coordinate civilian space exploration.", "Beyond spaceflight, the 1950s reshaped global aviation and energy: commercial jetliners such as the de Havilland Comet and Boeing 707 (1958) cut intercontinental travel times in half, while the first civilian nuclear power stations began feeding electricity grids in Obninsk (USSR, 1954) and Calder Hall (UK, 1956)."], "hi": ["4 अक्टूबर 1957 को सोवियत संघ ने मानव इतिहास का पहला कृत्रिम उपग्रह 'स्पुतनिक-1' प्रक्षेपित किया, जिससे अंतरिक्ष युग और स्पेस रेस की शुरुआत हुई। 1958 में अमेरिका ने एक्सप्लोरर-1 लॉन्च किया और NASA की स्थापना की।", "वाणिज्यिक जेट विमानों (बोइंग 707, 1958) ने महाद्वीपों की दूरी आधी कर दी और दुनिया के पहले नागरिक परमाणु ऊर्जा संयंत्र शुरू हुए।"], "ur": ["4 اکتوبر 1957 کو سوویت یونین نے انسانی تاریخ کا پہلا مصنوعی سیارہ اسپوتنک-1 خلا میں بھیجا، جس سے خلائی دور کا آغاز ہوا۔ 1958 میں امریکہ نے ایکسپلورر-1 لانچ کیا اور ناسا (NASA) قائم کیا۔", "اسی دہائی میں کمرشل جیٹ طیاروں نے عالمی سفر کو تیز تر بنایا اور پہلے سول نیوکلیئر پاور پلانٹس فعال ہوئے۔"]}}, {"heading": {"en": "4. Economic Miracles, European Integration & Suburban Life", "hi": "4. आर्थिक चमत्कार, यूरोपीय एकता और उपनगरों का विस्तार", "ur": "4. معاشی بحالی اور یورپی اتحاد کی بنیاد"}, "paragraphs": {"en": ["Economically, the 1950s inaugurated a golden era of postwar growth. West Germany's Wirtschaftswunder (economic miracle) and Japan's rapid industrial resurgence rebuilt war-shattered economies into manufacturing powerhouses. Determined to make future European wars economically impossible, six Western European nations signed the Treaty of Rome in March 1957, founding the European Economic Community—the direct forerunner of the European Union.", "In the United States, the Baby Boom, rising real wages, the GI Bill, and the 1956 Interstate Highway Act fueled suburban homeownership and car culture. Simultaneously, television moved from a rare novelty to the glowing centerpiece of millions of households, reshaping advertising, family routines, and political campaigning."], "hi": ["1950 का दशक युद्धोत्तर आर्थिक पुनरुत्थान का स्वर्ण काल था। पश्चिमी जर्मनी और जापान ने तीव्र औद्योगिक विकास किया। मार्च 1957 में रोम की संधि के साथ यूरोपीय आर्थिक समुदाय (यूरोपीय संघ का पूर्ववर्ती) बना।", "अमेरिका में हाईवे नेटवर्क, उपनगरीय विस्तार और टेलीविज़न के प्रसार ने आम जीवनशैली और राजनीति को पूरी तरह बदल दिया।"], "ur": ["مغربی جرمنی اور جاپان نے جنگ کے بعد حیرت انگیز معاشی ترقی کی۔ مارچ 1957 میں معاہدۂ روم کے ذریعے یورپی اقتصادی کمیونٹی کی بنیاد رکھی گئی جو بعد میں یورپی یونین بنی۔", "امریکہ میں شاہراہوں کے جال اور ٹیلی ویژن کے گھروں تک پہنچنے نے روزمرہ زندگی اور میڈیا کی شکل بدل دی۔"]}}, {"heading": {"en": "5. Civil Rights Awakening & Youth Cultural Revolution", "hi": "5. नागरिक अधिकार आंदोलन और युवा संस्कृति की क्रांति", "ur": "5. شہری حقوق کی تحریک اور نوجوانوں کی ثقافت"}, "paragraphs": {"en": ["Beneath the placid surface of suburban prosperity, moral courage challenged entrenched injustice. In 1954, the US Supreme Court ruled in Brown v. Board of Education that racial segregation in public schools was unconstitutional. In December 1955, Rosa Parks refused to surrender her bus seat in Montgomery, Alabama, sparking a year-long boycott led by a young pastor named Dr. Martin Luther King Jr.—propelling the modern Civil Rights Movement onto the national stage.", "Culture simultaneously discovered the teenager as a distinct creative force. Drawing from rhythm and blues, gospel, and country roots, pioneers like Chuck Berry, Little Richard, Buddy Holly, and Elvis Presley electrified the world with rock 'n' roll. In world cinema, Akira Kurosawa's Seven Samurai (1954), Satyajit Ray's Pather Panchali (1955), and Ingmar Bergman elevated filmmaking into transcendent global art."], "hi": ["1954 में अमेरिकी सुप्रीम कोर्ट ने स्कूलों में नस्लीय अलगाव को असंवैधानिक घोषित किया और दिसंबर 1955 में रोज़ा पार्क्स के साहस ने डॉ. मार्टिन लूथर किंग जूनियर के नेतृत्व में नागरिक अधिकार आंदोलन को नई गति दी।", "संगीत में चक बेरी और एल्विस प्रेस्ली ने रॉक एंड रोल की लहर चलाई। विश्व सिनेमा में अकीरा कुरोसावा की 'सेवन समुराई' (1954) और सत्यजीत रे की 'पाथेर पांचाली' (1955) ने कलात्मक ऊँचाइयाँ स्थापित कीं।"], "ur": ["1954 کے عدالتی فیصلے اور دسمبر 1955 میں روزا پارکس کے جرات مندانہ اقدام نے ڈاکٹر مارٹن لوتھر کنگ جونیئر کی قیادت میں شہری حقوق کی تحریک کو عالمی سطح پر اجاگر کیا۔", "موسیقی میں راک اینڈ رول مقبول ہوا، جبکہ عالمی سنیما میں اکیرا کورو ساوا کی 'سیون سمورائی' (1954) اور ستیہ جیت رے کی 'پتھیر پنچالی' (1955) نے نئے معیار قائم کیے۔"]}}, {"heading": {"en": "6. Legacy of the 1950s", "hi": "6. 1950 के दशक की विरासत", "ur": "6. 1950 کی دہائی کا ورثہ"}, "paragraphs": {"en": ["The 1950s built the physical, scientific, and geopolitical infrastructure of the modern world: satellites overhead, microchips inside circuits, vaccines guarding childhood, European unity taking root, and newly sovereign nations asserting their dignity. It also accumulated immense social and geopolitical pressures that would burst dramatically into the open during the 1960s."], "hi": ["1950 के दशक ने उपग्रहों, माइक्रोचिप, पोलियो टीके, यूरोपीय एकता और गुटनिरपेक्ष राष्ट्रों की नींव रखकर आधुनिक दुनिया का ढाँचा तैयार किया, जिसने 1960 के दशक के बड़े परिवर्तनों का मंच बनाया।"], "ur": ["1950 کی دہائی نے سیٹلائٹس، مائیکرو چپ، ویکسین اور نئے آزاد ممالک کے ساتھ جدید دنیا کا ڈھانچہ استوار کیا، جس نے 1960 کی دہائی کے بڑے انقلابات کی راہ ہموار کی۔"]}}]}, {"id": "1960s", "years": "1960 – 1969", "icon": "🌕", "title": {"en": "The 1960s — Moon Landing, Civil Rights & Global Upheaval", "hi": "1960 का दशक — चाँद पर मानव कदम, मानवाधिकार और सांस्कृतिक क्रांति", "ur": "1960 کی دہائی — چاند پر انسان کا قدم، شہری حقوق اور عالمی بیداری"}, "subtitle": {"en": "The Year of Africa, the Cuban Missile Crisis, historic Civil Rights Acts, youth counterculture, ARPANET, and Apollo 11.", "hi": "अफ्रीका का स्वतंत्रता वर्ष, क्यूबा मिसाइल संकट, नागरिक अधिकार कानून, अर्पानेट और अपोलो 11 चंद्र मिशन।", "ur": "افریقہ کی آزادی، کیوبا میزائل بحران، شہری حقوق کے قوانین، آرپانیٹ اور اپولو 11 مشن۔"}, "highlights": [{"year": "1960", "en": "Year of Africa: 17 African nations gain independence", "hi": "अफ्रीका का वर्ष: 17 अफ्रीकी देशों को स्वतंत्रता मिली", "ur": "افریقہ کا سال: 17 افریقی ممالک آزاد ہوئے"}, {"year": "1962", "en": "Cuban Missile Crisis brings world to nuclear brink", "hi": "क्यूबा मिसाइल संकट ने विश्व को परमाणु युद्ध के कगार पर ला दिया", "ur": "کیوبا میزائل بحران میں دنیا ایٹمی جنگ کے دہانے پر"}, {"year": "1964", "en": "US Civil Rights Act signed into law", "hi": "अमेरिका में ऐतिहासिक नागरिक अधिकार अधिनियम पारित", "ur": "امریکہ میں شہری حقوق کا تاریخی قانون نافذ"}, {"year": "1969", "en": "Apollo 11 lands on the Moon; first ARPANET message sent", "hi": "अपोलो 11 चाँद पर उतरा; पहला ARPANET संदेश भेजा गया", "ur": "اپولو 11 چاند پر اترا؛ انٹرنیٹ کی بنیاد آرپانیٹ قائم"}], "chapters": [{"heading": {"en": "1. The Year of Africa & Cold War Brinkmanship", "hi": "1. अफ्रीका की आज़ादी और शीत युद्ध के संकट", "ur": "1. افریقہ کی آزادی اور سرد جنگ کے نازک لمحات"}, "paragraphs": {"en": ["The 1960s burst open with one of the greatest waves of national liberation in history. In 1960 alone—known as the 'Year of Africa'—seventeen African nations, including Nigeria, Senegal, Congo, and Cameroon, achieved independence from European colonial powers, followed by Algeria's hard-won freedom in 1962 and Kenya's in 1963. Yet independence unfolded amid fierce Cold War maneuvering.", "In August 1961, East Germany erected the Berlin Wall overnight, turning a divided city into the starkest physical symbol of ideological separation. Fourteen months later, in October 1962, the Cuban Missile Crisis pushed humanity closer to nuclear annihilation than at any other moment in history. Over thirteen tense days, President John F. Kennedy and Soviet Premier Nikita Khrushchev negotiated a back-channel settlement—removing Soviet missiles from Cuba and US missiles from Turkey—and subsequently installed a direct Washington-Moscow hotline alongside the 1963 Partial Nuclear Test Ban Treaty.", "Elsewhere, regional conflicts escalated dramatically. The Vietnam War widened into a massive, polarizing struggle involving hundreds of thousands of American troops; the 1967 Six-Day War redrew the political map of the Middle East; and in China, Mao Zedong launched the Cultural Revolution (1966), unleashing a decade of profound social and political upheaval."], "hi": ["1960 को 'अफ्रीका का वर्ष' कहा जाता है, जब नाइजीरिया, सेनेगल और कांगो सहित 17 अफ्रीकी देशों को स्वतंत्रता मिली। अगस्त 1961 में बर्लिन की दीवार खड़ी की गई, जो शीत युद्ध के विभाजन का प्रतीक बनी।", "अक्टूबर 1962 का क्यूबा मिसाइल संकट दुनिया को परमाणु युद्ध के सबसे करीब ले आया, जिसे कूटनीति से टाला गया। वियतनाम युद्ध का विस्तार, 1967 का मध्य-पूर्व युद्ध और चीन की सांस्कृतिक क्रांति (1966) इस दशक की प्रमुख राजनीतिक घटनाएँ थीं।"], "ur": ["1960 کو 'افریقہ کا سال' کہا جاتا ہے جب 17 افریقی ممالک آزاد ہوئے۔ اگست 1961 میں دیوارِ برلن تعمیر کی گئی جو سرد جنگ کی تقسیم کی علامت بن گئی۔", "اکتوبر 1962 کے کیوبا میزائل بحران نے دنیا کو ایٹمی تباہی کے قریب پہنچا دیا، جسے سفارت کاری سے حل کیا گیا۔ ویتنام جنگ، 1967 کی مشرقِ وسطیٰ کی جنگ اور چین کا ثقافتی انقلاب اس دہائی کے بڑے واقعات تھے۔"]}}, {"heading": {"en": "2. Civil Rights, Equality & Global Protest Movements", "hi": "2. नागरिक अधिकार, समानता और वैश्विक जन-आंदोलन", "ur": "2. شہری حقوق اور عالمی عوامی تحریکیں"}, "paragraphs": {"en": ["The 1960s was a decade of courageous moral awakening. In the United States, the Civil Rights Movement reached historic milestones through Freedom Rides, the 1963 March on Washington—where Dr. Martin Luther King Jr. delivered his 'I Have a Dream' address—and the Selma-to-Montgomery marches. These non-violent campaigns secured the Civil Rights Act of 1964 and the Voting Rights Act of 1965, dismantling legalized Jim Crow segregation.", "In South Africa, Nelson Mandela was sentenced to life imprisonment at the 1964 Rivonia Trial, becoming the world's foremost symbol of resistance against apartheid. Meanwhile, 1968 became a year of global upheaval: students and workers shook Paris in May 1968, reformers attempted 'socialism with a human face' during the Prague Spring before Soviet tanks intervened, and tragic assassinations claimed both Martin Luther King Jr. and Robert F. Kennedy. At the same time, second-wave feminism and early environmental consciousness—sparked by Rachel Carson's Silent Spring (1962)—began transforming public law and everyday awareness."], "hi": ["1963 में वाशिंगटन मार्च में डॉ. मार्टिन लूथर किंग जूनियर के 'आई हैव ए ड्रीम' भाषण और अहिंसक आंदोलनों ने अमेरिका में 1964 का नागरिक अधिकार अधिनियम और 1965 का मताधिकार अधिनियम सुनिश्चित किया।", "1964 में दक्षिण अफ्रीका में नेल्सन मंडेला को आजीवन कारावास हुआ। 1962 में राचेल कार्सन की पुस्तक 'साइलेंट स्प्रिंग' ने आधुनिक पर्यावरण आंदोलन की शुरुआत की, और 1968 में पेरिस से प्राग तक छात्र और नागरिक आंदोलन गूँजे।"], "ur": ["1963 میں واشنگٹن مارچ اور ڈاکٹر مارٹن لوتھر کنگ کے تاریخی خطاب نے امریکہ میں 1964 کے شہری حقوق اور 1965 کے ووٹنگ رائٹس قوانین کی منظوری ممکن بنائی۔", "1964 میں جنوبی افریقہ میں نیلسن منڈیلا کو قید کیا گیا، 1962 کی کتاب 'سائلنٹ اسپرنگ' نے ماحولیاتی تحفظ کی تحریک شروع کی، اور 1968 میں دنیا بھر میں عوامی و طلبہ تحریکیں ابھریں۔"]}}, {"heading": {"en": "3. From Yuri Gagarin to Apollo 11: Humanity Reaches the Moon", "hi": "3. यूरी गागरिन से अपोलो 11 तक: चाँद पर मानव के कदम", "ur": "3. یوری گاگرین سے اپولو 11 تک: چاند کی تسخیر"}, "paragraphs": {"en": ["In April 1961, Soviet cosmonaut Yuri Gagarin completed a 108-minute orbit of Earth aboard Vostok 1, becoming the first human in space; two years later, Valentina Tereshkova became the first woman to fly into orbit (1963). Determined to answer with an audacious vision, President Kennedy pledged to land a human on the Moon before the decade ended.", "Hundreds of thousands of engineers, mathematicians—including pioneering figures like Katherine Johnson and Margaret Hamilton—and astronauts turned that pledge into reality. In December 1968, Apollo 8 orbited the Moon and captured 'Earthrise,' showing humanity our fragile blue planet suspended in cosmic darkness. Then, on July 20, 1969, over 600 million television viewers watched Neil Armstrong and Buzz Aldrin step onto the lunar surface during Apollo 11 while Michael Collins orbited above—one of the supreme achievements in human history."], "hi": ["अप्रैल 1961 में सोवियत अंतरिक्ष यात्री यूरी गागरिन अंतरिक्ष में जाने वाले पहले मानव बने, और 1963 में वेलेंटिना तेरेशकोवा पहली महिला अंतरिक्ष यात्री बनीं।", "20 जुलाई 1969 को अपोलो 11 मिशन के तहत नील आर्मस्ट्रांग और बज़ एल्ड्रिन ने चंद्रमा की सतह पर कदम रखे, जिसे दुनिया भर में 60 करोड़ से अधिक लोगों ने लाइव देखा।"], "ur": ["اپریل 1961 میں یوری گاگرین خلا میں جانے والے پہلے انسان اور 1963 میں ویلنٹینا تریشکووا پہلی خاتون بنیں۔", "20 جولائی 1969 کو اپولو 11 مشن کے دوران نیل آرمسٹرانگ اور بز ایلڈرن نے چاند کی سطح پر قدم رکھ کر انسانی تاریخ کا عظیم کارنامہ انجام دیا۔"]}}, {"heading": {"en": "4. Lasers, Heart Transplants, Green Revolution & ARPANET", "hi": "4. लेज़र, हृदय प्रत्यारोपण, हरित क्रांति और ARPANET", "ur": "4. لیزر، ہارٹ ٹرانسپلانٹ، سبز انقلاب اور آرپانیٹ"}, "paragraphs": {"en": ["While eyes looked skyward, earthly science scored transformative victories. Theodore Maiman demonstrated the first working laser in 1960; Dr. Christiaan Barnard performed the first successful human heart transplant in Cape Town in 1967; and physicists discovered the Cosmic Microwave Background in 1964, confirming the Big Bang theory.", "In agriculture, high-yielding wheat and rice varieties spearheaded by Norman Borlaug and Indian scientist M. S. Swaminathan launched the Green Revolution, averting widespread famine across South Asia and Mexico. And in October 1969, researchers at UCLA and Stanford transmitted the very first message across ARPANET—the modest packet-switched network that would evolve into the global Internet."], "hi": ["1960 में पहला कार्यशील लेज़र बना, 1964 में कॉस्मिक माइक्रोवेव बैकग्राउंड की खोज ने बिग बैंग सिद्धांत की पुष्टि की, और 1967 में डॉ. क्रिस्टियान बर्नार्ड ने पहला मानव हृदय प्रत्यारोपण किया।", "नॉर्मन बोरलॉग और एम. एस. स्वामीनाथन के प्रयासों से हरित क्रांति ने दक्षिण एशिया में खाद्य सुरक्षा सुनिश्चित की। अक्टूबर 1969 में ARPANET पर पहला संदेश भेजा गया, जो आधुनिक इंटरनेट की नींव बना।"], "ur": ["1960 میں لیزر ایجاد ہوا، 1964 میں بگ بینگ کے شواہد ملے اور 1967 میں پہلا کامیاب انسانی ہارٹ ٹرانسپلانٹ کیا گیا۔", "جنوبی ایشیا میں سبز انقلاب نے غذائی تحفظ کو مضبوط بنایا، اور اکتوبر 1969 میں آرپانیٹ (ARPANET) پر پہلا پیغام بھیجا گیا جو جدید انٹرنیٹ کی بنیاد بنا۔"]}}, {"heading": {"en": "5. Music, Counterculture & Global Pop Identity", "hi": "5. संगीत, युवा संस्कृति और वैश्विक पॉप कला", "ur": "5. موسیقی اور عالمی پاپ ثقافت کا انقلاب"}, "paragraphs": {"en": ["Few eras rival the 1960s in artistic energy. The Beatles, the Rolling Stones, Bob Dylan, Aretha Franklin, Jimi Hendrix, and Motown's powerhouse roster transformed popular music into poetry, protest, and studio innovation, culminating in the 1969 Woodstock festival. Pop Art—led by Andy Warhol—blurred boundaries between fine art and consumer culture, while global icons like Pelé in football and Muhammad Ali in boxing combined athletic genius with outspoken conviction."], "hi": ["संगीत और कला के क्षेत्र में द बीटल्स, बॉब डिलन, अरेथा फ्रैंकलिन और जिमी हेंड्रिक्स ने पॉप संस्कृति को नई दिशा दी, जिसकी परिणति 1969 के वुडस्टॉक उत्सव में हुई। खेल जगत में पेले और मुहम्मद अली ने अद्वितीय प्रभाव छोड़ा।"], "ur": ["موسیقی میں دی بیٹلز، باب ڈیلن اور جمی ہینڈرکس نے نئے رحجانات متعارف کرائے، جبکہ کھیلوں میں پیلے اور محمد علی عالمی علامت بن کر ابھرے۔"]}}, {"heading": {"en": "6. Why the 1960s Still Echoes Today", "hi": "6. 1960 के दशक की आज भी गूँजती विरासत", "ur": "6. 1960 کی دہائی کا آج تک قائم اثر"}, "paragraphs": {"en": ["The 1960s expanded the boundaries of what humanity believed possible—both outward into space and inward toward universal civil rights, environmental stewardship, and networked communication. Its twin symbols of 1969—a footprint on the Moon and the first packet sent over ARPANET—still define our aspirations in the twenty-first century."], "hi": ["1960 के दशक ने मानव संभावनाओं की सीमाएँ बदल दीं—बाहर अंतरिक्ष में चाँद तक और भीतर समानता, पर्यावरण संरक्षण और इंटरनेट की शुरुआती नींव तक।"], "ur": ["1960 کی دہائی نے انسانی امکانات کی حدود وسیع کر دیں—چاند پر انسانی قدم اور آرپانیٹ کا پہلا پیغام آج بھی ہماری جدید دنیا کی شناخت ہیں۔"]}}]}, {"id": "1970s", "years": "1970 – 1979", "icon": "🖥️", "title": {"en": "The 1970s — Oil Shocks, Microprocessors & Geopolitical Shifts", "hi": "1970 का दशक — तेल संकट, माइक्रोप्रोसेसर और भू-राजनीतिक बदलाव", "ur": "1970 کی دہائی — تیل کا بحران، مائیکرو پروسیسر اور نئے عالمی توازن"}, "subtitle": {"en": "Bangladesh's birth, OPEC oil shocks, détente, the first microprocessors and personal computers, Earth Day, and Voyager.", "hi": "बांग्लादेश का उदय, तेल संकट, पहला माइक्रोप्रोसेसर और पर्सनल कंप्यूटर, पृथ्वी दिवस और वॉयेजर अंतरिक्ष यान।", "ur": "بنگلہ دیش کا قیام، تیل کے بحران، مائیکرو پروسیسر، یومِ ارض اور وائجر خلائی مشن۔"}, "highlights": [{"year": "1971", "en": "Intel 4004 microprocessor debuts; Bangladesh gains independence", "hi": "इंटेल 4004 माइक्रोप्रोसेसर लॉन्च; बांग्लादेश की स्वतंत्रता", "ur": "انٹیل 4004 مائیکرو پروسیسر؛ بنگلہ دیش کا قیام"}, {"year": "1973", "en": "OPEC Oil Crisis reshapes global energy & inflation", "hi": "OPEC तेल संकट ने वैश्विक ऊर्जा और अर्थव्यवस्था को झकझोरा", "ur": "اوپیک تیل بحران نے عالمی معیشت کو متاثر کیا"}, {"year": "1977", "en": "Voyager 1 & 2 launch toward the outer planets; Apple II debuts", "hi": "वॉयेजर 1 और 2 प्रक्षेपित; एप्पल II कंप्यूटर आया", "ur": "وائجر 1 اور 2 خلا میں روانہ؛ ایپل II متعارف"}, {"year": "1979", "en": "Iranian Revolution & Camp David Egypt-Israel Peace Treaty", "hi": "ईरानी क्रांति और कैंप डेविड शांति समझौता", "ur": "ایرانی انقلاب اور کیمپ ڈیوڈ امن معاہدہ"}], "chapters": [{"heading": {"en": "1. Détente, New Nations & Seismic Geopolitical Shifts", "hi": "1. भू-राजनीतिक बदलाव और नए राष्ट्रों का उदय", "ur": "1. عالمی سیاست میں بڑے تغیرات"}, "paragraphs": {"en": ["The 1970s rearranged the global chessboard in ways few analysts had anticipated. In 1971, following a fierce liberation war in South Asia, Bangladesh emerged as an independent nation. In February 1972, US President Richard Nixon's historic visit to Beijing reopened diplomatic relations with China after more than two decades of estrangement, while SALT I arms-limitation talks ushered in a period of US-Soviet détente. In 1975, the Vietnam War finally ended with the reunification of Vietnam, and thirty-five nations signed the Helsinki Accords affirming European borders and human rights principles.", "The decade closed with monumental shifts across Asia and the Middle East. In 1978, Deng Xiaoping launched China's 'Reform and Opening-Up' policy, beginning an economic transformation that would lift hundreds of millions out of poverty. In 1979, Egypt and Israel signed the historic Camp David Peace Treaty—the first peace accord between Israel and an Arab state—while the Iranian Revolution overthrew the Shah and established an Islamic Republic. In December 1979, the Soviet Union invaded Afghanistan, ending détente and triggering a decade-long conflict."], "hi": ["1970 के दशक ने विश्व राजनीति का नक्शा बदल दिया। 1971 में दक्षिण एशिया में मुक्ति संग्राम के बाद बांग्लादेश एक स्वतंत्र राष्ट्र बना। 1972 में अमेरिकी राष्ट्रपति निक्सन की चीन यात्रा ने नई कूटनीतिक शुरुआत की और 1975 में वियतनाम युद्ध समाप्त हुआ।", "1978 में डेंग शियाओपिंग ने चीन के आर्थिक सुधार शुरू किए। 1979 में मिस्र-इज़राइल कैंप डेविड शांति समझौता, ईरानी क्रांति और दिसंबर 1979 में अफ़ग़ानिस्तान में सोवियत हस्तक्षेप जैसी निर्णायक घटनाएँ हुईं।"], "ur": ["1971 میں بنگلہ دیش ایک آزاد ملک بنا، 1972 میں امریکی صدر نکسن کے دورۂ چین نے سفارتی برف پگھلائی اور 1975 میں ویتنام جنگ ختم ہوئی۔", "1978 میں چین میں معاشی اصلاحات کا آغاز ہوا، جبکہ 1979 میں مصر-اسرائیل امن معاہدہ، ایرانی انقلاب اور افغانستان میں سوویت مداخلت نے عالمی سیاست کا رخ بدل دیا۔"]}}, {"heading": {"en": "2. End of the Gold Standard, Oil Shocks & Stagflation", "hi": "2. स्वर्ण मानक का अंत, तेल संकट और स्टैगफ्लेशन", "ur": "2. سونے کے معیار کا خاتمہ اور تیل کا بحران"}, "paragraphs": {"en": ["Economically, the 1970s shattered postwar assumptions of effortless growth. In August 1971, the United States ended the direct convertibility of the US dollar into gold, terminating the Bretton Woods fixed-exchange system and inaugurating today's era of floating currencies.", "Then came the 1973 Oil Crisis: during the October Yom Kippur War, Arab members of OPEC imposed an oil embargo and quadrupled crude prices within months. Long lines snaked outside filling stations, factories slowed, and Western economies were struck by 'stagflation'—a painful combination of stagnant growth and soaring inflation. A second oil shock in 1979 intensified the push toward fuel-efficient compact cars (boosting Japanese automakers globally), energy conservation, and early renewable research."], "hi": ["अगस्त 1971 में अमेरिका ने डॉलर को सोने से बदलने की व्यवस्था समाप्त कर दी, जिससे फ्लोटिंग करेंसी का आधुनिक युग शुरू हुआ। 1973 के OPEC तेल संकट ने कच्चे तेल की कीमतें चौगुनी कर दीं और वैश्विक अर्थव्यवस्था को 'स्टैगफ्लेशन' (मंदी के साथ महंगाई) की चपेट में ला दिया।", "1979 के दूसरे तेल संकट ने ईंधन-कुशल कारों, ऊर्जा बचत और वैकल्पिक ऊर्जा पर शोध को तेज़ी से आगे बढ़ाया।"], "ur": ["اگست 1971 میں امریکہ نے ڈالر کو سونے کے معیار سے الگ کر دیا۔ 1973 کے اوپیک تیل بحران نے تیل کی قیمتیں چار گنا بڑھا دیں جس سے دنیا بھر میں مہنگائی اور معاشی سست روی (اسٹیگ فلیشن) پھیل گئی۔", "1979 کے دوسرے تیل بحران نے کم ایندھن استعمال کرنے والی گاڑیوں اور توانائی کے متبادل ذرائع کی تحقیق کو تیز کیا۔"]}}, {"heading": {"en": "3. The Microprocessor & Birth of Personal Computing", "hi": "3. माइक्रोप्रोसेसर और पर्सनल कंप्यूटर का जन्म", "ur": "3. مائیکرو پروسیسر اور پرسنل کمپیوٹر کی پیدائش"}, "paragraphs": {"en": ["Hidden beneath the decade's economic gloom was the birth of the digital revolution. In November 1971, Intel released the 4004—the world's first commercial single-chip microprocessor. Soon after, Ray Tomlinson sent the first network email using the '@' symbol (1971), Martin Cooper made the first handheld mobile phone call in New York (1973), and Vint Cerf and Bob Kahn published the TCP/IP protocols (1974) that enabled networks worldwide to speak one common language.", "By mid-decade, computing escaped corporate mainframes and entered garages and bedrooms. Bill Gates and Paul Allen founded Microsoft in 1975; Steve Jobs, Steve Wozniak, and Ronald Wayne founded Apple in 1976; and the 1977 trio of the Apple II, TRS-80, and Commodore PET brought personal computers to schools and small businesses. Meanwhile, Atari's Pong (1972) and Space Invaders (1978) launched the global video game industry."], "hi": ["आर्थिक चुनौतियों के बीच 1970 के दशक ने डिजिटल क्रांति की नींव रखी। नवंबर 1971 में इंटेल ने पहला माइक्रोप्रोसेसर 4004 पेश किया, पहला ईमेल भेजा गया, 1973 में पहला मोबाइल फोन कॉल हुआ और 1974 में TCP/IP इंटरनेट प्रोटोकॉल विकसित हुए।", "1975 में माइक्रोसॉफ्ट और 1976 में एप्पल की स्थापना हुई, जबकि 1977 में एप्पल II ने पर्सनल कंप्यूटर को आम लोगों तक पहुँचाया। 'पोंग' (1972) और 'स्पेस इनवेडर्स' (1978) ने वीडियो गेम उद्योग की शुरुआत की।"], "ur": ["نومبر 1971 میں انٹیل نے پہلا مائیکرو پروسیسر 4004 متعارف کرایا، پہلا ای میل بھیجا گیا، 1973 میں پہلی موبائل فون کال کی گئی اور 1974 میں انٹرنیٹ کے TCP/IP پروٹوکول تیار ہوئے۔", "1975 میں مائیکروسافٹ اور 1976 میں ایپل کی بنیاد رکھی گئی، جبکہ 1977 میں ایپل II نے پرسنل کمپیوٹر کو گھروں اور اسکولوں تک پہنچایا۔"]}}, {"heading": {"en": "4. Earth Day, Voyager & Medical Milestones", "hi": "4. पृथ्वी दिवस, वॉयेजर और चिकित्सा उपलब्धियाँ", "ur": "4. یومِ ارض، وائجر اور طبی سنگِ میل"}, "paragraphs": {"en": ["On April 22, 1970, twenty million people participated in the first Earth Day, catalyzing landmark environmental legislation and global conservation awareness. In deep space, NASA's Viking landers touched down on Mars (1976), and Voyager 1 and Voyager 2 launched in 1977 carrying Golden Records of human music and greetings—still journeying through interstellar space today.", "In medicine, CT scanners (1971) and early MRI imaging revolutionized non-invasive diagnostics, Louise Brown became the first baby born via in vitro fertilization (IVF) in 1978, and the World Health Organization confirmed the global eradication of smallpox by the decade's end—one of public health's greatest triumphs."], "hi": ["22 अप्रैल 1970 को पहला पृथ्वी दिवस (Earth Day) मनाया गया। अंतरिक्ष में 1976 में वाइकिंग यान मंगल पर उतरा और 1977 में वॉयेजर 1 व 2 बाहरी ग्रहों की यात्रा पर रवाना हुए।", "चिकित्सा में सीटी स्कैन, 1978 में पहले आईवीएफ (IVF) शिशु का जन्म और दशक के अंत तक दुनिया से चेचक (Smallpox) का पूर्ण उन्मूलन ऐतिहासिक उपलब्धियाँ रहीं।"], "ur": ["22 اپریل 1970 کو پہلا یومِ ارض منایا گیا۔ خلا میں 1976 میں وائکنگ مریخ پر اترا اور 1977 میں وائجر 1 اور 2 روانہ ہوئے جو آج بھی بین الستاروی خلا میں سفر کر رہے ہیں۔", "طب میں سی ٹی اسکین، 1978 میں پہلے آئی وی ایف بچے کی پیدائش اور چیچک کا مکمل خاتمہ انسانی صحت کی عظیم فتوحات تھیں۔"]}}, {"heading": {"en": "5. Cinema Blockbusters, Cricket World Cup & Musical Diversity", "hi": "5. ब्लॉकबस्टर सिनेमा, क्रिकेट विश्व कप और संगीत की विविधता", "ur": "5. بلاک بسٹر سنیما، کرکٹ ورلڈ کپ اور موسیقی"}, "paragraphs": {"en": ["Popular culture splintered into vibrant new genres: disco, funk, reggae (led globally by Bob Marley), punk rock, heavy metal, and the birth of hip-hop in the Bronx. In cinema, The Godfather (1972), Jaws (1975), and Star Wars (1977) created the modern summer blockbuster, while Sholay (1975) became an enduring landmark of Indian cinema. In 1975, England hosted the inaugural Men's Cricket World Cup (won by West Indies), launching one-day international cricket into global stardom."], "hi": ["संगीत में डिस्को, रेगे (बॉब मार्ले), पंक रॉक और हिप-हॉप का जन्म हुआ। सिनेमा में 'द गॉडफादर' (1972), 'स्टार वार्स' (1977) और भारत में 'शोले' (1975) अमर क्लासिक बने। 1975 में पहला पुरुष क्रिकेट विश्व कप आयोजित हुआ जिसे वेस्टइंडीज ने जीता।"], "ur": ["موسیقی میں ڈسکو، ریگے اور ہپ ہاپ نے جنم لیا۔ سنیما میں 'دی گاڈ فادر' (1972)، 'اسٹار وارز' (1977) اور 'شعلے' (1975) تاریخ ساز فلمیں بنیں۔ 1975 میں پہلا کرکٹ ورلڈ کپ کھیلا گیا جسے ویسٹ انڈیز نے جیتا۔"]}}, {"heading": {"en": "6. The Bridge to the Information Age", "hi": "6. सूचना युग का सेतु", "ur": "6. انفارمیشن ایج کا پل"}, "paragraphs": {"en": ["Though often remembered for inflation and energy lines, the 1970s quietly engineered the tools of our digital century—microprocessors, email, TCP/IP, mobile telephony, and environmental stewardship—setting up the explosive transformations of the 1980s."], "hi": ["ऊर्जा संकट और महंगाई के बावजूद 1970 के दशक ने माइक्रोप्रोसेसर, ईमेल, मोबाइल फोन और पर्यावरण जागरूकता देकर 21वीं सदी की डिजिटल दुनिया का पुल बनाया।"], "ur": ["معاشی مشکلات کے باوجود 1970 کی دہائی نے مائیکرو پروسیسر، ای میل، موبائل فون اور ماحولیاتی شعور دے کر ڈیجیٹل صدی کا راستہ ہموار کیا۔"]}}]}, {"id": "1980s", "years": "1980 – 1989", "icon": "🧱", "title": {"en": "The 1980s — Personal Computers, Global Pop & The Fall of the Wall", "hi": "1980 का दशक — पर्सनल कंप्यूटर, वैश्विक पॉप और बर्लिन की दीवार का पतन", "ur": "1980 کی دہائی — پرسنل کمپیوٹر اور دیوارِ برلن کا انہدام"}, "subtitle": {"en": "Market reforms, the IBM PC & Macintosh, Chernobyl, India's 1983 World Cup triumph, World Wide Web proposal, and 1989's velvet revolutions.", "hi": "बाज़ार सुधार, IBM PC और मैकिंटोश, चेरनोबिल, भारत की 1983 क्रिकेट विश्व कप जीत और 1989 में बर्लिन की दीवार का गिरना।", "ur": "معاشی اصلاحات، آئی بی ایم پی سی اور میکنٹوش، ورلڈ وائڈ ویب کا تصور اور 1989 میں دیوارِ برلن کا گرنا۔"}, "highlights": [{"year": "1981", "en": "IBM PC & Space Shuttle Columbia launch; MTV debuts", "hi": "IBM PC और स्पेस शटल कोलंबिया लॉन्च; MTV की शुरुआत", "ur": "آئی بی ایم پی سی اور اسپیس شٹل کولمبیا کا آغاز"}, {"year": "1983", "en": "India wins Cricket World Cup; TCP/IP becomes standard", "hi": "भारत ने 1983 क्रिकेट विश्व कप जीता; TCP/IP मानक बना", "ur": "بھارت نے کرکٹ ورلڈ کپ جیتا؛ انٹرنیٹ معیار نافذ"}, {"year": "1986", "en": "Chernobyl disaster; Mir space station launched", "hi": "चेरनोबिल परमाणु दुर्घटना; मीर अंतरिक्ष स्टेशन प्रक्षेपित", "ur": "چرنوبل حادثہ؛ میر خلائی اسٹیشن کا آغاز"}, {"year": "1989", "en": "Fall of the Berlin Wall; Tim Berners-Lee proposes the Web", "hi": "बर्लिन की दीवार गिरी; टिम बर्नर्स-ली ने वेब का प्रस्ताव रखा", "ur": "دیوارِ برلن گری؛ ورلڈ وائڈ ویب کی تجویز پیش ہوئی"}], "chapters": [{"heading": {"en": "1. The Final Act of the Cold War & 1989's Historic Autumn", "hi": "1. शीत युद्ध का अंतिम अध्याय और 1989 की क्रांतियाँ", "ur": "1. سرد جنگ کا آخری باب اور 1989 کے انقلابات"}, "paragraphs": {"en": ["The 1980s opened with renewed Cold War tension—marked by the Soviet war in Afghanistan, the 1980 and 1984 Olympic boycotts, and escalated nuclear deployments—yet ended with one of the most peaceful geopolitical transformations in modern history. When Mikhail Gorbachev became Soviet leader in 1985, he introduced perestroika (economic restructuring) and glasnost (political openness), engaging US President Ronald Reagan in landmark arms-reduction summits that yielded the 1987 INF Treaty eliminating an entire class of nuclear missiles.", "In 1989, decades of pent-up desire for freedom swept across Eastern Europe. Poland's Solidarity movement won historic elections, Hungary opened its border with Austria, and on the unforgettable night of November 9, 1989, joyful crowds climbed and chipped away at the Berlin Wall—symbolizing the end of Europe's four-decade division. Earlier that year, pro-democracy demonstrations in Beijing's Tiananmen Square were crushed in June 1989, underscoring the diverging political trajectories of Eurasia."], "hi": ["1980 के दशक की शुरुआत शीत युद्ध के तनाव से हुई, लेकिन 1985 में मिखाइल गोर्बाचेव के 'पेरेस्त्रोइका' और 'ग्लासनोस्त' सुधारों तथा रीगन के साथ शिखर वार्ताओं ने परमाणु तनाव कम किया।", "9 नवंबर 1989 को बर्लिन की दीवार के गिरने ने पूर्वी और पश्चिमी यूरोप के दशकों पुराने विभाजन को समाप्त कर दिया, जो आधुनिक इतिहास के सबसे भावनात्मक क्षणों में से एक बना।"], "ur": ["1985 میں میخائل گورباچوف کی اصلاحات اور امریکی صدر رونالڈ ریگن سے مذاکرات نے سرد جنگ کی حدت کم کی۔", "9 نومبر 1989 کو دیوارِ برلن کے گرنے نے یورپ کی چار دہائیوں پرانی تقسیم کا خاتمہ کر دیا اور عالمی سیاست میں نئے دور کا آغاز ہوا۔"]}}, {"heading": {"en": "2. Neoliberal Economics, Asian Tigers & Global Trade", "hi": "2. मुक्त बाज़ार नीतियाँ और एशियाई अर्थव्यवस्थाओं का उदय", "ur": "2. آزاد منڈی کی معیشت اور ایشیائی ترقی"}, "paragraphs": {"en": ["Led by Margaret Thatcher in the United Kingdom and Ronald Reagan in the United States, Western economic policy shifted decisively toward deregulation, lower top tax rates, privatization, and inflation control—recasting global finance and accelerating Wall Street and London's Big Bang. Meanwhile, Japan reached the height of its electronics and automotive dominance, while the 'Four Asian Tigers'—South Korea, Taiwan, Hong Kong, and Singapore—posted extraordinary export-led growth. Across Latin America and parts of Africa, however, the 1980s brought severe sovereign debt crises that forced painful structural adjustments."], "hi": ["ब्रिटेन में मार्गरेट थैचर और अमेरिका में रोनाल्ड रीगन के नेतृत्व में उदारीकरण और निजीकरण की नीतियाँ प्रमुख हुईं। जापान इलेक्ट्रॉनिक्स और ऑटोमोबाइल में शीर्ष पर पहुँचा, जबकि दक्षिण कोरिया, ताइवान, हांगकांग और सिंगापुर ने अभूतपूर्व आर्थिक वृद्धि दर्ज की।"], "ur": ["برطانیہ میں مارگریٹ تھیچر اور امریکہ میں ریگن کی پالیسیوں نے عالمی مالیات کو نیا رخ دیا۔ جاپان، جنوبی کوریا اور سنگاپور نے تیز رفتار صنعتی و برآمدی ترقی حاصل کی۔"]}}, {"heading": {"en": "3. Desktop Computing, Mobile Networks & The Proposal of the Web", "hi": "3. डेस्कटॉप कंप्यूटर और वर्ल्ड वाइड वेब का विचार", "ur": "3. ڈیسک ٹاپ کمپیوٹر اور ورلڈ وائڈ ویب کا تصور"}, "paragraphs": {"en": ["The 1980s put computers on millions of desks. The IBM PC (1981) standardized business computing, Apple's Macintosh (1984) popularized the mouse and graphical user interface, and compact discs (CDs, 1982) brought digital audio into homes. On January 1, 1983, ARPANET officially adopted TCP/IP—the technical birthday of the modern Internet. In March 1989, British computer scientist Tim Berners-Lee at CERN circulated a proposal for a hypertext information system that would soon become the World Wide Web.", "Yet technology also demanded humility: the tragic 1984 Bhopal gas disaster in India, the 1986 Space Shuttle Challenger loss, and the April 1986 Chernobyl nuclear disaster underscored the vital importance of industrial safety, transparency, and environmental accountability—leading directly to the 1987 Montreal Protocol to heal Earth's ozone layer."], "hi": ["1981 में IBM PC और 1984 में एप्पल मैकिंटोश ने ग्राफिकल इंटरफेस और माउस को लोकप्रिय बनाया। 1 जनवरी 1983 को TCP/IP अपनाए जाने के साथ आधुनिक इंटरनेट का तकनीकी जन्म हुआ और मार्च 1989 में टिम बर्नर्स-ली ने वर्ल्ड वाइड वेब का प्रस्ताव रखा।", "1984 की भोपाल गैस त्रासदी, 1986 का चैलेंजर हादसा और चेरनोबिल परमाणु दुर्घटना ने औद्योगिक सुरक्षा और 1987 के मॉन्ट्रियल ओज़ोन समझौते की आवश्यकता को रेखांकित किया।"], "ur": ["1981 میں آئی بی ایم پی سی اور 1984 میں ایپل میکنٹوش نے کمپیوٹنگ کو آسان بنایا۔ 1983 میں جدید انٹرنیٹ کا باضابطہ آغاز ہوا اور مارچ 1989 میں ٹم برنرز لی نے ورلڈ وائڈ ویب کا تصور پیش کیا۔", "دوسری جانب 1984 کے بھوپال گیس سانحے اور 1986 کے چرنوبل حادثے نے ماحولیاتی اور صنعتی تحفظ کی اہمیت کو اجاگر کیا۔"]}}, {"heading": {"en": "4. Global Pop Culture, MTV, Gaming & Unforgettable Sports", "hi": "4. वैश्विक पॉप संस्कृति, गेमिंग और यादगार खेल क्षण", "ur": "4. عالمی پاپ ثقافت، گیمنگ اور یادگار کھیل"}, "paragraphs": {"en": ["MTV's 1981 debut fused music with visual storytelling, turning Michael Jackson's Thriller (1982), Madonna, Prince, and Queen's legendary Live Aid performance (1985) into shared global memories. Nintendo's NES and Super Mario Bros. (1985) revived home gaming and birthed a cultural colossus.", "In sports, Kapil Dev led India to a stunning 1983 Cricket World Cup victory at Lord's—forever transforming cricket's global center of gravity. Diego Maradona dazzled the 1986 FIFA World Cup in Mexico, while Michael Jordan's rise in the NBA turned basketball into a worldwide phenomenon."], "hi": ["1981 में MTV की शुरुआत और माइकल जैक्सन के 'थ्रिलर' (1982) ने वैश्विक संगीत को नया रूप दिया। निन्टेंडो और सुपर मारियो (1985) ने होम गेमिंग को घर-घर पहुँचाया।", "खेलों में 1983 में कपिल देव के नेतृत्व में भारत की क्रिकेट विश्व कप जीत ने भारतीय क्रिकेट का इतिहास बदल दिया, वहीं 1986 में डिएगो माराडोना और NBA में माइकल जॉर्डन ने करोड़ों प्रशंसक बनाए।"], "ur": ["1981 میں ایم ٹی وی، مائیکلسن کے 'تھرلر' (1982) اور نینٹینڈو گیمز نے نوجوانوں کی ثقافت کو بدل دیا۔", "کھیلوں میں 1983 میں کپل دیو کی قیادت میں بھارت کی کرکٹ ورلڈ کپ فتح، 1986 میں میراڈونا کا جادو اور مائیکل جارڈن کی باسکٹ بال کارکردگی ناقابلِ فراموش رہی۔"]}}, {"heading": {"en": "5. Public Health & Scientific Frontiers", "hi": "5. सार्वजनिक स्वास्थ्य और वैज्ञानिक सीमाएँ", "ur": "5. صحتِ عامہ اور سائنسی پیش رفت"}, "paragraphs": {"en": ["The emergence of the HIV/AIDS epidemic in the early 1980s posed a devastating global health crisis, spurring relentless activism, biomedical research, and eventually life-saving antiretroviral therapies in the following decade. Simultaneously, DNA fingerprinting (1984) revolutionized forensic science, and the launch of the Mir space station (1986) proved humans could live and conduct science in orbit for extended durations."], "hi": ["1980 के दशक में एचआईवी/एड्स महामारी ने वैश्विक स्वास्थ्य चुनौतियाँ खड़ी कीं, जिससे जैव-चिकित्सा शोध को गति मिली। 1984 में डीएनए फिंगरप्रिंटिंग ने फोरेंसिक विज्ञान में क्रांति लाई और 1986 में मीर अंतरिक्ष स्टेशन स्थापित हुआ।"], "ur": ["1980 کی دہائی میں ایچ آئی وی/ایڈز کے عالمی چیلنج نے طبی تحقیق کو تیز کیا، جبکہ 1984 میں ڈی این اے فنگر پرنٹنگ اور 1986 میں میر خلائی اسٹیشن اہم کامیابیاں رہیں۔"]}}, {"heading": {"en": "6. Legacy of the 1980s", "hi": "6. 1980 के दशक की विरासत", "ur": "6. 1980 کی دہائی کا ورثہ"}, "paragraphs": {"en": ["The 1980s bridged the analog Cold War world and the interconnected digital age. By tearing down the Berlin Wall and drafting the blueprint of the World Wide Web in the very same year—1989—it handed humanity an unprecedented opportunity for global integration in the 1990s."], "hi": ["1989 में बर्लिन की दीवार के गिरने और वर्ल्ड वाइड वेब के प्रस्ताव ने 1980 के दशक को एनालॉग युग से डिजिटल वैश्विक युग में प्रवेश का स्वर्णिम द्वार बना दिया।"], "ur": ["1989 میں دیوارِ برلن کے گرنے اور ورلڈ وائڈ ویب کی تجویز نے دنیا کو سرد جنگ کے دور سے نکال کر عالمی ڈیجیٹل عہد میں داخل کر دیا۔"]}}]}, {"id": "1990s", "years": "1990 – 1999", "icon": "🌐", "title": {"en": "The 1990s — The World Wide Web, Globalization & Post-Cold War Era", "hi": "1990 का दशक — वर्ल्ड वाइड वेब, वैश्वीकरण और नई विश्व व्यवस्था", "ur": "1990 کی دہائی — ورلڈ وائڈ ویب، عالمگیریت اور نیا عالمی منظرنامہ"}, "subtitle": {"en": "End of the USSR, Nelson Mandela's presidency, India's 1991 economic liberalization, Hubble Space Telescope, and the dot-com boom.", "hi": "सोवियत संघ का विघटन, नेल्सन मंडेला का राष्ट्रपति बनना, भारत के 1991 आर्थिक सुधार, हबल टेलिस्कोप और इंटरनेट क्रांति।", "ur": "سوویت یونین کا خاتمہ، نیلسن منڈیلا کی صدارت، ہبل ٹیلی اسکوپ اور انٹرنیٹ انقلاب۔"}, "highlights": [{"year": "1991", "en": "USSR dissolves; World Wide Web goes public; India liberalizes economy", "hi": "सोवियत संघ का विघटन; वेब सार्वजनिक हुआ; भारत के आर्थिक सुधार", "ur": "سوویت یونین ختم؛ ویب عام ہوئی؛ بھارتی معاشی اصلاحات"}, {"year": "1994", "en": "Nelson Mandela elected President of democratic South Africa", "hi": "नेल्सन मंडेला दक्षिण अफ्रीका के राष्ट्रपति निर्वाचित", "ur": "نیلسن منڈیلا جنوبی افریقہ کے صدر منتخب ہوئے"}, {"year": "1996", "en": "Dolly the sheep becomes first cloned mammal", "hi": "डॉली भेड़ पहली क्लोन स्तनधारी बनी", "ur": "ڈولی بھیڑ پہلا کلون شدہ جاندار بنی"}, {"year": "1999", "en": "Euro currency launches; global internet users surge past 250M", "hi": "यूरो मुद्रा की शुरुआत; इंटरनेट उपयोगकर्ता 25 करोड़ पार", "ur": "یورو کرنسی کا آغاز؛ انٹرنیٹ صارفین میں غیر معمولی اضافہ"}], "chapters": [{"heading": {"en": "1. End of the Soviet Union & A Unipolar World", "hi": "1. सोवियत संघ का विघटन और नई वैश्विक व्यवस्था", "ur": "1. سوویت یونین کا خاتمہ اور نئی عالمی صورتحال"}, "paragraphs": {"en": ["The 1990s began with the peaceful reunification of Germany (October 1990) and the dissolution of the Soviet Union in December 1991 into fifteen independent republics, formally concluding the Cold War. In South Africa, Nelson Mandela walked free in 1990 after twenty-seven years in prison and became the country's first democratically elected Black president in 1994, dismantling apartheid through reconciliation rather than civil war.", "Yet the post-Cold War world was far from universally peaceful. The 1990–1991 Gulf War expelled Iraqi forces from Kuwait; the violent breakup of Yugoslavia unleashed ethnic cleansing in Bosnia and Kosovo; and the 1994 Rwandan genocide claimed roughly 800,000 lives in just 100 days while the international community failed to intervene in time—prompting lasting soul-searching over global humanitarian responsibility."], "hi": ["अक्टूबर 1990 में जर्मनी का एकीकरण और दिसंबर 1991 में सोवियत संघ के विघटन ने शीत युद्ध को समाप्त कर दिया। 1994 में नेल्सन मंडेला दक्षिण अफ्रीका के पहले लोकतांत्रिक अश्वेत राष्ट्रपति बने और रंगभेद का अंत हुआ।", "हालांकि खाड़ी युद्ध (1991), यूगोस्लाविया का विघटन और 1994 का रवांडा नरसंहार विश्व शांति के सामने गंभीर चुनौतियाँ बनकर उभरे।"], "ur": ["اکتوبر 1990 میں جرمنی متحد ہوا اور دسمبر 1991 میں سوویت یونین تحلیل ہو کر پندرہ آزاد ریاستوں میں بٹ گیا۔ 1994 میں نیلسن منڈیلا جنوبی افریقہ کے صدر منتخب ہوئے اور نسلی امتیاز کا خاتمہ ہوا۔", "تاہم 1991 کی خلیجی جنگ، یوگوسلاویہ کی تقسیم اور 1994 کے روانڈا سانحے نے عالمی امن کو کڑے امتحان میں ڈالا۔"]}}, {"heading": {"en": "2. Globalization, India's 1991 Reforms & The Euro", "hi": "2. वैश्वीकरण, भारत के 1991 सुधार और यूरो मुद्रा", "ur": "2. عالمگیریت، معاشی اصلاحات اور یورو"}, "paragraphs": {"en": ["Trade and capital crossed borders at unprecedented scale. In 1991, facing a balance-of-payments crisis, India under Prime Minister P. V. Narasimha Rao and Finance Minister Manmohan Singh launched historic economic liberalization—dismantling the 'License Raj,' welcoming global investment, and catalyzing India's rise as a global software and services powerhouse.", "The Maastricht Treaty (1992) created the modern European Union, culminating in the launch of the Euro in January 1999. The World Trade Organization (WTO) opened in 1995, NAFTA linked North American trade (1994), and China accelerated into a global manufacturing engine—even as the 1997 Asian Financial Crisis revealed the risks of hyper-mobile global capital."], "hi": ["1991 में भारत ने प्रधानमंत्री पी. वी. नरसिम्हा राव और वित्त मंत्री मनमोहन सिंह के नेतृत्व में ऐतिहासिक आर्थिक उदारीकरण लागू किया, जिसने भारत को वैश्विक आईटी और आर्थिक शक्ति बनने की राह पर डाला।", "1992 की मास्ट्रिच संधि से यूरोपीय संघ बना, 1995 में WTO स्थापित हुआ और जनवरी 1999 में यूरो मुद्रा का शुभारंभ हुआ।"], "ur": ["1991 میں بھارت نے تاریخی معاشی اصلاحات نافذ کیں جنہوں نے ملک کو عالمی آئی ٹی اور تجارتی مرکز بننے کی راہ پر ڈالا۔", "1992 میں یورپی یونین، 1995 میں ڈبلیو ٹی او (WTO) اور جنوری 1999 میں یورو کرنسی کا آغاز ہوا۔"]}}, {"heading": {"en": "3. The World Wide Web & Dot-Com Explosion", "hi": "3. वर्ल्ड वाइड वेब और इंटरनेट क्रांति", "ur": "3. ورلڈ وائڈ ویب اور انٹرنیٹ انقلاب"}, "paragraphs": {"en": ["No force reshaped the 1990s more profoundly than the public Internet. After Tim Berners-Lee published the first website in 1991 and CERN placed the World Wide Web into the public domain in 1993, graphical browsers like Mosaic and Netscape Navigator opened cyberspace to everyone. Within a few astonishing years, Amazon (1994), Yahoo! (1994), eBay (1995), Netflix (1997), and Google (1998) were born—transforming commerce, search, and knowledge access forever.", "Simultaneously, digital GSM mobile phones and SMS text messaging (first sent in 1992) turned personal communication portable, while Linux (1991) championed open-source software collaboration worldwide."], "hi": ["1991 में पहली वेबसाइट और 1993 में वेब के सार्वजनिक होने के बाद मोज़ेक और नेटस्केप ब्राउज़र ने इंटरनेट को आम लोगों तक पहुँचाया। अमेज़न (1994), ईबे (1995), नेटफ्लिक्स (1997) और गूगल (1998) इसी दशक में जन्मे।", "1992 में पहला SMS भेजा गया और 1991 में लिनक्स (Linux) ने ओपन-सोर्स सॉफ्टवेयर आंदोलन को नई ऊँचाई दी।"], "ur": ["1991 میں پہلی ویب سائٹ اور 1993 میں ویب کے عام ہونے کے بعد ایمیزون (1994)، ای بے (1995)، نیٹ فلکس (1997) اور گوگل (1998) وجود میں آئے۔", "اسی دہائی میں موبائل فونز، ایس ایم ایس (1992) اور لینکس اوپن سورس سافٹ ویئر نے ٹیکنالوجی کی دنیا بدل دی۔"]}}, {"heading": {"en": "4. Hubble, Exoplanets, Cloning & Deep Blue", "hi": "4. हबल टेलिस्कोप, एक्सोप्लैनेट, क्लोनिंग और डीप ब्लू", "ur": "4. ہبل ٹیلی اسکوپ، کلوننگ اور ڈیپ بلیو"}, "paragraphs": {"en": ["Launched in 1990 and repaired in 1993, the Hubble Space Telescope delivered breathtaking images of nebulae and ancient galaxies, helping astronomers discover in 1998 that the universe's expansion is actually accelerating due to dark energy. In 1995, Michel Mayor and Didier Queloz discovered 51 Pegasi b—the first confirmed exoplanet orbiting a Sun-like star.", "In biology, the Human Genome Project gathered momentum and Scottish scientists cloned Dolly the sheep in 1996. In artificial intelligence, IBM's Deep Blue defeated reigning world chess champion Garry Kasparov in 1997—a milestone previewing the AI revolution to come."], "hi": ["1990 में लॉन्च हुए हबल स्पेस टेलिस्कोप ने ब्रह्मांड की अद्भुत तस्वीरें दीं और 1998 में डार्क एनर्जी के कारण ब्रह्मांड के त्वरित विस्तार की पुष्टि हुई। 1995 में सूर्य जैसे तारे के चारों ओर पहला एक्सोप्लैनेट खोजा गया।", "1996 में डॉली भेड़ की क्लोनिंग हुई और 1997 में IBM के 'डीप ब्लू' कंप्यूटर ने शतरंज विश्व चैंपियन गैरी कास्पारोव को हराकर एआई इतिहास रचा।"], "ur": ["1990 میں لانچ ہونے والی ہبل ٹیلی اسکوپ نے کائنات کے نئے راز کھولے، 1995 میں پہلا ایکسو پلینٹ دریافت ہوا اور 1998 میں ڈارک انرجی کے آثار ملے۔", "1996 میں ڈولی بھیڑ کی کلوننگ اور 1997 میں آئی بی ایم کے ڈیپ بلیو کمپیوٹر کی شطرنج میں فتح سائنس کے بڑے کارنامے تھے۔"]}}, {"heading": {"en": "5. Culture, Cinema & Global Entertainment", "hi": "5. संस्कृति, सिनेमा और वैश्विक मनोरंजन", "ur": "5. ثقافت، سنیما اور عالمی تفریح"}, "paragraphs": {"en": ["From grunge and golden-age hip-hop to Britpop and global boy bands, 1990s music thrived on CD sales. Cinema pushed digital visual effects forward with Jurassic Park (1993), Toy Story (1995, the first fully CGI feature), Titanic (1997), and The Matrix (1999). In publishing, J. K. Rowling's Harry Potter (1997) sparked a worldwide reading phenomenon, while Sony's PlayStation (1994) ushered in 3D console gaming. In cricket, Pakistan's 1992 World Cup triumph under Imran Khan and Sachin Tendulkar's rise captivated billions."], "hi": ["सिनेमा में 'जुरासिक पार्क' (1993), 'टॉय स्टोरी' (1995), 'टाइटैनिक' (1997) और 'द मैट्रिक्स' (1999) ने CGI तकनीक को नई ऊँचाई दी। 1997 में 'हैरी पॉटर' ने पाठकों की नई पीढ़ी तैयार की और क्रिकेट में 1992 में पाकिस्तान की विश्व कप जीत तथा सचिन तेंदुलकर का उदय यादगार रहा।"], "ur": ["سنیما میں 'جراسک پارک' (1993)، 'ٹائٹینک' (1997) اور 'دی میٹرکس' (1999) نے جدید ویژیول ایفیکٹس متعارف کرائے۔ 1992 میں عمران خان کی قیادت میں پاکستان کی کرکٹ ورلڈ کپ فتح اور سچن تندولکر کا عروج شائقین کے لیے یادگار رہا۔"]}}, {"heading": {"en": "6. Standing at the Millennium Threshold", "hi": "6. नई सहस्राब्दी की दहलीज पर", "ur": "6. نئے ہزاریے کی دہلیز پر"}, "paragraphs": {"en": ["As midnight approached on December 31, 1999—amid Y2K software preparations—the 1990s left behind a wired, globalized planet brimming with technological optimism, even as new geopolitical and financial vulnerabilities quietly gathered beneath the surface."], "hi": ["31 दिसंबर 1999 की मध्यरात्रि तक 1990 के दशक ने दुनिया को इंटरनेट, वैश्वीकरण और नई उम्मीदों से जोड़कर 21वीं सदी में प्रवेश कराया।"], "ur": ["31 دسمبر 1999 تک 1990 کی دہائی نے دنیا کو انٹرنیٹ اور عالمگیریت سے جوڑ کر اکیسویں صدی کی دہلیز پر لاکھڑا کیا۔"]}}]}, {"id": "2000s", "years": "2000 – 2009", "icon": "📱", "title": {"en": "The 2000s — Smartphones, Social Media & Global Financial Shock", "hi": "2000 का दशक — स्मार्टफोन, सोशल मीडिया और वैश्विक वित्तीय संकट", "ur": "2000 کی دہائی — اسمارٹ فونز، سوشل میڈیا اور عالمی مالیاتی بحران"}, "subtitle": {"en": "The Human Genome, 9/11 & global security shifts, Wikipedia & YouTube, the iPhone, the 2008 crash, and Bitcoin's genesis.", "hi": "ह्यूमन जीनोम, 9/11, विकिपीडिया और यूट्यूब, आईफोन क्रांति, 2008 का वित्तीय संकट और बिटकॉइन का जन्म।", "ur": "ہیومن جینوم، 9/11، ویکیپیڈیا اور یوٹیوب، آئی فون انقلاب، 2008 کا مالیاتی بحران اور بٹ کوائن کی ابتدا۔"}, "highlights": [{"year": "2001", "en": "Wikipedia launches; September 11 attacks reshape world politics", "hi": "विकिपीडिया लॉन्च; 9/11 हमलों ने वैश्विक राजनीति बदली", "ur": "ویکیپیڈیا کا آغاز؛ 9/11 واقعات نے عالمی سیاست بدلی"}, {"year": "2003", "en": "Human Genome Project completed", "hi": "ह्यूमन जीनोम प्रोजेक्ट पूर्ण हुआ", "ur": "ہیومن جینوم پروجیکٹ مکمل ہوا"}, {"year": "2007", "en": "iPhone debuts; India wins inaugural ICC T20 World Cup", "hi": "आईफोन लॉन्च; भारत ने पहला T20 विश्व कप जीता", "ur": "آئی فون متعارف؛ بھارت نے پہلا ٹی 20 ورلڈ کپ جیتا"}, {"year": "2008–09", "en": "Global Financial Crisis; Bitcoin blockchain launches (Jan 2009)", "hi": "वैश्विक वित्तीय संकट; बिटकॉइन ब्लॉकचेन लॉन्च (जनवरी 2009)", "ur": "عالمی مالیاتی بحران؛ بٹ کوائن بلاک چین کا آغاز (2009)"}], "chapters": [{"heading": {"en": "1. 9/11, Geopolitical Realities & A Multipolar Shift", "hi": "1. 9/11 और बदलती बहुध्रुवीय विश्व व्यवस्था", "ur": "1. 9/11 اور بدلتا ہوا عالمی توازن"}, "paragraphs": {"en": ["The optimism of the new millennium was shattered on September 11, 2001, when coordinated al-Qaeda attacks struck New York and Washington, killing nearly 3,000 people. The event transformed international security, airport travel, surveillance law, and foreign policy, leading to the US-led invasion of Afghanistan (2001) and the deeply divisive Iraq War (2003).", "Simultaneously, economic gravity shifted steadily eastward. China joined the World Trade Organization in 2001 and hosted the spectacular 2008 Beijing Olympics, rapidly becoming the world's manufacturing workshop. India expanded its global technology footprint and launched its first lunar mission, Chandrayaan-1 (2008), which confirmed water molecules on the Moon. In November 2008, Barack Obama was elected the first African American President of the United States."], "hi": ["11 सितंबर 2001 के 9/11 हमलों ने वैश्विक सुरक्षा, यात्रा नियमों और अंतरराष्ट्रीय राजनीति को गहराई से बदल दिया, जिसके बाद अफ़ग़ानिस्तान (2001) और इराक (2003) युद्ध हुए।", "इसी दशक में चीन 2001 में WTO में शामिल हुआ, भारत ने 2008 में चंद्रयान-1 लॉन्च कर चंद्रमा पर पानी के प्रमाण खोजे, और नवंबर 2008 में बराक ओबामा अमेरिका के पहले अश्वेत राष्ट्रपति चुने गए।"], "ur": ["11 ستمبر 2001 کے واقعات نے عالمی سلامتی اور خارجہ پالیسیوں کا رخ بدل دیا، جس کے بعد افغانستان اور عراق کی جنگیں شروع ہوئیں۔", "اسی دہائی میں چین ڈبلیو ٹی او کا رکن بنا، بھارت نے 2008 میں چندریان-1 کے ذریعے چاند پر پانی کے آثار دریافت کیے، اور براک اوباما امریکہ کے پہلے افریقی نژاد صدر منتخب ہوئے۔"]}}, {"heading": {"en": "2. The 2008 Global Financial Crisis & The Birth of Bitcoin", "hi": "2. 2008 का वैश्विक वित्तीय संकट और बिटकॉइन का जन्म", "ur": "2. 2008 کا عالمی مالیاتی بحران اور بٹ کوائن کا آغاز"}, "paragraphs": {"en": ["After the 2000 dot-com bust, low interest rates and complex mortgage-backed securities fueled a massive US housing bubble. In September 2008, the collapse of Lehman Brothers triggered the worst global financial crisis since the Great Depression, wiping out trillions in wealth, freezing credit markets, and forcing unprecedented central-bank bailouts and stimulus packages across the G20.", "Out of deep skepticism toward centralized banking emerged an unexpected technological response: in October 2008, a pseudonymous author named Satoshi Nakamoto published the Bitcoin whitepaper, and on January 3, 2009 mined the Genesis Block—embedding a newspaper headline about bank bailouts and launching the decentralized cryptocurrency era."], "hi": ["सितंबर 2008 में लीमन ब्रदर्स के पतन ने 1929 के बाद का सबसे बड़ा वैश्विक वित्तीय संकट पैदा कर दिया, जिससे दुनिया भर के बाज़ार और बैंक हिल गए।", "केंद्रीय बैंकिंग पर संदेह के बीच अक्टूबर 2008 में सातोशी नाकामोतो ने बिटकॉइन का श्वेतपत्र जारी किया और 3 जनवरी 2009 को पहला ब्लॉक माइन कर क्रिप्टोकरेंसी युग की शुरुआत की।"], "ur": ["ستمبر 2008 میں لیہمن برادرز کے دیوالیہ ہونے سے 1929 کے بعد کا سب سے بڑا عالمی مالیاتی بحران پیدا ہوا۔", "اسی پس منظر میں اکتوبر 2008 میں ساتوشی ناکاموتو نے بٹ کوائن کا وائٹ پیپر پیش کیا اور جنوری 2009 میں کرپٹو کرنسی دور کی بنیاد رکھی۔"]}}, {"heading": {"en": "3. Web 2.0, Social Media & The Smartphone Revolution", "hi": "3. वेब 2.0, सोशल मीडिया और स्मार्टफोन क्रांति", "ur": "3. سوشل میڈیا اور اسمارٹ فون انقلاب"}, "paragraphs": {"en": ["The 2000s turned passive internet readers into global creators. Wikipedia (2001) democratized encyclopedic knowledge, LinkedIn (2003), Facebook (2004), YouTube (2005), Twitter (2006), and WhatsApp (2009) rewired human communication, journalism, and entertainment.", "Then came the ultimate catalyst: Apple's iPhone in 2007, followed swiftly by Google's Android ecosystem (2008) and mobile app stores. Within years, a supercomputer with a camera, GPS map, and broadband internet sat inside billions of pockets."], "hi": ["2000 के दशक में विकिपीडिया (2001), फेसबुक (2004), यूट्यूब (2005), ट्विटर (2006) और व्हाट्सऐप (2009) ने संचार और ज्ञान के प्रसार को पूरी तरह बदल दिया।", "2007 में एप्पल के आईफोन और 2008 में गूगल के एंड्रॉइड ने स्मार्टफोन क्रांति लाकर इंटरनेट और कैमरा को हर व्यक्ति की जेब में पहुँचा दिया।"], "ur": ["ویکیپیڈیا (2001)، فیس بک (2004)، یوٹیوب (2005)، ٹوئٹر (2006) اور واٹس ایپ (2009) نے عالمی رابطوں کو نئی شکل دی۔", "2007 میں آئی فون اور 2008 میں اینڈرائیڈ کی آمد نے اسمارٹ فون انقلاب برپا کر دیا۔"]}}, {"heading": {"en": "4. Mapping the Human Genome & Deep Space Science", "hi": "4. ह्यूमन जीनोम की पूर्ण मैपिंग और अंतरिक्ष विज्ञान", "ur": "4. ہیومن جینوم کی تکمیل اور خلائی تحقیق"}, "paragraphs": {"en": ["In April 2003, the international Human Genome Project completed mapping roughly 3 billion DNA base pairs, transforming medicine, oncology, and ancestry science. In particle physics, CERN switched on the Large Hadron Collider (LHC) in 2008. In space, the International Space Station began continuous human habitation in November 2000, while NASA's Spirit and Opportunity rovers explored Mars far beyond their planned lifetimes."], "hi": ["अप्रैल 2003 में ह्यूमन जीनोम प्रोजेक्ट पूरा हुआ, जिसने आनुवंशिक चिकित्सा को नई दिशा दी। 2008 में CERN का लार्ज हैड्रॉन कोलाइडर शुरू हुआ और नवंबर 2000 से अंतरराष्ट्रीय अंतरिक्ष स्टेशन (ISS) पर निरंतर मानव उपस्थिति प्रारंभ हुई।"], "ur": ["اپریل 2003 میں ہیومن جینوم پروجیکٹ کی تکمیل نے طب میں انقلاب برپا کیا، 2008 میں سرن کا لارج ہیڈرون کولائیڈر فعال ہوا اور 2000 سے بین الاقوامی خلائی اسٹیشن پر مسلسل انسانی موجودگی شروع ہوئی۔"]}}, {"heading": {"en": "5. Streaming, T20 Cricket & Global Pop Phenomena", "hi": "5. डिजिटल संगीत, T20 क्रिकेट और पॉप संस्कृति", "ur": "5. ڈیجیٹل تفریح، ٹی 20 کرکٹ اور عالمی کھیل"}, "paragraphs": {"en": ["The iPod (2001) and digital downloads upended the music industry. Cinema celebrated epic fantasy and superhero storytelling through The Lord of the Rings trilogy, Harry Potter, The Dark Knight (2008), and Avatar (2009). In cricket, the rapid-fire Twenty20 format transformed the sport: MS Dhoni led India to victory in the inaugural 2007 ICC T20 World Cup, followed by the launch of the Indian Premier League (IPL) in 2008. Meanwhile, Usain Bolt shattered sprinting records in Beijing 2008, and Roger Federer and Rafael Nadal elevated tennis to legendary heights."], "hi": ["सिनेमा में 'लॉर्ड ऑफ द रिंग्स', 'द डार्क नाइट' (2008) और 'अवतार' (2009) ने नए कीर्तिमान बनाए। क्रिकेट में 2007 में एमएस धोनी के नेतृत्व में भारत ने पहला T20 विश्व कप जीता और 2008 में IPL की शुरुआत ने खेल की अर्थव्यवस्था बदल दी। बीजिंग 2008 में उसेन बोल्ट ने रफ़्तार के विश्व रिकॉर्ड तोड़े।"], "ur": ["سنیما میں 'لارڈ آف دی رنگز' اور 'اوتار' (2009) نے نئے ریکارڈ قائم کیے۔ کرکٹ میں 2007 کا پہلا ٹی 20 ورلڈ کپ اور 2008 میں آئی پی ایل کے آغاز نے کھیل کا منظرنامہ بدل دیا، جبکہ یوسین بولٹ نے 2008 میں دوڑ کے عالمی ریکارڈ توڑے۔"]}}, {"heading": {"en": "6. Legacy of the 2000s", "hi": "6. 2000 के दशक की विरासत", "ur": "6. 2000 کی دہائی کا ورثہ"}, "paragraphs": {"en": ["The 2000s gave humanity pocket supercomputers, global social networks, mapped human DNA, and decentralized digital currency—while leaving urgent questions about financial stability, privacy, and climate action for the 2010s."], "hi": ["2000 के दशक ने मानवता को स्मार्टफोन, सोशल मीडिया, ह्यूमन जीनोम और ब्लॉकचेन दिया—और 2010 के दशक के लिए डिजिटल युग के नए प्रश्न छोड़े।"], "ur": ["2000 کی دہائی نے دنیا کو اسمارٹ فونز، سوشل میڈیا، ہیومن جینوم اور بلاک چین دیا، اور 2010 کی دہائی کے لیے نئی معاشی و تکنیکی راہیں کھولیں۔"]}}]}, {"id": "2010s", "years": "2010 – 2019", "icon": "🕳️", "title": {"en": "The 2010s — Deep Learning, Climate Accords & First Black Hole Image", "hi": "2010 का दशक — डीप लर्निंग, पेरिस जलवायु समझौता और पहला ब्लैक होल चित्र", "ur": "2010 کی دہائی — ڈیپ لرننگ، پیرس ماحولیاتی معاہدہ اور بلیک ہول کی پہلی تصویر"}, "subtitle": {"en": "CRISPR gene editing, Higgs boson & gravitational waves, Paris Agreement, mobile-first world, AI transformers, and imaging a black hole.", "hi": "CRISPR जीन एडिटिंग, हिग्स बोसोन व गुरुत्वाकर्षण तरंगें, पेरिस समझौता, डिजिटल इंडिया, एआई ट्रांसफॉर्मर और ब्लैक होल की पहली तस्वीर।", "ur": "کرسپر جین ایڈیٹنگ، ہگز بوسون، کششِ ثقل کی لہریں، پیرس معاہدہ، اے آئی ٹرانسفارمرز اور بلیک ہول کی پہلی تصویر۔"}, "highlights": [{"year": "2012", "en": "Higgs boson discovered; CRISPR-Cas9 & AlexNet AI breakthrough", "hi": "हिग्स बोसोन की खोज; CRISPR-Cas9 और AlexNet एआई क्रांति", "ur": "ہگز بوسون دریافت؛ کرسپر اور ڈیپ لرننگ میں انقلاب"}, {"year": "2015", "en": "Paris Climate Agreement adopted; LIGO detects gravitational waves", "hi": "पेरिस जलवायु समझौता; LIGO ने गुरुत्वाकर्षण तरंगें खोजीं", "ur": "پیرس ماحولیاتی معاہدہ؛ کششِ ثقل کی لہروں کی تصدیق"}, {"year": "2017", "en": "Transformer architecture ('Attention Is All You Need') published", "hi": "ट्रांसफॉर्मर एआई आर्किटेक्चर प्रकाशित हुआ", "ur": "جدید اے آئی ٹرانسفارمر آرکیٹیکچر متعارف ہوا"}, {"year": "2019", "en": "Event Horizon Telescope captures the first-ever Black Hole image", "hi": "इवेंट होराइज़न टेलिस्कोप ने ब्लैक होल की पहली तस्वीर ली", "ur": "ایونٹ ہورائزن ٹیلی اسکوپ نے بلیک ہول کی پہلی تصویر جاری کی"}], "chapters": [{"heading": {"en": "1. A Hyper-Connected World & Political Realignments", "hi": "1. हाइपर-कनेक्टेड विश्व और राजनीतिक परिवर्तन", "ur": "1. باہم جڑی دنیا اور سیاسی تبدیلیاں"}, "paragraphs": {"en": ["During the 2010s, the mobile internet connected more than half of humanity for the first time, reshaping politics from the grassroots up. In 2010–2011, the Arab Spring swept across Tunisia, Egypt, Libya, and Syria—sparking democratic hopes in some nations and prolonged humanitarian tragedies in others. Across Europe and North America, economic frustration after the 2008 crash fueled populist movements, exemplified by the United Kingdom's 2016 Brexit vote to leave the European Union.", "In South Asia, India's digital public infrastructure—anchored by Aadhaar and the Unified Payments Interface (UPI, launched 2016)—revolutionized financial inclusion for hundreds of millions of citizens. Globally, nearly 200 nations united in December 2015 to adopt the historic Paris Climate Agreement, committing to limit global warming well below 2°C and accelerate the transition to solar, wind, and electric mobility."], "hi": ["2010 के दशक में मोबाइल इंटरनेट ने पहली बार आधी से अधिक मानवता को जोड़ दिया। 2010–2011 में अरब स्प्रिंग और 2016 में ब्रिटेन का ब्रेक्ज़िट जनमत संग्रह प्रमुख राजनीतिक मोड़ रहे।", "भारत में आधार और 2016 में लॉन्च हुए UPI ने डिजिटल भुगतान में विश्व स्तरीय क्रांति ला दी। दिसंबर 2015 में लगभग 200 देशों ने ऐतिहासिक पेरिस जलवायु समझौते पर हस्ताक्षर किए।"], "ur": ["2010 کی دہائی میں موبائل انٹرنیٹ نے پہلی بار نصف سے زیادہ انسانی آبادی کو جوڑ دیا۔ عرب بہار اور 2016 کا بریگزٹ ووٹ اہم سیاسی واقعات تھے۔", "بھارت میں 2016 میں یو پی آئی (UPI) نے ڈیجیٹل ادائیگیوں میں انقلاب برپا کیا، اور دسمبر 2015 میں تقریباً 200 ممالک نے تاریخی پیرس ماحولیاتی معاہدے پر دستخط کیے۔"]}}, {"heading": {"en": "2. Cosmic Triumphs: Higgs Boson, Gravitational Waves & M87* Black Hole", "hi": "2. ब्रह्मांडीय विजय: हिग्स बोसोन, गुरुत्वाकर्षण तरंगें और ब्लैक होल चित्र", "ur": "2. کائناتی فتوحات: ہگز بوسون، کششِ ثقل کی لہریں اور بلیک ہول"}, "paragraphs": {"en": ["For fundamental physics and astronomy, the 2010s was nothing short of miraculous. In July 2012, CERN physicists announced the discovery of the Higgs boson, completing the Standard Model of particle physics. In September 2015 (announced February 2016), the LIGO observatory detected gravitational waves from two colliding black holes 1.3 billion light-years away—confirming Albert Einstein's century-old prediction and opening gravitational-wave astronomy.", "Space exploration soared as well: India's Mars Orbiter Mission (Mangalyaan, 2014) made ISRO the first agency to reach Mars orbit on its maiden attempt; SpaceX perfected reusable orbital rocket landings (2015); and New Horizons flew past Pluto (2015). Then, on April 10, 2019, the Event Horizon Telescope collaboration unveiled humanity's first direct image of a supermassive black hole's glowing shadow in galaxy M87—a defining icon of modern science."], "hi": ["भौतिकी और खगोल विज्ञान में 2010 का दशक चमत्कारिक रहा। जुलाई 2012 में हिग्स बोसोन की खोज हुई और 2015 में LIGO ने गुरुत्वाकर्षण तरंगों का पता लगाकर आइंस्टीन की भविष्यवाणी सिद्ध की।", "2014 में भारत का मंगलयान पहले ही प्रयास में मंगल की कक्षा में पहुँचा, 2015 में स्पेसएक्स ने पुन: प्रयोज्य रॉकेट उतारा, और 10 अप्रैल 2019 को इवेंट होराइज़न टेलिस्कोप ने M87 ब्लैक होल की पहली वास्तविक तस्वीर जारी की।"], "ur": ["جولائی 2012 میں ہگز بوسون کی دریافت اور 2015 میں لیگو (LIGO) کے ذریعے کششِ ثقل کی لہروں کی تصدیق نے آئن اسٹائن کی پیش گوئی کو سچ ثابت کیا۔", "2014 میں بھارت کا منگلیان پہلی کوشش میں مریخ کے مدار میں پہنچا، 2015 میں اسپیس ایکس نے دوبارہ قابلِ استعمال راکٹ اتارا، اور 10 اپریل 2019 کو انسانیت نے پہلی بار بلیک ہول (M87*) کی براہِ راست تصویر دیکھی۔"]}}, {"heading": {"en": "3. The AI Deep Learning & Transformer Revolution", "hi": "3. डीप लर्निंग और एआई ट्रांसफॉर्मर क्रांति", "ur": "3. ڈیپ لرننگ اور اے آئی ٹرانسفارمر انقلاب"}, "paragraphs": {"en": ["Artificial intelligence leaped from academic labs into everyday life during the 2010s. In 2012, AlexNet's dramatic victory in the ImageNet competition sparked the modern deep learning boom powered by GPUs. In 2016, DeepMind's AlphaGo defeated Go legend Lee Sedol, mastering an ancient game long thought beyond machine intuition.", "In 2017, Google researchers published 'Attention Is All You Need,' introducing the Transformer neural architecture—the direct engine behind today's large language models and multimodal AI. Meanwhile, in biotechnology, Jennifer Doudna and Emmanuelle Charpentier unveiled CRISPR-Cas9 gene editing (2012), giving medicine an unprecedented molecular scalpel."], "hi": ["2012 में AlexNet ने डीप लर्निंग क्रांति शुरू की और 2016 में डीपमाइंड के AlphaGo ने विश्व चैंपियन ली सेडोल को हराया। 2017 में गूगल शोधकर्ताओं ने ट्रांसफॉर्मर आर्किटेक्चर ('Attention Is All You Need') पेश किया, जो आज के आधुनिक एआई मॉडल की नींव है।", "जैव प्रौद्योगिकी में 2012 में CRISPR-Cas9 जीन एडिटिंग ने चिकित्सा विज्ञान को नया आयाम दिया।"], "ur": ["2012 میں AlexNet سے ڈیپ لرننگ کا آغاز ہوا اور 2016 میں الفا گو نے عالمی چیمپئن کو شکست دی۔ 2017 میں ٹرانسفارمر آرکیٹیکچر پیش ہوا جو آج کے جدید اے آئی ماڈلز کی بنیاد ہے۔", "بائیو ٹیکنالوجی میں 2012 میں کرسپر (CRISPR) جین ایڈیٹنگ نے طب میں نئی راہیں کھولیں۔"]}}, {"heading": {"en": "4. Streaming, Cloud Computing & The Creator Economy", "hi": "4. स्ट्रीमिंग, क्लाउड कंप्यूटिंग और क्रिएटर इकॉनमी", "ur": "4. اسٹریمنگ، کلاؤڈ کمپیوٹنگ اور کریئیٹر اکانومی"}, "paragraphs": {"en": ["Cloud computing, 4G LTE broadband, and smartphones gave rise to the on-demand economy: Uber, Airbnb, Spotify, Netflix streaming, Instagram (2010), and TikTok reshaped how people travel, listen, watch, and build careers online. Renewable energy costs—especially solar photovoltaics—plummeted by over 80 percent, while Tesla accelerated mainstream adoption of electric vehicles. In crypto, Ethereum launched in 2015, introducing programmable smart contracts."], "hi": ["4G इंटरनेट और क्लाउड कंप्यूटिंग ने नेटफ्लिक्स, स्पॉटिफाई, इंस्टाग्राम (2010) और ऑनलाइन क्रिएटर इकॉनमी को जन्म दिया। सौर ऊर्जा की लागत 80% से अधिक गिरी, इलेक्ट्रिक वाहन मुख्यधारा में आए और 2015 में एथेरियम ने स्मार्ट कॉन्ट्रैक्ट्स शुरू किए।"], "ur": ["4G انٹرنیٹ اور کلاؤڈ کمپیوٹنگ نے نیٹ فلکس، اسپاٹیفائی، انسٹاگرام (2010) اور آن لائن کریئیٹر اکانومی کو فروغ دیا۔ شمسی توانائی سستی ہوئی، الیکٹرک گاڑیاں عام ہوئیں اور 2015 میں ایتھریم متعارف ہوا۔"]}}, {"heading": {"en": "5. Cultural Milestones & Sporting Legends", "hi": "5. सांस्कृतिक उपलब्धियाँ और खेल के महानायक", "ur": "5. ثقافتی سنگِ میل اور کھیلوں کے عظیم ستارے"}, "paragraphs": {"en": ["Global pop culture grew genuinely borderless: K-Pop (led by BTS) and Korean cinema (Parasite, 2019) conquered international charts and awards, while the Marvel Cinematic Universe redefined global box-office storytelling. In sports, India lifted the 2011 Cricket World Cup on home soil in Mumbai, England won the dramatic 2019 Super Over final at Lord's, Lionel Messi and Cristiano Ronaldo defined an unforgettable football rivalry, and Serena Williams cemented her legacy as one of tennis's all-time greats."], "hi": ["वैश्विक संस्कृति सीमाओं से परे हो गई—के-पॉप (BTS), कोरियाई सिनेमा ('पैरासाइट', 2019) और मार्वल फिल्मों ने दुनिया भर में धूम मचाई। खेलों में भारत ने 2011 में मुंबई में क्रिकेट विश्व कप जीता, इंग्लैंड ने 2019 का रोमांचक फाइनल जीता, और मेसी-रोनाल्डो व सेरेना विलियम्स ने स्वर्णिम अध्याय लिखे।"], "ur": ["عالمی ثقافت سرحدوں سے ماورا ہو گئی؛ کے پاپ اور فلم 'پیراسائٹ' (2019) نے عالمی اعزازات جیتے۔ کھیلوں میں بھارت نے 2011 اور انگلینڈ نے 2019 کا کرکٹ ورلڈ کپ جیتا، جبکہ میسی، رونالڈو اور سرینا ولیمز نے نئی تاریخ رقم کی۔"]}}, {"heading": {"en": "6. Stepping Into the 2020s", "hi": "6. 2020 के दशक की ओर कदम", "ur": "6. 2020 کی دہائی میں قدم"}, "paragraphs": {"en": ["By December 2019, humanity had photographed a black hole, decoded gravitational waves, engineered CRISPR, and built the Transformer architecture that powers modern AI. The 2010s closed with dazzling scientific power—just weeks before a new global test in 2020 would rely on every single one of those digital and biomedical breakthroughs."], "hi": ["दिसंबर 2019 तक मानवता ने ब्लैक होल की तस्वीर खींची, गुरुत्वाकर्षण तरंगें खोजीं और आधुनिक एआई की नींव रखी—जो आने वाले 2020 के दशक की चुनौतियों का सामना करने में सबसे बड़े हथियार बने।"], "ur": ["دسمبر 2019 تک انسانیت نے بلیک ہول کی تصویر لی، کششِ ثقل کی لہریں دریافت کیں اور جدید اے آئی کی بنیاد رکھی—جو اگلی دہائی کے چیلنجز میں سب سے بڑی طاقت ثابت ہوئیں۔"]}}]}];
const COUNTRY_DECADES = {"A": {"1920s": {"en": "Argentina entered the 1920s as one of the world's wealthiest agricultural exporters under Radical Civic Union presidents Hipólito Yrigoyen and Marcelo Torcuato de Alvear. Buenos Aires expanded with European-style boulevards, thriving publishing houses, and the golden rise of tango, while the state oil company YPF was founded in 1922 as the world's first vertically integrated state petroleum enterprise.", "hi": "1920 के दशक में अर्जेंटीना दुनिया के सबसे समृद्ध कृषि निर्यातक देशों में था। ब्यूनस आयर्स में टैंगो और साहित्य का स्वर्ण युग आया, तथा 1922 में सरकारी तेल कंपनी YPF की स्थापना हुई।", "ur": "1920 کی دہائی میں ارجنٹینا دنیا کے خوشحال ترین زرعی برآمد کنندگان میں شامل تھا، بیونس آئرس ثقافت کا مرکز بنا اور 1922 میں سرکاری آئل کمپنی YPF قائم ہوئی۔"}, "1930s": {"en": "The Great Depression struck Argentina's beef and grain exports severely, triggering the September 1930 military coup that ousted Yrigoyen and inaugurated the 'Infamous Decade' of conservative rule and electoral fraud. Despite political turmoil, import-substitution industrialization accelerated around Buenos Aires, drawing rural migrants into expanding urban factories.", "hi": "महामंदी ने अर्जेंटीना के निर्यात को भारी झटका दिया और 1930 में सैन्य तख्तापलट हुआ। राजनीतिक अस्थिरता के बावजूद ब्यूनस आयर्स के आसपास स्थानीय उद्योगों का तेज़ी से विस्तार हुआ।", "ur": "عالمی کساد بازاری سے ارجنٹینا کی برآمدات متاثر ہوئیں اور 1930 میں فوجی بغاوت ہوئی، تاہم اس دوران مقامی صنعتوں اور شہری آبادی میں تیزی سے اضافہ ہوا۔"}, "1940s": {"en": "Remaining neutral through most of World War II before declaring war on the Axis in 1945, Argentina experienced a dramatic political transformation with the rise of Juan Domingo Perón and Eva 'Evita' Perón. Elected president in 1946, Perón expanded labor unions, nationalized railways and utilities, and enacted women's suffrage in 1947.", "hi": "1946 में जुआन पेरोन के राष्ट्रपति बनने और एवा पेरोन के नेतृत्व में श्रमिक अधिकारों का विस्तार हुआ, रेलवे का राष्ट्रीयकरण किया गया और 1947 में महिलाओं को मताधिकार मिला।", "ur": "1946 میں خوان پیرون کے صدر بننے اور ایوا پیرون کے کردار سے مزدور حقوق میں اضافہ ہوا، ریلوے کو قومی ملکیت میں لیا گیا اور 1947 میں خواتین کو ووٹ کا حق ملا۔"}, "1950s": {"en": "Following Eva Perón's death in 1952 and mounting inflation, a 1955 military coup ('Revolución Libertadora') ousted Juan Perón and banned the Peronist party. Argentina navigated alternating military and fragile civilian governments, while Arturo Frondizi pursued foreign investment in energy and heavy industry late in the decade.", "hi": "1952 में एवा पेरोन के निधन और महंगाई के बाद 1955 के सैन्य तख्तापलट में पेरोन को हटा दिया गया। दशक के अंत में ऊर्जा और भारी उद्योगों में विदेशी निवेश को बढ़ावा दिया गया।", "ur": "1952 میں ایوا پیرون کی وفات اور 1955 کی فوجی بغاوت کے بعد ملک سیاسی عدم استحکام کا شکار رہا، تاہم دہائی کے آخر میں صنعتی سرمایہ کاری پر توجہ دی گئی۔"}, "1960s": {"en": "The 1960s saw intense polarization between military regimes, labor unions, and student movements—culminating in the 1969 Cordobazo uprising in Córdoba. Culturally, Argentina flourished through Jorge Luis Borges's global literary acclaim, Astor Piazzolla's Nuevo Tango, and pioneering Latin American cinema.", "hi": "1960 के दशक में सैन्य शासन और छात्र-श्रमिक आंदोलनों (1969 कोर्डोबाज़ो) के बीच टकराव बढ़ा, जबकि साहित्य में जॉर्ज लुइस बोर्गेस और संगीत में एस्टोर पियाज़ोला ने विश्व ख्याति पाई।", "ur": "1960 کی دہائی میں طلبہ اور مزدور تحریکوں نے زور پکڑا، جبکہ ادب میں خورخے لوئس بورخیس اور موسیقی میں نئے انداز نے عالمی شہرت حاصل کی۔"}, "1970s": {"en": "Perón's brief return to the presidency in 1973 ended with his death in 1974, followed by economic chaos and a brutal 1976 military coup. The junta waged the 'Dirty War' against dissidents while hosting and winning the 1978 FIFA World Cup; meanwhile, the Mothers of the Plaza de Mayo began their courageous weekly vigils for the disappeared.", "hi": "1976 के सैन्य तख्तापलट के बाद दमनकारी दौर शुरू हुआ। 1978 में अर्जेंटीना ने अपना पहला FIFA विश्व कप जीता, जबकि लापता नागरिकों के लिए माताओं का शांतिपूर्ण आंदोलन शुरू हुआ।", "ur": "1976 کی فوجی بغاوت کے بعد سخت سیاسی دباؤ کا دور آیا۔ 1978 میں ارجنٹینا نے پہلا فیفا ورلڈ کپ جیتا، جبکہ لاپتہ افراد کے لیے پرامن احتجاجی تحریک شروع ہوئی۔"}, "1980s": {"en": "After defeat in the 1982 Falklands/Malvinas War collapsed military rule, Raúl Alfonsín won free elections in 1983, restoring enduring democracy and prosecuting junta leaders in the landmark 1985 Trial of the Juntas. Diego Maradona inspired Argentina's 1986 World Cup triumph even as hyperinflation gripped the economy in 1989.", "hi": "1982 के युद्ध के बाद सैन्य शासन समाप्त हुआ और 1983 में राउल अल्फोंसिन के साथ लोकतंत्र बहाल हुआ। 1986 में डिएगो माराडोना के नेतृत्व में अर्जेंटीना ने दूसरा FIFA विश्व कप जीता।", "ur": "1982 کی جنگ کے بعد فوجی حکومت ختم ہوئی اور 1983 میں جمہوریت بحال ہوئی۔ 1986 میں ڈیاگو میراڈونا کی قیادت میں ارجنٹینا نے دوسرا فیفا ورلڈ کپ جیتا۔"}, "1990s": {"en": "President Carlos Menem pegged the peso one-to-one to the US dollar in 1991 under the Convertibility Plan, taming hyperinflation while privatizing state enterprises and co-founding the Mercosur trade bloc. By 1999, however, an overvalued currency and rising external debt set the stage for recession.", "hi": "1991 में पेसो को डॉलर से जोड़कर महंगाई नियंत्रित की गई, निजीकरण हुआ और मर्कोसुर व्यापार मंच बना, हालांकि दशक के अंत में विदेशी कर्ज बढ़ता गया।", "ur": "1991 میں پیسو کو ڈالر سے منسلک کر کے مہنگائی پر قابو پایا گیا اور تجارتی بلاک مرکوسور قائم ہوا، مگر دہائی کے آخر میں قرضوں کا بوجھ بڑھ گیا۔"}, "2000s": {"en": "Argentina endured a historic sovereign default and banking freeze in December 2001, followed by a sharp devaluation and rapid commodity-led recovery under Néstor Kirchner (2003) and Cristina Fernández de Kirchner (2007), who expanded social transfers and reopened human rights trials.", "hi": "दिसंबर 2001 के गंभीर आर्थिक संकट के बाद 2003 से कृषि और कमोडिटी निर्यात के बल पर अर्थव्यवस्था में तेज़ सुधार हुआ और सामाजिक योजनाओं का विस्तार हुआ।", "ur": "دسمبر 2001 کے شدید مالیاتی بحران کے بعد 2003 سے زرعی برآمدات کے سہارے معیشت بحال ہوئی اور سماجی فلاحی پروگرام شروع کیے گئے۔"}, "2010s": {"en": "Argentina became the first Latin American country to legalize same-sex marriage (2010), celebrated the election of Buenos Aires's Jorge Bergoglio as Pope Francis (2013), and navigated alternating economic policies between Cristina Fernández de Kirchner and Mauricio Macri alongside vibrant tech startups and Vaca Muerta shale energy development.", "hi": "2013 में ब्यूनस आयर्स के पोप फ्रांसिस का चुनाव ऐतिहासिक रहा। इस दशक में टेक स्टार्टअप्स, शेल ऊर्जा और आर्थिक सुधारों के बीच देश ने कई राजनीतिक बदलाव देखे।", "ur": "2013 میں بیونس آئرس سے تعلق رکھنے والے پوپ فرانسس کا انتخاب تاریخی رہا، جبکہ اس دہائی میں ٹیکنالوجی، توانائی اور معاشی اصلاحات پر توجہ رہی۔"}}, "B": {"1920s": {"en": "Brazil's 'Old Republic' remained dominated by São Paulo coffee barons and Minas Gerais dairy interests, while the 1922 Modern Art Week in São Paulo launched a bold Brazilian modernist movement in painting, poetry, and architecture. Junior army officers ('tenentes') staged uprisings demanding electoral and social reform.", "hi": "1920 के दशक में ब्राज़ील की अर्थव्यवस्था कॉफी निर्यात पर केंद्रित थी। 1922 के साओ पाउलो मॉडर्न आर्ट वीक ने ब्राज़ीलियाई आधुनिक कला और साहित्य को नई पहचान दी।", "ur": "1920 کی دہائی میں برازیل کی معیشت کافی کی برآمدات پر مبنی تھی، اور 1922 کے ماڈرن آرٹ ویک نے برازیلی ادب و فن میں جدیدیت کا آغاز کیا۔"}, "1930s": {"en": "When coffee prices collapsed in 1929–1930, Getúlio Vargas led the Revolution of 1930, ending the Old Republic and centralizing federal authority. Vargas introduced labor protections, women's suffrage (1932), and state-led industrialization, establishing the authoritarian Estado Novo in 1937 while samba gained national prominence.", "hi": "1930 की क्रांति में जेटुलियो वर्गास ने सत्ता संभाली, 1932 में महिलाओं को मताधिकार दिया, श्रम कानून बनाए और राज्य-निर्देशित औद्योगीकरण शुरू किया।", "ur": "1930 کے انقلاب کے بعد جیتولیو ورگاس نے مزدور قوانین، 1932 میں خواتین کا حقِ رائے دہی اور صنعتی ترقی کا آغاز کیا۔"}, "1940s": {"en": "Brazil became the only South American nation to send combat troops to Europe during World War II, fighting with the Allies in Italy while building the Volta Redonda steelworks. Democracy returned after Vargas stepped down in 1945, and a new constitution in 1946 inaugurated an era of competitive multiparty politics.", "hi": "द्वितीय विश्व युद्ध में ब्राज़ील यूरोप में सैनिक भेजने वाला एकमात्र दक्षिण अमेरिकी देश बना। 1945 में लोकतंत्र लौटा और 1946 में नया संविधान अपनाया गया।", "ur": "دوسری جنگِ عظیم میں برازیل یورپ میں فوج بھیجنے والا واحد جنوبی امریکی ملک تھا۔ 1945 میں جمہوریت بحال ہوئی اور 1946 میں نیا آئین نافذ ہوا۔"}, "1950s": {"en": "Vargas returned as elected president in 1951 and founded the state oil giant Petrobras (1953). Under President Juscelino Kubitschek ('Fifty Years of Progress in Five'), Brazil launched massive highway and automobile projects, unveiled bossa nova music, won its first FIFA World Cup (1958) led by 17-year-old Pelé, and built the futuristic capital Brasília.", "hi": "1953 में पेट्रोब्रास की स्थापना हुई, 1958 में पेले के नेतृत्व में ब्राज़ील ने पहला FIFA विश्व कप जीता, बोसा नोवा संगीत उभरा और नई आधुनिक राजधानी ब्रासीलिया का निर्माण हुआ।", "ur": "1953 میں پیٹروبراس قائم ہوئی، 1958 میں پیلے کی قیادت میں برازیل نے پہلا فیفا ورلڈ کپ جیتا اور جدید دارالحکومت برازیلیا کی تعمیر شروع ہوئی۔"}, "1960s": {"en": "Brasília was formally inaugurated in 1960, and Brazil captured a second World Cup in 1962. Amid Cold War polarization and inflation, a 1964 military coup overthrew President João Goulart, initiating twenty-one years of military governance while Tropicalia musicians like Gilberto Gil and Caetano Veloso challenged censorship through art.", "hi": "1960 में ब्रासीलिया राजधानी बनी और 1962 में ब्राज़ील ने दूसरा विश्व कप जीता। 1964 में सैन्य तख्तापलट के साथ 21 वर्षों का सैन्य शासन शुरू हुआ।", "ur": "1960 میں برازیلیا کا باقاعدہ افتتاح ہوا اور 1962 میں دوسرا ورلڈ کپ جیتا گیا، تاہم 1964 میں فوجی بغاوت کے بعد اکیس سالہ فوجی دور شروع ہوا۔"}, "1970s": {"en": "Brazil won its iconic third World Cup in 1970 during the 'Brazilian Miracle' of rapid GDP expansion, mega-dams like Itaipu, and Amazonian highway construction. Following the 1973 oil shock, however, foreign debt surged while Brazil pioneered sugarcane ethanol biofuel to reduce oil dependence.", "hi": "1970 में ब्राज़ील ने तीसरा विश्व कप जीता और तीव्र औद्योगिक विकास हुआ। 1973 के तेल संकट के बाद ब्राज़ील ने गन्ने से एथेनॉल जैव-ईंधन कार्यक्रम की शुरुआत की।", "ur": "1970 میں تیسرا ورلڈ کپ جیتنے کے ساتھ تیز معاشی ترقی ہوئی، اور 1973 کے تیل بحران کے بعد برازیل نے گنے سے ایتھنول ایندھن بنانے کا بڑا منصوبہ شروع کیا۔"}, "1980s": {"en": "The massive 'Diretas Já' civic movement pressed for direct elections, ending military rule in 1985. Brazil adopted its landmark democratic 'Citizen Constitution' in 1988, enshrining universal healthcare (SUS) and Indigenous rights even as the economy battled triple-digit inflation.", "hi": "जन-आंदोलन के बाद 1985 में सैन्य शासन समाप्त हुआ और 1988 में 'नागरिक संविधान' अपनाया गया, जिसने सार्वभौमिक स्वास्थ्य सेवा और मूल निवासियों के अधिकार सुनिश्चित किए।", "ur": "عوامی تحریک کے بعد 1985 میں فوجی دور ختم ہوا اور 1988 میں تاریخی جمہوری آئین نافذ کیا گیا۔"}, "1990s": {"en": "Finance Minister—and later President—Fernando Henrique Cardoso introduced the Plano Real in 1994, finally conquering chronic hyperinflation with a new currency (the Real). Brazil modernized telecommunications, strengthened democratic institutions, and celebrated a fourth World Cup title in 1994.", "hi": "1994 के 'प्लानो रियल' सुधारों ने दीर्घकालिक महंगाई को समाप्त किया, नई मुद्रा रियल आई, और 1994 में ब्राज़ील ने चौथा FIFA विश्व कप जीता।", "ur": "1994 کی معاشی اصلاحات اور نئی کرنسی 'ریال' نے شدید مہنگائی پر قابو پایا، اور اسی سال برازیل نے چوتھا فیفا ورلڈ کپ جیتا۔"}, "2000s": {"en": "Winning a record fifth World Cup in 2002, Brazil elected former union leader Luiz Inácio Lula da Silva. Buoyed by global commodity demand and pre-salt offshore oil discoveries, the Bolsa Família program lifted tens of millions out of extreme poverty as Brazil emerged as a founding BRICS power.", "hi": "2002 में पाँचवाँ विश्व कप जीतने के साथ लूला दा सिल्वा राष्ट्रपति बने। 'बोल्सा फैमिलिया' योजना ने करोड़ों लोगों को गरीबी से बाहर निकाला और ब्राज़ील BRICS का प्रमुख स्तंभ बना।", "ur": "2002 میں ریکارڈ پانچواں ورلڈ کپ جیتنے کے بعد لولا دا سلوا صدر بنے، سماجی فلاحی پروگراموں نے کروڑوں افراد کو غربت سے نکالا اور برازیل برکس (BRICS) کا اہم رکن بنا۔"}, "2010s": {"en": "Brazil hosted both the 2014 FIFA World Cup and the 2016 Rio Olympic Games—the first Olympics in South America—while also confronting a deep recession, the sweeping Lava Jato anti-corruption probe, political impeachment in 2016, and heightened global focus on Amazon rainforest conservation.", "hi": "ब्राज़ील ने 2014 FIFA विश्व कप और 2016 रियो ओलंपिक की मेजबानी की, साथ ही आर्थिक मंदी, भ्रष्टाचार-विरोधी जांच और अमेज़न वन संरक्षण पर वैश्विक ध्यान केंद्रित रहा।", "ur": "برازیل نے 2014 فیفا ورلڈ کپ اور 2016 ریو اولمپکس کی میزبانی کی، جبکہ اس دوران معاشی سست روی اور ایمیزون جنگلات کے تحفظ جیسے اہم مسائل نمایاں رہے۔"}}, "C": {"1920s": {"en": "Fragmented among regional warlords after the Qing collapse, China experienced a surge of intellectual renewal following the May Fourth Movement. The Chinese Communist Party was founded in Shanghai in 1921, while Chiang Kai-shek's Northern Expedition (1926–1928) nominally reunified much of the country under the Nationalist government in Nanjing, sparking civil war with the Communists.", "hi": "1921 में शंघाई में चीनी कम्युनिस्ट पार्टी की स्थापना हुई, जबकि च्यांग काई-शेक के उत्तरी अभियान ने नानजिंग में राष्ट्रवादी सरकार की नींव रखी और गृहयुद्ध शुरू हुआ।", "ur": "1921 میں چینی کمیونسٹ پارٹی قائم ہوئی جبکہ چیانگ کائی شیک نے نانجنگ میں نیشنلسٹ حکومت قائم کی اور داخلی کشمکش شروع ہو گئی۔"}, "1930s": {"en": "Japan seized Manchuria in 1931 and launched a full-scale invasion of China in July 1937, inflicting immense suffering including the Nanjing Massacre. Earlier, Mao Zedong led the Red Army on the 6,000-mile Long March (1934–1935) to Yan'an, establishing his leadership while Nationalists and Communists formed a fragile united front against Japan.", "hi": "1931 में जापान ने मंचूरिया पर कब्ज़ा किया और 1937 में पूर्ण युद्ध शुरू हुआ। 1934–1935 में माओ ज़ेडॉन्ग ने ऐतिहासिक 6,000 मील का 'लॉन्ग मार्च' पूरा किया।", "ur": "1931 میں جاپان نے منچوریا پر قبضہ کیا اور 1937 میں مکمل جنگ شروع ہو گئی، جبکہ 1934–1935 میں ماؤ زے تنگ نے تاریخی لانگ مارچ مکمل کیا۔"}, "1940s": {"en": "After eight brutal years of resistance alongside the Allies, China celebrated Japan's defeat in 1945 and became a founding permanent member of the UN Security Council. Renewed civil war ended in October 1949 when Mao Zedong proclaimed the People's Republic of China in Beijing as the Nationalists retreated to Taiwan.", "hi": "1945 में जापान की हार के बाद चीन संयुक्त राष्ट्र सुरक्षा परिषद का स्थायी सदस्य बना। गृहयुद्ध के बाद अक्टूबर 1949 में माओ ज़ेडॉन्ग ने पीपुल्स रिपब्लिक ऑफ चाइना की घोषणा की।", "ur": "1945 میں جاپان کی شکست کے بعد چین اقوامِ متحدہ کی سلامتی کونسل کا مستقل رکن بنا، اور اکتوبر 1949 میں عوامی جمہوریہ چین کا اعلان ہوا۔"}, "1950s": {"en": "The new People's Republic enacted sweeping land reform, entered the Korean War (1950–1953), and adopted Soviet-style Five-Year Plans that boosted literacy, public health, and heavy industry. In 1958, Mao launched the Great Leap Forward to rapidly collectivize farming and steelmaking, leading to severe economic disruption and famine.", "hi": "1950 के दशक में भूमि सुधार, साक्षरता विस्तार और पंचवर्षीय योजनाएँ शुरू हुईं, लेकिन 1958 के 'ग्रेट लीप फॉरवर्ड' अभियान से गंभीर आर्थिक व खाद्य संकट उत्पन्न हुआ।", "ur": "1950 کی دہائی میں زرعی اصلاحات اور تعلیم کے فروغ پر کام ہوا، تاہم 1958 کی 'گریٹ لیپ فارورڈ' مہم کے باعث شدید معاشی و غذائی بحران پیدا ہوا۔"}, "1960s": {"en": "Following the Sino-Soviet split, China pursued strategic self-reliance and tested its first atomic bomb in 1964. In 1966, Mao initiated the Great Proletarian Cultural Revolution, mobilizing Red Guards and closing universities across a decade of intense political upheaval and social disruption.", "hi": "सोवियत संघ से वैचारिक मतभेद के बाद चीन ने 1964 में अपना पहला परमाणु परीक्षण किया। 1966 में माओ ने सांस्कृतिक क्रांति शुरू की जिसने शिक्षा और समाज को गहराई से झकझोर दिया।", "ur": "1964 میں چین نے اپنا پہلا ایٹمی تجربہ کیا، جبکہ 1966 میں ثقافتی انقلاب نے تعلیمی اور سماجی ڈھانچے میں شدید ہلچل مچا دی۔"}, "1970s": {"en": "The 1970s transformed China's global standing: Beijing assumed China's UN seat in 1971, welcomed US President Nixon in 1972, and launched its first satellite (1970). After Mao's death in 1976, Deng Xiaoping unveiled 'Reform and Opening-Up' in December 1978, introducing household farming incentives and Special Economic Zones.", "hi": "1971 में चीन को UN में सीट मिली और 1972 में निक्सन की यात्रा हुई। 1976 में माओ के निधन के बाद 1978 में डेंग शियाओपिंग ने ऐतिहासिक आर्थिक सुधार और खुलापन शुरू किया।", "ur": "1971 میں اقوامِ متحدہ میں نشست ملی اور 1972 میں نکسن نے چین کا دورہ کیا۔ 1978 میں ڈینگ شیاؤپنگ نے تاریخی معاشی اصلاحات کا آغاز کیا۔"}, "1980s": {"en": "Rural output surged and coastal hubs like Shenzhen transformed from fishing villages into booming industrial metropolises as foreign investment poured in. Rapid growth also brought inflation and calls for political openness, culminating in the spring 1989 Tiananmen Square demonstrations and crackdown.", "hi": "शेनझेन जैसे विशेष आर्थिक क्षेत्रों में अभूतपूर्व औद्योगिक विकास हुआ और जीवन स्तर तेजी से सुधरा, जबकि 1989 में तियानमेन चौक पर बड़े प्रदर्शन हुए।", "ur": "شینزین جیسے خصوصی معاشی علاقوں نے حیرت انگیز صنعتی ترقی کی اور غیر ملکی سرمایہ کاری بڑھی، جبکہ 1989 میں تیانانمن اسکوائر کے مظاہرے پیش آئے۔"}, "1990s": {"en": "After Deng's 1992 Southern Tour reaffirmed market reforms, China averaged double-digit growth, modernized urban infrastructure, and peacefully resumed sovereignty over Hong Kong (1997) and Macau (1999) under 'One Country, Two Systems.'", "hi": "1992 के बाद चीन ने दोहरे अंकों की आर्थिक वृद्धि हासिल की और 1997 में हांगकांग तथा 1999 में मकाऊ की संप्रभुता शांतिपूर्वक प्राप्त की।", "ur": "1992 کے بعد چین نے تیز رفتار معاشی ترقی جاری رکھی اور 1997 میں ہانگ کانگ و 1999 میں مکاؤ کی خود مختاری واپس حاصل کی۔"}, "2000s": {"en": "Joining the World Trade Organization in 2001 catapulted China into the world's premier manufacturing exporter. China launched its first crewed spaceflight (Yang Liwei, 2003), completed the Three Gorges Dam, hosted the 2008 Beijing Olympics, and weathered the 2008 global crisis with massive high-speed rail and infrastructure investment.", "hi": "2001 में WTO सदस्यता के बाद चीन दुनिया का प्रमुख विनिर्माण केंद्र बना। 2003 में पहला मानव अंतरिक्ष मिशन और 2008 में बीजिंग ओलंपिक आयोजित हुए।", "ur": "2001 میں ڈبلیو ٹی او میں شمولیت کے بعد چین عالمی صنعتی طاقت بنا، 2003 میں پہلی انسانی خلائی پرواز کی اور 2008 کے بیجنگ اولمپکس کی میزبانی کی۔"}, "2010s": {"en": "Becoming the world's second-largest economy in 2010, China built the planet's largest high-speed rail network, pioneered mobile payments and e-commerce, launched the Belt and Road Initiative (2013), and landed Chang'e-4 on the far side of the Moon (2019), while lifting hundreds of millions out of extreme poverty.", "hi": "2010 में दुनिया की दूसरी सबसे बड़ी अर्थव्यवस्था बनकर चीन ने विश्व का सबसे बड़ा हाई-स्पीड रेल नेटवर्क बनाया, 2013 में बेल्ट एंड रोड पहल शुरू की और 2019 में चंद्रमा के सुदूर हिस्से पर चांग-4 यान उतारा।", "ur": "2010 میں دنیا کی دوسری بڑی معیشت بن کر چین نے ہائی اسپیڈ ریل نیٹ ورک، 2013 میں بیلٹ اینڈ روڈ منصوبہ اور 2019 میں چاند کے پچھلے حصے پر خلائی مشن اتارنے کا کارنامہ انجام دیا۔"}}, "D": {"1920s": {"en": "Denmark peacefully reunited Northern Schleswig via a 1920 plebiscite and elected its first Social Democratic government in 1924. Niels Bohr's Institute for Theoretical Physics in Copenhagen became the world's premier hub for quantum mechanics, attracting physicists from across the globe.", "hi": "1920 में जनमत संग्रह से उत्तरी श्लेस्विग डेनमार्क में शामिल हुआ। कोपेनहेगन में नील्स बोहर का संस्थान क्वांटम भौतिकी का विश्व केंद्र बना।", "ur": "1920 میں پرامن ریفرنڈم سے علاقائی اتحاد ہوا اور کوپن ہیگن میں نیلز بوہر کا ادارہ کوانٹم فزکس کا عالمی مرکز بن گیا۔"}, "1930s": {"en": "Facing Great Depression hardship, Danish parties forged the landmark 1933 Kanslergade Agreement—combining agricultural support, labor stability, and comprehensive social welfare legislation that laid the cornerstone of the modern Nordic welfare model.", "hi": "महामंदी के दौरान 1933 के ऐतिहासिक समझौते ने डेनमार्क में आधुनिक नॉर्डिक सामाजिक कल्याण मॉडल की आधारशिला रखी।", "ur": "1933 کے تاریخی معاہدے نے ڈنمارک میں جدید فلاحی ریاست اور سماجی تحفظ کے نظام کی بنیاد رکھی۔"}, "1940s": {"en": "Occupied by Nazi Germany in April 1940, Denmark mounted growing resistance and achieved one of World War II's most heroic humanitarian feats in October 1943, when ordinary citizens ferried over 7,000 Danish Jews to safety in neutral Sweden. Liberated in 1945, Denmark became a founding member of both the UN and NATO (1949).", "hi": "1940 में जर्मन कब्ज़े के दौरान अक्टूबर 1943 में डेनिश नागरिकों ने 7,000 से अधिक यहूदियों को सुरक्षित स्वीडन पहुँचाकर अद्वितीय मानवीय साहस दिखाया। 1949 में डेनमार्क NATO का संस्थापक सदस्य बना।", "ur": "1940 میں جرمن قبضے کے دوران 1943 میں ڈنمارک کے شہریوں نے ہزاروں یہودیوں کو محفوظ طور پر سویڈن منتقل کیا۔ 1945 میں آزادی کے بعد یہ اقوامِ متحدہ اور نیٹو کا بانی رکن بنا۔"}, "1950s": {"en": "Denmark modernized rapidly with Marshall Plan support, revised its constitution in 1953 to allow female succession to the throne, and earned global acclaim for Danish Modern furniture, ceramics, and Lego's interlocking plastic brick (patented 1958).", "hi": "1953 के संविधान संशोधन ने महिला उत्तराधिकार को मान्यता दी, डेनिश डिज़ाइन विश्व प्रसिद्ध हुआ और 1958 में लेगो (LEGO) ब्रिक का पेटेंट हुआ।", "ur": "1953 کے آئینی اصلاحات کے ساتھ ڈنمارک نے جدید ڈیزائن اور 1958 میں لیگو (LEGO) کے عالمی برانڈ سے شہرت پائی۔"}, "1960s": {"en": "Industrial exports surpassed agriculture as women entered the workforce in record numbers, prompting universal childcare, expanded higher education, and thriving urban prosperity throughout Copenhagen and Aarhus.", "hi": "औद्योगिक निर्यात कृषि से आगे निकल गया, महिलाओं की कार्यबल में भागीदारी बढ़ी और उच्च शिक्षा व सामाजिक सेवाओं का व्यापक विस्तार हुआ।", "ur": "صنعتی برآمدات میں اضافہ ہوا، خواتین کی ملازمتوں میں شمولیت بڑھی اور تعلیم و صحت کے نظام نے مثالی ترقی کی۔"}, "1970s": {"en": "Denmark joined the European Economic Community in 1973 and crowned Queen Margrethe II in 1972. Hit hard by the 1973 oil shock, Danish engineers and communities pioneered modern wind turbines—planting the seeds of a global clean-energy industry.", "hi": "1973 में डेनमार्क यूरोपीय समुदाय में शामिल हुआ और 1973 के तेल संकट के बाद आधुनिक पवन ऊर्जा टरबाइन तकनीक में विश्व अग्रणी बनना शुरू हुआ।", "ur": "1973 میں یورپی کمیونٹی میں شمولیت اختیار کی اور تیل کے بحران کے بعد پون چکّیوں (ونڈ انرجی) کی جدید صنعت کی بنیاد رکھی۔"}, "1980s": {"en": "Facing deficits and unemployment, Denmark pursued fiscal stabilization, strengthened its 'flexicurity' labor market model, and invested steadily in pharmaceuticals, shipping (Maersk), and wind-energy manufacturing.", "hi": "राजकोषीय स्थिरता के साथ डेनमार्क ने फार्मास्यूटिकल्स, समुद्री परिवहन और पवन ऊर्जा विनिर्माण में मजबूत निवेश किया।", "ur": "مالیاتی استحکام کے ساتھ ڈنمارک نے ادویات، بحری تجارت اور قابلِ تجدید توانائی کے شعبوں میں نمایاں ترقی کی۔"}, "1990s": {"en": "Denmark shocked Europe by winning UEFA Euro 1992, negotiated key opt-outs after the Maastricht Treaty referendum, built the world's first offshore wind farm (Vindeby, 1991), and completed the Great Belt Fixed Link bridge (1998).", "hi": "1991 में दुनिया का पहला ऑफशोर विंड फार्म बनाया, 1992 में यूरो फुटबॉल चैंपियनशिप जीती और 1998 में ग्रेट बेल्ट ब्रिज पूरा हुआ।", "ur": "1991 میں دنیا کا پہلا سمندری ونڈ فارم بنایا، 1992 میں یورو کپ جیتا اور 1998 میں عظیم پل مکمل کیا۔"}, "2000s": {"en": "The Øresund Bridge opened in 2000 linking Copenhagen directly to Malmö, Sweden. Denmark hosted the 2009 UN Climate Change Conference (COP15) and led Europe in digital government services and cycling urbanism.", "hi": "2000 में ओरसुंड ब्रिज ने कोपेनहेगन को स्वीडन से जोड़ा। 2009 में कोपेनहेगन ने UN जलवायु सम्मेलन की मेजबानी की और डिजिटल शासन में अग्रणी बना।", "ur": "2000 میں کوپن ہیگن کو سویڈن سے ملانے والا پل کھلا اور 2009 میں اقوامِ متحدہ کی ماحولیاتی کانفرنس کی میزبانی کی۔"}, "2010s": {"en": "Denmark generated nearly half of its electricity from wind power by 2019, ranked consistently among the world's happiest and least corrupt nations, and exported New Nordic cuisine, green engineering, and acclaimed television drama worldwide.", "hi": "2019 तक डेनमार्क ने अपनी लगभग आधी बिजली पवन ऊर्जा से उत्पन्न की और दुनिया के सबसे खुशहाल व स्वच्छ ऊर्जा अग्रणी देशों में शीर्ष पर रहा।", "ur": "2019 تک ڈنمارک نے اپنی تقریباً نصف بجلی ہوا سے پیدا کی اور دنیا کے خوشحال ترین ممالک میں سرفہرست رہا۔"}}, "E": {"1920s": {"en": "Following the 1919 nationalist revolution led by Saad Zaghlul, Britain formally recognized Egyptian independence in 1922 and Egypt adopted a parliamentary constitution in 1923. Just months earlier, Howard Carter's 1922 discovery of Tutankhamun's tomb in the Valley of the Kings captivated the entire planet.", "hi": "1922 में ब्रिटेन ने मिस्र की स्वतंत्रता को मान्यता दी और 1923 में संविधान लागू हुआ। 1922 में तूतनखामुन के मकबरे की खोज ने पूरे विश्व को रोमांचित कर दिया।", "ur": "1922 میں برطانیہ نے مصر کی آزادی تسلیم کی اور 1923 میں آئین نافذ ہوا، جبکہ 1922 میں توتن خامون کے مقبرے کی دریافت نے دنیا بھر کو حیران کر دیا۔"}, "1930s": {"en": "Cairo blossomed as the cultural capital of the Arab world—home to Studio Misr, legendary singer Umm Kulthum, and vibrant newspapers—while the 1936 Anglo-Egyptian Treaty reduced British troops to the Suez Canal Zone and admitted Egypt to the League of Nations.", "hi": "1930 के दशक में काहिरा अरब जगत की सांस्कृतिक राजधानी बना—उम्म कुलसुम के संगीत और मिस्र के सिनेमा ने अद्भुत ऊँचाइयाँ छुईं।", "ur": "1930 کی دہائی میں قاہرہ عرب دنیا کا ثقافتی، فلمی اور موسیقی کا مرکز بن گیا، اور 1936 کے معاہدے کے بعد مصر لیگ آف نیشنز کا رکن بنا۔"}, "1940s": {"en": "Egypt's Western Desert became a decisive World War II battlefield at El Alamein (1942), halting Axis advances toward the Suez Canal. In 1945, Cairo hosted the founding of the Arab League, while postwar nationalist frustration grew over the 1948 Palestine war and lingering British influence.", "hi": "1942 का अल-अलामीन युद्ध द्वितीय विश्व युद्ध का निर्णायक मोड़ था। 1945 में काहिरा में अरब लीग की स्थापना हुई।", "ur": "1942 میں العالمین کی جنگ دوسری جنگِ عظیم کا اہم موڑ ثابت ہوئی اور 1945 میں قاہرہ میں عرب لیگ کی بنیاد رکھی گئی۔"}, "1950s": {"en": "The 1952 Free Officers Revolution ended the monarchy and established the Republic of Egypt. Rising to the presidency, Gamal Abdel Nasser championed pan-Arab unity, co-led the Non-Aligned Movement, and nationalized the Suez Canal in July 1956—emerging politically triumphant from the Suez Crisis.", "hi": "1952 की क्रांति ने राजशाही समाप्त कर मिस्र गणराज्य बनाया। राष्ट्रपति गमाल अब्देल नासिर ने जुलाई 1956 में स्वेज़ नहर का राष्ट्रीयकरण कर ऐतिहासिक कदम उठाया।", "ur": "1952 کے انقلاب سے جمہوریہ مصر قائم ہوا اور صدر جمال عبدالناصر نے جولائی 1956 میں نہرِ سویز کو قومی ملکیت میں لے کر تاریخ رقم کی۔"}, "1960s": {"en": "Egypt constructed the monumental Aswan High Dam to control Nile floods and generate hydroelectric power, while expanding public universities and industry. The devastating 1967 Six-Day War, however, resulted in the loss of the Sinai Peninsula and closed the Suez Canal for eight years.", "hi": "नील नदी पर असवान हाई डैम का निर्माण हुआ और शिक्षा का विस्तार हुआ, लेकिन 1967 के छह-दिवसीय युद्ध में सिनाई प्रायद्वीप पर गंभीर क्षति हुई।", "ur": "اسوان ہائی ڈیم کی تعمیر سے زراعت اور بجلی میں انقلاب آیا، تاہم 1967 کی جنگ میں جزیرہ نما سینائی کا نقصان اٹھانا پڑا۔"}, "1970s": {"en": "After Nasser's death in 1970, Anwar Sadat led Egypt in the October 1973 War, reopened the Suez Canal (1975), launched 'Infitah' economic opening, and made a historic peace visit to Jerusalem—signing the 1979 Camp David Peace Treaty that secured Sinai's return.", "hi": "1973 के युद्ध के बाद राष्ट्रपति अनवर सादात ने 1975 में स्वेज़ नहर फिर से खोली और 1979 का ऐतिहासिक कैंप डेविड शांति समझौता किया।", "ur": "1973 کی جنگ کے بعد صدر انور سادات نے 1975 میں نہرِ سویز دوبارہ کھولی اور 1979 میں کیمپ ڈیوڈ امن معاہدہ کیا۔"}, "1980s": {"en": "Following Sadat's 1981 assassination, Hosni Mubarak assumed the presidency, completed the Israeli withdrawal from Sinai in 1982, and restored Egypt's diplomatic leadership in the Arab League. In 1988, Cairo novelist Naguib Mahfouz became the first Arab writer to win the Nobel Prize in Literature.", "hi": "1982 में सिनाई की पूर्ण वापसी हुई और 1988 में काहिरा के उपन्यासकार नगीब महफूज़ साहित्य का नोबेल पुरस्कार जीतने वाले पहले अरब लेखक बने।", "ur": "1982 میں سینائی کی واپسی مکمل ہوئی اور 1988 میں مصری ادیب نجیب محفوظ ادب کا نوبیل انعام جیتنے والے پہلے عرب مصنف بنے۔"}, "1990s": {"en": "Egypt modernized Cairo's metro and tourism resorts along the Red Sea, participated in the 1991 Gulf coalition, and pursued gradual economic privatization while navigating rapid population growth and urban expansion.", "hi": "1990 के दशक में काहिरा मेट्रो, लाल सागर पर्यटन और आर्थिक सुधारों के माध्यम से बुनियादी ढाँचे का विस्तार हुआ।", "ur": "1990 کی دہائی میں قاہرہ میٹرو، سیاحت اور بنیادی ڈھانچے کے بڑے منصوبے مکمل کیے گئے۔"}, "2000s": {"en": "The revived Bibliotheca Alexandrina opened in 2002 honoring Alexandria's ancient library. Egypt expanded telecommunications, Mediterranean natural gas exports, and Suez maritime trade while youth civic networks grew rapidly online.", "hi": "2002 में आधुनिक बिब्लियोथेका अलेक्जेंड्रिना का उद्घाटन हुआ, दूरसंचार और स्वेज़ व्यापार बढ़ा और युवा नागरिक चेतना मजबूत हुई।", "ur": "2002 میں جدید لائبریری آف اسکندریہ کا افتتاح ہوا اور ٹیلی کمیونیکیشن و بحری تجارت میں نمایاں ترقی ہوئی۔"}, "2010s": {"en": "The January 2011 Tahrir Square uprising ended Mubarak's 30-year rule, initiating a turbulent political transition followed by President Abdel Fattah el-Sisi's infrastructure drive—including the 2015 New Suez Canal expansion, the Benban Solar Park, and construction of the New Administrative Capital and Grand Egyptian Museum.", "hi": "2011 के तहरीर चौक जन-आंदोलन के बाद राजनीतिक परिवर्तन हुआ, और 2015 में नई स्वेज़ नहर विस्तार, विशाल सौर पार्क और ग्रैंड इजिप्शियन म्यूज़ियम जैसी परियोजनाएँ आगे बढ़ीं।", "ur": "2011 کے تحریر اسکوائر انقلاب کے بعد سیاسی تبدیلی آئی، اور 2015 میں نہرِ سویز کی توسیع، شمسی توانائی اور نئے دارالحکومت کے منصوبے شروع کیے گئے۔"}}, "F": {"1920s": {"en": "Recovering from World War I's devastating trenches, Paris reigned as the global capital of modernist art and literature—the 'Années Folles'—drawing Picasso, Hemingway, and Josephine Baker, while France hosted the 1924 Paris Olympics and built the Maginot Line's early plans.", "hi": "प्रथम विश्व युद्ध के बाद पेरिस आधुनिक कला और साहित्य का विश्व केंद्र बना, और 1924 में पेरिस ओलंपिक का सफल आयोजन हुआ।", "ur": "پہلی جنگِ عظیم کے بعد پیرس عالمی فن و ادب کا مرکز بنا اور 1924 کے اولمپکس کی میزبانی کی۔"}, "1930s": {"en": "The Great Depression arrived later in France but deepened political polarization. In 1936, Léon Blum's Popular Front government enacted landmark social reforms—including the 40-hour workweek and paid annual vacations—before Europe slid toward war in 1939.", "hi": "1936 में पॉपुलर फ्रंट सरकार ने 40 घंटे का कार्य सप्ताह और सवेतन अवकाश जैसे ऐतिहासिक श्रम सुधार लागू किए।", "ur": "1936 میں پاپولر فرنٹ حکومت نے مزدوروں کے لیے تنخواہ کے ساتھ تعطیلات اور 40 گھنٹے کے ہفتہ وار کام کے تاریخی قوانین نافذ کیے۔"}, "1940s": {"en": "After the June 1940 fall of France and four years of German occupation and Vichy rule, Charles de Gaulle's Free French forces and the internal Resistance helped liberate Paris in August 1944. Postwar France enacted women's suffrage (1944), created universal social security, and launched the Fourth Republic.", "hi": "1940 में जर्मन कब्ज़े के बाद चार्ल्स डी गॉल और फ्रांसीसी प्रतिरोध ने अगस्त 1944 में पेरिस को मुक्त कराया। महिलाओं को मताधिकार मिला और सामाजिक सुरक्षा प्रणाली बनी।", "ur": "1940 کے جرمن قبضے کے بعد اگست 1944 میں پیرس آزاد ہوا، خواتین کو ووٹ کا حق ملا اور چوتھی جمہوریہ قائم ہوئی۔"}, "1950s": {"en": "France co-founded European integration through the 1951 Coal and Steel Community and 1957 Treaty of Rome, while enjoying 'Les Trente Glorieuses' economic growth. Colonial wars in Indochina (ending 1954) and Algeria prompted Charles de Gaulle's return in 1958 and the founding of the Fifth Republic.", "hi": "फ्रांस ने 1957 की रोम संधि से यूरोपीय एकता की नींव रखी, जबकि 1958 में चार्ल्स डी गॉल ने पाँचवें गणराज्य की स्थापना की।", "ur": "فرانس نے 1957 کے معاہدۂ روم سے یورپی اتحاد کی بنیاد رکھی اور 1958 میں چارلس ڈی گال نے پانچویں جمہوریہ قائم کی۔"}, "1960s": {"en": "France ended the Algerian War with the 1962 Evian Accords, pursued an independent nuclear and diplomatic posture, and launched French New Wave cinema. In May 1968, massive student protests and general strikes transformed French universities, labor rights, and cultural norms.", "hi": "1962 में अल्जीरिया युद्ध समाप्त हुआ, फ्रेंच न्यू वेव सिनेमा उभरा और मई 1968 के छात्र-श्रमिक आंदोलनों ने समाज और शिक्षा व्यवस्था को बदल दिया।", "ur": "1962 میں الجزائر کی جنگ ختم ہوئی، جدید سنیما ابھرا اور مئی 1968 کے طلبہ و مزدور مظاہروں نے فرانسیسی معاشرے کو بدل دیا۔"}, "1970s": {"en": "Following the 1973 oil shock, France launched an ambitious nuclear power program that eventually supplied over 70% of its electricity. The Concorde supersonic airliner entered service (1976), and the Centre Pompidou opened in Paris (1977).", "hi": "1973 के तेल संकट के बाद फ्रांस ने विशाल परमाणु ऊर्जा कार्यक्रम शुरू किया और 1976 में सुपरसोनिक कॉनकॉर्ड विमान सेवा शुरू हुई।", "ur": "1973 کے تیل بحران کے بعد فرانس نے بڑا ایٹمی توانائی پروگرام شروع کیا اور 1976 میں سپر سونک کونکورڈ طیارہ متعارف کرایا۔"}, "1980s": {"en": "President François Mitterrand abolished the death penalty (1981) and launched iconic 'Grands Projets' including the Louvre Pyramid (1989). In 1981, the TGV high-speed rail line between Paris and Lyon inaugurated Europe's bullet-train era.", "hi": "1981 में मृत्युदंड समाप्त किया गया, पेरिस-ल्योन TGV हाई-स्पीड ट्रेन शुरू हुई और 1989 में लूव्र पिरामिड का उद्घाटन हुआ।", "ur": "1981 میں سزائے موت ختم کی گئی، تیز رفتار ٹی جی وی (TGV) ٹرین شروع ہوئی اور 1989 میں لوور پیرامڈ کا افتتاح ہوا۔"}, "1990s": {"en": "France championed the 1992 Maastricht Treaty, opened the Channel Tunnel to Britain (1994), celebrated a joyous home victory in the 1998 FIFA World Cup led by Zinedine Zidane, and adopted the Euro in 1999.", "hi": "1994 में चैनल टनल खुला, 1998 में ज़िनेदिन ज़िदान के नेतृत्व में फ्रांस ने पहला FIFA विश्व कप जीता और 1999 में यूरो मुद्रा अपनाई।", "ur": "1994 میں چینل ٹنل کھلی، 1998 میں زین الدین زیدان کی قیادت میں فرانس نے فیفا ورلڈ کپ جیتا اور 1999 میں یورو اپنایا۔"}, "2000s": {"en": "France opposed the 2003 Iraq invasion at the UN, unveiled the Airbus A380 (2005) and Millau Viaduct (2004), and navigated debates over European integration, suburban social inclusion, and the 2008 global financial downturn.", "hi": "2004 में मिलाउ वियाडक्ट और 2005 में एयरबस A380 ने फ्रांसीसी अभियांत्रिकी का लोहा मनवाया।", "ur": "2004 میں میلاؤ پل اور 2005 میں ایئربس A380 نے فرانسیسی انجینئرنگ کی برتری ثابت کی۔"}, "2010s": {"en": "Paris brokered the landmark 2015 Paris Climate Agreement, France won a second FIFA World Cup in 2018, and the nation showed deep solidarity after the 2015 terrorist attacks and the 2019 Notre-Dame Cathedral fire—mobilizing immediately for its historic restoration.", "hi": "2015 के पेरिस जलवायु समझौते में फ्रांस ने नेतृत्व किया, 2018 में दूसरा विश्व कप जीता और 2019 की आग के बाद नोट्रे-डेम कैथेड्रल के पुनर्निर्माण का संकल्प लिया।", "ur": "2015 کے پیرس ماحولیاتی معاہدے کی میزبانی کی، 2018 میں دوسرا فیفا ورلڈ کپ جیتا اور 2019 کے حادثے کے بعد نوٹرے ڈیم کی بحالی شروع کی۔"}}, "G": {"1920s": {"en": "Following the 1922 Asia Minor Catastrophe and the 1923 Treaty of Lausanne population exchange, Greece absorbed over 1.2 million refugees—profoundly enriching Greek urban music (rebetiko), commerce, and labor—and proclaimed the Second Hellenic Republic in 1924.", "hi": "1923 की लॉज़ेन संधि के बाद ग्रीस ने 12 लाख से अधिक शरणार्थियों को बसाया और 1924 में दूसरे हेलेनिक गणराज्य की घोषणा की।", "ur": "1923 کے معاہدۂ لوزان کے بعد یونان نے بارہ لاکھ سے زائد مہاجرین کو آباد کیا اور 1924 میں جمہوریہ کا اعلان کیا۔"}, "1930s": {"en": "Buffeted by the Great Depression and debt default, Greece experienced political instability before General Ioannis Metaxas established an authoritarian regime in 1936, investing in fortifications that would soon face Axis invasion.", "hi": "महामंदी और राजनीतिक अस्थिरता के बीच 1936 में जनरल मेटाक्सास का शासन स्थापित हुआ और देश ने रक्षा तैयारियाँ बढ़ाईं।", "ur": "عالمی کساد بازاری کے باعث سیاسی عدم استحکام رہا اور 1936 میں آمرانہ حکومت قائم ہوئی۔"}, "1940s": {"en": "On October 28, 1940 ('Ohi Day'), Greece rejected Italy's ultimatum and pushed back invading forces before enduring brutal Axis occupation (1941–1944) and heroic resistance. Liberation was tragically followed by the Greek Civil War (1946–1949).", "hi": "1940 में ग्रीस ने आक्रमण का साहसपूर्वक सामना किया, 1941–1944 तक प्रतिरोध संघर्ष किया और 1946–1949 के गृहयुद्ध की पीड़ा झेली।", "ur": "1940 میں یونان نے جارحیت کے خلاف مزاحمت کی، دوسری جنگِ عظیم میں سخت مشکلات سہیں اور 1946–1949 کی خانہ جنگی سے گزرا۔"}, "1950s": {"en": "Joining NATO in 1952, Greece began its 'Greek Economic Miracle' of rapid postwar reconstruction, expanding merchant shipping to global leadership and opening the Aegean islands to international travelers.", "hi": "1952 में NATO में शामिल होने के बाद ग्रीस ने तीव्र आर्थिक पुनर्निर्माण किया और विश्व के अग्रणी समुद्री व्यापारिक बेड़े का निर्माण किया।", "ur": "1952 میں نیٹو میں شمولیت کے بعد یونان نے تیز معاشی بحالی اور عالمی بحری تجارت میں نمایاں مقام حاصل کیا۔"}, "1960s": {"en": "Poet George Seferis won Greece's first Nobel Prize in Literature (1963), and cinema like Zorba the Greek (1964) projected Greek culture globally. In April 1967, however, a military coup ('Regime of the Colonels') suspended democracy.", "hi": "1963 में जॉर्ज सेफेरिस ने साहित्य का नोबेल पुरस्कार जीता, लेकिन अप्रैल 1967 में सैन्य तख्तापलट ने लोकतंत्र को निलंबित कर दिया।", "ur": "1963 میں یونانی شاعر جارج سیفرس نے ادب کا نوبیل انعام جیتا، تاہم 1967 میں فوجی بغاوت سے جمہوریت معطل ہو گئی۔"}, "1970s": {"en": "Following the 1973 Athens Polytechnic uprising and the 1974 Cyprus crisis, the military junta collapsed in July 1974 ('Metapolitefsi'). Greeks voted in a referendum to abolish the monarchy, adopted a democratic republic constitution (1975), and poet Odysseas Elytis won the 1979 Nobel Prize.", "hi": "जुलाई 1974 में सैन्य शासन समाप्त हुआ, जनमत संग्रह से लोकतांत्रिक गणराज्य स्थापित हुआ और 1979 में ओडीसियस एलाइटिस को नोबेल पुरस्कार मिला।", "ur": "جولائی 1974 میں فوجی حکومت ختم ہوئی، جمہوریہ قائم ہوا اور 1979 میں دوسرا ادبی نوبیل انعام یونان کے نام رہا۔"}, "1980s": {"en": "Greece joined the European Economic Community in 1981, bringing EU structural funds that modernized roads, healthcare, and education, while socialist Prime Minister Andreas Papandreou enacted sweeping social and family law reforms.", "hi": "1981 में ग्रीस यूरोपीय समुदाय का सदस्य बना, जिससे बुनियादी ढाँचे, शिक्षा और सामाजिक सुधारों को नई गति मिली।", "ur": "1981 میں یونان یورپی کمیونٹی کا رکن بنا، جس سے سڑکوں، تعلیم اور صحت کے شعبوں میں بڑی ترقی ہوئی۔"}, "1990s": {"en": "Greece prepared its economy for European Monetary Union, modernized Athens's metro and airport infrastructure, and won the bid to bring the Olympic Games back to their ancient homeland.", "hi": "1990 के दशक में ग्रीस ने यूरोपीय मौद्रिक संघ की तैयारी की और एथेंस मेट्रो व हवाई अड्डे का आधुनिकीकरण किया।", "ur": "1990 کی دہائی میں یورپی مالیاتی اتحاد کی تیاری اور ایتھنز کے جدید ٹرانسپورٹ نظام پر کام ہوا۔"}, "2000s": {"en": "Adopting the Euro in 2001, Greece celebrated an unforgettable 2004—winning UEFA Euro 2004 in football and hosting the spectacular 2004 Athens Olympics—before the late-2009 debt revelation signaled an impending sovereign crisis.", "hi": "2001 में यूरो अपनाने के बाद 2004 में ग्रीस ने यूरो फुटबॉल कप जीता और एथेंस ओलंपिक की भव्य मेजबानी की।", "ur": "2001 میں یورو اپنایا اور 2004 میں یورو فٹبال کپ جیتنے کے ساتھ ایتھنز اولمپکس کی شاندار میزبانی کی۔"}, "2010s": {"en": "Greece endured a grueling sovereign debt crisis and austerity programs from 2010 to 2018 while showing remarkable resilience as a frontline Mediterranean host during the 2015 refugee crisis. Exiting its bailout program in 2018, Greece pivoted toward tourism recovery, renewable energy, and digital modernization.", "hi": "2010 से 2018 तक ग्रीस ने गंभीर ऋण संकट का धैर्यपूर्वक सामना किया और 2018 में बेलआउट से बाहर निकलकर पर्यटन व नवीकरणीय ऊर्जा की ओर बढ़ा।", "ur": "2010 سے 2018 تک قرض بحران کا مقابلہ کرنے کے بعد یونان نے سیاحت، قابلِ تجدید توانائی اور ڈیجیٹل اصلاحات کے ساتھ معاشی بحالی شروع کی۔"}}, "H": {"1920s": {"en": "Following the 1920 Treaty of Trianon that dramatically redrew its borders after World War I, Hungary stabilized its currency under Prime Minister István Bethlen and nurtured extraordinary scientific talent—including John von Neumann, Eugene Wigner, and Albert Szent-Györgyi.", "hi": "1920 की ट्रियानोन संधि के बाद हंगरी ने आर्थिक स्थिरता पाई और जॉन वॉन न्यूमैन व अल्बर्ट सजेंट-ग्योर्गी जैसे महान वैज्ञानिकों को तैयार किया।", "ur": "1920 کے معاہدے کے بعد ہنگری نے معاشی استحکام حاصل کیا اور جان وان نیومن جیسے عظیم سائنسدان پیدا کیے۔"}, "1930s": {"en": "Hit hard by falling agricultural prices during the Great Depression, Hungary drifted economically closer to Germany and Italy. In 1937, Hungarian biochemist Albert Szent-Györgyi won the Nobel Prize in Medicine for discoveries related to Vitamin C.", "hi": "महामंदी ने कृषि अर्थव्यवस्था को प्रभावित किया, जबकि 1937 में अल्बर्ट सजेंट-ग्योर्गी ने विटामिन सी की खोज पर चिकित्सा का नोबेल पुरस्कार जीता।", "ur": "1937 میں ہنگری کے سائنسدان البرٹ سینٹ گیورگی نے وٹامن سی کی دریافت پر طب کا نوبیل انعام حاصل کیا۔"}, "1940s": {"en": "Drawn into World War II on the Axis side, Hungary suffered German occupation in 1944, the tragic Holocaust deportation of hundreds of thousands of Hungarian Jews, and the devastating Siege of Budapest (1944–1945). By 1949, a Soviet-backed Communist regime had consolidated power.", "hi": "द्वितीय विश्व युद्ध में बुडापेस्ट को भारी विनाश झेलना पड़ा और 1949 तक सोवियत समर्थित कम्युनिस्ट शासन स्थापित हो गया।", "ur": "دوسری جنگِ عظیم میں بوڈاپیسٹ شدید متاثر ہوا اور 1949 تک سوویت حمایت یافتہ کمیونسٹ حکومت قائم ہو گئی۔"}, "1950s": {"en": "In October 1956, Hungarian students and workers rose up in the historic 1956 Revolution demanding democracy and Soviet withdrawal before Red Army tanks crushed the uprising. On the football pitch, Ferenc Puskás and Hungary's 'Magical Magyars' revolutionized world soccer.", "hi": "अक्टूबर 1956 की हंगेरियन क्रांति ने लोकतंत्र की माँग उठाई, वहीं फुटबॉल में फेरेंक पुस्कास की 'मैजिकल मैग्यार्स' टीम ने विश्व फुटबॉल को नया आयाम दिया।", "ur": "اکتوبر 1956 میں ہنگری میں جمہوریت کے لیے تاریخی عوامی تحریک اٹھی، جبکہ فٹبال میں فرینک پوسکاس کی ٹیم نے دنیا بھر میں دھوم مچائی۔"}, "1960s": {"en": "Under János Kádár's 'Goulash Communism,' Hungary cautiously introduced limited market incentives through the 1968 New Economic Mechanism, making Budapest one of the most open cultural and consumer cities in the Eastern Bloc.", "hi": "1968 के नए आर्थिक तंत्र के तहत सीमित बाज़ार सुधार लागू किए गए, जिससे बुडापेस्ट पूर्वी यूरोप का सबसे जीवंत सांस्कृतिक केंद्र बना।", "ur": "1968 کی محدود معاشی اصلاحات نے بوڈاپیسٹ کو مشرقی یورپ کے نسبتاً خوشحال شہروں میں شامل کر دیا۔"}, "1970s": {"en": "Budapest architecture professor Ernő Rubik invented the Rubik's Cube in 1974—soon to become the world's best-selling puzzle toy—while Hungary expanded trade ties with Western Europe amid rising energy costs.", "hi": "1974 में बुडापेस्ट के प्रोफेसर अर्नो रूबिक ने 'रूबिक्स क्यूब' का आविष्कार किया, जो दुनिया की सबसे प्रसिद्ध पहेली बन गई।", "ur": "1974 میں بوڈاپیسٹ کے پروفیسر ارنو روبک نے مشہور 'روبکس کیوب' ایجاد کیا جو دنیا کا مقبول ترین پزل بن گیا۔"}, "1980s": {"en": "Hungary played a pivotal role in ending Europe's Iron Curtain: in May 1989, it began dismantling its border fence with Austria, allowing tens of thousands of East Germans to reach the West and peacefully transitioning to a multiparty republic in October 1989.", "hi": "मई 1989 में हंगरी ने ऑस्ट्रिया से लगी सीमा बाड़ हटाकर आयरन कर्टन के अंत में निर्णायक भूमिका निभाई और अक्टूबर 1989 में लोकतांत्रिक गणराज्य बना।", "ur": "مئی 1989 میں آسٹریا کی سرحدی باڑ ہٹا کر ہنگری نے آئرن کرٹن کے خاتمے میں کلیدی کردار ادا کیا اور اکتوبر 1989 میں جمہوریہ بن گیا۔"}, "1990s": {"en": "Holding free elections in 1990, Hungary attracted major European automotive and technology investment, restructured into a market economy, and joined NATO in March 1999.", "hi": "1990 के स्वतंत्र चुनावों के बाद हंगरी ने बाज़ार अर्थव्यवस्था अपनाई, ऑटोमोबाइल निवेश आकर्षित किया और 1999 में NATO का सदस्य बना।", "ur": "1990 کے آزاد انتخابات کے بعد ہنگری نے آزاد معیشت اپنائی اور 1999 میں نیٹو کا رکن بن گیا۔"}, "2000s": {"en": "Hungary joined the European Union in May 2004 and the Schengen Area in 2007, celebrating Nobel laureate Imre Kertész (2002) while facing severe economic strain during the 2008 global financial crisis.", "hi": "मई 2004 में हंगरी यूरोपीय संघ में शामिल हुआ और 2002 में इमरे केर्तेज़ ने साहित्य का नोबेल पुरस्कार जीता।", "ur": "مئی 2004 میں ہنگری یورپی یونین کا رکن بنا اور 2002 میں امرے کرتیز نے ادب کا نوبیل انعام حاصل کیا۔"}, "2010s": {"en": "Budapest flourished as a major European tourism, film-production, and tech hub with strong automotive exports, while Prime Minister Viktor Orbán reshaped Hungarian constitutional and political life through successive parliamentary majorities.", "hi": "2010 के दशक में बुडापेस्ट यूरोपीय पर्यटन, फिल्म निर्माण और ऑटोमोबाइल निर्यात का प्रमुख केंद्र बना रहा।", "ur": "2010 کی دہائی میں بوڈاپیسٹ یورپی سیاحت، فلم سازی اور صنعتی برآمدات کا اہم مرکز بن کر ابھرا۔"}}, "I": {"1920s": {"en": "India's independence struggle entered its mass era under Mahatma Gandhi's Non-Cooperation Movement (1920–1922), uniting millions across regions through khadi and non-violent resistance. Revolutionary youth like Bhagat Singh inspired patriotic fervor, C. V. Raman discovered the Raman Effect in 1928 (earning the 1930 Nobel Prize), and the Congress declared 'Purna Swaraj' (complete independence) in December 1929.", "hi": "महात्मा गांधी के असहयोग आंदोलन (1920–1922) ने स्वतंत्रता संग्राम को जन-आंदोलन बनाया। 1928 में सी. वी. रमन ने 'रमन प्रभाव' खोजा (1930 नोबेल पुरस्कार) और दिसंबर 1929 में 'पूर्ण स्वराज' का संकल्प लिया गया।", "ur": "مہاتما گاندھی کی تحریکِ عدم تعاون نے آزادی کی جدوجہد کو عوامی بنایا۔ 1928 میں سی وی رمن نے رمن ایفیکٹ دریافت کیا اور دسمبر 1929 میں مکمل آزادی کا اعلان ہوا۔"}, "1930s": {"en": "Gandhi's 1930 Dandi Salt March galvanized Civil Disobedience nationwide, leading to the Round Table Conferences and the Government of India Act of 1935. Indian cinema found its voice with Alam Ara (1931), Dhyan Chand led India to Olympic hockey glory (1932, 1936), and India played its inaugural Test cricket match at Lord's in 1932.", "hi": "1930 की दांडी यात्रा ने पूरे भारत को जगाया। 1931 में पहली बोलती फिल्म 'आलम आरा' आई, 1932 में भारत ने पहला टेस्ट क्रिकेट खेला और ध्यानचंद ने 1932 व 1936 में ओलंपिक स्वर्ण जिताए।", "ur": "1930 کے ڈانڈی مارچ، 1931 میں پہلی بولتی فلم 'عالم آرا'، 1932 میں پہلے ٹیسٹ کرکٹ میچ اور دھیان چند کے اولمپک گولڈ میڈلز نے اس دہائی کو یادگار بنایا۔"}, "1940s": {"en": "Following the 1942 Quit India Movement and Subhas Chandra Bose's Indian National Army, India achieved independence on August 15, 1947—accompanied by the painful trauma of Partition. Sardar Vallabhbhai Patel integrated over 560 princely states, and Dr. B. R. Ambedkar chaired the drafting of the Constitution of India, adopted in November 1949.", "hi": "1942 के भारत छोड़ो आंदोलन और नेताजी सुभाष चंद्र बोस की आज़ाद हिंद फौज के बाद 15 अगस्त 1947 को भारत स्वतंत्र हुआ। सरदार पटेल ने 560 से अधिक रियासतों का एकीकरण किया और डॉ. बी. आर. अंबेडकर के नेतृत्व में संविधान तैयार हुआ।", "ur": "1942 کی بھارت چھوڑو تحریک کے بعد 15 اگست 1947 کو آزادی ملی۔ سردار پٹیل نے ریاستوں کو متحد کیا اور ڈاکٹر بی آر امبیڈکر کی سربراہی میں آئینِ ہند مرتب ہوا۔"}, "1950s": {"en": "On January 26, 1950, India became a sovereign democratic republic and conducted the world's largest free election (1951–1952). Prime Minister Jawaharlal Nehru championed Five-Year Plans, founded the IITs and AIIMS, built Bhakra Nangal Dam, and co-shaped the Non-Aligned Movement while Satyajit Ray's cinema won global acclaim.", "hi": "26 जनवरी 1950 को भारत गणराज्य बना और विश्व का सबसे बड़ा लोकतांत्रिक चुनाव हुआ। IIT, AIIMS और भाखड़ा नांगल बाँध जैसी आधारभूत संस्थाएँ स्थापित की गईं।", "ur": "26 جنوری 1950 کو بھارت جمہوریہ بنا، دنیا کے سب سے بڑے انتخابات ہوئے اور آئی آئی ٹی و ایمز جیسے اعلیٰ تعلیمی ادارے قائم ہوئے۔"}, "1960s": {"en": "India navigated border conflicts in 1962 and 1965 and severe droughts before M. S. Swaminathan's Green Revolution transformed wheat and rice yields, securing food self-sufficiency. In 1969, Dr. Vikram Sarabhai founded the Indian Space Research Organisation (ISRO), launching India's journey to the stars.", "hi": "1962 और 1965 के युद्धों के बाद हरित क्रांति ने भारत को खाद्यान्न में आत्मनिर्भर बनाया, और 1969 में डॉ. विक्रम साराभाई ने इसरो (ISRO) की स्थापना की।", "ur": "سبز انقلاب نے بھارت کو خوراک میں خود کفیل بنایا، اور 1969 میں ڈاکٹر وکرم سارا بھائی نے خلائی ادارے اسرو (ISRO) کی بنیاد رکھی۔"}, "1970s": {"en": "India played a decisive role in the 1971 liberation of Bangladesh, launched its first satellite Aryabhata (1975), and conducted the 1974 Smiling Buddha nuclear test. After the 1975–1977 Emergency, Indian voters resoundingly reaffirmed democracy in the 1977 general election, while Operation Flood launched the White Revolution in dairy.", "hi": "1971 में बांग्लादेश मुक्ति, 1975 में पहला उपग्रह 'आर्यभट्ट', श्वेत क्रांति (ऑपरेशन फ्लड) और 1977 में लोकतंत्र की मजबूत पुनर्पुष्टि इस दशक की प्रमुख घटनाएँ रहीं।", "ur": "1971 کی جنگ، 1975 میں پہلے سیٹلائٹ آریہ بھٹ کا آغاز، دودھ کی پیداوار میں سفید انقلاب اور 1977 میں جمہوریت کی بحالی نمایاں سنگِ میل تھے۔"}, "1980s": {"en": "Kapil Dev's underdogs stunned the world by winning the 1983 Cricket World Cup at Lord's, igniting a national passion. Rakesh Sharma became the first Indian in space (1984), color television and telecom modernization expanded rapidly under Rajiv Gandhi, and Bengaluru began laying the foundations of India's software industry.", "hi": "1983 में कपिल देव के नेतृत्व में क्रिकेट विश्व कप जीत, 1984 में राकेश शर्मा की अंतरिक्ष यात्रा, दूरसंचार क्रांति और बेंगलुरु में सॉफ्टवेयर उद्योग की नींव इस दशक की पहचान बने।", "ur": "1983 میں کرکٹ ورلڈ کپ کی تاریخی فتح، 1984 میں راکیش شرما کا خلائی سفر اور ٹیلی کام و سافٹ ویئر کی صنعت کی بنیاد اس دہائی کی پہچان بنے۔"}, "1990s": {"en": "Facing a 1991 balance-of-payments crisis, India enacted transformative economic liberalization under P. V. Narasimha Rao and Manmohan Singh—unleashing private enterprise, global IT services, and a booming middle class. India conducted the Pokhran-II nuclear tests in 1998 and defended Kargil in 1999.", "hi": "1991 के आर्थिक उदारीकरण ने भारत की अर्थव्यवस्था को विश्व से जोड़ा और आईटी क्षेत्र में अभूतपूर्व उछाल आया। 1998 में पोखरण-II परीक्षण और 1999 में कारगिल विजय हुई।", "ur": "1991 کی معاشی اصلاحات نے بھارت کو عالمی آئی ٹی اور تجارتی قوت بنایا، جبکہ 1998 میں پوکھرن تجربات اور 1999 میں کارگل کا واقعہ پیش آیا۔"}, "2000s": {"en": "India emerged as a global IT, pharmaceutical, and automotive hub, building the Golden Quadrilateral highway network and enacting the Right to Information Act (2005). ISRO's Chandrayaan-1 (2008) confirmed lunar water, Abhinav Bindra won India's first individual Olympic gold (2008), and India won the 2007 T20 World Cup.", "hi": "स्वर्णिम चतुर्भुज राजमार्ग, 2005 का सूचना का अधिकार (RTI), 2007 T20 विश्व कप, 2008 में अभिनव बिंद्रा का ओलंपिक स्वर्ण और चंद्रयान-1 द्वारा चाँद पर पानी की खोज ऐतिहासिक उपलब्धियाँ रहीं।", "ur": "2005 کا حقِ معلومات قانون، 2007 ٹی 20 ورلڈ کپ، 2008 میں ابھینو بندرا کا اولمپک گولڈ اور چندریان-1 کے ذریعے چاند پر پانی کی دریافت اہم کامیابیاں تھیں۔"}, "2010s": {"en": "India won the 2011 Cricket World Cup in Mumbai, reached Mars orbit on its very first attempt with Mangalyaan (2014), and transformed everyday finance and connectivity through Aadhaar, the Unified Payments Interface (UPI, 2016), Goods and Services Tax (GST, 2017), and affordable 4G mobile broadband reaching hundreds of millions.", "hi": "2011 क्रिकेट विश्व कप जीत, 2014 में मंगलयान की प्रथम प्रयास में सफलता, 2016 में UPI डिजिटल भुगतान क्रांति, 2017 में GST और सस्ते 4G इंटरनेट ने भारत को डिजिटल महाशक्ति बनाया।", "ur": "2011 کرکٹ ورلڈ کپ کی فتح، 2014 میں منگلیان کی کامیابی، 2016 میں یو پی آئی ڈیجیٹل ادائیگی اور 4G انٹرنیٹ نے بھارت کو جدید ڈیجیٹل معیشت میں بدل دیا۔"}}, "J": {"1920s": {"en": "Japan experienced the liberal 'Taishō Democracy' era, enacting universal male suffrage in 1925 and expanding urban modern culture in Tokyo and Osaka. The catastrophic 1923 Great Kantō Earthquake devastated Tokyo-Yokohama, prompting massive modern urban rebuilding.", "hi": "1920 के दशक में जापान में ताईशो लोकतंत्र और शहरी आधुनिकीकरण बढ़ा, जबकि 1923 के भयानक कांटो भूकंप के बाद टोक्यो का आधुनिक पुनर्निर्माण हुआ।", "ur": "1920 کی دہائی میں جاپان میں شہری جدیدیت بڑھی اور 1923 کے شدید زلزلے کے بعد ٹوکیو کی جدید خطوط پر تعمیرِ نو کی گئی۔"}, "1930s": {"en": "Economic distress weakened civilian cabinets as military factions asserted control, seizing Manchuria (1931), withdrawing from the League of Nations (1933), and escalating into full-scale war with China in 1937.", "hi": "आर्थिक मंदी के बीच सैन्य गुटों का प्रभाव बढ़ा; 1931 में मंचूरिया पर कब्ज़ा और 1937 में चीन के साथ व्यापक युद्ध शुरू हुआ।", "ur": "معاشی دباؤ میں فوجی اثر بڑھا، 1931 میں منچوریا پر قبضہ کیا گیا اور 1937 میں چین کے ساتھ مکمل جنگ شروع ہو گئی۔"}, "1940s": {"en": "Following Pearl Harbor (1941) and fierce Pacific campaigns, Japan suffered devastating air raids and the atomic bombings of Hiroshima and Nagasaki in August 1945. Under postwar reconstruction, Japan adopted its pacifist 1947 Constitution, land reforms, and women's suffrage.", "hi": "अगस्त 1945 में हिरोशिमा और नागासाकी पर परमाणु बमबारी के बाद युद्ध समाप्त हुआ। 1947 में जापान ने शांतिवादी संविधान और लोकतांत्रिक सुधार अपनाए।", "ur": "اگست 1945 میں ہیروشیما اور ناگاساکی کے سانحات کے بعد جنگ ختم ہوئی، اور 1947 میں جاپان نے پُرامن جمہوری آئین اپنایا۔"}, "1950s": {"en": "Regaining full sovereignty in 1952, Japan launched an astonishing economic recovery built on precision engineering, shipbuilding, and electronics—with Sony's transistor radios, Toyota's lean manufacturing, and Akira Kurosawa's cinema earning worldwide admiration.", "hi": "1952 में पूर्ण संप्रभुता के बाद सोनी, टोयोटा और अकीरा कुरोसावा के सिनेमा के साथ जापान ने अद्भुत आर्थिक पुनरुत्थान शुरू किया।", "ur": "1952 کے بعد سونی، ٹویوٹا اور اعلیٰ انجینئرنگ کے ذریعے جاپان نے حیرت انگیز معاشی بحالی کا آغاز کیا۔"}, "1960s": {"en": "Japan showcased its postwar rebirth at the 1964 Tokyo Olympics—unveiling the world's first high-speed Shinkansen bullet train—and became the world's second-largest economy by 1968.", "hi": "1964 के टोक्यो ओलंपिक में दुनिया की पहली शिंकानसेन बुलेट ट्रेन चली, और 1968 तक जापान विश्व की दूसरी सबसे बड़ी अर्थव्यवस्था बन गया।", "ur": "1964 کے ٹوکیو اولمپکس میں دنیا کی پہلی بلٹ ٹرین چلی اور 1968 تک جاپان دنیا کی دوسری بڑی معیشت بن گیا۔"}, "1970s": {"en": "Responding creatively to the 1973 oil shock, Japanese automakers conquered global markets with fuel-efficient vehicles, while Sony's Walkman (1979) revolutionized portable music and Osaka hosted Expo '70.", "hi": "1973 के तेल संकट के बाद जापानी ईंधन-कुशल कारें दुनिया भर में छा गईं, और 1979 में सोनी वॉकमैन ने पोर्टेबल संगीत क्रांति लाई।", "ur": "1973 کے تیل بحران کے بعد کم ایندھن والی جاپانی گاڑیاں عالمی منڈی پر چھا گئیں اور 1979 میں سونی واک مین متعارف ہوا۔"}, "1980s": {"en": "Japan reached the apex of technological influence—leading in robotics, semiconductors, Nintendo gaming, and Studio Ghibli animation—while soaring real estate and stock prices created a massive asset bubble by 1989.", "hi": "रोबोटिक्स, सेमीकंडक्टर, निन्टेंडो गेमिंग और स्टूडियो घिबली एनीमे के साथ जापान तकनीकी शिखर पर पहुँचा।", "ur": "روبوٹکس، سیمی کنڈکٹرز، نینٹینڈو گیمنگ اور اینیمیشن میں جاپان عالمی رہنما بن کر ابھرا۔"}, "1990s": {"en": "After the asset bubble burst in 1990–1991, Japan entered a 'Lost Decade' of slow growth and deflation, yet continued global cultural and tech leadership through PlayStation, Pokémon (1996), the hybrid Toyota Prius (1997), and the 1997 Kyoto Protocol.", "hi": "आर्थिक सुस्ती के बावजूद जापान ने प्लेस्टेशन, पोकेमॉन (1996), हाइब्रिड टोयोटा प्रियस (1997) और क्योटो प्रोटोकॉल से विश्व को प्रभावित किया।", "ur": "معاشی سست روی کے باوجود جاپان نے پلے اسٹیشن، پوکیمون (1996)، ہائبرڈ کاروں اور کیوٹو معاہدے سے دنیا کو متاثر کیا۔"}, "2000s": {"en": "Japan co-hosted the 2002 FIFA World Cup with South Korea, advanced humanoid robotics and high-speed mobile internet, and launched the Hayabusa asteroid sample-return mission (2003).", "hi": "2002 में दक्षिण कोरिया के साथ FIFA विश्व कप की सह-मेजबानी की, रोबोटिक्स में आगे बढ़ा और 2003 में हायाबुसा क्षुद्रग्रह मिशन लॉन्च किया।", "ur": "2002 میں فیفا ورلڈ کپ کی مشترکہ میزبانی کی اور روبوٹکس و خلائی تحقیق میں نئے سنگِ میل عبور کیے۔"}, "2010s": {"en": "After the devastating March 2011 Tōhoku earthquake, tsunami, and Fukushima nuclear disaster, Japan displayed extraordinary resilience in rebuilding, boosted inbound tourism, launched 'Abenomics' reforms, and entered the Reiwa Imperial Era in May 2019.", "hi": "मार्च 2011 के भूकंप और सुनामी के बाद जापान ने अद्भुत साहस से पुनर्निर्माण किया, पर्यटन बढ़ाया और मई 2019 में 'रीवा' युग में प्रवेश किया।", "ur": "مارچ 2011 کے زلزلے اور سونامی کے بعد جاپان نے شاندار حوصلے سے تعمیرِ نو کی اور مئی 2019 میں نئے 'ریوا' دور کا آغاز کیا۔"}}, "K": {"1920s": {"en": "Formally designated a British Crown Colony in 1920, Kenya saw the emergence of early African political advocacy—such as the Kikuyu Central Association led by Harry Thuku and Jomo Kenyatta—challenging colonial land expropriation in the fertile highlands.", "hi": "1920 में ब्रिटिश उपनिवेश घोषित होने के बाद केन्या में हैरी थुकु और जोमो केन्याटा के नेतृत्व में प्रारंभिक राजनीतिक अधिकार आंदोलन शुरू हुए।", "ur": "1920 میں برطانوی کالونی بننے کے بعد کینیا میں زمینوں کے حقوق کے لیے ابتدائی سیاسی تحریکیں شروع ہوئیں۔"}, "1930s": {"en": "Kenyan farmers and workers weathered Great Depression commodity declines while African independent schools and churches expanded, fostering literacy and nationalist identity across communities.", "hi": "1930 के दशक में स्वतंत्र अफ्रीकी स्कूलों और सामाजिक संगठनों ने शिक्षा और राष्ट्रीय चेतना को मजबूत किया।", "ur": "1930 کی دہائی میں مقامی اسکولوں اور تنظیموں نے تعلیم اور قومی شعور کو فروغ دیا۔"}, "1940s": {"en": "Tens of thousands of Kenyan soldiers served with the King's African Rifles in World War II across East Africa and Burma, returning with heightened determination to end colonial rule and forming the Kenya African Union (KAU) in 1944.", "hi": "द्वितीय विश्व युद्ध में हजारों केन्याई सैनिकों ने भाग लिया और 1944 में केन्या अफ्रीकी संघ (KAU) की स्थापना कर स्वतंत्रता की माँग तेज की।", "ur": "دوسری جنگِ عظیم میں ہزاروں کینیائی فوجیوں نے حصہ لیا اور 1944 میں آزادی کے لیے سیاسی تنظیم قائم کی۔"}, "1950s": {"en": "The Mau Mau uprising (1952–1960) challenged British rule in the central highlands, prompting a colonial State of Emergency and the detention of Jomo Kenyatta—ultimately convincing London that independence was inevitable.", "hi": "1952–1960 के माउ-माउ विद्रोह ने ब्रिटिश शासन की नींव हिला दी और स्वतंत्रता का मार्ग प्रशस्त किया।", "ur": "1952–1960 کی ماؤ ماؤ تحریک نے برطانوی اقتدار کو ہلا کر آزادی کی راہ ہموار کی۔"}, "1960s": {"en": "Kenya achieved independence on December 12, 1963 and became a republic in 1964 under President Jomo Kenyatta, guided by the spirit of 'Harambee' (pulling together). At the 1968 Mexico City Olympics, Kip Keino launched Kenya's legendary dominance in distance running.", "hi": "12 दिसंबर 1963 को केन्या स्वतंत्र हुआ और जोमो केन्याटा राष्ट्रपति बने। 1968 ओलंपिक में किप कीनो ने केन्या की लंबी दूरी की दौड़ में विश्व बादशाहत शुरू की।", "ur": "12 دسمبر 1963 کو کینیا آزاد ہوا اور جومو کینیاٹا صدر بنے، جبکہ 1968 کے اولمپکس سے کینیا کی طویل دوڑ میں عالمی برتری شروع ہوئی۔"}, "1970s": {"en": "Nairobi became the global headquarters of the UN Environment Programme (UNEP, 1972)—the first UN agency based in the Global South—and Wangari Maathai founded the Green Belt Movement (1977) to plant millions of trees. Daniel arap Moi succeeded Kenyatta in 1978.", "hi": "1972 में नैरोबी में UN पर्यावरण कार्यक्रम (UNEP) का मुख्यालय बना और 1977 में वंगारी मथाई ने 'ग्रीन बेल्ट मूवमेंट' शुरू किया।", "ur": "1972 میں نیروبی میں اقوامِ متحدہ کے ماحولیاتی ادارے کا مرکز بنا اور 1977 میں ونگاری متھائی نے شجرکاری کی گرین بیلٹ تحریک شروع کی۔"}, "1980s": {"en": "Kenya expanded wildlife conservation parks, tea and coffee exports, and tourism while domestic civil society increasingly campaigned for multiparty democracy.", "hi": "1980 के दशक में वन्यजीव संरक्षण, चाय-कॉफी निर्यात और बहुदलीय लोकतंत्र की माँग तेज हुई।", "ur": "1980 کی دہائی میں جنگلی حیات کے تحفظ، چائے کی برآمدات اور کثیر الجماعتی جمہوریت کی تحریکوں نے زور پکڑا۔"}, "1990s": {"en": "Kenya restored multiparty elections in 1991–1992, grew into East Africa's premier commercial hub, and showed resilience after the tragic 1998 US Embassy bombing in Nairobi.", "hi": "1991–1992 में बहुदलीय चुनाव बहाल हुए और केन्या पूर्वी अफ्रीका का प्रमुख वाणिज्यिक केंद्र बना।", "ur": "1991–1992 میں کثیر الجماعتی انتخابات بحال ہوئے اور کینیا مشرقی افریقہ کا تجارتی مرکز بن گیا۔"}, "2000s": {"en": "Mwai Kibaki won a landmark democratic transition in 2002, introducing free primary education. Wangari Maathai won the 2004 Nobel Peace Prize, and Safaricom launched M-Pesa in 2007—pioneering mobile money for the entire world.", "hi": "2002 में निःशुल्क प्राथमिक शिक्षा शुरू हुई, 2004 में वंगारी मथाई को नोबेल शांति पुरस्कार मिला, और 2007 में M-Pesa ने विश्व को मोबाइल मनी क्रांति दी।", "ur": "2004 میں ونگاری متھائی نے نوبیل امن انعام جیتا اور 2007 میں ایم پیسا (M-Pesa) نے دنیا کو موبائل منی کا جدید نظام دیا۔"}, "2010s": {"en": "Kenya adopted a progressive 2010 Constitution devolving power to 47 counties, earned the nickname 'Silicon Savannah' for Nairobi's tech ecosystem, opened the Mombasa–Nairobi Standard Gauge Railway (2017), and celebrated Eliud Kipchoge breaking the two-hour marathon barrier in 2019.", "hi": "2010 के नए संविधान, 'सिलिकॉन सवाना' टेक हब, मोम्बासा-नैरोबी रेल लाइन (2017) और 2019 में एलियुड किपचोगे के ऐतिहासिक मैराथन रिकॉर्ड ने केन्या को विश्व मंच पर चमकाया।", "ur": "2010 کے جدید آئین، نیروبی کے 'سلیکون سوانا' ٹیک ہب اور 2019 میں ایلیوڈ کیپچوگے کے تاریخی میراتھن ریکارڈ نے کینیا کو عالمی توجہ دلائی۔"}}, "L": {"1920s": {"en": "Following the Ottoman collapse, France established Greater Lebanon in 1920 and the Lebanese Republic adopted its constitution in 1926, while Beirut's universities and presses flourished as centers of Arab literature and journalism.", "hi": "1920 में ग्रेटर लेबनान बना और 1926 में संविधान लागू हुआ; बेरूत अरब साहित्य और पत्रकारिता का प्रमुख केंद्र बना।", "ur": "1920 میں گریٹر لبنان قائم ہوا اور 1926 میں آئین نافذ ہوا، جبکہ بیروت عربی ادب و صحافت کا بڑا مرکز بن گیا۔"}, "1930s": {"en": "Lebanese nationalists negotiated for autonomy while diaspora communities across the Americas and West Africa strengthened trade, publishing, and cultural ties with Beirut and Mount Lebanon.", "hi": "1930 के दशक में स्वायत्तता की राजनीतिक मांगें बढ़ीं और प्रवासी समुदाय ने व्यापार व संस्कृति को मजबूत किया।", "ur": "1930 کی دہائی میں خودمختاری کی کوششیں تیز ہوئیں اور بیرونِ ملک مقیم لبنانیوں نے تجارت کو فروغ دیا۔"}, "1940s": {"en": "Lebanon won full independence on November 22, 1943, underpinned by the power-sharing National Pact, and became a founding member of both the United Nations and the Arab League (1945).", "hi": "22 नवंबर 1943 को लेबनान स्वतंत्र हुआ और 1945 में संयुक्त राष्ट्र व अरब लीग का संस्थापक सदस्य बना।", "ur": "22 نومبر 1943 کو لبنان آزاد ہوا اور 1945 میں اقوامِ متحدہ و عرب لیگ کا بانی رکن بنا۔"}, "1950s": {"en": "Beirut entered its celebrated golden era as a Mediterranean banking, publishing, and tourism hub, hosting the famed Baalbeck International Festival (founded 1956) and legendary singer Fairuz.", "hi": "1950 के दशक में बेरूत बैंकिंग, पर्यटन और कला का सुनहरा केंद्र बना; 1956 में बालबेक अंतरराष्ट्रीय उत्सव शुरू हुआ।", "ur": "1950 کی دہائی میں بیروت بینکنگ، سیاحت اور ثقافت کا سنہری مرکز بن گیا اور 1956 میں بعلبک میلہ شروع ہوا۔"}, "1960s": {"en": "Known as the 'Switzerland of the East,' Lebanon enjoyed vibrant press freedom, modern architecture, and booming finance, even as regional Arab-Israeli tensions began straining its delicate internal balance.", "hi": "'पूर्व के स्विट्जरलैंड' के रूप में प्रसिद्ध लेबनान में स्वतंत्र प्रेस और वित्त क्षेत्र का विस्तार हुआ, हालांकि क्षेत्रीय तनाव बढ़ने लगा।", "ur": "'مشرق کا سوئٹزرلینڈ' کہلانے والا لبنان آزاد صحافت اور مالیات میں آگے بڑھا، تاہم علاقائی کشیدگی بڑھنے لگی۔"}, "1970s": {"en": "Internal sectarian divisions and regional conflicts ignited the devastating Lebanese Civil War in 1975, shattering Beirut's infrastructure and drawing international peacekeeping forces (UNIFIL) to southern Lebanon in 1978.", "hi": "1975 में लेबनानी गृहयुद्ध शुरू हुआ जिसने देश के ढाँचे को भारी नुकसान पहुँचाया और 1978 में दक्षिणी लेबनान में UN शांति सैनिक तैनात हुए।", "ur": "1975 میں لبنانی خانہ جنگی شروع ہوئی جس نے ملک کو شدید متاثر کیا اور 1978 میں اقوامِ متحدہ کی امن فوج تعینات ہوئی۔"}, "1980s": {"en": "Through prolonged conflict and the 1982 war, Lebanese civil society preserved education and cultural identity until Arab mediation produced the 1989 Taif Agreement, laying the blueprint to end the civil war.", "hi": "लंबे संघर्ष के बाद 1989 के ताइफ समझौते ने गृहयुद्ध समाप्त करने और शांति बहाली की रूपरेखा तैयार की।", "ur": "طویل کشیدگی کے بعد 1989 کے طائف معاہدے نے خانہ جنگی کے خاتمے اور امن کی راہ ہموار کی۔"}, "1990s": {"en": "The civil war ended in 1990, ushering in an ambitious reconstruction of central Beirut led by Prime Minister Rafik Hariri as tourism, universities, and regional media returned to the capital.", "hi": "1990 में गृहयुद्ध समाप्त हुआ और रफीक हरीरी के नेतृत्व में बेरूत का व्यापक पुनर्निर्माण शुरू हुआ।", "ur": "1990 میں خانہ جنگی ختم ہوئی اور رفیق حریری کی قیادت میں بیروت کی شاندار تعمیرِ نو شروع ہوئی۔"}, "2000s": {"en": "Israeli forces withdrew from southern Lebanon in 2000; following the 2005 assassination of Rafik Hariri, the peaceful Cedar Revolution ended Syrian military presence, though the 2006 war brought renewed destruction and rebuilding.", "hi": "2000 में दक्षिणी लेबनान से इज़राइली वापसी हुई और 2005 की देवदार क्रांति (Cedar Revolution) ने नए राजनीतिक दौर की शुरुआत की।", "ur": "2000 میں جنوبی لبنان سے انخلا ہوا اور 2005 کی سیڈر ریولوشن نے ملک میں نئی سیاسی تبدیلی لائی۔"}, "2010s": {"en": "Lebanon hosted more than a million refugees fleeing the Syrian civil war while maintaining renowned culinary, design, and tech talent, before mounting fiscal pressures sparked nationwide civic protests in October 2019.", "hi": "लेबनान ने सीरियाई संकट के दौरान दस लाख से अधिक शरणार्थियों को आश्रय दिया और अक्टूबर 2019 में आर्थिक सुधारों के लिए व्यापक नागरिक आंदोलन हुए।", "ur": "لبنان نے شام کے بحران کے دوران دس لاکھ سے زائد پناہ گزینوں کی میزبانی کی، جبکہ اکتوبر 2019 میں معاشی اصلاحات کے لیے عوامی مظاہرے ہوئے۔"}}, "M": {"1920s": {"en": "Emerging from the decade-long Mexican Revolution, Mexico rebuilt schools and roads under Álvaro Obregón and Plutarco Elías Calles. Muralists Diego Rivera, José Clemente Orozco, and David Alfaro Siqueiros turned public buildings into world-famous celebrations of Indigenous and revolutionary heritage.", "hi": "मेक्सिकन क्रांति के बाद शिक्षा का विस्तार हुआ और डिएगो रिवेरा जैसे भित्तिचित्र कलाकारों ने मेक्सिकन संस्कृति को विश्व पटल पर चमकाया।", "ur": "میکسیکن انقلاب کے بعد تعلیم کو فروغ ملا اور ڈیاگو ریویرا کے فنِ مصوری نے میکسیکو کو عالمی شہرت دلائی۔"}, "1930s": {"en": "President Lázaro Cárdenas enacted historic land reform distributing millions of hectares to rural communities, welcomed Spanish Civil War refugees, and nationalized the oil industry in March 1938 to create Pemex.", "hi": "राष्ट्रपति लाज़ारो कार्डेनास ने व्यापक भूमि सुधार किए और मार्च 1938 में तेल उद्योग का राष्ट्रीयकरण कर पेमेक्स (Pemex) की स्थापना की।", "ur": "صدر لازارو کارڈیناس نے زرعی اصلاحات نافذ کیں اور مارچ 1938 میں تیل کی صنعت کو قومی تحویل میں لے کر پیمیکس قائم کیا۔"}, "1940s": {"en": "Mexico joined the Allies in World War II, launching the 'Mexican Miracle' of sustained industrial expansion and the Golden Age of Mexican Cinema—celebrated across the Spanish-speaking world—while Frida Kahlo created iconic masterpieces.", "hi": "1940 के दशक में 'मेक्सिकन मिरेकल' औद्योगिक विकास, स्वर्ण-युग सिनेमा और फ्रिडा काहलो की कला ने वैश्विक पहचान बनाई।", "ur": "1940 کی دہائی میں تیز صنعتی ترقی، میکسیکن سنیما کا سنہری دور اور فریڈا کاہلو کی مصوری نمایاں رہے۔"}, "1950s": {"en": "Mexico granted women full voting rights in 1953, inaugurated the modernist UNAM university campus in Mexico City (a UNESCO site), and enjoyed rapid urban growth alongside agricultural Green Revolution research.", "hi": "1953 में महिलाओं को पूर्ण मताधिकार मिला, मेक्सिको सिटी में भव्य UNAM परिसर खुला और तीव्र शहरी विकास हुआ।", "ur": "1953 میں خواتین کو ووٹ کا مکمل حق ملا اور تعلیمی و شہری ترقی تیز ہوئی۔"}, "1960s": {"en": "Mexico became the first Latin American nation to host the Olympic Games (1968), showcasing modern architecture and opening the Mexico City Metro (1969), though the decade was scarred by the tragic Tlatelolco student massacre days before the Games.", "hi": "1968 में मेक्सिको ओलंपिक की मेजबानी करने वाला पहला लैटिन अमेरिकी देश बना और 1969 में मेक्सिको सिटी मेट्रो शुरू हुई।", "ur": "1968 میں میکسیکو اولمپکس کی میزبانی کرنے والا پہلا لاطینی امریکی ملک بنا اور 1969 میں میٹرو ریل شروع ہوئی۔"}, "1970s": {"en": "Mexico hosted the unforgettable 1970 FIFA World Cup, discovered vast offshore Cantarell oil reserves in the Gulf of Mexico, and launched major tourism developments such as Cancún.", "hi": "1970 के यादगार FIFA विश्व कप की मेजबानी की, बड़े तेल भंडार खोजे और कैनकन जैसे विश्व प्रसिद्ध पर्यटन केंद्र विकसित किए।", "ur": "1970 کے یادگار فیفا ورلڈ کپ کی میزبانی کی، تیل کے بڑے ذخائر دریافت کیے اور کینکون کو عالمی سیاحتی مرکز بنایا۔"}, "1980s": {"en": "A 1982 sovereign debt crisis triggered painful economic restructuring, and Mexico City endured a devastating 1985 earthquake whose civic rescue effort galvanized democratic activism. In 1986, Mexico became the first country to host a second FIFA World Cup.", "hi": "1985 के विनाशकारी भूकंप के बाद नागरिकों की एकजुटता ने लोकतांत्रिक चेतना बढ़ाई, और 1986 में मेक्सिको दूसरी बार FIFA विश्व कप मेजबान बना।", "ur": "1985 کے شدید زلزلے میں عوامی یکجہتی ابھری، اور 1986 میں میکسیکو دو بار فیفا ورلڈ کپ کی میزبانی کرنے والا پہلا ملک بنا۔"}, "1990s": {"en": "Octavio Paz won the 1990 Nobel Prize in Literature, Mexico entered NAFTA with the US and Canada in 1994—transforming its manufacturing export economy—and established an independent electoral institute that paved the way for full multiparty democracy.", "hi": "1990 में ऑक्टेवियो पाज़ को नोबेल पुरस्कार मिला और 1994 में NAFTA समझौते ने मेक्सिको को प्रमुख विनिर्माण निर्यातक बनाया।", "ur": "1990 میں اوکٹاویو پاز نے ادب کا نوبیل انعام جیتا اور 1994 کے نافٹا معاہدے نے میکسیکو کی صنعتی برآمدات کو نئی بلندی دی۔"}, "2000s": {"en": "Vicente Fox's 2000 election ended 71 years of single-party PRI rule in a historic peaceful transition. Mexican filmmakers Alfonso Cuarón, Alejandro González Iñárritu, and Guillermo del Toro rose to global cinematic prominence.", "hi": "2000 के चुनाव में 71 वर्षों के एकदलीय शासन का शांतिपूर्ण अंत हुआ और मेक्सिकन फिल्मकारों ने हॉलीवुड व विश्व सिनेमा में धूम मचाई।", "ur": "2000 میں 71 سالہ ایک جماعتی حکومت کا پُرامن اختتام ہوا اور میکسیکن فلم سازوں نے عالمی اعزازات جیتے۔"}, "2010s": {"en": "Mexico became a global powerhouse in automotive, aerospace, and electronics manufacturing, celebrated Oscar triumphs by its directors, expanded renewable energy, and elected Andrés Manuel López Obrador in 2018 on an anti-corruption and social-welfare platform.", "hi": "ऑटोमोबाइल और एयरोस्पेस विनिर्माण में वैश्विक शक्ति बनकर मेक्सिको ने 2018 में सामाजिक कल्याण और भ्रष्टाचार-विरोधी एजेंडे पर नया नेतृत्व चुना।", "ur": "میکسیکو آٹوموبائل اور ایرو اسپیس صنعت میں عالمی مرکز بنا اور 2018 میں سماجی اصلاحات کے ایجنڈے پر نئی حکومت منتخب ہوئی۔"}}, "N": {"1920s": {"en": "Under British colonial administration, Nigerian civic leaders founded the Nigerian National Democratic Party (1923) in Lagos and launched independent newspapers. In 1929, the Aba Women's War mobilized thousands of Igbo, Ibibio, and Ogoni women against unfair colonial taxation.", "hi": "1923 में लागोस में पहली राजनीतिक पार्टी बनी और 1929 के अबा महिला आंदोलन ने औपनिवेशिक करों के विरुद्ध ऐतिहासिक प्रतिरोध किया।", "ur": "1923 میں لاگوس میں پہلی سیاسی جماعت قائم ہوئی اور 1929 میں خواتین نے استعماری ٹیکسوں کے خلاف تاریخی احتجاج کیا۔"}, "1930s": {"en": "The Nigerian Youth Movement (1934) united educated youth across ethnic lines, while Nnamdi Azikiwe's West African Pilot newspaper (1937) inspired pan-African pride and demands for self-government.", "hi": "1934 में नाइजीरियाई युवा आंदोलन और 1937 में 'वेस्ट अफ्रीकन पायलट' अखबार ने राष्ट्रीय स्वतंत्रता की चेतना को फैलाया।", "ur": "1934 کی یوتھ موومنٹ اور 1937 کے اخبار نے قومی خودارادیت اور آزادی کے شعور کو فروغ دیا۔"}, "1940s": {"en": "Nigerian troops served bravely in East Africa and Burma during World War II. Returning veterans, a historic 1945 general strike, and the founding of University College Ibadan (1948) accelerated the countdown to independence.", "hi": "द्वितीय विश्व युद्ध के बाद 1945 की ऐतिहासिक हड़ताल और 1948 में इबादान विश्वविद्यालय की स्थापना ने स्वतंत्रता आंदोलन को गति दी।", "ur": "1945 کی تاریخی ہڑتال اور 1948 میں عبادان یونیورسٹی کے قیام نے آزادی کی جدوجہد کو تیز کر دیا۔"}, "1950s": {"en": "Regional self-government took shape under leaders Nnamdi Azikiwe, Obafemi Awolowo, and Ahmadu Bello, while commercial oil was discovered at Oloibiri in 1956 and Chinua Achebe published his literary masterpiece Things Fall Apart (1958).", "hi": "1956 में तेल की खोज हुई और 1958 में चिनुआ अचेबे के कालजयी उपन्यास 'थिंग्स फॉल अपार्ट' ने अफ्रीकी साहित्य को विश्व स्तर पर स्थापित किया।", "ur": "1956 میں تیل دریافت ہوا اور 1958 میں چنوا اچیبی کے مشہور ناول نے افریقی ادب کو عالمی شناخت دی۔"}, "1960s": {"en": "Nigeria celebrated independence on October 1, 1960 and became a republic in 1963. Early democratic promise was interrupted by 1966 coups and the tragic Nigerian Civil War (Biafran War, 1967–1970), which tested national unity profoundly.", "hi": "1 अक्टूबर 1960 को नाइजीरिया स्वतंत्र हुआ और 1963 में गणराज्य बना, जिसके बाद 1967–1970 के गृहयुद्ध ने राष्ट्रीय एकता की कड़ी परीक्षा ली।", "ur": "یکم اکتوبر 1960 کو نائجیریا آزاد ہوا، تاہم 1967–1970 کی خانہ جنگی نے ملک کو شدید آزمائش میں ڈالا۔"}, "1970s": {"en": "Following postwar reconciliation, the 1970s oil boom funded highways, universities, and Africa's landmark FESTAC '77 cultural festival in Lagos, while Fela Kuti pioneered Afrobeat music and Nigeria co-founded ECOWAS (1975).", "hi": "1970 के तेल उछाल ने राजमार्गों और विश्वविद्यालयों को बढ़ावा दिया, 1975 में ECOWAS बना और फेला कुटी ने अफ्रोबीट संगीत को जन्म दिया।", "ur": "تیل کی آمدنی سے تعلیمی و تعمیراتی منصوبے بنے، 1975 میں ECOWAS قائم ہوا اور افروبیٹ موسیقی نے عالمی مقبولیت پائی۔"}, "1980s": {"en": "Playwright Wole Soyinka became the first African to win the Nobel Prize in Literature (1986), while falling oil prices triggered structural economic adjustments and Nigeria began constructing its planned central capital, Abuja.", "hi": "1986 में वोले सोयिंका साहित्य का नोबेल पुरस्कार जीतने वाले पहले अफ्रीकी बने, और नई राजधानी अबुजा का निर्माण आगे बढ़ा।", "ur": "1986 میں وولے سوئنکا ادب کا نوبیل انعام جیتنے والے پہلے افریقی بنے، اور نئے دارالحکومت ابوجا کی تعمیر شروع ہوئی۔"}, "1990s": {"en": "Abuja officially became the capital in 1991, Nollywood exploded into one of the world's largest film industries, Nigeria's Super Eagles won Olympic football gold (1996), and the nation returned to civilian democracy in May 1999.", "hi": "1991 में अबुजा राजधानी बनी, नॉलीवुड फिल्म उद्योग चमका, 1996 में ओलंपिक फुटबॉल स्वर्ण जीता और मई 1999 में लोकतंत्र बहाल हुआ।", "ur": "1991 میں ابوجا دارالحکومت بنا، نالی ووڈ فلم انڈسٹری ابھری، 1996 میں اولمپک فٹبال گولڈ جیتا اور 1999 میں جمہوریت بحال ہوئی۔"}, "2000s": {"en": "Mobile telecom liberalization connected tens of millions of Nigerians, historic external debt relief (2005) strengthened public finances, and banking consolidation positioned Lagos as West Africa's financial engine.", "hi": "मोबाइल दूरसंचार क्रांति और 2005 के कर्ज राहत समझौते ने लागोस को पश्चिमी अफ्रीका का प्रमुख वित्तीय केंद्र बनाया।", "ur": "موبائل ٹیلی کام اور بینکنگ اصلاحات نے لاگوس کو مغربی افریقہ کا بڑا مالیاتی مرکز بنا دیا۔"}, "2010s": {"en": "Nigeria became Africa's largest economy, launched a booming Lagos fintech startup ecosystem ('Yabacon Valley'), achieved a historic peaceful opposition election victory in 2015, and exported Afrobeats music and literature worldwide.", "hi": "नाइजीरिया अफ्रीका की सबसे बड़ी अर्थव्यवस्था बना, लागोस में फिनटेक स्टार्टअप उभरे, 2015 में शांतिपूर्ण सत्ता हस्तांतरण हुआ और अफ्रोबीट्स संगीत विश्व स्तर पर छाया।", "ur": "نائجیریا افریقہ کی سب سے بڑی معیشت بنا، لاگوس ٹیک ہب ابھرا، 2015 میں پُرامن انتخابی تبدیلی آئی اور افروبیٹس موسیقی دنیا بھر میں مقبول ہوئی۔"}}, "O": {"1920s": {"en": "The 1920 Treaty of Seeb established a practical political arrangement between the coastal Sultanate of Muscat and the interior Imamate of Oman, maintaining traditional maritime trade in dates, pearls, and frankincense across the Indian Ocean.", "hi": "1920 की सीब संधि ने तटीय मस्कट और आंतरिक ओमान के बीच स्थिरता कायम की और हिंद महासागर व्यापार जारी रहा।", "ur": "1920 کے معاہدۂ سیب نے ساحلی مسقط اور اندرونی عمان کے درمیان استحکام قائم کیا اور بحرِ ہند کی تجارت جاری رہی۔"}, "1930s": {"en": "Sultan Said bin Taimur ascended in 1932, stabilizing state finances during the global downturn while early geological surveys began exploring the Arabian Peninsula for petroleum reserves.", "hi": "1932 में सुल्तान सईद बिन तैमूर के शासन में राज्य वित्त को स्थिर किया गया और प्रारंभिक तेल सर्वेक्षण शुरू हुए।", "ur": "1932 میں سلطان سعید بن تیمور نے مالیاتی استحکام پر توجہ دی اور تیل کے ابتدائی سروے شروع ہوئے۔"}, "1940s": {"en": "During World War II, Oman's strategic ports and airfields along the Strait of Hormuz and Salalah supported Allied Indian Ocean supply routes while traditional agriculture and falaj irrigation sustained local oases.", "hi": "द्वितीय विश्व युद्ध में होर्मुज जलडमरूमध्य और सलालाह की रणनीतिक स्थिति ने हिंद महासागर आपूर्ति मार्गों को सहारा दिया।", "ur": "دوسری جنگِ عظیم میں آبنائے ہرمز اور صلالہ کی جغرافیائی اہمیت نمایاں رہی۔"}, "1950s": {"en": "The Sultanate unified the coastal and interior regions during the late 1950s and transferred the historic enclave of Gwadar to Pakistan in 1958, consolidating Oman's modern geographic boundaries.", "hi": "1950 के दशक के अंत में तटीय और आंतरिक क्षेत्र एकीकृत हुए और 1958 में ग्वादर के हस्तांतरण से आधुनिक सीमाएँ स्पष्ट हुईं।", "ur": "1950 کی دہائی میں ملکی اتحاد مضبوط ہوا اور 1958 میں گوادر پاکستان کے حوالے کیا گیا۔"}, "1960s": {"en": "Commercial oil discoveries in the interior led to Oman's first crude oil exports in 1967, providing the financial resources that would soon transform the nation's infrastructure.", "hi": "1967 में ओमान ने अपना पहला कच्चा तेल निर्यात किया, जिसने आगामी आधुनिक विकास की आर्थिक नींव रखी।", "ur": "1967 میں عمان نے تیل کی پہلی برآمد شروع کی جس نے جدید ترقی کی بنیاد رکھی۔"}, "1970s": {"en": "Sultan Qaboos bin Said took office in July 1970 and launched the 'Omani Renaissance,' building paved highways, modern hospitals, universal schools for boys and girls, and joining the UN and Arab League in 1971.", "hi": "जुलाई 1970 में सुल्तान कबूस ने 'ओमानी नवजागरण' शुरू किया—सड़कें, अस्पताल और स्कूल बने और 1971 में ओमान UN में शामिल हुआ।", "ur": "جولائی 1970 میں سلطان قابوس نے 'عمانی نشاۃِ ثانیہ' شروع کی، جدید اسکول، اسپتال اور سڑکیں تعمیر کیں اور 1971 میں اقوامِ متحدہ کا رکن بنا۔"}, "1980s": {"en": "Oman co-founded the Gulf Cooperation Council (GCC) in 1981, opened Sultan Qaboos University in 1986, and cultivated a distinctive foreign policy of quiet neutrality and regional mediation.", "hi": "1981 में GCC की सह-स्थापना की, 1986 में सुल्तान कबूस विश्वविद्यालय खोला और शांत कूटनीतिक मध्यस्थता की पहचान बनाई।", "ur": "1981 میں خلیج تعاون کونسل (GCC) کی بنیاد رکھی، 1986 میں سلطان قابوس یونیورسٹی کھولی اور غیر جانبدار سفارت کاری اپنائی۔"}, "1990s": {"en": "Oman adopted its Basic Law (constitution) in 1996, pioneered liquefied natural gas (LNG) exports, and opened the Port of Salalah as a premier Indian Ocean transshipment hub.", "hi": "1996 में मूल कानून लागू हुआ, LNG निर्यात शुरू हुआ और सलालाह बंदरगाह हिंद महासागर का प्रमुख केंद्र बना।", "ur": "1996 میں بنیادی آئین نافذ ہوا، ایل این جی برآمدات شروع ہوئیں اور صلالہ بندرگاہ عالمی تجارتی مرکز بنی۔"}, "2000s": {"en": "Oman granted universal suffrage for its Consultative Assembly (2003), joined the WTO (2000), and invested in heritage conservation—earning UNESCO recognition for its ancient Aflaj irrigation systems (2006).", "hi": "2000 में WTO में शामिल हुआ, 2003 में सार्वभौम मताधिकार मिला और 2006 में प्राचीन अफलाज सिंचाई प्रणाली को UNESCO मान्यता मिली।", "ur": "2000 میں ڈبلیو ٹی او میں شمولیت، 2003 میں عام حقِ رائے دہی اور 2006 میں قدیم افلاج آبپاشی نظام کو یونیسکو کا اعزاز ملا۔"}, "2010s": {"en": "Muscat inaugurated the Royal Opera House (2011) and Duqm Special Economic Zone, hosted crucial regional diplomatic talks, and launched Oman Vision 2040 to diversify into logistics, green hydrogen, and eco-tourism.", "hi": "2011 में रॉयल ओपेरा हाउस और दुकम आर्थिक क्षेत्र खुला; लॉजिस्टिक्स, हरित ऊर्जा और पर्यटन के लिए 'ओमान विज़न 2040' तैयार हुआ।", "ur": "2011 میں رائل اوپرا ہاؤس اور دقم معاشی زون کا آغاز ہوا اور معاشی تنوع کے لیے عمان وژن 2040 ترتیب دیا گیا۔"}}, "P": {"1920s": {"en": "Under President Augusto Leguía's 'Oncenio,' Peru modernized Lima's avenues and railways while thinkers like José Carlos Mariátegui and Víctor Raúl Haya de la Torre shaped Andean political philosophy and Indigenous cultural pride.", "hi": "1920 के दशक में लीमा का आधुनिकीकरण हुआ और एंडीज़ की मूल सांस्कृतिक व राजनीतिक चेतना मजबूत हुई।", "ur": "1920 کی دہائی میں لیما کی جدید تعمیر ہوئی اور مقامی تہذیبی و سیاسی فکر کو فروغ ملا۔"}, "1930s": {"en": "Hit by falling copper and sugar prices during the Great Depression, Peru navigated political turbulence while expanding the Pan-American Highway along its Pacific coast and reviving interest in pre-Columbian archaeology.", "hi": "महामंदी के बीच प्रशांत तट पर पैन-अमेरिकन हाईवे का विस्तार हुआ और प्राचीन इंका पुरातत्व में रुचि बढ़ी।", "ur": "کساد بازاری کے باوجود ساحلی شاہراہ کی تعمیر اور قدیم آثارِ قدیمہ کی تحقیق جاری رہی۔"}, "1940s": {"en": "Peru supported Allied raw-material supply during World War II, expanded coastal fisheries and Lima's urban footprint, and fostered renowned Andean literature led by writers like José María Arguedas.", "hi": "द्वितीय विश्व युद्ध के दौरान खनिज निर्यात और मत्स्य उद्योग बढ़ा तथा एंडीज़ साहित्य समृद्ध हुआ।", "ur": "دوسری جنگِ عظیم میں معدنی برآمدات اور ماہی گیری کی صنعت نے ترقی کی۔"}, "1950s": {"en": "Peru granted women the right to vote in 1955, experienced rapid rural-to-urban migration toward Lima, and surged to become the world's top producer of fishmeal from its nutrient-rich Humboldt Current waters.", "hi": "1955 में महिलाओं को मताधिकार मिला और पेरू विश्व का अग्रणी मत्स्य उत्पादक देश बना।", "ur": "1955 میں خواتین کو ووٹ کا حق ملا اور پیرو عالمی ماہی گیری صنعت میں سرفہرست آ گیا۔"}, "1960s": {"en": "President Fernando Belaúnde Terry launched Amazonian road links and housing programs before a 1968 reformist military government under Juan Velasco Alvarado enacted sweeping agrarian land reform and recognized Quechua heritage.", "hi": "1968 के बाद व्यापक भूमि सुधार लागू किए गए और केचुआ मूल विरासत को आधिकारिक मान्यता मिली।", "ur": "1968 کے بعد وسیع زرعی اصلاحات نافذ کی گئیں اور مقامی ثقافتی ورثے کو تسلیم کیا گیا۔"}, "1970s": {"en": "Following the tragic 1970 Ancash earthquake, Peru drafted its 1979 democratic constitution preparing for civilian elections, while its national football team shone at the 1970 and 1978 World Cups.", "hi": "1970 के भूकंप के बाद पुनर्निर्माण हुआ और 1979 में लोकतांत्रिक संविधान तैयार किया गया।", "ur": "1970 کے زلزلے کے بعد بحالی کا کام ہوا اور 1979 میں جمہوری آئین ترتیب دیا گیا۔"}, "1980s": {"en": "Democracy returned in 1980, yet Peru faced a painful decade of hyperinflation and the violent Shining Path insurgency, even as Machu Picchu was named a UNESCO World Heritage Site in 1983.", "hi": "1980 में लोकतंत्र लौटा और 1983 में माचू पिच्चू को UNESCO विश्व धरोहर घोषित किया गया, हालांकि देश ने महंगाई और आंतरिक संघर्ष झेला।", "ur": "1980 میں جمہوریت بحال ہوئی اور 1983 میں ماچو پیچو کو یونیسکو عالمی ورثہ قرار دیا گیا۔"}, "1990s": {"en": "Economic stabilization conquered hyperinflation and security forces dismantled the Shining Path leadership in 1992, revitalizing mining, exports, and tourism to Cusco and Machu Picchu.", "hi": "1990 के दशक में आर्थिक स्थिरीकरण से महंगाई थमी और कुस्को व माचू पिच्चू में अंतरराष्ट्रीय पर्यटन तेजी से बढ़ा।", "ur": "1990 کی دہائی میں معاشی استحکام آیا اور کوسکو و ماچو پیچو میں سیاحت کو فروغ ملا۔"}, "2000s": {"en": "Peru restored full democratic institutions in 2000–2001, posted one of Latin America's highest sustained growth rates driven by copper and agro-exports, and saw Machu Picchu named one of the New Seven Wonders of the World (2007).", "hi": "2000 के दशक में पेरू ने उच्च आर्थिक वृद्धि दर्ज की और 2007 में माचू पिच्चू विश्व के नए सात आश्चर्यों में शामिल हुआ।", "ur": "2000 کی دہائی میں پیرو نے شاندار معاشی ترقی کی اور 2007 میں ماچو پیچو دنیا کے نئے سات عجائبات میں شامل ہوا۔"}, "2010s": {"en": "Novelist Mario Vargas Llosa won the 2010 Nobel Prize in Literature, Peruvian gastronomy earned global acclaim in Lima, the nation hosted the 2019 Pan American Games, and Peru qualified for its first FIFA World Cup in 36 years (2018).", "hi": "2010 में मारियो वर्गास लोसा को नोबेल पुरस्कार मिला, पेरू के व्यंजन विश्व प्रसिद्ध हुए और 2019 में पैन-अमेरिकन खेलों की मेजबानी की।", "ur": "2010 میں ماریو ورگاس لوسا نے ادب کا نوبیل انعام جیتا اور پیرو کی ثقافت و طعام نے عالمی شہرت حاصل کی۔"}}, "Q": {"1920s": {"en": "Qatar's coastal communities in Doha, Al Wakrah, and Al Khor centered on Gulf pearl diving, dhow sailing, and regional trade—a centuries-old maritime way of life.", "hi": "1920 के दशक में कतर के तटीय नगर मोती गोताखोरी और पारंपरिक समुद्री व्यापार के केंद्र थे।", "ur": "1920 کی دہائی میں قطر کے ساحلی شہر موتیوں کی غوطہ خوری اور بحری تجارت پر منحصر تھے۔"}, "1930s": {"en": "The global Depression and the rise of Japanese cultured pearls devastated Gulf pearling, prompting hardship until the landmark discovery of oil at Dukhan in late 1939 signaled a transformative future.", "hi": "मोती व्यापार में गिरावट के बाद 1939 के अंत में दुखन क्षेत्र में तेल की खोज ने कतर का भविष्य बदल दिया।", "ur": "موتیوں کی تجارت متاثر ہونے کے بعد 1939 کے آخر میں دخان کے مقام پر تیل کی دریافت نے نئے دور کا آغاز کیا۔"}, "1940s": {"en": "Oil development paused during World War II but resumed rapidly afterward; in December 1949, Qatar shipped its very first cargo of crude oil from Mesaieed, marking the dawn of its modern economy.", "hi": "द्वितीय विश्व युद्ध के बाद दिसंबर 1949 में कतर ने कच्चे तेल का अपना पहला निर्यात किया।", "ur": "دوسری جنگِ عظیم کے بعد دسمبر 1949 میں قطر نے خام تیل کی پہلی برآمد کی۔"}, "1950s": {"en": "Oil revenues financed Qatar's first modern public schools (including girls' education), Rumaillah Hospital, electricity grids, and desalination plants, rapidly transforming Doha.", "hi": "तेल राजस्व से कतर में पहले आधुनिक स्कूल, अस्पताल, बिजली और पेयजल नेटवर्क विकसित हुए।", "ur": "تیل کی آمدنی سے جدید اسکول، اسپتال، بجلی اور پانی کے بنیادی ڈھانچے قائم ہوئے۔"}, "1960s": {"en": "Doha expanded its port, airport, and ministries while Qatar joined OPEC in 1961 and prepared for full sovereignty as Britain announced its withdrawal from the Persian Gulf.", "hi": "1961 में कतर OPEC में शामिल हुआ और दोहा के बंदरगाह व हवाई अड्डे का विस्तार कर पूर्ण स्वतंत्रता की तैयारी की।", "ur": "1961 میں قطر اوپیک میں شامل ہوا اور مکمل خودمختاری کی تیاریاں تیز ہوئیں۔"}, "1970s": {"en": "Qatar proclaimed full independence on September 3, 1971, discovered the colossal North Field—the world's largest non-associated natural gas reservoir (1971)—and opened Qatar University (1973).", "hi": "3 सितंबर 1971 को कतर स्वतंत्र हुआ, दुनिया का सबसे बड़ा प्राकृतिक गैस भंडार 'नॉर्थ फील्ड' खोजा गया और 1973 में कतर विश्वविद्यालय खुला।", "ur": "3 ستمبر 1971 کو قطر آزاد ہوا، دنیا کا سب سے بڑا قدرتی گیس ذخیرہ دریافت ہوا اور 1973 میں قطر یونیورسٹی قائم ہوئی۔"}, "1980s": {"en": "Qatar co-founded the Gulf Cooperation Council (1981) and engineered long-term infrastructure plans to unlock the vast energy potential of the North Field.", "hi": "1981 में कतर GCC का संस्थापक सदस्य बना और नॉर्थ फील्ड गैस परियोजनाओं की दीर्घकालिक नींव रखी।", "ur": "1981 میں قطر جی سی سی کا بانی رکن بنا اور گیس کے بڑے منصوبوں کی منصوبہ بندی کی۔"}, "1990s": {"en": "Under Emir Hamad bin Khalifa Al Thani (1995), Qatar launched Qatar Foundation and Education City, debuted Al Jazeera (1996), created Qatar Airways (1993), and began monumental LNG exports in 1997.", "hi": "1995 के बाद कतर फाउंडेशन, अल जज़ीरा (1996), कतर एयरवेज और 1997 में बड़े पैमाने पर LNG निर्यात ने देश को वैश्विक पहचान दी।", "ur": "1995 کے بعد قطر فاؤنڈیشن، الجزیرہ (1996)، قطر ایئرویز اور 1997 میں ایل این جی برآمدات نے ملک کو عالمی شہرت دی۔"}, "2000s": {"en": "Qatar became the world's leading LNG exporter, hosted the 2006 Doha Asian Games, opened the iconic Museum of Islamic Art (2008), and unveiled Qatar National Vision 2030.", "hi": "कतर विश्व का अग्रणी LNG निर्यातक बना, 2006 एशियाई खेलों की मेजबानी की और 2008 में इस्लामिक कला संग्रहालय खोला।", "ur": "قطر دنیا کا بڑا ایل این جی برآمد کنندہ بنا، 2006 ایشیائی کھیلوں کی میزبانی کی اور 2008 میں اسلامی فن کا میوزیم کھولا۔"}, "2010s": {"en": "Winning the right in 2010 to host the 2022 FIFA World Cup, Qatar built the Doha Metro, Hamad International Airport (2014), National Museum of Qatar (2019), and world-class stadiums while expanding global diplomacy and sports.", "hi": "2010 में 2022 FIFA विश्व कप की मेजबानी मिलने के बाद दोहा मेट्रो, हमाद अंतरराष्ट्रीय हवाई अड्डा (2014) और राष्ट्रीय संग्रहालय (2019) जैसे भव्य प्रोजेक्ट पूरे हुए।", "ur": "2010 میں 2022 فیفا ورلڈ کپ کی میزبانی ملنے کے بعد دوحہ میٹرو، حمد انٹرنیشنل ایئرپورٹ (2014) اور نیشنل میوزیم (2019) تعمیر ہوئے۔"}}, "R": {"1920s": {"en": "Following the Russian Civil War, the Bolsheviks established the USSR in December 1922. Lenin's New Economic Policy briefly revived agriculture and small trade before Stalin assumed supreme power and launched the first Five-Year Plan (1928).", "hi": "दिसंबर 1922 में सोवियत संघ (USSR) की स्थापना हुई और 1928 में स्टालिन ने पहली पंचवर्षीय औद्योगीकरण योजना शुरू की।", "ur": "دسمبر 1922 میں سوویت یونین قائم ہوا اور 1928 میں اسٹالن نے پہلا پانچ سالہ صنعتی منصوبہ شروع کیا۔"}, "1930s": {"en": "Rapid heavy industrialization erected steel cities like Magnitogorsk and the Moscow Metro (1935), yet forced agricultural collectivization, famine, and Stalin's 1936–1938 Great Purge exacted an immense human toll.", "hi": "तीव्र औद्योगीकरण और 1935 में मॉस्को मेट्रो का निर्माण हुआ, लेकिन जबरन सामूहिकीकरण और राजनीतिक दमन ने भारी मानवीय क्षति पहुँचाई।", "ur": "تیز صنعتی ترقی اور 1935 میں ماسکو میٹرو کی تعمیر ہوئی، تاہم جبری پالیسیوں سے بھاری انسانی نقصان ہوا۔"}, "1940s": {"en": "In the Great Patriotic War (1941–1945), the Soviet Union suffered roughly 27 million deaths while turning the tide of World War II at Moscow, Stalingrad, and Kursk before capturing Berlin in May 1945. Testing an atomic bomb in 1949 cemented its superpower status.", "hi": "द्वितीय विश्व युद्ध में लगभग 2.7 करोड़ लोगों के बलिदान के साथ स्टालिनग्राद की जीत ने युद्ध का रुख मोड़ा, और 1949 के परमाणु परीक्षण से सोवियत संघ महाशक्ति बना।", "ur": "دوسری جنگِ عظیم میں اسٹالن گراڈ کی فتح نے جنگ کا رخ موڑ دیا، اور 1949 کے ایٹمی تجربے سے سوویت یونین سپر پاور بن گیا۔"}, "1950s": {"en": "After Stalin's death (1953), Nikita Khrushchev initiated the 'Thaw,' denouncing Stalinist excesses and launching massive urban housing. In 1957, Sputnik 1 stunned the world and inaugurated the Space Age.", "hi": "1953 में स्टालिन के बाद ख्रुश्चेव ने सुधार शुरू किए और 1957 में स्पुतनिक-1 ने अंतरिक्ष युग की शुरुआत की।", "ur": "1953 کے بعد اصلاحات شروع ہوئیں اور 1957 میں اسپوتنک-1 نے خلائی دور کا آغاز کر دیا۔"}, "1960s": {"en": "Yuri Gagarin became the first human in space (1961), Valentina Tereshkova the first woman (1963), and Alexei Leonov performed the first spacewalk (1965), while the 1962 Cuban Missile Crisis tested Cold War diplomacy.", "hi": "यूरी गागरिन (1961), वेलेंटिना तेरेशकोवा (1963) और पहली स्पेसवॉक (1965) ने सोवियत अंतरिक्ष विज्ञान को शिखर पर पहुँचाया।", "ur": "یوری گاگرین (1961)، ویلنٹینا تریشکووا (1963) اور پہلی اسپیس واک (1965) سوویت خلائی تاریخ کے سنہری کارنامے تھے۔"}, "1970s": {"en": "During Leonid Brezhnev's era, US-Soviet détente produced SALT arms treaties and the 1975 Apollo-Soyuz orbital handshake, even as domestic economic growth slowed and the 1979 Afghanistan intervention began.", "hi": "1975 के अपोलो-सोयुज़ संयुक्त अंतरिक्ष मिशन ने सहयोग दिखाया, हालांकि 1979 में अफ़ग़ानिस्तान युद्ध से तनाव फिर बढ़ गया।", "ur": "1975 کا اپولو-سویوز خلائی مشن اہم رہا، تاہم 1979 میں افغانستان مداخلت سے کشیدگی بڑھ گئی۔"}, "1980s": {"en": "Moscow hosted the 1980 Olympics and launched the Mir space station (1986). Mikhail Gorbachev's perestroika and glasnost opened public debate, ended the Afghan war (1989), and allowed Eastern Europe to chart its own course.", "hi": "1980 मॉस्को ओलंपिक और 1986 मीर अंतरिक्ष स्टेशन के साथ गोर्बाचेव के सुधारों ने राजनीतिक खुलापन लाया और शीत युद्ध के अंत का मार्ग बनाया।", "ur": "1986 میں میر خلائی اسٹیشن قائم ہوا اور گورباچوف کی اصلاحات نے سرد جنگ کے خاتمے کی راہ ہموار کی۔"}, "1990s": {"en": "The USSR dissolved peacefully in December 1991, giving birth to the modern Russian Federation under Boris Yeltsin. The decade brought rapid privatization, a new 1993 constitution, and severe economic turbulence culminating in the 1998 financial crisis.", "hi": "दिसंबर 1991 में सोवियत संघ का विघटन हुआ और आधुनिक रूसी संघ का जन्म हुआ, जिसने 1990 के दशक में बाज़ार संक्रमण की चुनौतियाँ झेलीं।", "ur": "دسمبر 1991 میں سوویت یونین ختم ہوا اور جدید روسی فیڈریشن وجود میں آیا جس نے 1990 کی دہائی میں مشکل معاشی دور گزارا۔"}, "2000s": {"en": "Under President Vladimir Putin and rising global oil and gas prices, Russia stabilized public finances, expanded middle-class incomes in Moscow and St. Petersburg, and resumed active energy and diplomatic influence across Eurasia.", "hi": "2000 के दशक में तेल-गैस राजस्व से रूसी अर्थव्यवस्था स्थिर हुई और मॉस्को व सेंट पीटर्सबर्ग में आधुनिक विकास हुआ।", "ur": "2000 کی دہائی میں توانائی کی برآمدات سے روسی معیشت مستحکم ہوئی اور شہری زندگی میں بہتری آئی۔"}, "2010s": {"en": "Russia hosted the 2014 Sochi Winter Olympics and the 2018 FIFA World Cup, while geopolitical tensions with the West escalated sharply following the 2014 annexation of Crimea and international sanctions.", "hi": "रूस ने 2014 सोची शीतकालीन ओलंपिक और 2018 FIFA विश्व कप की मेजबानी की, जबकि 2014 के क्रीमिया घटनाक्रम के बाद पश्चिमी देशों से तनाव बढ़ा।", "ur": "روس نے 2014 سوچی ونٹر اولمپکس اور 2018 فیفا ورلڈ کپ کی میزبانی کی، جبکہ 2014 کے بعد مغرب کے ساتھ کشیدگی میں اضافہ ہوا۔"}}, "S": {"1920s": {"en": "Spain's artistic 'Generation of '27'—including Federico García Lorca, Salvador Dalí, and Luis Buñuel—dazzled European modernism, even as General Miguel Primo de Rivera's dictatorship struggled to resolve deep social divisions.", "hi": "1920 के दशक में फेडरिको गार्सिया लोर्का और साल्वाडोर डाली जैसे कलाकारों ने स्पेन को आधुनिक कला का केंद्र बनाया।", "ur": "1920 کی دہائی میں سالوادور ڈالی اور گارسیا لورکا جیسے فنکاروں نے ہسپانوی ادب و فن کو عالمی شہرت دی۔"}, "1930s": {"en": "Spain proclaimed the Second Republic in 1931, introducing women's suffrage and secular reforms, before intense polarization exploded into the devastating Spanish Civil War (1936–1939), won by General Francisco Franco.", "hi": "1931 में दूसरा गणराज्य बना और महिलाओं को मताधिकार मिला, लेकिन 1936–1939 के भयावह स्पेनिश गृहयुद्ध के बाद फ्रांको का शासन स्थापित हुआ।", "ur": "1931 میں دوسری جمہوریہ قائم ہوئی، تاہم 1936–1939 کی خانہ جنگی کے بعد جنرل فرانکو کی حکومت قائم ہو گئی۔"}, "1940s": {"en": "Exhausted by civil war, Spain remained officially neutral during World War II while enduring postwar rationing, international diplomatic isolation, and strict authoritarian control.", "hi": "गृहयुद्ध के बाद स्पेन द्वितीय विश्व युद्ध में तटस्थ रहा और कठिन आर्थिक व राजनीतिक अलगाव का सामना किया।", "ur": "خانہ جنگی کے بعد اسپین دوسری جنگِ عظیم میں غیر جانبدار رہا اور معاشی مشکلات سے گزرا۔"}, "1950s": {"en": "Spain signed the 1953 Pact of Madrid with the US, joined the United Nations in 1955, and initiated the 1959 Stabilization Plan that opened the economy to European trade and investment.", "hi": "1955 में स्पेन संयुक्त राष्ट्र में शामिल हुआ और 1959 की आर्थिक स्थिरीकरण योजना ने विकास के द्वार खोले।", "ur": "1955 میں اسپین اقوامِ متحدہ کا رکن بنا اور 1959 کی اصلاحات نے معاشی ترقی کا آغاز کیا۔"}, "1960s": {"en": "The 'Spanish Miracle' delivered rapid industrialization, automobile manufacturing (SEAT), and a massive Mediterranean tourism boom along the Costa del Sol and Balearic Islands.", "hi": "1960 के दशक में 'स्पेनिश मिरेकल' के तहत तीव्र औद्योगीकरण और भूमध्यसागरीय पर्यटन में भारी उछाल आया।", "ur": "1960 کی دہائی میں تیز صنعتی ترقی اور بحیرۂ روم کی سیاحت میں غیر معمولی اضافہ ہوا۔"}, "1970s": {"en": "After Franco's death in November 1975, Spain achieved one of history's most admired peaceful transitions to democracy ('La Transición'), holding free elections in 1977 and ratifying its progressive 1978 Constitution establishing autonomous regions.", "hi": "1975 में फ्रांको के निधन के बाद स्पेन ने शांतिपूर्वक लोकतंत्र अपनाया और 1978 में आधुनिक संविधान लागू किया।", "ur": "1975 میں فرانکو کی وفات کے بعد اسپین نے پُرامن انداز میں جمہوریت بحال کی اور 1978 کا آئین نافذ کیا۔"}, "1980s": {"en": "Spain joined NATO (1982) and the European Economic Community (1986), hosted the 1982 FIFA World Cup, and experienced 'La Movida Madrileña'—an explosion of cinema (Pedro Almodóvar), music, and design.", "hi": "1982 FIFA विश्व कप की मेजबानी की, 1986 में यूरोपीय समुदाय में शामिल हुआ और कला-सिनेमा का जीवंत पुनर्जागरण हुआ।", "ur": "1982 میں فیفا ورلڈ کپ کی میزبانی کی، 1986 میں یورپی کمیونٹی کا رکن بنا اور ثقافتی احیا ہوا۔"}, "1990s": {"en": "1992 was Spain's showcase year: Barcelona hosted the transformative 1992 Olympics, Seville hosted Expo '92, the AVE high-speed rail line debuted, and Bilbao's Guggenheim Museum (1997) pioneered architectural urban renewal.", "hi": "1992 के बार्सिलोना ओलंपिक, AVE हाई-स्पीड रेल और 1997 में बिलबाओ गुगेनहाइम म्यूज़ियम ने आधुनिक स्पेन की छवि चमकाई।", "ur": "1992 کے بارسلونا اولمپکس اور ہائی اسپیڈ ریل نے جدید اسپین کو عالمی سطح پر نمایاں کیا۔"}, "2000s": {"en": "Spain became Europe's leader in wind and solar energy, legalized same-sex marriage (2005), and saw Rafael Nadal and the national football team rise to dominance, before the 2008 housing crash struck hard.", "hi": "स्पेन पवन व सौर ऊर्जा में यूरोप का अग्रणी बना और राफेल नडाल ने टेनिस में इतिहास रचा, हालांकि 2008 के वित्तीय संकट ने अर्थव्यवस्था को प्रभावित किया।", "ur": "اسپین قابلِ تجدید توانائی میں یورپ کا رہنما بنا اور رافیل نڈال نے ٹینس میں عالمی شہرت حاصل کی۔"}, "2010s": {"en": "Spain won the 2010 FIFA World Cup and Euro 2012, recovered steadily into a top global tourism destination (over 80 million annual visitors), and navigated vibrant multiparty politics and constitutional debates over Catalonia.", "hi": "2010 में स्पेन ने FIFA विश्व कप जीता, 8 करोड़ से अधिक वार्षिक पर्यटकों के साथ विश्व का शीर्ष पर्यटन केंद्र बना और आर्थिक सुधार हासिल किया।", "ur": "2010 میں فیفا ورلڈ کپ جیتا اور سالانہ آٹھ کروڑ سے زائد سیاحوں کے ساتھ دنیا کا بڑا سیاحتی مرکز بن گیا۔"}}, "T": {"1920s": {"en": "Mustafa Kemal Atatürk proclaimed the Republic of Turkey on October 29, 1923, moving the capital to Ankara and introducing sweeping reforms: secular civil law, modern schools, and the 1928 transition to the Latin alphabet.", "hi": "29 अक्टूबर 1923 को मुस्तफा कमाल अतातुर्क ने तुर्की गणराज्य की स्थापना की, अंकारा को राजधानी बनाया और 1928 में लैटिन लिपि अपनाई।", "ur": "29 اکتوبر 1923 کو مصطفیٰ کمال اتاترک نے جمہوریہ ترکیہ قائم کی، انقرہ کو دارالحکومت بنایا اور جدید تعلیمی و قانونی اصلاحات نافذ کیں۔"}, "1930s": {"en": "Turkey granted women full national voting and parliamentary eligibility in 1934—ahead of many European nations—built state railways and factories, and signed the 1936 Montreux Convention governing the Turkish Straits.", "hi": "1934 में तुर्की ने महिलाओं को पूर्ण मताधिकार दिया और 1936 के मॉन्ट्रेक्स सम्मेलन ने तुर्की जलडमरूमध्य पर संप्रभुता मजबूत की।", "ur": "1934 میں خواتین کو ووٹ کا مکمل حق دیا گیا اور 1936 کے معاہدۂ مونٹریوکس سے آبناؤں پر خودمختاری مستحکم ہوئی۔"}, "1940s": {"en": "Guided skillfully by President İsmet İnönü, Turkey stayed out of World War II devastation, became a founding UN member (1945), and transitioned to competitive multiparty democracy in 1946.", "hi": "राष्ट्रपति इस्मत इनोनू के नेतृत्व में तुर्की विश्व युद्ध की तबाही से बचा रहा और 1946 में बहुदलीय लोकतंत्र की ओर बढ़ा।", "ur": "دوسری جنگِ عظیم کی تباہی سے محفوظ رہتے ہوئے ترکیہ 1945 میں اقوامِ متحدہ کا بانی رکن بنا اور 1946 میں کثیر الجماعتی نظام شروع ہوا۔"}, "1950s": {"en": "The Democratic Party's 1950 victory marked Turkey's first peaceful transfer of power. Turkey joined NATO in 1952 and rapidly expanded highways, rural electrification, and agricultural mechanization.", "hi": "1950 में शांतिपूर्ण सत्ता हस्तांतरण हुआ, 1952 में तुर्की NATO में शामिल हुआ और राजमार्ग व कृषि आधुनिकीकरण तेजी से बढ़ा।", "ur": "1950 میں پُرامن انتقالِ اقتدار ہوا، 1952 میں نیٹو میں شمولیت اختیار کی اور شاہراہوں و زراعت میں ترقی ہوئی۔"}, "1960s": {"en": "Turkey adopted a new 1961 constitution, signed the 1963 Ankara Association Agreement with the European Economic Community, and saw hundreds of thousands of Turkish workers migrate to West Germany, strengthening European ties.", "hi": "1961 का नया संविधान लागू हुआ, 1963 में यूरोपीय समुदाय के साथ अंकारा समझौता हुआ और औद्योगिक विकास बढ़ा।", "ur": "1961 کا آئین نافذ ہوا، 1963 میں یورپی کمیونٹی سے معاہدہ ہوا اور جرمنی کے ساتھ معاشی روابط بڑھے۔"}, "1970s": {"en": "The Bosphorus Bridge opened in 1973 physically linking Europe and Asia in Istanbul. Amid global oil shocks, Turkey faced domestic political turbulence and intervened in Cyprus in 1974.", "hi": "1973 में इस्तांबुल में बोस्फोरस ब्रिज खुला जिसने यूरोप और एशिया को जोड़ा, जबकि 1974 में साइप्रस संकट सामने आया।", "ur": "1973 میں استنبول میں باسفورس پل کھلا جس نے یورپ اور ایشیا کو ملا دیا، جبکہ 1974 میں قبرص کا بحران پیش آیا۔"}, "1980s": {"en": "Following a 1980 military intervention and return to civilian elections in 1983, Prime Minister Turgut Özal opened Turkey's economy to exports, tourism, and private enterprise—sparking vibrant urban growth.", "hi": "1983 में तुर्गुत ओज़ाल के आर्थिक सुधारों ने तुर्की के निर्यात, पर्यटन और निजी उद्योग को नई ऊँचाई दी।", "ur": "1983 کے بعد ترگت اوزال کی معاشی اصلاحات نے برآمدات، سیاحت اور نجی شعبے کو فروغ دیا۔"}, "1990s": {"en": "Turkey entered a Customs Union with the European Union (1995), expanded Anatolian industrial hubs, and showed remarkable solidarity after the tragic 1999 İzmit earthquake.", "hi": "1995 में यूरोपीय संघ के साथ कस्टम्स यूनियन समझौता हुआ और अनातोलिया में नए औद्योगिक केंद्र विकसित हुए।", "ur": "1995 میں یورپی یونین کے ساتھ کسٹمز یونین معاہدہ ہوا اور اناطولیہ میں نئے صنعتی شہر ابھرے۔"}, "2000s": {"en": "Overcoming a 2001 banking crisis, Turkey achieved strong economic growth, opened EU accession talks (2005), celebrated novelist Orhan Pamuk's 2006 Nobel Prize in Literature, and became a major regional trade and aviation hub.", "hi": "2006 में ओरहान पामुक ने साहित्य का नोबेल पुरस्कार जीता और तुर्की प्रमुख क्षेत्रीय व्यापार व विमानन केंद्र बना।", "ur": "2006 میں اورحان پامک نے ادب کا نوبیل انعام جیتا اور ترکیہ تجارت و ہوا بازی کا بڑا علاقائی مرکز بن گیا۔"}, "2010s": {"en": "Istanbul opened the Marmaray undersea rail tunnel (2013) and its mega Istanbul Airport (2018), Turkish television dramas gained global audiences across continents, and Turkey hosted millions of Syrian refugees while navigating major political and constitutional shifts.", "hi": "2013 में मारमारे समुद्री रेल सुरंग और 2018 में विशाल इस्तांबुल हवाई अड्डा खुला, तुर्की ड्रामा दुनिया भर में लोकप्रिय हुए और देश ने लाखों शरणार्थियों को आश्रय दिया।", "ur": "2013 میں زیرِ سمندر مارمرے ریل ٹنل اور 2018 میں استنبول ایئرپورٹ کھلا، جبکہ ترک ڈراموں نے دنیا بھر میں مقبولیت حاصل کی۔"}}, "U": {"1920s": {"en": "Following World War I, Britain founded the BBC (1922), endured the 1926 General Strike, granted equal women's suffrage (1928), and celebrated Alexander Fleming's 1928 discovery of penicillin in London.", "hi": "1922 में BBC की स्थापना, 1928 में महिलाओं को समान मताधिकार और अलेक्जेंडर फ्लेमिंग द्वारा पेनिसिलिन की खोज इस दशक की प्रमुख उपलब्धियाँ रहीं।", "ur": "1922 میں بی بی سی کا قیام، 1928 میں خواتین کا مساوی حقِ رائے دہی اور پینسلین کی دریافت نمایاں سنگِ میل تھے۔"}, "1930s": {"en": "Industrial northern regions suffered Depression unemployment while Britain pioneered practical radar, Alan Turing published his computing breakthrough (1936), and London stood resolute as Europe moved toward war in 1939.", "hi": "1930 के दशक में रडार का विकास और 1936 में एलन ट्यूरिंग का कंप्यूटिंग सिद्धांत आधुनिक विज्ञान की आधारशिला बने।", "ur": "1930 کی دہائی میں ریڈار اور 1936 میں ایلن ٹیورنگ کا کمپیوٹنگ نظریہ جدید سائنس کی بنیاد بنے۔"}, "1940s": {"en": "Under Winston Churchill, Britain withstood the 1940 Battle of Britain and the Blitz, cracked Enigma ciphers at Bletchley Park, and helped win World War II. Postwar, Clement Attlee's government founded the National Health Service (NHS, 1948) and began imperial decolonization.", "hi": "1940 के बैटल ऑफ ब्रिटेन में साहस और द्वितीय विश्व युद्ध की जीत के बाद 1948 में राष्ट्रीय स्वास्थ्य सेवा (NHS) की स्थापना हुई।", "ur": "دوسری جنگِ عظیم میں فتح کے بعد 1948 میں برطانیہ نے نیشنل ہیلتھ سروس (NHS) قائم کی اور نوآبادیاتی دور کا خاتمہ شروع ہوا۔"}, "1950s": {"en": "Queen Elizabeth II was crowned in 1953, Cambridge scientists revealed DNA's double helix (1953), Roger Bannister ran the first four-minute mile (1954), and Windrush-era Commonwealth immigration began shaping multicultural Britain.", "hi": "1953 में महारानी एलिजाबेथ द्वितीय का राज्याभिषेक और डीएनए संरचना की खोज हुई, तथा 1954 में रोजर बैनिस्टर ने चार मिनट में एक मील दौड़कर इतिहास रचा।", "ur": "1953 میں ملکہ الزبتھ دوم کی تاجپوشی اور ڈی این اے کی دریافت ہوئی، جبکہ 1954 میں چار منٹ میں ایک میل دوڑنے کا ریکارڈ بنا۔"}, "1960s": {"en": "'Swinging London' led global fashion and music through The Beatles and Rolling Stones, England won the 1966 FIFA World Cup at Wembley, and parliament enacted landmark social reforms alongside expanding universities.", "hi": "द बीटल्स के संगीत ने विश्व को मोहित किया और 1966 में इंग्लैंड ने वेम्बली में FIFA विश्व कप जीता।", "ur": "دی بیٹلز کی موسیقی دنیا بھر میں چھا گئی اور 1966 میں انگلینڈ نے فیفا ورلڈ کپ جیتا۔"}, "1970s": {"en": "The UK joined the European Economic Community (1973), discovered North Sea oil, saw the world's first IVF baby born in Oldham (1978), and navigated industrial strikes before Margaret Thatcher became Britain's first female Prime Minister in 1979.", "hi": "1973 में यूरोपीय समुदाय में शामिल हुआ, 1978 में पहला IVF शिशु जन्मा और 1979 में मार्गरेट थैचर ब्रिटेन की पहली महिला प्रधानमंत्री बनीं।", "ur": "1973 میں یورپی کمیونٹی میں شمولیت، 1978 میں پہلے آئی وی ایف بچے کی پیدائش اور 1979 میں مارگریٹ تھیچر پہلی خاتون وزیراعظم بنیں۔"}, "1980s": {"en": "Thatcher's economic deregulation transformed London into a global financial capital alongside painful deindustrialization in coal and steel towns, while British scientist Tim Berners-Lee invented the World Wide Web in 1989.", "hi": "वित्तीय सुधारों से लंदन वैश्विक वित्त केंद्र बना और 1989 में ब्रिटिश वैज्ञानिक टिम बर्नर्स-ली ने वर्ल्ड वाइड वेब का आविष्कार किया।", "ur": "مالیاتی اصلاحات سے لندن عالمی فنانس مرکز بنا اور 1989 میں برطانوی سائنسدان ٹم برنرز لی نے ورلڈ وائڈ ویب ایجاد کیا۔"}, "1990s": {"en": "The Channel Tunnel opened (1994), Dolly the sheep was cloned in Scotland (1996), the historic 1998 Good Friday Agreement brought peace to Northern Ireland, and Scottish and Welsh parliaments were established (1999).", "hi": "1994 में चैनल टनल खुला, 1996 में डॉली भेड़ की क्लोनिंग हुई और 1998 के गुड फ्राइडे समझौते से उत्तरी आयरलैंड में शांति स्थापित हुई।", "ur": "1994 میں چینل ٹنل کھلی، 1996 میں ڈولی بھیڑ کی کلوننگ ہوئی اور 1998 کے گڈ فرائیڈے معاہدے سے شمالی آئرلینڈ میں امن قائم ہوا۔"}, "2000s": {"en": "London's skyline welcomed the London Eye and Gherkin, British literature and cinema soared with Harry Potter, and the UK navigated the 2008 global banking shock through historic financial interventions.", "hi": "लंदन आई और आधुनिक वास्तुकला के साथ ब्रिटिश साहित्य व सिनेमा विश्व स्तर पर छाया, और 2008 के बैंकिंग संकट का सामना किया गया।", "ur": "لندن آئی اور جدید ثقافت کے ساتھ برطانیہ نے 2008 کے عالمی مالیاتی بحران کا مقابلہ کیا۔"}, "2010s": {"en": "London hosted the celebrated 2012 Olympic Games, DeepMind in London pioneered AlphaGo AI, England won the dramatic 2019 Cricket World Cup, and the June 2016 Brexit referendum set the UK on a historic departure from the European Union.", "hi": "2012 लंदन ओलंपिक, डीपमाइंड की एआई उपलब्धियाँ, 2019 क्रिकेट विश्व कप जीत और 2016 का ब्रेक्ज़िट जनमत संग्रह इस दशक की बड़ी घटनाएँ रहीं।", "ur": "2012 لندن اولمپکس، ڈیپ مائنڈ کی اے آئی کامیابیاں، 2019 کرکٹ ورلڈ کپ فتح اور 2016 کا بریگزٹ ریفرنڈم نمایاں واقعات تھے۔"}}, "V": {"1920s": {"en": "Under French Indochina rule, Vietnamese intellectuals popularized the Romanized Quốc Ngữ script through newspapers and novels while early nationalist groups formed seeking freedom from colonialism.", "hi": "1920 के दशक में वियतनामी साहित्य और समाचार पत्रों ने राष्ट्रीय चेतना और उपनिवेशवाद-विरोधी आंदोलन को मजबूत किया।", "ur": "1920 کی دہائی میں ویتنامی ادب اور صحافت نے آزادی اور قومی بیداری کی تحریک کو فروغ دیا۔"}, "1930s": {"en": "Ho Chi Minh helped found the Indochinese Communist Party in 1930 as Depression-era rural hardship sparked anti-colonial peasant protests across central and northern Vietnam.", "hi": "1930 में हो ची मिन्ह ने इंडोचाइनीज़ कम्युनिस्ट पार्टी की स्थापना की और औपनिवेशिक शासन के विरुद्ध किसान आंदोलन उभरे।", "ur": "1930 میں ہو چی منہ نے آزادی کی منظم سیاسی تحریک کی بنیاد رکھی۔"}, "1940s": {"en": "Following Japanese occupation during World War II, the Viet Minh led the August Revolution and Ho Chi Minh proclaimed Vietnam's independence in Hanoi on September 2, 1945—sparking the First Indochina War with France.", "hi": "2 सितंबर 1945 को हनोई में हो ची मिन्ह ने वियतनाम की स्वतंत्रता की घोषणा की, जिसके बाद फ्रांस के साथ स्वतंत्रता संग्राम शुरू हुआ।", "ur": "2 ستمبر 1945 کو ہو چی منہ نے ہنوئی میں ویتنام کی آزادی کا اعلان کیا جس کے بعد فرانس سے جنگ شروع ہوئی۔"}, "1950s": {"en": "The decisive Viet Minh victory at Dien Bien Phu in May 1954 ended French colonial rule; the Geneva Accords temporarily divided Vietnam at the 17th parallel into North and South Vietnam.", "hi": "मई 1954 में दियन बियन फू की ऐतिहासिक जीत ने फ्रांसीसी शासन समाप्त किया और जिनेवा समझौते से देश अस्थायी रूप से उत्तरी व दक्षिणी वियतनाम में बँट गया।", "ur": "مئی 1954 میں تاریخی فتح نے فرانسیسی اقتدار ختم کیا اور جنیوا معاہدے کے تحت ملک عارضی طور پر دو حصوں میں تقسیم ہوا۔"}, "1960s": {"en": "Vietnam became the epicenter of Cold War conflict as US military involvement escalated sharply in 1965 and the 1968 Tet Offensive shifted global public opinion, inflicting immense devastation on Vietnamese civilians and landscapes.", "hi": "1960 के दशक में वियतनाम शीत युद्ध का सबसे भीषण रणक्षेत्र बन गया, जहाँ 1968 के टेट आक्रमण ने युद्ध की दिशा बदल दी।", "ur": "1960 کی دہائی میں ویتنام سرد جنگ کا شدید ترین محاذ بن گیا اور 1968 کے واقعات نے عالمی رائے عامہ کو بدل دیا۔"}, "1970s": {"en": "Following the 1973 Paris Peace Accords and US withdrawal, Saigon fell in April 1975 and Vietnam formally reunified as the Socialist Republic of Vietnam in 1976, joining the United Nations in 1977.", "hi": "अप्रैल 1975 में युद्ध समाप्त हुआ, 1976 में वियतनाम का पूर्ण एकीकरण हुआ और 1977 में यह संयुक्त राष्ट्र का सदस्य बना।", "ur": "اپریل 1975 میں جنگ ختم ہوئی، 1976 میں ویتنام متحد ہوا اور 1977 میں اقوامِ متحدہ کا رکن بنا۔"}, "1980s": {"en": "Facing postwar economic scarcity, Vietnam launched its historic 1986 'Đổi Mới' (Renovation) market reforms—encouraging private farming, small business, and foreign trade—turning Vietnam from a food importer into a major rice exporter.", "hi": "1986 के ऐतिहासिक 'दोई मोई' आर्थिक सुधारों ने निजी कृषि और व्यापार को बढ़ावा दिया, जिससे वियतनाम प्रमुख चावल निर्यातक बन गया।", "ur": "1986 کی تاریخی 'دوئی موئی' معاشی اصلاحات نے نجی تجارت اور زراعت کو فروغ دیا۔"}, "1990s": {"en": "Vietnam normalized diplomatic relations with the United States (1995), joined ASEAN (1995), and saw poverty rates fall rapidly as export manufacturing and tourism surged.", "hi": "1995 में वियतनाम ASEAN में शामिल हुआ, अमेरिका से संबंध सामान्य हुए और निर्यात व पर्यटन में तीव्र वृद्धि हुई।", "ur": "1995 میں ویتنام آسیان کا رکن بنا، امریکہ سے تعلقات بحال ہوئے اور غربت میں تیزی سے کمی آئی۔"}, "2000s": {"en": "Joining the World Trade Organization in 2007, Vietnam emerged as a dynamic hub for textiles, coffee, footwear, and electronics assembly, rapidly modernizing Hanoi and Ho Chi Minh City.", "hi": "2007 में WTO सदस्यता के साथ वियतनाम वस्त्र, कॉफी और इलेक्ट्रॉनिक्स विनिर्माण का उभरता केंद्र बना।", "ur": "2007 میں ڈبلیو ٹی او میں شمولیت کے بعد ویتنام الیکٹرانکس اور ٹیکسٹائل صنعت کا اہم مرکز بن گیا۔"}, "2010s": {"en": "Vietnam ranked among the world's fastest-growing economies, attracted major global smartphone and semiconductor investments, expanded solar power dramatically, and celebrated Ha Long Bay and Hội An as premier world heritage destinations.", "hi": "वियतनाम दुनिया की सबसे तेज़ी से बढ़ती अर्थव्यवस्थाओं में शामिल हुआ, वैश्विक स्मार्टफोन विनिर्माण का केंद्र बना और पर्यटन में रिकॉर्ड ऊँचाई छुई।", "ur": "ویتنام دنیا کی تیز ترین ترقی کرتی معیشتوں میں شامل ہوا اور اسمارٹ فون مینوفیکچرنگ و سیاحت کا بڑا مرکز بن گیا۔"}}, "W": {"1920s": {"en": "Administered by New Zealand under a League of Nations mandate, Western Samoa saw the rise of the peaceful 'Mau' independence movement ('Samoa for Samoans'), uniting chiefs and villagers in non-violent civil resistance.", "hi": "1920 के दशक में वेस्टर्न समोआ में शांतिपूर्ण 'माउ' स्वतंत्रता आंदोलन ने राष्ट्रीय एकता की मिसाल पेश की।", "ur": "1920 کی دہائی میں مغربی سمووا میں پُرامن 'ماؤ' تحریکِ آزادی نے قومی یکجہتی کو مضبوط کیا۔"}, "1930s": {"en": "Following the tragic 1929 Black Saturday shooting of peaceful Mau marchers, reconciliation talks with New Zealand's 1935 Labour government formally recognized the Mau and expanded Samoan self-governance.", "hi": "1935 के बाद शांतिपूर्ण संवाद से माउ आंदोलन को मान्यता मिली और स्थानीय स्वशासन का विस्तार हुआ।", "ur": "1935 کے بعد مذاکرات کے ذریعے مقامی خودمختاری اور سیاسی حقوق میں اضافہ ہوا۔"}, "1940s": {"en": "During World War II, Western Samoa hosted Allied Pacific logistics bases while Samoan leaders petitioned the newly created United Nations in 1947 for full self-government.", "hi": "द्वितीय विश्व युद्ध के बाद 1947 में समोआ के नेताओं ने संयुक्त राष्ट्र में पूर्ण स्वशासन की याचिका दायर की।", "ur": "دوسری جنگِ عظیم کے بعد 1947 میں سمووا کے رہنماؤں نے اقوامِ متحدہ سے مکمل آزادی کا مطالبہ کیا۔"}, "1950s": {"en": "A constitutional convention (1954) carefully blended parliamentary democracy with the traditional Fa'a Samoa (matai chiefly system), preparing the territory smoothly for sovereign statehood.", "hi": "1954 के संवैधानिक सम्मेलन ने संसदीय लोकतंत्र और पारंपरिक समोआई संस्कृति का सुंदर समन्वय तैयार किया।", "ur": "1954 کے آئینی اجلاس نے پارلیمانی جمہوریت اور قدیم مقامی روایات کو ہم آہنگ کیا۔"}, "1960s": {"en": "On January 1, 1962, Western Samoa became the very first Pacific Island nation to achieve modern independence, signing a Treaty of Friendship with New Zealand and inspiring decolonization across Polynesia.", "hi": "1 जनवरी 1962 को वेस्टर्न समोआ आधुनिक स्वतंत्रता पाने वाला पहला प्रशांत द्वीपीय राष्ट्र बना।", "ur": "یکم جنوری 1962 کو مغربی سمووا آزادی حاصل کرنے والا پہلا بحرالکاہل جزیرہ ملک بنا۔"}, "1970s": {"en": "Western Samoa joined the Commonwealth (1970) and the United Nations (1976), while Samoan diaspora communities in New Zealand, Australia, and the United States grew into vital cultural and economic bridges.", "hi": "1970 में राष्ट्रमंडल और 1976 में संयुक्त राष्ट्र का सदस्य बनकर देश ने वैश्विक मंच पर पहचान बनाई।", "ur": "1970 میں دولتِ مشترکہ اور 1976 میں اقوامِ متحدہ کی رکنیت حاصل کی۔"}, "1980s": {"en": "Samoa expanded fisheries, coconut exports, and eco-tourism while establishing the National University of Samoa (1984) to strengthen higher education in the South Pacific.", "hi": "1984 में नेशनल यूनिवर्सिटी ऑफ समोआ की स्थापना हुई और मत्स्य व पर्यटन क्षेत्र का विकास हुआ।", "ur": "1984 میں نیشنل یونیورسٹی آف سمووا قائم ہوئی اور تعلیم و سیاحت کو فروغ ملا۔"}, "1990s": {"en": "Samoa enacted universal adult suffrage (1990), reached the quarter-finals of the 1991 and 1995 Rugby World Cups, and formally shortened its name from Western Samoa to Samoa in 1997.", "hi": "1990 में सार्वभौम वयस्क मताधिकार लागू हुआ, रग्बी विश्व कप में शानदार प्रदर्शन किया और 1997 में देश का नाम 'समोआ' हुआ।", "ur": "1990 میں عام بالغ حقِ رائے دہی نافذ ہوا اور 1997 میں ملک کا نام مختصر کر کے سمووا رکھا گیا۔"}, "2000s": {"en": "Samoa switched to left-hand driving in 2009 to align with Pacific neighbors and demonstrated extraordinary community resilience after the devastating September 2009 South Pacific tsunami.", "hi": "2009 की विनाशकारी सुनामी के बाद समोआ ने अद्भुत सामुदायिक एकजुटता के साथ पुनर्निर्माण किया।", "ur": "2009 کے سونامی کے بعد سمووا نے شاندار عوامی اتحاد کے ساتھ تعمیرِ نو کی۔"}, "2010s": {"en": "In December 2011, Samoa jumped across the International Date Line to align trade with Australia and Asia, hosted the 2014 UN Small Island Developing States conference, and championed global climate-resilience leadership.", "hi": "दिसंबर 2011 में व्यापारिक सुगमता के लिए अंतर्राष्ट्रीय तिथि रेखा के पार समय क्षेत्र बदला और जलवायु संरक्षण का सशक्त नेतृत्व किया।", "ur": "دسمبر 2011 میں تجارت کی آسانی کے لیے ٹائم زون تبدیل کیا اور ماحولیاتی تحفظ کی عالمی آواز بنا۔"}}, "X": {"1920s": {"en": "Because no modern UN state starts with X, this decade-by-decade chronicle tracks the modern archaeological rediscovery of the ancient Xia and Xiongnu heritage across Inner Asia. In 1924–1925, Petr Kozlov's expedition excavated the royal Xiongnu tombs at Noin-Ula in Mongolia, revealing silk textiles and bronze art linking the steppe to Han China and Greece.", "hi": "1924–1925 में मंगोलिया के नोइन-उला में शाही शियॉन्ग्नू कब्रों की खुदाई ने रेशम मार्ग के प्राचीन सांस्कृतिक जुड़ाव को उजागर किया।", "ur": "1924–1925 میں منگولیا میں شیونگنو کے شاہی مقبروں کی دریافت نے شاہراہِ ریشم کی قدیم تاریخ کو روشن کیا۔"}, "1930s": {"en": "Archaeologists working along China's Yellow River Valley intensified excavations of Longshan and Shang sites, launching the modern scholarly search for the bronze-age Xia Dynasty recorded in classical chronicles.", "hi": "1930 के दशक में पीली नदी घाटी में पुरातात्विक खुदाई ने प्राचीन शिया राजवंश की आधुनिक वैज्ञानिक खोज शुरू की।", "ur": "1930 کی دہائی میں زرد دریا کی وادی میں قدیم شیا خاندان کی سائنسی کھدائی تیز ہوئی۔"}, "1940s": {"en": "Despite wartime disruptions across Eurasia, historians and linguists preserved fragile steppe artifacts and manuscripts, establishing comparative studies of nomadic confederations and early Chinese bronze metallurgy.", "hi": "युद्ध के बावजूद इतिहासकारों ने प्राचीन कांस्य कला और स्टेपी सभ्यताओं के अमूल्य अभिलेख सुरक्षित रखे।", "ur": "جنگ کے باوجود مؤرخین نے قدیم کانسی کے نوادرات اور مخطوطات کو محفوظ رکھا۔"}, "1950s": {"en": "In 1959, archaeologist Xu Xusheng discovered the Erlitou site in Henan Province—widely studied as the foremost archaeological candidate for the capital of the ancient Xia Dynasty (c. 1900–1500 BCE).", "hi": "1959 में हेनान प्रांत में एरलितौ स्थल की खोज हुई, जिसे प्राचीन शिया राजवंश की राजधानी का प्रमुख पुरातात्विक प्रमाण माना जाता है।", "ur": "1959 میں ایرلیتو کے قدیم آثار دریافت ہوئے جنہیں شیا خاندان کا اہم ترین تاریخی ثبوت سمجھا جاتا ہے۔"}, "1960s": {"en": "Excavations at Erlitou uncovered palace foundations, turquoise dragon artifacts, and sophisticated bronze-casting workshops, proving advanced urban statecraft in early Bronze Age East Asia.", "hi": "एरलितौ की खुदाई में महलों की नींव और कांस्य ढलाई की उन्नत कार्यशालाएँ मिलीं, जो प्रारंभिक शहरी सभ्यता का प्रमाण हैं।", "ur": "کھدائی میں محلات کی بنیادیں اور کانسی سازی کے قدیم کارخانے ملے جنہوں نے ابتدائی شہری تہذیب کو ثابت کیا۔"}, "1970s": {"en": "Radiocarbon dating revolutionized East Asian and Inner Asian archaeology, placing Xia-era Erlitou and Xiongnu steppe burials on firm scientific timelines alongside the 1974 discovery of the Terracotta Army near Xi'an.", "hi": "रेडियोकार्बन डेटिंग ने शिया और शियॉन्ग्नू स्थलों की सटीक कालगणना की, और 1974 में शियान के पास टेराकोटा आर्मी खोजी गई।", "ur": "ریڈیو کاربن ڈیٹنگ نے قدیم ادوار کی سائنسی تصدیق کی اور 1974 میں شیان کے قریب ٹیراکوٹا آرمی دریافت ہوئی۔"}, "1980s": {"en": "International Silk Road studies blossomed as scholars re-evaluated the Xiongnu not merely as raiders, but as sophisticated builders of Eurasia's first great steppe empire with walled towns and diplomatic treaties.", "hi": "1980 के दशक में शोधकर्ताओं ने शियॉन्ग्नू को यूरेशिया के पहले महान स्टेपी साम्राज्य के रूप में पुनः मूल्यांकित किया।", "ur": "1980 کی دہائی میں ماہرین نے شیونگنو کو یوریشیا کی پہلی بڑی اسٹیپی سلطنت کے طور پر نئے زاویے سے سمجھا۔"}, "1990s": {"en": "China launched the multidisciplinary Xia–Shang–Zhou Chronology Project (1996), while joint Mongolian-international teams mapped vast Xiongnu aristocratic cemeteries across the Orkhon Valley.", "hi": "1996 में शिया-शांग-झोउ कालक्रम परियोजना शुरू हुई और मंगोलिया में शियॉन्ग्नू स्थलों की व्यापक मैपिंग हुई।", "ur": "1996 میں تاریخی تقویم کا بڑا تحقیقی منصوبہ شروع ہوا اور منگولیا میں قدیم مقبروں کی میپنگ کی گئی۔"}, "2000s": {"en": "Satellite remote sensing and DNA analysis revealed the remarkably multi-ethnic, cosmopolitan character of the Xiongnu Confederation—linking East Asian, Central Asian, and Siberian ancestries along ancient trade corridors.", "hi": "उपग्रह मानचित्रण और डीएनए विश्लेषण से शियॉन्ग्नू महासंघ की बहु-जातीय और रेशम मार्ग से जुड़ी संस्कृति का खुलासा हुआ।", "ur": "جدید ڈی این اے اور سیٹلائٹ تحقیق نے شیونگنو سلطنت کے کثیر الثقافتی کردار کو بے نقاب کیا۔"}, "2010s": {"en": "In 2019, the Erlitou Site Museum of the Xia Capital opened to the public, while ancient genomics and paleoclimate studies illuminated how mega-floods and steppe climate shifts shaped the rise of both the Xia and Xiongnu worlds.", "hi": "2019 में शिया राजधानी का एरलितौ संग्रहालय खुला और प्राचीन जलवायु व जीनोमिक्स ने इन सभ्यताओं के उदय के नए रहस्य खोले।", "ur": "2019 میں شیا دارالحکومت کا جدید میوزیم کھلا اور قدیم جینومکس نے ان تہذیبوں کے نئے راز افشا کیے۔"}}, "Y": {"1920s": {"en": "Following the Ottoman withdrawal after World War I, Imam Yahya consolidated the independent Mutawakkilite Kingdom of Yemen in the north, while the British-administered port of Aden thrived in the south along the Suez-to-India shipping lane.", "hi": "प्रथम विश्व युद्ध के बाद उत्तर में यमन राज्य स्थापित हुआ और दक्षिण में अदन बंदरगाह स्वेज़-भारत समुद्री मार्ग का प्रमुख केंद्र बना।", "ur": "پہلی جنگِ عظیم کے بعد شمالی یمن میں آزاد مملکت قائم ہوئی جبکہ جنوب میں عدن کی بندرگاہ بحری تجارت کا مرکز رہی۔"}, "1930s": {"en": "Yemen signed the 1934 Treaty of Taif defining its northern border with Saudi Arabia, while Yemeni coffee, frankincense, and merchant communities maintained vibrant ties across the Red Sea and East Africa.", "hi": "1934 की ताइफ संधि से सीमाएँ निर्धारित हुईं और यमनी कॉफी व समुद्री व्यापार ने लाल सागर क्षेत्र को जोड़े रखा।", "ur": "1934 کے معاہدۂ طائف سے سرحدیں متعین ہوئیں اور یمنی کافی و تجارت کا سلسلہ جاری رہا۔"}, "1940s": {"en": "North Yemen became a founding member of the Arab League (1945) and joined the United Nations (1947), while Aden's bustling port and labor movements grew rapidly during and after World War II.", "hi": "1945 में यमन अरब लीग और 1947 में संयुक्त राष्ट्र का सदस्य बना, जबकि अदन बंदरगाह तेजी से विकसित हुआ।", "ur": "1945 میں عرب لیگ اور 1947 میں اقوامِ متحدہ کی رکنیت حاصل کی، جبکہ عدن کی بندرگاہ نے تیز ترقی کی۔"}, "1950s": {"en": "Aden became one of the world's busiest bunkering ports and opened a major oil refinery in 1954, while reformist and pan-Arab nationalist currents gained momentum across both North and South Yemen.", "hi": "1954 में अदन दुनिया के सबसे व्यस्त बंदरगाहों में शामिल हुआ और दोनों क्षेत्रों में सुधारवादी आंदोलन मजबूत हुए।", "ur": "1954 میں عدن دنیا کی مصروف ترین بندرگاہوں میں شامل ہو گیا اور قومی بیداری کی تحریکیں تیز ہوئیں۔"}, "1960s": {"en": "A 1962 revolution established the Yemen Arab Republic in the north, while southern nationalists won independence from Britain in November 1967, founding South Yemen with Aden as its capital.", "hi": "1962 में उत्तरी यमन गणराज्य बना और नवंबर 1967 में ब्रिटेन से स्वतंत्र होकर दक्षिणी यमन की स्थापना हुई।", "ur": "1962 میں شمالی یمن جمہوریہ بنا اور نومبر 1967 میں برطانیہ سے آزادی کے بعد جنوبی یمن قائم ہوا۔"}, "1970s": {"en": "Both Yemens invested in schools, roads, and healthcare while millions of Yemeni expatriate workers sent remittances from neighboring Gulf economies, fueling local construction and trade.", "hi": "1970 के दशक में शिक्षा, सड़कों और स्वास्थ्य सेवाओं का विस्तार हुआ और प्रवासी श्रमिकों ने स्थानीय अर्थव्यवस्था को सहारा दिया।", "ur": "1970 کی دہائی میں تعلیم اور صحت پر توجہ دی گئی اور بیرونِ ملک مقیم یمنیوں کی ترسیلاتِ زر نے معیشت کو سہارا دیا۔"}, "1980s": {"en": "Commercial oil discoveries in Marib (1984) and Shabwah boosted national revenues, UNESCO recognized the mud-brick skyscrapers of Shibam (1982) and Old Sana'a (1986), and leaders negotiated historic unification.", "hi": "1984 में मारिब में तेल की खोज हुई, शिबाम (1982) और पुराने सना (1986) को UNESCO धरोहर का दर्जा मिला।", "ur": "1984 میں مآرب میں تیل دریافت ہوا اور 1982 میں شبام و 1986 میں قدیم صنعا کو یونیسکو عالمی ورثہ قرار دیا گیا۔"}, "1990s": {"en": "North and South Yemen united peacefully on May 22, 1990 to form the modern Republic of Yemen, overcoming a brief 1994 civil war and holding multiparty parliamentary elections.", "hi": "22 मई 1990 को उत्तरी और दक्षिणी यमन का एकीकरण होकर आधुनिक यमन गणराज्य बना।", "ur": "22 مئی 1990 کو شمالی اور جنوبی یمن متحد ہو کر جدید جمہوریہ یمن بن گئے۔"}, "2000s": {"en": "Yemen's extraordinary Socotra Archipelago—home to the rare Dragon's Blood Tree—earned UNESCO World Natural Heritage status in 2008, while the nation launched its first LNG export terminal in 2009.", "hi": "2008 में अद्वितीय सकोत्रा द्वीपसमूह को UNESCO प्राकृतिक धरोहर घोषित किया गया और 2009 में LNG निर्यात शुरू हुआ।", "ur": "2008 میں منفرد جزیرے سقطریٰ کو یونیسکو قدرتی ورثہ قرار دیا گیا اور 2009 میں ایل این جی برآمدات شروع ہوئیں۔"}, "2010s": {"en": "Following 2011 youth-led protests and a National Dialogue Conference, Yemen was tragically engulfed in a devastating civil war beginning in 2014–2015, prompting massive international humanitarian appeals and ongoing diplomatic efforts for lasting peace.", "hi": "2011 के जन-आंदोलन के बाद 2014–2015 में शुरू हुए गृहयुद्ध ने गंभीर मानवीय संकट पैदा किया, जहाँ स्थायी शांति के लिए अंतरराष्ट्रीय प्रयास जारी रहे।", "ur": "2011 کی تحریک کے بعد 2014–2015 میں شروع ہونے والی خانہ جنگی نے شدید انسانی بحران پیدا کیا اور پائیدار امن کی کوششیں جاری رہیں۔"}}, "Z": {"1920s": {"en": "Formerly administered by the British South Africa Company, Southern Rhodesia became a self-governing British colony in 1923 under minority settler rule, while African civic associations began organizing for land and labor rights.", "hi": "1923 में दक्षिणी रोडेशिया ब्रिटिश स्वशासी उपनिवेश बना, और स्थानीय अफ्रीकी संगठनों ने भूमि व श्रम अधिकारों के लिए आवाज़ उठाई।", "ur": "1923 میں جنوبی روڈیشیا برطانوی کالونی بنا اور مقامی شہری تنظیموں نے زمین اور مزدوروں کے حقوق کی جدوجہد شروع کی۔"}, "1930s": {"en": "The 1930 Land Apportionment Act deepened racial land inequality, while mining (gold, chrome, coal) and commercial agriculture expanded alongside growing urban communities in Salisbury (Harare) and Bulawayo.", "hi": "1930 के भूमि कानून ने असमानता बढ़ाई, जबकि खनन और शहरी केंद्रों में श्रमिक चेतना मजबूत हुई।", "ur": "1930 کے زرعی قانون کے ساتھ کان کنی اور شہری آبادی میں اضافہ ہوا۔"}, "1940s": {"en": "Local troops served in World War II, manufacturing expanded rapidly to supply wartime demand, and a historic 1948 general strike demonstrated the growing strength of African trade unions.", "hi": "द्वितीय विश्व युद्ध के बाद 1948 की ऐतिहासिक आम हड़ताल ने अफ्रीकी श्रमिक संघों की बढ़ती शक्ति दिखाई।", "ur": "دوسری جنگِ عظیم کے بعد 1948 کی عام ہڑتال نے مقامی مزدور تحریک کی طاقت کا اظہار کیا۔"}, "1950s": {"en": "Southern Rhodesia joined the Federation of Rhodesia and Nyasaland (1953) and constructed the massive Kariba Dam on the Zambezi River (completed 1959), while Joshua Nkomo led rising nationalist opposition to minority rule.", "hi": "ज़ाम्बेज़ी नदी पर विशाल करीबा बाँध (1959) बना, और जोशुआ नकोमो के नेतृत्व में राष्ट्रवादी मुक्ति आंदोलन तेज हुआ।", "ur": "دریائے زیمبیزی پر عظیم کریبا ڈیم (1959) تعمیر ہوا اور آزادی کی قومی تحریک نے زور پکڑا۔"}, "1960s": {"en": "After the federation dissolved, the minority regime issued a Unilateral Declaration of Independence (UDI, 1965), triggering UN sanctions and launching the Zimbabwean liberation struggle (Second Chimurenga) led by ZAPU and ZANU.", "hi": "1965 की एकतरफा घोषणा के बाद UN प्रतिबंध लगे और मुक्ति संग्राम (द्वितीय चिमुंरेंगा) शुरू हुआ।", "ur": "1965 کے یکطرفہ اعلان کے بعد اقوامِ متحدہ کی پابندیاں لگیں اور آزادی کی مسلح جدوجہد شروع ہو گئی۔"}, "1970s": {"en": "Intensifying liberation struggle and regional frontline diplomacy led to the landmark December 1979 Lancaster House Agreement in London, paving the way for universal suffrage and majority-rule elections.", "hi": "दीर्घ संघर्ष और कूटनीति के बाद दिसंबर 1979 के लैंकेस्टर हाउस समझौते ने बहुमत लोकतांत्रिक चुनाव का मार्ग खोला।", "ur": "طویل جدوجہد کے بعد دسمبر 1979 کے لنکاسٹر ہاؤس معاہدے نے آزاد انتخابات اور آزادی کی راہ ہموار کی۔"}, "1980s": {"en": "Zimbabwe achieved internationally recognized independence on April 18, 1980, achieving Africa's highest literacy rates through massive investments in schools and rural clinics, while Great Zimbabwe and Victoria Falls gained UNESCO World Heritage status.", "hi": "18 अप्रैल 1980 को ज़िम्बाब्वे स्वतंत्र हुआ, शिक्षा व स्वास्थ्य में ऐतिहासिक निवेश से अफ्रीका की उच्चतम साक्षरता दर हासिल की और ग्रेट ज़िम्बाब्वे को UNESCO मान्यता मिली।", "ur": "18 اپریل 1980 کو زمبابوے آزاد ہوا، تعلیم میں شاندار ترقی سے افریقہ کی بلند ترین شرحِ خواندگی حاصل کی اور وکٹوریہ فالز و گریٹ زمبابوے کو یونیسکو اعزاز ملا۔"}, "1990s": {"en": "Zimbabwe earned Test cricket status in 1992—with stars like Andy Flower and Heath Streak captivating fans—expanded tourism around Victoria Falls, and faced growing economic pressures later in the decade.", "hi": "1992 में ज़िम्बाब्वे को टेस्ट क्रिकेट का दर्जा मिला, विक्टोरिया फॉल्स पर्यटन बढ़ा और देश ने नई आर्थिक चुनौतियों का सामना किया।", "ur": "1992 میں زمبابوے کو ٹیسٹ کرکٹ کا درجہ ملا اور وکٹوریہ فالز میں سیاحت کو فروغ ملا۔"}, "2000s": {"en": "Disruptive land redistribution and fiscal crisis triggered historic hyperinflation peaking in 2008 before adoption of a multi-currency system and a 2009 power-sharing government stabilized prices and reopened schools.", "hi": "2008 की भीषण मुद्रास्फीति के बाद 2009 में बहु-मुद्रा प्रणाली और सत्ता-साझेदारी सरकार ने आर्थिक स्थिरता लौटाई।", "ur": "2008 کی شدید مہنگائی کے بعد 2009 میں کثیر کرنسی نظام اور مخلوط حکومت نے معاشی استحکام بحال کیا۔"}, "2010s": {"en": "Zimbabwe adopted a new 2013 constitution, experienced a historic political transition in November 2017 ending Robert Mugabe's 37-year rule, and saw Kirsty Coventry's Olympic swimming legacy and mobile fintech (EcoCash) symbolize modern resilience.", "hi": "2013 का नया संविधान लागू हुआ, नवंबर 2017 में रॉबर्ट मुगाबे के 37 वर्षीय शासन का अंत हुआ और इकोकैश जैसे मोबाइल फिनटेक ने नई ऊर्जा दी।", "ur": "2013 کا نیا آئین نافذ ہوا، نومبر 2017 میں رابرٹ موگابے کے 37 سالہ دور کا خاتمہ ہوا اور موبائل فنانس نے نئی راہیں کھولیں۔"}}};
const DECADE_KEYS = ["1920s","1930s","1940s","1950s","1960s","1970s","1980s","1990s","2000s","2010s"];

const WORLD_195_RAW = [{"id":"afghanistan","letter":"A","flag":"🇦🇫","en":"Afghanistan","hi":"अफ़ग़ानिस्तान","ur":"افغانستان","cap":"Kabul","reg":"asia","yr":"1919","lm":"Silk Road crossroads and independence after the Third Anglo-Afghan War"},{"id":"albania","letter":"A","flag":"🇦🇱","en":"Albania","hi":"अल्बानिया","ur":"البانیہ","cap":"Tirana","reg":"europe","yr":"1912","lm":"Illyrian heritage, Skanderbeg's resistance, and 1912 independence"},{"id":"algeria","letter":"A","flag":"🇩🇿","en":"Algeria","hi":"अल्जीरिया","ur":"الجزائر","cap":"Algiers","reg":"africa","yr":"1962","lm":"Numidian roots and the 1962 independence after the Algerian War"},{"id":"andorra","letter":"A","flag":"🇦🇩","en":"Andorra","hi":"अंडोरा","ur":"انڈورا","cap":"Andorra la Vella","reg":"europe","yr":"1278","lm":"Pyrenean co-principality charter of 1278 and modern constitutional reform"},{"id":"angola","letter":"A","flag":"🇦🇴","en":"Angola","hi":"अंगोला","ur":"انگولا","cap":"Luanda","reg":"africa","yr":"1975","lm":"Kingdom of Kongo legacy and 1975 independence from Portugal"},{"id":"antigua-and-barbuda","letter":"A","flag":"🇦🇬","en":"Antigua and Barbuda","hi":"एंटीगुआ और बारबुडा","ur":"اینٹیگوا اور باربوڈا","cap":"St. John's","reg":"americas","yr":"1981","lm":"Caribbean maritime heritage and 1981 independence"},{"id":"argentina","letter":"A","flag":"🇦🇷","en":"Argentina","hi":"अर्जेंटीना","ur":"ارجنٹینا","cap":"Buenos Aires","reg":"americas","yr":"1816","lm":"May Revolution, 1816 independence, and tango-era modernization"},{"id":"armenia","letter":"A","flag":"🇦🇲","en":"Armenia","hi":"आर्मेनिया","ur":"آرمینیا","cap":"Yerevan","reg":"asia","yr":"1991","lm":"Ancient kingdom of Urartu, 301 CE heritage, and 1991 independence"},{"id":"australia","letter":"A","flag":"🇦🇺","en":"Australia","hi":"ऑस्ट्रेलिया","ur":"آسٹریلیا","cap":"Canberra","reg":"oceania","yr":"1901","lm":"65,000+ years of Indigenous history and 1901 Federation"},{"id":"austria","letter":"A","flag":"🇦🇹","en":"Austria","hi":"ऑस्ट्रिया","ur":"آسٹریا","cap":"Vienna","reg":"europe","yr":"1955","lm":"Habsburg cultural golden age and 1955 State Treaty neutrality"},{"id":"azerbaijan","letter":"A","flag":"🇦🇿","en":"Azerbaijan","hi":"अज़रबैजान","ur":"آذربائیجان","cap":"Baku","reg":"asia","yr":"1991","lm":"Caspian Silk Road oil boom, 1918 republic, and 1991 independence"},{"id":"bahamas","letter":"B","flag":"🇧🇸","en":"Bahamas","hi":"बहामास","ur":"بہاماس","cap":"Nassau","reg":"americas","yr":"1973","lm":"Lucayan island heritage and 1973 Commonwealth independence"},{"id":"bahrain","letter":"B","flag":"🇧🇭","en":"Bahrain","hi":"बहरीन","ur":"بحرین","cap":"Manama","reg":"middle_east","yr":"1971","lm":"Ancient Dilmun civilization, pearl diving, and 1971 independence"},{"id":"bangladesh","letter":"B","flag":"🇧🇩","en":"Bangladesh","hi":"बांग्लादेश","ur":"بنگلہ دیش","cap":"Dhaka","reg":"asia","yr":"1971","lm":"Bengal's riverine heritage, 1952 Language Movement, and 1971 Liberation"},{"id":"barbados","letter":"B","flag":"🇧🇧","en":"Barbados","hi":"बारबाडोस","ur":"بارباڈوس","cap":"Bridgetown","reg":"americas","yr":"1966","lm":"Caribbean parliamentary heritage, 1966 independence, and 2021 republic"},{"id":"belarus","letter":"B","flag":"🇧🇾","en":"Belarus","hi":"बेलारूस","ur":"بیلاروس","cap":"Minsk","reg":"europe","yr":"1991","lm":"Grand Duchy of Lithuania heritage, WWII resilience, and 1991 sovereignty"},{"id":"belgium","letter":"B","flag":"🇧🇪","en":"Belgium","hi":"बेल्जियम","ur":"بیلجیم","cap":"Brussels","reg":"europe","yr":"1830","lm":"1830 Revolution, industrial pioneer, and founding hub of the European Union"},{"id":"belize","letter":"B","flag":"🇧🇿","en":"Belize","hi":"बेलीज़","ur":"بیلیز","cap":"Belmopan","reg":"americas","yr":"1981","lm":"Ancient Maya cities of Caracol and Xunantunich and 1981 independence"},{"id":"benin","letter":"B","flag":"🇧🇯","en":"Benin","hi":"बेनिन","ur":"بینن","cap":"Porto-Novo","reg":"africa","yr":"1960","lm":"Kingdom of Dahomey heritage and 1960 independence"},{"id":"bhutan","letter":"B","flag":"🇧🇹","en":"Bhutan","hi":"भूटान","ur":"بھوٹان","cap":"Thimphu","reg":"asia","yr":"1907","lm":"Himalayan kingdom unified in 1907 and pioneer of Gross National Happiness"},{"id":"bolivia","letter":"B","flag":"🇧🇴","en":"Bolivia","hi":"बोलीविया","ur":"بولیویا","cap":"Sucre","reg":"americas","yr":"1825","lm":"Tiwanaku and Inca Andes heritage and 1825 independence"},{"id":"bosnia-and-herzegovina","letter":"B","flag":"🇧🇦","en":"Bosnia and Herzegovina","hi":"बोस्निया और हर्ज़ेगोविना","ur":"بوسنیا اور ہرزیگووینا","cap":"Sarajevo","reg":"europe","yr":"1992","lm":"Ottoman-Austro-Hungarian crossroads in Sarajevo and 1995 Dayton Peace"},{"id":"botswana","letter":"B","flag":"🇧🇼","en":"Botswana","hi":"बोत्सवाना","ur":"بوٹسوانا","cap":"Gaborone","reg":"africa","yr":"1966","lm":"1966 independence and Africa's model of stable democratic governance"},{"id":"brazil","letter":"B","flag":"🇧🇷","en":"Brazil","hi":"ब्राज़ील","ur":"برازیل","cap":"Brasilia","reg":"americas","yr":"1822","lm":"1822 independence, Amazonian biodiversity, and modern Brasília"},{"id":"brunei","letter":"B","flag":"🇧🇳","en":"Brunei","hi":"ब्रुनेई","ur":"برونائی","cap":"Bandar Seri Begawan","reg":"asia","yr":"1984","lm":"Borneo maritime sultanate and 1984 full sovereignty"},{"id":"bulgaria","letter":"B","flag":"🇧🇬","en":"Bulgaria","hi":"बुल्गारिया","ur":"بلغاریہ","cap":"Sofia","reg":"europe","yr":"1908","lm":"First Bulgarian Empire, Cyrillic script heritage, and 1908 independence"},{"id":"burkina-faso","letter":"B","flag":"🇧🇫","en":"Burkina Faso","hi":"बुर्किना फासो","ur":"برکینا فاسو","cap":"Ouagadougou","reg":"africa","yr":"1960","lm":"Mossi Kingdoms heritage and 1960 independence"},{"id":"burundi","letter":"B","flag":"🇧🇮","en":"Burundi","hi":"बुरुंडी","ur":"برونڈی","cap":"Gitega","reg":"africa","yr":"1962","lm":"Great Lakes highland kingdom and 1962 independence"},{"id":"cabo-verde","letter":"C","flag":"🇨🇻","en":"Cabo Verde","hi":"काबो वर्दे","ur":"کیپ ورڈی","cap":"Praia","reg":"africa","yr":"1975","lm":"Atlantic archipelago crossroads and 1975 independence"},{"id":"cambodia","letter":"C","flag":"🇰🇭","en":"Cambodia","hi":"कंबोडिया","ur":"کمبوڈیا","cap":"Phnom Penh","reg":"asia","yr":"1953","lm":"Khmer Empire of Angkor Wat and 1953 independence"},{"id":"cameroon","letter":"C","flag":"🇨🇲","en":"Cameroon","hi":"कैमरून","ur":"کیمرون","cap":"Yaounde","reg":"africa","yr":"1960","lm":"Central-West African crossroads and 1960–1961 reunification"},{"id":"canada","letter":"C","flag":"🇨🇦","en":"Canada","hi":"कनाडा","ur":"کینیڈا","cap":"Ottawa","reg":"americas","yr":"1867","lm":"Indigenous nations, 1867 Confederation, and 1982 Constitution Act"},{"id":"central-african-republic","letter":"C","flag":"🇨🇫","en":"Central African Republic","hi":"मध्य अफ़्रीकी गणराज्य","ur":"وسطی افریقی جمہوریہ","cap":"Bangui","reg":"africa","yr":"1960","lm":"Ubangi basin heritage and 1960 independence"},{"id":"chad","letter":"C","flag":"🇹🇩","en":"Chad","hi":"चाड","ur":"چاڈ","cap":"N'Djamena","reg":"africa","yr":"1960","lm":"Kanem-Bornu trans-Saharan empire and 1960 independence"},{"id":"chile","letter":"C","flag":"🇨🇱","en":"Chile","hi":"चिली","ur":"چلی","cap":"Santiago","reg":"americas","yr":"1818","lm":"Andean-Pacific heritage, 1818 independence, and 1990 democratic transition"},{"id":"china","letter":"C","flag":"🇨🇳","en":"China","hi":"चीन","ur":"چین","cap":"Beijing","reg":"asia","yr":"1949","lm":"5,000 years of dynastic civilization, 1949 PRC, and global tech transformation"},{"id":"colombia","letter":"C","flag":"🇨🇴","en":"Colombia","hi":"कोलंबिया","ur":"کولمبیا","cap":"Bogota","reg":"americas","yr":"1819","lm":"Muisca gold heritage, 1819 Battle of Boyacá, and 2016 peace accord"},{"id":"comoros","letter":"C","flag":"🇰🇲","en":"Comoros","hi":"कोमोरोस","ur":"کوموروس","cap":"Moroni","reg":"africa","yr":"1975","lm":"Indian Ocean Swahili-Arab spice islands and 1975 independence"},{"id":"congo-republic-of-the-congo","letter":"C","flag":"🇨🇬","en":"Congo (Republic of the Congo)","hi":"कांगो गणराज्य","ur":"جمہوریہ کانگو","cap":"Brazzaville","reg":"africa","yr":"1960","lm":"Congo River basin kingdoms and 1960 independence"},{"id":"costa-rica","letter":"C","flag":"🇨🇷","en":"Costa Rica","hi":"कोस्टा रिका","ur":"کوسٹا ریکا","cap":"San Jose","reg":"americas","yr":"1821","lm":"1821 independence and 1948 abolition of its standing army for education"},{"id":"croatia","letter":"C","flag":"🇭🇷","en":"Croatia","hi":"क्रोएशिया","ur":"کروشیا","cap":"Zagreb","reg":"europe","yr":"1991","lm":"Adriatic maritime republics of Dubrovnik and 1991 independence"},{"id":"cuba","letter":"C","flag":"🇨🇺","en":"Cuba","hi":"क्यूबा","ur":"کیوبا","cap":"Havana","reg":"americas","yr":"1902","lm":"1902 republic, 1959 revolution, and global cultural & musical legacy"},{"id":"cyprus","letter":"C","flag":"🇨🇾","en":"Cyprus","hi":"साइप्रस","ur":"قبرص","cap":"Nicosia","reg":"europe","yr":"1960","lm":"Eastern Mediterranean Bronze Age copper hub and 1960 independence"},{"id":"czechia","letter":"C","flag":"🇨🇿","en":"Czechia","hi":"चेकिया","ur":"چیکیا","cap":"Prague","reg":"europe","yr":"1993","lm":"Bohemian kingdom, 1989 Velvet Revolution, and 1993 Czech Republic"},{"id":"democratic-republic-of-the-congo","letter":"D","flag":"🇨🇩","en":"Democratic Republic of the Congo","hi":"कांगो लोकतांत्रिक गणराज्य","ur":"جمہوری جمہوریہ کانگو","cap":"Kinshasa","reg":"africa","yr":"1960","lm":"Central African rainforest civilizations and 1960 independence"},{"id":"denmark","letter":"D","flag":"🇩🇰","en":"Denmark","hi":"डेनमार्क","ur":"ڈنمارک","cap":"Copenhagen","reg":"europe","yr":"1849","lm":"Viking Age seafaring, 1849 constitutional monarchy, and green innovation"},{"id":"djibouti","letter":"D","flag":"🇩🇯","en":"Djibouti","hi":"जिबूती","ur":"جبوتی","cap":"Djibouti","reg":"africa","yr":"1977","lm":"Strategic Red Sea Bab-el-Mandeb gateway and 1977 independence"},{"id":"dominica","letter":"D","flag":"🇩🇲","en":"Dominica","hi":"डोमिनिका","ur":"ڈومینیکا","cap":"Roseau","reg":"americas","yr":"1978","lm":"Kalinago heritage, Nature Isle of the Caribbean, and 1978 independence"},{"id":"dominican-republic","letter":"D","flag":"🇩🇴","en":"Dominican Republic","hi":"डोमिनिकन गणराज्य","ur":"ڈومینیکن ریپبلک","cap":"Santo Domingo","reg":"americas","yr":"1844","lm":"Oldest European settlement in the Americas and 1844 independence"},{"id":"ecuador","letter":"E","flag":"🇪🇨","en":"Ecuador","hi":"इक्वाडोर","ur":"ایکواڈور","cap":"Quito","reg":"americas","yr":"1822","lm":"Andean Quito heritage, Galápagos scientific legacy, and 1822 Battle of Pichincha"},{"id":"egypt","letter":"E","flag":"🇪🇬","en":"Egypt","hi":"मिस्र","ur":"مصر","cap":"Cairo","reg":"africa","yr":"1922","lm":"Pharaonic pyramids, Suez Canal, and 1922–1952 modern sovereignty"},{"id":"el-salvador","letter":"E","flag":"🇸🇻","en":"El Salvador","hi":"अल सल्वाडोर","ur":"ایل سلواڈور","cap":"San Salvador","reg":"americas","yr":"1821","lm":"Pipil-Maya heritage, 1821 independence, and 1992 peace accords"},{"id":"equatorial-guinea","letter":"E","flag":"🇬🇶","en":"Equatorial Guinea","hi":"इक्वेटोरियल गिनी","ur":"استوائی گنی","cap":"Malabo","reg":"africa","yr":"1968","lm":"Gulf of Guinea island-mainland heritage and 1968 independence"},{"id":"eritrea","letter":"E","flag":"🇪🇷","en":"Eritrea","hi":"इरिट्रिया","ur":"اریٹیریا","cap":"Asmara","reg":"africa","yr":"1993","lm":"Ancient Red Sea port of Adulis and 1993 independence"},{"id":"estonia","letter":"E","flag":"🇪🇪","en":"Estonia","hi":"एस्टोनिया","ur":"ایسٹونیا","cap":"Tallinn","reg":"europe","yr":"1991","lm":"1988 Singing Revolution, 1991 independence, and world-leading e-governance"},{"id":"eswatini","letter":"E","flag":"🇸🇿","en":"Eswatini","hi":"एस्वातीनी","ur":"ایسواتینی","cap":"Mbabane","reg":"africa","yr":"1968","lm":"Southern African highland monarchy and 1968 independence"},{"id":"ethiopia","letter":"E","flag":"🇪🇹","en":"Ethiopia","hi":"इथियोपिया","ur":"ایتھوپیا","cap":"Addis Ababa","reg":"africa","yr":"1896","lm":"Aksumite civilization, 1896 victory at Adwa, and African Union headquarters"},{"id":"fiji","letter":"F","flag":"🇫🇯","en":"Fiji","hi":"फ़िजी","ur":"فجی","cap":"Suva","reg":"oceania","yr":"1970","lm":"South Pacific Melanesian-Polynesian crossroads and 1970 independence"},{"id":"finland","letter":"F","flag":"🇫🇮","en":"Finland","hi":"फ़िनलैंड","ur":"فن لینڈ","cap":"Helsinki","reg":"europe","yr":"1917","lm":"1917 independence, Nordic welfare & education model, and tech leadership"},{"id":"france","letter":"F","flag":"🇫🇷","en":"France","hi":"फ़्रांस","ur":"فرانس","cap":"Paris","reg":"europe","yr":"1789","lm":"1789 French Revolution, Enlightenment ideals, and European integration"},{"id":"gabon","letter":"G","flag":"🇬🇦","en":"Gabon","hi":"गैबॉन","ur":"گیبون","cap":"Libreville","reg":"africa","yr":"1960","lm":"Congo Basin rainforest conservation and 1960 independence"},{"id":"gambia","letter":"G","flag":"🇬🇲","en":"Gambia","hi":"गाम्बिया","ur":"گیمبیا","cap":"Banjul","reg":"africa","yr":"1965","lm":"Gambia River trade heritage and 1965 independence"},{"id":"georgia","letter":"G","flag":"🇬🇪","en":"Georgia","hi":"जॉर्जिया","ur":"جارجیا","cap":"Tbilisi","reg":"asia","yr":"1991","lm":"Ancient Colchis & Iberia, 8,000-year winemaking, and 1991 independence"},{"id":"germany","letter":"G","flag":"🇩🇪","en":"Germany","hi":"जर्मनी","ur":"جرمنی","cap":"Berlin","reg":"europe","yr":"1990","lm":"Gutenberg press, scientific breakthroughs, and 1990 Reunification"},{"id":"ghana","letter":"G","flag":"🇬🇭","en":"Ghana","hi":"घाना","ur":"گھانا","cap":"Accra","reg":"africa","yr":"1957","lm":"Ashanti Empire legacy and 1957 pioneer of Sub-Saharan African independence"},{"id":"greece","letter":"G","flag":"🇬🇷","en":"Greece","hi":"ग्रीस","ur":"یونان","cap":"Athens","reg":"europe","yr":"1821","lm":"Cradle of democracy and philosophy, 1821 independence, and maritime heritage"},{"id":"grenada","letter":"G","flag":"🇬🇩","en":"Grenada","hi":"ग्रेनाडा","ur":"گریناڈا","cap":"St. George's","reg":"americas","yr":"1974","lm":"Caribbean Isle of Spice and 1974 independence"},{"id":"guatemala","letter":"G","flag":"🇬🇹","en":"Guatemala","hi":"ग्वाटेमाला","ur":"گوئٹے مالا","cap":"Guatemala City","reg":"americas","yr":"1821","lm":"Heartland of Classic Maya civilization (Tikal) and 1821 independence"},{"id":"guinea","letter":"G","flag":"🇬🇳","en":"Guinea","hi":"गिनी","ur":"گنی","cap":"Conakry","reg":"africa","yr":"1958","lm":"Mali & Songhai heritage and 1958 historic independence vote"},{"id":"guinea-bissau","letter":"G","flag":"🇬🇼","en":"Guinea-Bissau","hi":"गिनी-बिसाऊ","ur":"گنی بساؤ","cap":"Bissau","reg":"africa","yr":"1973","lm":"Kaabu Empire heritage and 1973–1974 independence"},{"id":"guyana","letter":"G","flag":"🇬🇾","en":"Guyana","hi":"गुयाना","ur":"گیانا","cap":"Georgetown","reg":"americas","yr":"1966","lm":"South American-Caribbean bridge and 1966 independence"},{"id":"haiti","letter":"H","flag":"🇭🇹","en":"Haiti","hi":"हैती","ur":"ہیٹی","cap":"Port-au-Prince","reg":"americas","yr":"1804","lm":"1804 Haitian Revolution — first independent Black republic in the world"},{"id":"honduras","letter":"H","flag":"🇭🇳","en":"Honduras","hi":"होंडुरास","ur":"ہونڈوراس","cap":"Tegucigalpa","reg":"americas","yr":"1821","lm":"Maya architectural site of Copán and 1821 Central American independence"},{"id":"hungary","letter":"H","flag":"🇭🇺","en":"Hungary","hi":"हंगरी","ur":"ہنگری","cap":"Budapest","reg":"europe","yr":"1000","lm":"Foundation in 1000 CE, 1956 uprising, and 1989 opening of the Iron Curtain"},{"id":"iceland","letter":"I","flag":"🇮🇸","en":"Iceland","hi":"आइसलैंड","ur":"آئس لینڈ","cap":"Reykjavik","reg":"europe","yr":"1944","lm":"930 CE Althing parliament, 1944 republic, and 100% geothermal-hydro grid"},{"id":"india","letter":"I","flag":"🇮🇳","en":"India","hi":"भारत","ur":"بھارت","cap":"New Delhi","reg":"asia","yr":"1947","lm":"Indus Valley civilization, 1947 Independence, and 21st-century space & digital rise"},{"id":"indonesia","letter":"I","flag":"🇮🇩","en":"Indonesia","hi":"इंडोनेशिया","ur":"انڈونیشیا","cap":"Jakarta","reg":"asia","yr":"1945","lm":"Majapahit & Srivijaya spice archipelago and 1945 Independence"},{"id":"iran","letter":"I","flag":"🇮🇷","en":"Iran","hi":"ईरान","ur":"ایران","cap":"Tehran","reg":"middle_east","yr":"1979","lm":"Ancient Persian empires (Persepolis), Silk Road science, and 1979 transformation"},{"id":"iraq","letter":"I","flag":"🇮🇶","en":"Iraq","hi":"इराक़","ur":"عراق","cap":"Baghdad","reg":"middle_east","yr":"1932","lm":"Mesopotamian cradle of writing (Sumer, Babylon) and Abbasid House of Wisdom"},{"id":"ireland","letter":"I","flag":"🇮🇪","en":"Ireland","hi":"आयरलैंड","ur":"آئرلینڈ","cap":"Dublin","reg":"europe","yr":"1922","lm":"Celtic monastic scholarship, 1922 Free State, and modern European tech hub"},{"id":"israel","letter":"I","flag":"🇮🇱","en":"Israel","hi":"इज़राइल","ur":"اسرائیل","cap":"Jerusalem","reg":"middle_east","yr":"1948","lm":"Ancient Levantine crossroads, 1948 statehood, and high-tech innovation"},{"id":"italy","letter":"I","flag":"🇮🇹","en":"Italy","hi":"इटली","ur":"اٹلی","cap":"Rome","reg":"europe","yr":"1861","lm":"Roman Empire, Renaissance art & science, and 1861 Risorgimento unification"},{"id":"ivory-coast-côte-d-ivoire","letter":"I","flag":"🇨🇮","en":"Ivory Coast (Côte d'Ivoire)","hi":"कोत दिव्वार","ur":"آئیوری کوسٹ","cap":"Yamoussoukro","reg":"africa","yr":"1960","lm":"West African trade kingdoms, 1960 independence, and cocoa economy"},{"id":"jamaica","letter":"J","flag":"🇯🇲","en":"Jamaica","hi":"जमैका","ur":"جمیکا","cap":"Kingston","reg":"americas","yr":"1962","lm":"1962 independence, global reggae culture, and Olympic sprinting dominance"},{"id":"japan","letter":"J","flag":"🇯🇵","en":"Japan","hi":"जापान","ur":"جاپان","cap":"Tokyo","reg":"asia","yr":"1868","lm":"Meiji Restoration (1868), postwar economic miracle, and robotics leadership"},{"id":"jordan","letter":"J","flag":"🇯🇴","en":"Jordan","hi":"जॉर्डन","ur":"اردن","cap":"Amman","reg":"middle_east","yr":"1946","lm":"Nabataean Petra, Levant crossroads, and 1946 independence"},{"id":"kazakhstan","letter":"K","flag":"🇰🇿","en":"Kazakhstan","hi":"कज़ाख़स्तान","ur":"قازقستان","cap":"Astana","reg":"asia","yr":"1991","lm":"Eurasian steppe Silk Road, Baikonur Cosmodrome, and 1991 independence"},{"id":"kenya","letter":"K","flag":"🇰🇪","en":"Kenya","hi":"केन्या","ur":"کینیا","cap":"Nairobi","reg":"africa","yr":"1963","lm":"Great Rift Valley human origins, 1963 independence, and M-Pesa fintech revolution"},{"id":"kiribati","letter":"K","flag":"🇰🇮","en":"Kiribati","hi":"किरिबाती","ur":"کریباتی","cap":"Tarawa","reg":"oceania","yr":"1979","lm":"Central Pacific coral atolls, WWII Tarawa legacy, and 1979 independence"},{"id":"kuwait","letter":"K","flag":"🇰🇼","en":"Kuwait","hi":"कुवैत","ur":"کویت","cap":"Kuwait City","reg":"middle_east","yr":"1961","lm":"Arabian Gulf maritime trade, 1961 independence, and 1991 liberation"},{"id":"kyrgyzstan","letter":"K","flag":"🇰🇬","en":"Kyrgyzstan","hi":"किर्गिज़स्तान","ur":"کرغزستان","cap":"Bishkek","reg":"asia","yr":"1991","lm":"Tian Shan Silk Road passes, Epic of Manas, and 1991 independence"},{"id":"laos","letter":"L","flag":"🇱🇦","en":"Laos","hi":"लाओस","ur":"لاؤس","cap":"Vientiane","reg":"asia","yr":"1953","lm":"Kingdom of Lan Xang, Mekong heritage, and 1953 independence"},{"id":"latvia","letter":"L","flag":"🇱🇻","en":"Latvia","hi":"लातविया","ur":"لٹویا","cap":"Riga","reg":"europe","yr":"1991","lm":"Hanseatic Baltic port of Riga, 1918 republic, and 1991 restored independence"},{"id":"lebanon","letter":"L","flag":"🇱🇧","en":"Lebanon","hi":"लेबनान","ur":"لبنان","cap":"Beirut","reg":"middle_east","yr":"1943","lm":"Phoenician alphabet pioneers, cedar heritage, and 1943 independence"},{"id":"lesotho","letter":"L","flag":"🇱🇸","en":"Lesotho","hi":"लेसोथो","ur":"لیسوتھو","cap":"Maseru","reg":"africa","yr":"1966","lm":"Kingdom in the Sky founded by Moshoeshoe I and 1966 independence"},{"id":"liberia","letter":"L","flag":"🇱🇷","en":"Liberia","hi":"लाइबेरिया","ur":"لائبیریا","cap":"Monrovia","reg":"africa","yr":"1847","lm":"1847 founding — Africa's oldest modern republic"},{"id":"libya","letter":"L","flag":"🇱🇾","en":"Libya","hi":"लीबिया","ur":"لیبیا","cap":"Tripoli","reg":"africa","yr":"1951","lm":"Ancient Cyrene & Leptis Magna, 1951 independence, and Mediterranean trade"},{"id":"liechtenstein","letter":"L","flag":"🇱🇮","en":"Liechtenstein","hi":"लिकटेंस्टीन","ur":"لختینستائن","cap":"Vaduz","reg":"europe","yr":"1719","lm":"Alpine principality established in 1719 and precision industry hub"},{"id":"lithuania","letter":"L","flag":"🇱🇹","en":"Lithuania","hi":"लिथुआनिया","ur":"لتھوانیا","cap":"Vilnius","reg":"europe","yr":"1990","lm":"Grand Duchy of Lithuania and 1990 Act of Restoration of Independence"},{"id":"luxembourg","letter":"L","flag":"🇱🇺","en":"Luxembourg","hi":"लक्ज़मबर्ग","ur":"لکسمبرگ","cap":"Luxembourg City","reg":"europe","yr":"1867","lm":"1867 Treaty of London, steel heritage, and founding EU financial hub"},{"id":"madagascar","letter":"M","flag":"🇲🇬","en":"Madagascar","hi":"मेडागास्कर","ur":"مڈغاسکر","cap":"Antananarivo","reg":"africa","yr":"1960","lm":"Unique Austronesian-African island civilization and 1960 independence"},{"id":"malawi","letter":"M","flag":"🇲🇼","en":"Malawi","hi":"मलावी","ur":"ملاوی","cap":"Lilongwe","reg":"africa","yr":"1964","lm":"Maravi Empire around Lake Malawi and 1964 independence"},{"id":"malaysia","letter":"M","flag":"🇲🇾","en":"Malaysia","hi":"मलेशिया","ur":"ملائیشیا","cap":"Kuala Lumpur","reg":"asia","yr":"1957","lm":"Malacca Strait maritime trade, 1957 Merdeka, and 1963 Federation"},{"id":"maldives","letter":"M","flag":"🇲🇻","en":"Maldives","hi":"मालदीव","ur":"مالدیپ","cap":"Male","reg":"asia","yr":"1965","lm":"Indian Ocean coral-atoll sultanate and 1965 independence"},{"id":"mali","letter":"M","flag":"🇲🇱","en":"Mali","hi":"माली","ur":"مالی","cap":"Bamako","reg":"africa","yr":"1960","lm":"Mali Empire & Timbuktu's manuscripts and 1960 independence"},{"id":"malta","letter":"M","flag":"🇲🇹","en":"Malta","hi":"माल्टा","ur":"مالٹا","cap":"Valletta","reg":"europe","yr":"1964","lm":"Megalithic temples, Knights of St. John, WWII George Cross, and 1964 independence"},{"id":"marshall-islands","letter":"M","flag":"🇲🇭","en":"Marshall Islands","hi":"मार्शल द्वीपसमूह","ur":"مارشل جزائر","cap":"Majuro","reg":"oceania","yr":"1986","lm":"Micronesian stick-chart navigation and 1986 sovereignty"},{"id":"mauritania","letter":"M","flag":"🇲🇷","en":"Mauritania","hi":"मॉरिटानिया","ur":"موریتانیہ","cap":"Nouakchott","reg":"africa","yr":"1960","lm":"Ancient Chinguetti libraries, Saharan caravans, and 1960 independence"},{"id":"mauritius","letter":"M","flag":"🇲🇺","en":"Mauritius","hi":"मॉरीशस","ur":"ماریشس","cap":"Port Louis","reg":"africa","yr":"1968","lm":"Multicultural Indian Ocean hub and 1968 independence"},{"id":"mexico","letter":"M","flag":"🇲🇽","en":"Mexico","hi":"मेक्सिको","ur":"میکسیکو","cap":"Mexico City","reg":"americas","yr":"1821","lm":"Olmec, Maya & Aztec civilizations, 1821 independence, and 1910 Revolution"},{"id":"micronesia","letter":"M","flag":"🇫🇲","en":"Micronesia","hi":"माइक्रोनेशिया","ur":"مائیکرونیشیا","cap":"Palikir","reg":"oceania","yr":"1986","lm":"Ancient basalt city of Nan Madol and 1986 sovereignty"},{"id":"moldova","letter":"M","flag":"🇲🇩","en":"Moldova","hi":"मोल्दोवा","ur":"مالدووا","cap":"Chisinau","reg":"europe","yr":"1991","lm":"Principality of Moldavia heritage, vineyards, and 1991 independence"},{"id":"monaco","letter":"M","flag":"🇲🇨","en":"Monaco","hi":"मोनाको","ur":"موناکو","cap":"Monaco","reg":"europe","yr":"1297","lm":"Grimaldi dynasty since 1297, oceanography museum, and Formula 1 heritage"},{"id":"mongolia","letter":"M","flag":"🇲🇳","en":"Mongolia","hi":"मंगोलिया","ur":"منگولیا","cap":"Ulaanbaatar","reg":"asia","yr":"1921","lm":"13th-century Mongol Empire, 1921 revolution, and 1990 democratic transition"},{"id":"montenegro","letter":"M","flag":"🇲🇪","en":"Montenegro","hi":"मोंटेनेग्रो","ur":"مونٹی نیگرو","cap":"Podgorica","reg":"europe","yr":"2006","lm":"Adriatic-Balkan highland principality and 2006 restored independence"},{"id":"morocco","letter":"M","flag":"🇲🇦","en":"Morocco","hi":"मोरक्को","ur":"مراکش","cap":"Rabat","reg":"africa","yr":"1956","lm":"Al-Qarawiyyin (859 CE), Atlas-Saharan dynasties, and 1956 independence"},{"id":"mozambique","letter":"M","flag":"🇲🇿","en":"Mozambique","hi":"मोज़ाम्बिक","ur":"موزمبیق","cap":"Maputo","reg":"africa","yr":"1975","lm":"Swahili Indian Ocean ports and 1975 independence"},{"id":"myanmar","letter":"M","flag":"🇲🇲","en":"Myanmar","hi":"म्यांमार","ur":"میانمار","cap":"Naypyidaw","reg":"asia","yr":"1948","lm":"Bagan temple civilization, Irrawaddy kingdoms, and 1948 independence"},{"id":"namibia","letter":"N","flag":"🇳🇦","en":"Namibia","hi":"नामीबिया","ur":"نمیبیا","cap":"Windhoek","reg":"africa","yr":"1990","lm":"Namib Desert heritage and 1990 independence as a constitutional democracy"},{"id":"nauru","letter":"N","flag":"🇳🇷","en":"Nauru","hi":"नाउरू","ur":"ناورو","cap":"Yaren","reg":"oceania","yr":"1968","lm":"Central Pacific island republic and 1968 independence"},{"id":"nepal","letter":"N","flag":"🇳🇵","en":"Nepal","hi":"नेपाल","ur":"نیپال","cap":"Kathmandu","reg":"asia","yr":"1768","lm":"Himalayan unification (1768), birthplace of Buddha (Lumbini), and Mount Everest"},{"id":"netherlands","letter":"N","flag":"🇳🇱","en":"Netherlands","hi":"नीदरलैंड","ur":"نیدرلینڈز","cap":"Amsterdam","reg":"europe","yr":"1581","lm":"Dutch Golden Age, land reclamation engineering, and global maritime trade"},{"id":"new-zealand","letter":"N","flag":"🇳🇿","en":"New Zealand","hi":"न्यूज़ीलैंड","ur":"نیوزی لینڈ","cap":"Wellington","reg":"oceania","yr":"1840","lm":"Māori navigation, 1840 Treaty of Waitangi, and 1893 pioneer of women's suffrage"},{"id":"nicaragua","letter":"N","flag":"🇳🇮","en":"Nicaragua","hi":"निकारागुआ","ur":"نکاراگوا","cap":"Managua","reg":"americas","yr":"1821","lm":"Volcanic lake civilization, 1821 independence, and Rubén Darío's literary legacy"},{"id":"niger","letter":"N","flag":"🇳🇪","en":"Niger","hi":"नाइजर","ur":"نائجر","cap":"Niamey","reg":"africa","yr":"1960","lm":"Saharan caravan city of Agadez and 1960 independence"},{"id":"nigeria","letter":"N","flag":"🇳🇬","en":"Nigeria","hi":"नाइजीरिया","ur":"نائیجیریا","cap":"Abuja","reg":"africa","yr":"1960","lm":"Nok, Benin & Sokoto empires, 1960 independence, and Africa's creative powerhouse"},{"id":"north-korea","letter":"N","flag":"🇰🇵","en":"North Korea","hi":"उत्तर कोरिया","ur":"شمالی کوریا","cap":"Pyongyang","reg":"asia","yr":"1948","lm":"Ancient Goguryeo heritage and 1948 division of the Korean Peninsula"},{"id":"north-macedonia","letter":"N","flag":"🇲🇰","en":"North Macedonia","hi":"उत्तर मैसेडोनिया","ur":"شمالی مقدونیہ","cap":"Skopje","reg":"europe","yr":"1991","lm":"Ancient Lake Ohrid heritage and 1991 peaceful independence"},{"id":"norway","letter":"N","flag":"🇳🇴","en":"Norway","hi":"नॉर्वे","ur":"ناروے","cap":"Oslo","reg":"europe","yr":"1905","lm":"Viking voyages, 1905 independence, and the world's largest sovereign wealth fund"},{"id":"oman","letter":"O","flag":"🇴🇲","en":"Oman","hi":"ओमान","ur":"عمان","cap":"Muscat","reg":"middle_east","yr":"1650","lm":"Indian Ocean maritime empire, frankincense trade, and modern renaissance"},{"id":"pakistan","letter":"P","flag":"🇵🇰","en":"Pakistan","hi":"पाकिस्तान","ur":"پاکستان","cap":"Islamabad","reg":"asia","yr":"1947","lm":"Indus Valley (Mohenjo-daro & Harappa), Gandhara, and 1947 Independence"},{"id":"palau","letter":"P","flag":"🇵🇼","en":"Palau","hi":"पलाऊ","ur":"پلاؤ","cap":"Ngerulmud","reg":"oceania","yr":"1994","lm":"Pacific Rock Islands heritage, 1994 independence, and marine sanctuary leadership"},{"id":"palestine","letter":"P","flag":"🇵🇸","en":"Palestine","hi":"फ़िलिस्तीन","ur":"فلسطین","cap":"East Jerusalem","reg":"middle_east","yr":"1988","lm":"Millennia of Levantine heritage, Jericho & Jerusalem, and 1988 declaration"},{"id":"panama","letter":"P","flag":"🇵🇦","en":"Panama","hi":"पनामा","ur":"پاناما","cap":"Panama City","reg":"americas","yr":"1903","lm":"1903 independence and the 1914 Panama Canal linking two oceans"},{"id":"papua-new-guinea","letter":"P","flag":"🇵🇬","en":"Papua New Guinea","hi":"पापुआ न्यू गिनी","ur":"پاپوا نیو گنی","cap":"Port Moresby","reg":"oceania","yr":"1975","lm":"800+ living languages, Kuk early agriculture, and 1975 independence"},{"id":"paraguay","letter":"P","flag":"🇵🇾","en":"Paraguay","hi":"पैराग्वे","ur":"پیراگوئے","cap":"Asuncion","reg":"americas","yr":"1811","lm":"Guaraní bilingual heritage, 1811 independence, and Itaipu hydroelectric power"},{"id":"peru","letter":"P","flag":"🇵🇪","en":"Peru","hi":"पेरू","ur":"پیرو","cap":"Lima","reg":"americas","yr":"1821","lm":"Caral, Nazca & Inca Empire (Machu Picchu) and 1821 independence"},{"id":"philippines","letter":"P","flag":"🇵🇭","en":"Philippines","hi":"फ़िलीपींस","ur":"فلپائن","cap":"Manila","reg":"asia","yr":"1898","lm":"1898 Asian republic, 1946 independence, and 1986 People Power Revolution"},{"id":"poland","letter":"P","flag":"🇵🇱","en":"Poland","hi":"पोलैंड","ur":"پولینڈ","cap":"Warsaw","reg":"europe","yr":"1918","lm":"1791 Constitution, 1918 independence, and 1980 Solidarity movement"},{"id":"portugal","letter":"P","flag":"🇵🇹","en":"Portugal","hi":"पुर्तगाल","ur":"پرتگال","cap":"Lisbon","reg":"europe","yr":"1143","lm":"1143 kingdom, Age of Discovery navigators, and 1974 Carnation Revolution"},{"id":"qatar","letter":"Q","flag":"🇶🇦","en":"Qatar","hi":"क़तर","ur":"قطر","cap":"Doha","reg":"middle_east","yr":"1971","lm":"Arabian Gulf pearl heritage, 1971 independence, and global aviation & sports hub"},{"id":"romania","letter":"R","flag":"🇷🇴","en":"Romania","hi":"रोमानिया","ur":"رومانیہ","cap":"Bucharest","reg":"europe","yr":"1877","lm":"Dacian-Roman roots, 1918 Great Union, and 1989 democratic revolution"},{"id":"russia","letter":"R","flag":"🇷🇺","en":"Russia","hi":"रूस","ur":"روس","cap":"Moscow","reg":"europe","yr":"1991","lm":"Kievan Rus' & imperial heritage, 1957 Sputnik space age, and 1991 Federation"},{"id":"rwanda","letter":"R","flag":"🇷🇼","en":"Rwanda","hi":"रवांडा","ur":"روانڈا","cap":"Kigali","reg":"africa","yr":"1962","lm":"1962 independence and remarkable post-1994 rebuilding and green tech rise"},{"id":"saint-kitts-and-nevis","letter":"S","flag":"🇰🇳","en":"Saint Kitts and Nevis","hi":"सेंट किट्स और नेविस","ur":"سینٹ کٹس اینڈ نیوس","cap":"Basseterre","reg":"americas","yr":"1983","lm":"Twin-island Caribbean heritage and 1983 independence"},{"id":"saint-lucia","letter":"S","flag":"🇱🇨","en":"Saint Lucia","hi":"सेंट लूसिया","ur":"سینٹ لوسیا","cap":"Castries","reg":"americas","yr":"1979","lm":"Iconic Pitons heritage, two Nobel laureates, and 1979 independence"},{"id":"saint-vincent-and-the-grenadines","letter":"S","flag":"🇻🇨","en":"Saint Vincent and the Grenadines","hi":"सेंट विंसेंट और ग्रेनाडाइंस","ur":"سینٹ ونسنٹ اور گریناڈائنز","cap":"Kingstown","reg":"americas","yr":"1979","lm":"Garifuna resistance heritage and 1979 independence"},{"id":"samoa","letter":"S","flag":"🇼🇸","en":"Samoa","hi":"समोआ","ur":"ساموا","cap":"Apia","reg":"oceania","yr":"1962","lm":"Polynesian voyaging cradle and 1962 first independent Pacific island nation"},{"id":"san-marino","letter":"S","flag":"🇸🇲","en":"San Marino","hi":"सैन मैरिनो","ur":"سان مارینو","cap":"San Marino","reg":"europe","yr":"301","lm":"Founded in 301 CE — the world's oldest surviving constitutional republic"},{"id":"sao-tome-and-principe","letter":"S","flag":"🇸🇹","en":"Sao Tome and Principe","hi":"साओ टोमे और प्रिंसिपे","ur":"ساؤ ٹومے اور پرنسپے","cap":"Sao Tome","reg":"africa","yr":"1975","lm":"Equatorial volcanic islands and 1975 independence"},{"id":"saudi-arabia","letter":"S","flag":"🇸🇦","en":"Saudi Arabia","hi":"सऊदी अरब","ur":"سعودی عرب","cap":"Riyadh","reg":"middle_east","yr":"1932","lm":"Arabian Peninsula heritage, 1932 unification, and Vision 2030 transformation"},{"id":"senegal","letter":"S","flag":"🇸🇳","en":"Senegal","hi":"सेनेगल","ur":"سینیگال","cap":"Dakar","reg":"africa","yr":"1960","lm":"Jolof Empire heritage, 1960 independence, and West African democratic stability"},{"id":"serbia","letter":"S","flag":"🇷🇸","en":"Serbia","hi":"सर्बिया","ur":"سربیا","cap":"Belgrade","reg":"europe","yr":"1878","lm":"Medieval Nemanjić kingdom, Nikola Tesla's heritage, and Balkan crossroads"},{"id":"seychelles","letter":"S","flag":"🇸🇨","en":"Seychelles","hi":"सेशेल्स","ur":"سیشیلز","cap":"Victoria","reg":"africa","yr":"1976","lm":"Indian Ocean granite archipelago, marine conservation, and 1976 independence"},{"id":"sierra-leone","letter":"S","flag":"🇸🇱","en":"Sierra Leone","hi":"सिएरा लियोन","ur":"سیرالیون","cap":"Freetown","reg":"africa","yr":"1961","lm":"Freetown founding (1787), Fourah Bay College, and 1961 independence"},{"id":"singapore","letter":"S","flag":"🇸🇬","en":"Singapore","hi":"सिंगापुर","ur":"سنگاپور","cap":"Singapore","reg":"asia","yr":"1965","lm":"1965 independence and rapid rise into a global trade, finance & garden city"},{"id":"slovakia","letter":"S","flag":"🇸🇰","en":"Slovakia","hi":"स्लोवाकिया","ur":"سلوواکیہ","cap":"Bratislava","reg":"europe","yr":"1993","lm":"Great Moravia heritage, 1989 Velvet Revolution, and 1993 independence"},{"id":"slovenia","letter":"S","flag":"🇸🇮","en":"Slovenia","hi":"स्लोवेनिया","ur":"سلووینیا","cap":"Ljubljana","reg":"europe","yr":"1991","lm":"Alpine-Adriatic crossroads and 1991 independence"},{"id":"solomon-islands","letter":"S","flag":"🇸🇧","en":"Solomon Islands","hi":"सोलोमन द्वीपसमूह","ur":"سولومن جزائر","cap":"Honiara","reg":"oceania","yr":"1978","lm":"Melanesian seafaring, WWII Guadalcanal turning point, and 1978 independence"},{"id":"somalia","letter":"S","flag":"🇸🇴","en":"Somalia","hi":"सोमालिया","ur":"صومالیہ","cap":"Mogadishu","reg":"africa","yr":"1960","lm":"Ancient Land of Punt, Horn of Africa maritime trade, and 1960 union"},{"id":"south-africa","letter":"S","flag":"🇿🇦","en":"South Africa","hi":"दक्षिण अफ़्रीका","ur":"جنوبی افریقہ","cap":"Pretoria","reg":"africa","yr":"1994","lm":"Cradle of Humankind, end of apartheid, and 1994 Rainbow Nation democracy"},{"id":"south-korea","letter":"S","flag":"🇰🇷","en":"South Korea","hi":"दक्षिण कोरिया","ur":"جنوبی کوریا","cap":"Seoul","reg":"asia","yr":"1948","lm":"Joseon Hangul heritage, Miracle on the Han River, and global tech & K-culture"},{"id":"south-sudan","letter":"S","flag":"🇸🇸","en":"South Sudan","hi":"दक्षिण सूडान","ur":"جنوبی سوڈان","cap":"Juba","reg":"africa","yr":"2011","lm":"White Nile heritage and 2011 birth as the world's newest sovereign nation"},{"id":"spain","letter":"S","flag":"🇪🇸","en":"Spain","hi":"स्पेन","ur":"اسپین","cap":"Madrid","reg":"europe","yr":"1492","lm":"Al-Andalus & Golden Age, 1978 democratic constitution, and global cultural reach"},{"id":"sri-lanka","letter":"S","flag":"🇱🇰","en":"Sri Lanka","hi":"श्रीलंका","ur":"سری لنکا","cap":"Sri Jayawardenepura Kotte","reg":"asia","yr":"1948","lm":"Anuradhapura & Sigiriya heritage, Indian Ocean spice hub, and 1948 independence"},{"id":"sudan","letter":"S","flag":"🇸🇩","en":"Sudan","hi":"सूडान","ur":"سوڈان","cap":"Khartoum","reg":"africa","yr":"1956","lm":"Ancient Nubian Kingdom of Kush (Meroë pyramids) and 1956 independence"},{"id":"suriname","letter":"S","flag":"🇸🇷","en":"Suriname","hi":"सूरीनाम","ur":"سورینام","cap":"Paramaribo","reg":"americas","yr":"1975","lm":"Amazonian biodiversity, multicultural Paramaribo, and 1975 independence"},{"id":"sweden","letter":"S","flag":"🇸🇪","en":"Sweden","hi":"स्वीडन","ur":"سویڈن","cap":"Stockholm","reg":"europe","yr":"1523","lm":"1523 kingdom, Nobel Prizes since 1901, and Nordic innovation leadership"},{"id":"switzerland","letter":"S","flag":"🇨🇭","en":"Switzerland","hi":"स्विट्ज़रलैंड","ur":"سوئٹزرلینڈ","cap":"Bern","reg":"europe","yr":"1291","lm":"1291 Old Confederacy, neutrality, CERN physics, and Geneva diplomacy"},{"id":"syria","letter":"S","flag":"🇸🇾","en":"Syria","hi":"सीरिया","ur":"شام","cap":"Damascus","reg":"middle_east","yr":"1946","lm":"Damascus & Aleppo — among the oldest continuously inhabited cities on Earth"},{"id":"tajikistan","letter":"T","flag":"🇹🇯","en":"Tajikistan","hi":"ताजिकिस्तान","ur":"تاجکستان","cap":"Dushanbe","reg":"asia","yr":"1991","lm":"Pamir Silk Road, Samanid Persian renaissance, and 1991 independence"},{"id":"tanzania","letter":"T","flag":"🇹🇿","en":"Tanzania","hi":"तंज़ानिया","ur":"تنزانیہ","cap":"Dodoma","reg":"africa","yr":"1964","lm":"Olduvai Gorge human origins, Kilimanjaro, Zanzibar, and 1964 union"},{"id":"thailand","letter":"T","flag":"🇹🇭","en":"Thailand","hi":"थाईलैंड","ur":"تھائی لینڈ","cap":"Bangkok","reg":"asia","yr":"1238","lm":"Sukhothai & Ayutthaya kingdoms and Southeast Asia's never-colonized nation"},{"id":"timor-leste","letter":"T","flag":"🇹🇱","en":"Timor-Leste","hi":"तिमोर-लेस्ते","ur":"مشرقی تیمور","cap":"Dili","reg":"asia","yr":"2002","lm":"Sandalwood maritime heritage and 2002 restoration of independence"},{"id":"togo","letter":"T","flag":"🇹🇬","en":"Togo","hi":"टोगो","ur":"ٹوگو","cap":"Lome","reg":"africa","yr":"1960","lm":"West African coastal trade and 1960 independence"},{"id":"tonga","letter":"T","flag":"🇹🇴","en":"Tonga","hi":"टोंगा","ur":"ٹونگا","cap":"Nuku'alofa","reg":"oceania","yr":"1970","lm":"Tu'i Tonga maritime empire and Pacific's enduring constitutional monarchy"},{"id":"trinidad-and-tobago","letter":"T","flag":"🇹🇹","en":"Trinidad and Tobago","hi":"त्रिनिदाद और टोबैगो","ur":"ٹرینیڈاڈ اور ٹوباگو","cap":"Port of Spain","reg":"americas","yr":"1962","lm":"Birthplace of steelpan & calypso and 1962 independence"},{"id":"tunisia","letter":"T","flag":"🇹🇳","en":"Tunisia","hi":"ट्यूनीशिया","ur":"تیونس","cap":"Tunis","reg":"africa","yr":"1956","lm":"Ancient Carthage, Kairouan scholarship, and 1956 independence"},{"id":"turkey","letter":"T","flag":"🇹🇷","en":"Turkey","hi":"तुर्की","ur":"ترکیہ","cap":"Ankara","reg":"middle_east","yr":"1923","lm":"Anatolian empires (Byzantium & Ottoman) and 1923 Republic of Turkey"},{"id":"turkmenistan","letter":"T","flag":"🇹🇲","en":"Turkmenistan","hi":"तुर्कमेनिस्तान","ur":"ترکمانستان","cap":"Ashgabat","reg":"asia","yr":"1991","lm":"Ancient Silk Road oasis of Merv and 1991 independence"},{"id":"tuvalu","letter":"T","flag":"🇹🇻","en":"Tuvalu","hi":"तुवालु","ur":"تووالو","cap":"Funafuti","reg":"oceania","yr":"1978","lm":"Polynesian coral atolls, 1978 independence, and global climate advocacy"},{"id":"uganda","letter":"U","flag":"🇺🇬","en":"Uganda","hi":"युगांडा","ur":"یوگنڈا","cap":"Kampala","reg":"africa","yr":"1962","lm":"Buganda Kingdom, Source of the Nile, and 1962 independence"},{"id":"ukraine","letter":"U","flag":"🇺🇦","en":"Ukraine","hi":"यूक्रेन","ur":"یوکرین","cap":"Kyiv","reg":"europe","yr":"1991","lm":"Kyivan Rus' heritage, Europe's breadbasket, and 1991 independence"},{"id":"united-arab-emirates","letter":"U","flag":"🇦🇪","en":"United Arab Emirates","hi":"संयुक्त अरब अमीरात","ur":"متحدہ عرب امارات","cap":"Abu Dhabi","reg":"middle_east","yr":"1971","lm":"1971 union of seven emirates and rise into a global aviation & space hub"},{"id":"united-kingdom","letter":"U","flag":"🇬🇧","en":"United Kingdom","hi":"यूनाइटेड किंगडम","ur":"برطانیہ","cap":"London","reg":"europe","yr":"1707","lm":"Magna Carta (1215), Industrial Revolution, and parliamentary tradition"},{"id":"united-states","letter":"U","flag":"🇺🇸","en":"United States","hi":"संयुक्त राज्य अमेरिका","ur":"ریاستہائے متحدہ امریکہ","cap":"Washington, D.C.","reg":"americas","yr":"1776","lm":"1776 Declaration of Independence, Apollo 11 Moon landing, and digital age"},{"id":"uruguay","letter":"U","flag":"🇺🇾","en":"Uruguay","hi":"उरुग्वे","ur":"یوراگوئے","cap":"Montevideo","reg":"americas","yr":"1828","lm":"1828 independence, first FIFA World Cup host (1930), and renewable energy"},{"id":"uzbekistan","letter":"U","flag":"🇺🇿","en":"Uzbekistan","hi":"उज़्बेकिस्तान","ur":"ازبکستان","cap":"Tashkent","reg":"asia","yr":"1991","lm":"Silk Road jewels of Samarkand & Bukhara, Al-Khwarizmi, and 1991 independence"},{"id":"vanuatu","letter":"V","flag":"🇻🇺","en":"Vanuatu","hi":"वानुअतु","ur":"وانواتو","cap":"Port Vila","reg":"oceania","yr":"1980","lm":"Melanesian volcanic archipelago and 1980 independence"},{"id":"vatican-city","letter":"V","flag":"🇻🇦","en":"Vatican City","hi":"वेटिकन सिटी","ur":"ویٹیکن سٹی","cap":"Vatican City","reg":"europe","yr":"1929","lm":"1929 Lateran Treaty, Sistine Chapel & Renaissance archives"},{"id":"venezuela","letter":"V","flag":"🇻🇪","en":"Venezuela","hi":"वेनेज़ुएला","ur":"وینزویلا","cap":"Caracas","reg":"americas","yr":"1811","lm":"Simón Bolívar's 1811 independence movement and Angel Falls heritage"},{"id":"vietnam","letter":"V","flag":"🇻🇳","en":"Vietnam","hi":"वियतनाम","ur":"ویتنام","cap":"Hanoi","reg":"asia","yr":"1945","lm":"Red River Delta dynasties, 1945–1975 reunification, and rapid industrial rise"},{"id":"yemen","letter":"Y","flag":"🇾🇪","en":"Yemen","hi":"यमन","ur":"یمن","cap":"Sana'a","reg":"middle_east","yr":"1990","lm":"Ancient Kingdom of Saba, Mocha coffee heritage, and 1990 unification"},{"id":"zambia","letter":"Z","flag":"🇿🇲","en":"Zambia","hi":"ज़ाम्बिया","ur":"زیمبیا","cap":"Lusaka","reg":"africa","yr":"1964","lm":"Victoria Falls heritage, Copperbelt economy, and 1964 independence"},{"id":"zimbabwe","letter":"Z","flag":"🇿🇼","en":"Zimbabwe","hi":"ज़िम्बाब्वे","ur":"زمبابوے","cap":"Harare","reg":"africa","yr":"1980","lm":"Great Zimbabwe stone civilization and 1980 independence"}];
const REGION_LABELS = {
  asia: { en: "Asia", hi: "एशिया", ur: "ایشیا" },
  europe: { en: "Europe", hi: "यूरोप", ur: "یورپ" },
  africa: { en: "Africa", hi: "अफ़्रीका", ur: "افریقہ" },
  americas: { en: "Americas", hi: "अमेरिका", ur: "امریکہ" },
  middle_east: { en: "Middle East", hi: "मध्य पूर्व", ur: "مشرقِ وسطیٰ" },
  oceania: { en: "Oceania", hi: "ओशिनिया", ur: "اوشیانا" }
};

// Merge flagship detailed 26 countries with all 195 sovereign countries in the world (A-Z)
(function hydrateAll195Countries() {
  const existingByName = {};
  COUNTRIES_AZ.forEach(c => {
    c.id = c.name.en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    existingByName[c.name.en.toLowerCase()] = c;
  });

  const fullList = WORLD_195_RAW.map(item => {
    const match = existingByName[item.en.toLowerCase()];
    const regObj = REGION_LABELS[item.reg] || REGION_LABELS.asia;
    if (match) {
      match.id = item.id;
      match.flag = item.flag;
      match.letter = item.letter;
      match.capital = item.cap;
      match.regionKey = item.reg;
      match.isFlagship = true;
      return match;
    }
    return {
      id: item.id,
      letter: item.letter,
      flag: item.flag,
      capital: item.cap,
      regionKey: item.reg,
      name: { en: item.en, hi: item.hi, ur: item.ur },
      region: regObj,
      history: {
        en: `${item.en} (capital: ${item.cap}), located in ${regObj.en}, carries a distinctive historical trajectory shaped by ${item.lm}. From its earliest regional settlements through the pivotal turning point of ${item.yr} and into the 21st century, ${item.en} forged enduring cultural, economic, and diplomatic ties across ${regObj.en} and the wider world.`,
        hi: `${regObj.hi} में स्थित ${item.hi} (राजधानी: ${item.cap}) का इतिहास ${item.yr} के महत्वपूर्ण मोड़ और समृद्ध सांस्कृतिक परंपराओं से जुड़ा है। प्राचीन जड़ों से लेकर आधुनिक युग तक ${item.hi} ने अपनी विशिष्ट पहचान, अर्थव्यवस्था और वैश्विक संबंधों को सशक्त बनाया है।`,
        ur: `${regObj.ur} میں واقع ${item.ur} (دارالحکومت: ${item.cap}) کی تاریخ ${item.yr} کے اہم موڑ اور شاندار تہذیبی روایات سے جڑی ہے۔ قدیم دور سے لے کر اکیسویں صدی تک ${item.ur} نے اپنی قومی شناخت، معیشت اور عالمی تعلقات کو مضبوط بنایا ہے۔`
      },
      eras: [
        {
          year: "Early Heritage",
          en: `Foundational settlements, regional trade routes, and cultural roots across ${item.en}`,
          hi: `${item.hi} में प्राचीन बस्तियाँ, क्षेत्रीय व्यापार मार्ग और सांस्कृतिक जड़ें`,
          ur: `${item.ur} میں قدیم آبادیاں، علاقائی تجارتی راستے اور ثقافتی جڑیں`
        },
        {
          year: item.yr,
          en: `Defining milestone: ${item.lm}`,
          hi: `${item.yr} का निर्णायक ऐतिहासिक मोड़ और राष्ट्रीय पहचान का उदय`,
          ur: `${item.yr} کا فیصلہ کن تاریخی موڑ اور قومی شناخت کا عروج`
        },
        {
          year: "Modern Era",
          en: `21st-century institutional growth, education, and global connectivity centered in ${item.cap}`,
          hi: `${item.cap} के नेतृत्व में 21वीं सदी का आधुनिक विकास, शिक्षा और वैश्विक जुड़ाव`,
          ur: `${item.cap} کی قیادت میں اکیسویں صدی کی جدید ترقی، تعلیم اور عالمی روابط`
        }
      ]
    };
  });

  COUNTRIES_AZ.length = 0;
  fullList.forEach(c => COUNTRIES_AZ.push(c));
})();

function buildCountryChronicle(c, lang) {
  const cd = (c.isFlagship && COUNTRY_DECADES[c.letter]) ? COUNTRY_DECADES[c.letter] : {};
  const cName = c.name[lang];
  const reg = c.region[lang];

  const intro = lang === "en"
    ? [
        `${cName} stands as a pivotal chapter in the story of ${reg} and wider world civilization. ${c.history.en}`,
        `Across the ten transformative decades from the 1920s through the 2010s, ${cName} navigated global depressions, world wars, decolonization, technological breakthroughs, and rapid cultural evolution. Each decade below pairs ${cName}'s distinct national turning points with the wider global currents that reshaped human destiny.`
      ]
    : lang === "hi"
    ? [
        `${cName} (${reg}) का इतिहास विश्व सभ्यता का एक महत्वपूर्ण अध्याय है। ${c.history.hi}`,
        `1920 के दशक से 2010 के दशक तक के दस परिवर्तनकारी दशकों में ${cName} ने वैश्विक महामंदी, विश्व युद्ध, तकनीकी क्रांति और आधुनिक विकास के कई ऐतिहासिक मोड़ देखे।`
      ]
    : [
        `${cName} (${reg}) کی تاریخ عالمی تہذیب کا ایک اہم باب ہے۔ ${c.history.ur}`,
        `1920 کی دہائی سے 2010 کی دہائی تک کے دس فیصلہ کن ادوار میں ${cName} نے عالمی جنگوں، معاشی تبدیلیوں اور جدید سائنسی انقلابات کے ساتھ اپنا تاریخی سفر طے کیا۔`
      ];

  const sections = DECADE_KEYS.map((dk, idx) => {
    const gd = GLOBAL_DECADES[idx];
    const national = (cd[dk] && cd[dk][lang])
      ? cd[dk][lang]
      : (lang === "en"
        ? `During the ${dk} (${gd.years}), ${cName} experienced profound social, political, and economic shifts centered around ${c.capital || cName} and its broader ${reg} neighborhood. Building upon its foundational legacy (${c.eras[1] ? c.eras[1].en : c.history.en}), communities in ${cName} navigated the decade's global transformations—${gd.subtitle.en.toLowerCase()}—while strengthening national institutions, trade corridors, and cultural expression.`
        : lang === "hi"
        ? `${dk} (${gd.years}) के दौरान ${cName} ने ${c.capital || cName} और पूरे ${reg} क्षेत्र में महत्वपूर्ण सामाजिक, राजनीतिक और आर्थिक बदलाव देखे। अपनी ऐतिहासिक विरासत को आगे बढ़ाते हुए ${cName} ने इस दशक की वैश्विक चुनौतियों के बीच अपनी संस्थाओं और सांस्कृतिक पहचान को सशक्त बनाया।`
        : `${dk} (${gd.years}) کے دوران ${cName} نے ${c.capital || cName} اور پورے ${reg} خطے میں نمایاں سماجی، سیاسی اور معاشی تبدیلیاں دیکھیں۔ اپنے تاریخی ورثے کو آگے بڑھاتے ہوئے ${cName} نے اس دہائی کے عالمی تقاضوں کے مطابق قومی اداروں کو مضبوط کیا۔`);
    // Gather rich contextual paragraphs from the global decade so the full 10-decade chronicle reaches ~2,000 words
    const gCh1 = gd.chapters[0].paragraphs[lang][0] || "";
    const gCh2 = gd.chapters[2] ? (gd.chapters[2].paragraphs[lang][0] || "") : "";
    const gBridge = lang === "en"
      ? `Within this ${dk} global climate—marked by ${gd.subtitle.en.toLowerCase()}—${cName} adapted its domestic institutions, economy, and cultural identity to meet the era's defining challenges while contributing its own voice to ${reg}.`
      : lang === "hi"
      ? `${dk} के इस वैश्विक परिवेश में—जहाँ ${gd.subtitle.hi}—${cName} ने अपनी संस्थाओं, अर्थव्यवस्था और सांस्कृतिक पहचान को नए युग की चुनौतियों के अनुरूप ढाला।`
      : `${dk} کے اس عالمی ماحول میں ${cName} نے اپنے قومی اداروں، معیشت اور ثقافتی شناخت کو نئے دور کے تقاضوں کے مطابق استوار کیا۔`;

    return {
      decade: dk,
      years: gd.years,
      icon: gd.icon,
      globalTitle: gd.title[lang],
      nationalText: national,
      contextText: gCh1 + (gCh2 ? " " + gCh2 : ""),
      bridgeText: gBridge
    };
  });

  const allText = intro.join(" ") + " " + sections.map(s => `${s.nationalText} ${s.contextText} ${s.bridgeText}`).join(" ");
  const wordCount = allText.trim().split(/\s+/).length;
  return { intro, sections, wordCount };
}

function buildCountry15Articles(c) {
  const cd = (c.isFlagship && COUNTRY_DECADES[c.letter]) ? COUNTRY_DECADES[c.letter] : {};
  const list = [];

  // 1. Foundational Heritage Main Event Article
  list.push({
    id: `hist-${c.id}-origins`,
    year: c.eras[0] ? c.eras[0].year : "Ancient Era",
    tag: { en: "Foundational Era", hi: "प्राचीन विरासत", ur: "بنیادی دور" },
    title: {
      en: `Ancient Roots & Civilizational Foundations of ${c.name.en}`,
      hi: `${c.name.hi} की प्राचीन जड़ें और सभ्यता की नींव`,
      ur: `${c.name.ur} کی قدیم جڑیں اور تہذیبی بنیادیں`
    },
    summary: {
      en: c.history.en.slice(0, 155) + "...",
      hi: c.history.hi.slice(0, 155) + "...",
      ur: c.history.ur.slice(0, 155) + "..."
    },
    body: {
      en: [
        c.history.en,
        `Situated in ${c.region.en}, ${c.name.en}'s earliest historical milestones—beginning with ${c.eras[0] ? c.eras[0].en : "its foundational settlements"}—established enduring trade routes, languages, and architectural traditions that continue to shape national identity today.`
      ],
      hi: [
        c.history.hi,
        `${c.region.hi} में स्थित ${c.name.hi} की प्राचीन परंपराओं और ऐतिहासिक स्थलों ने इसकी सांस्कृतिक पहचान को सदियों तक जीवंत रखा।`
      ],
      ur: [
        c.history.ur,
        `${c.region.ur} میں واقع ${c.name.ur} کی قدیم روایات اور تاریخی ورثے نے اس کی قومی شناخت کو صدیوں تک برقرار رکھا۔`
      ]
    }
  });

  // 2-4. Three Landmark Era Main-Event Articles from c.eras
  c.eras.forEach((era, i) => {
    list.push({
      id: `hist-${c.id}-era-${i}`,
      year: era.year,
      tag: { en: "Landmark Event", hi: "ऐतिहासिक मील का पत्थर", ur: "تاریخی سنگِ میل" },
      title: {
        en: `${era.year}: ${era.en} (${c.name.en})`,
        hi: `${era.year}: ${era.hi} (${c.name.hi})`,
        ur: `${era.year}: ${era.ur} (${c.name.ur})`
      },
      summary: {
        en: `A defining turning point in ${c.name.en}'s history during ${era.year} that reshaped governance, society, and regional influence.`,
        hi: `${era.year} में ${c.name.hi} के इतिहास का एक निर्णायक मोड़ जिसने समाज और शासन को नई दिशा दी।`,
        ur: `${era.year} میں ${c.name.ur} کی تاریخ کا ایک فیصلہ کن موڑ جس نے ملک کا مستقبل بدل دیا۔`
      },
      body: {
        en: [
          `In ${era.year}, ${c.name.en} experienced a transformative milestone: ${era.en}. Historians view this event as one of the decisive hinges separating older political orders from the nation's modern trajectory.`,
          c.history.en,
          `Its long-term ripple effects shaped constitutional institutions, economic priorities, and cultural memory across ${c.region.en} for generations.`
        ],
        hi: [
          `${era.year} में ${c.name.hi} में एक निर्णायक ऐतिहासिक घटना घटी: ${era.hi}। इतिहासकार इसे देश के आधुनिक स्वरूप का प्रमुख आधार मानते हैं।`,
          c.history.hi
        ],
        ur: [
          `${era.year} میں ${c.name.ur} میں ایک اہم تاریخی واقعہ پیش آیا: ${era.ur}۔ مؤرخین اسے ملک کی جدید تاریخ کا کلیدی موڑ قرار دیتے ہیں۔`,
          c.history.ur
        ]
      }
    });
  });

  // 5-14. Ten Decade Main-Event Articles (1920s through 2010s)
  DECADE_KEYS.forEach((dk, idx) => {
    const gd = GLOBAL_DECADES[idx];
    const dObj = cd[dk] || { en: c.history.en, hi: c.history.hi, ur: c.history.ur };
    list.push({
      id: `hist-${c.id}-${dk}`,
      year: dk,
      tag: { en: `${dk} Main Event`, hi: `${dk} प्रमुख घटना`, ur: `${dk} اہم واقعہ` },
      title: {
        en: `${c.name.en} in the ${dk}: Major Events & Historical Turning Points`,
        hi: `${dk} के दशक में ${c.name.hi}: प्रमुख घटनाएँ और ऐतिहासिक मोड़`,
        ur: `${dk} کی دہائی میں ${c.name.ur}: اہم واقعات اور تاریخی تبدیلیاں`
      },
      summary: {
        en: dObj.en.length > 165 ? dObj.en.slice(0, 162) + "..." : dObj.en,
        hi: dObj.hi.length > 165 ? dObj.hi.slice(0, 162) + "..." : dObj.hi,
        ur: dObj.ur.length > 165 ? dObj.ur.slice(0, 162) + "..." : dObj.ur
      },
      body: {
        en: [
          dObj.en,
          `Global Context (${gd.years}): ${gd.chapters[0].paragraphs.en[0]}`,
          `In ${c.region.en}, these ${dk} developments left a lasting imprint on ${c.name.en}'s political institutions, economic resilience, and civic identity.`
        ],
        hi: [
          dObj.hi,
          `वैश्विक संदर्भ (${gd.years}): ${gd.chapters[0].paragraphs.hi[0]}`
        ],
        ur: [
          dObj.ur,
          `عالمی پس منظر (${gd.years}): ${gd.chapters[0].paragraphs.ur[0]}`
        ]
      }
    });
  });

  // 15. Modern 21st-Century Global Legacy Main Event Article
  list.push({
    id: `hist-${c.id}-modern-legacy`,
    year: "21st Century",
    tag: { en: "Modern Era", hi: "आधुनिक युग", ur: "جدید دور" },
    title: {
      en: `${c.name.en}'s Modern Transformation & Global Legacy in the 21st Century`,
      hi: `21वीं सदी में ${c.name.hi} का आधुनिक रूपांतरण और वैश्विक योगदान`,
      ur: `اکیسویں صدی میں ${c.name.ur} کی جدید ترقی اور عالمی کردار`
    },
    summary: {
      en: `How ${c.name.en} connects its ancient heritage with 21st-century innovation, diplomacy, and cultural influence.`,
      hi: `${c.name.hi} कैसे अपनी प्राचीन विरासत को 21वीं सदी की तकनीक, कूटनीति और संस्कृति से जोड़ रहा है।`,
      ur: `${c.name.ur} کس طرح اپنے قدیم ورثے کو اکیسویں صدی کی ترقی اور عالمی سفارت کاری سے جوڑ رہا ہے۔`
    },
    body: {
      en: [
        `Entering the twenty-first century, ${c.name.en} built upon a century of dramatic change—from the ${cd["2000s"] ? cd["2000s"].en : c.history.en}`,
        `By the 2010s and beyond: ${cd["2010s"] ? cd["2010s"].en : c.history.en}`,
        `Today, ${c.name.en} illustrates how historical memory, institutional resilience, and cultural creativity continue to shape ${c.region.en} and the wider interconnected world.`
      ],
      hi: [
        `21वीं सदी में ${c.name.hi} ने अपनी ऐतिहासिक विरासत को आधुनिक विकास से जोड़ा: ${cd["2000s"] ? cd["2000s"].hi : c.history.hi}`,
        `2010 के दशक की प्रमुख उपलब्धियाँ: ${cd["2010s"] ? cd["2010s"].hi : c.history.hi}`
      ],
      ur: [
        `اکیسویں صدی میں ${c.name.ur} نے اپنے تاریخی ورثے کو جدید ترقی سے ہم آہنگ کیا: ${cd["2000s"] ? cd["2000s"].ur : c.history.ur}`,
        `2010 کی دہائی کے اہم سنگِ میل: ${cd["2010s"] ? cd["2010s"].ur : c.history.ur}`
      ]
    }
  });

  return list;
}

/* ============================================================================
   2. APP STATE & PERSISTENCE
   ============================================================================ */
let safeBestScore = 0;
try {
  safeBestScore = parseInt(localStorage.getItem("erashift_best_score") || "0", 10) || 0;
} catch (e) { safeBestScore = 0; }

/* --- Fresh +10 Articles Per Existing Section & 3 New Sections (30 Events Each) --- */
const FRESH_60_DATA = {"ai":[{"id":"ai-x-01","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Retrieval-Augmented Generation (RAG): How AI Grounds Answers in Real Data","hi":"RAG (रिट्रीवल-ऑगमेंटेड जेनरेशन): AI रियल डेटा से जवाब कैसे देता है","ur":"RAG: AI حقیقی ڈیٹا سے درست جواب کیسے دیتا ہے"},"summary":{"en":"How RAG cuts hallucinations by pairing large language models with live vector search.","hi":"RAG (रिट्रीवल-ऑगमेंटेड जेनरेशन): AI रियल डेटा से जवाब कैसे देता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"RAG: AI حقیقی ڈیٹا سے درست جواب کیسے دیتا ہے — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Standard language models rely solely on patterns frozen during training, which makes them prone to outdated or invented claims. Retrieval-Augmented Generation (RAG) solves this by searching trusted databases or documents at query time and feeding exact excerpts into the model's context window.","In production systems across law, medicine, and enterprise support, RAG improves citation accuracy, enables instant knowledge updates without retraining, and keeps sensitive company documents inside strict access controls."],"hi":["RAG (रिट्रीवल-ऑगमेंटेड जेनरेशन): AI रियल डेटा से जवाब कैसे देता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["RAG: AI حقیقی ڈیٹا سے درست جواب کیسے دیتا ہے موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-02","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Reinforcement Learning from Human Feedback (RLHF) & Direct Preference Optimization","hi":"RLHF और DPO: इंसानी पसंद से AI कैसे सीखता है","ur":"RLHF اور DPO: انسانی ترجیحات سے AI کی تربیت"},"summary":{"en":"How human preferences align raw next-token predictors into helpful assistants.","hi":"RLHF और DPO: इंसानी पसंद से AI कैसे सीखता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"RLHF اور DPO: انسانی ترجیحات سے AI کی تربیت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["A base pretrained language model can complete text fluently, yet it does not inherently know how to follow instructions safely or concisely. RLHF collects human comparisons between candidate answers to train a reward model that guides further fine-tuning.","Newer techniques such as Direct Preference Optimization (DPO) simplify this pipeline by optimizing directly on preference pairs, reducing training instability while delivering sharp gains in instruction following and tone control."],"hi":["RLHF और DPO: इंसानी पसंद से AI कैसे सीखता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["RLHF اور DPO: انسانی ترجیحات سے AI کی تربیت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-03","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Context Windows Explained: Moving From 4K Tokens to Million-Token Memory","hi":"कॉन्टेक्स्ट विंडो: 4K टोकन से मिलियन-टोकन मेमोरी तक","ur":"کانٹیکسٹ ونڈو: 4K ٹوکن سے ملین ٹوکن میموری تک"},"summary":{"en":"Why long-context attention unlocks whole-book analysis and entire codebases.","hi":"कॉन्टेक्स्ट विंडो: 4K टोकन से मिलियन-टोकन मेमोरी तक — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"کانٹیکسٹ ونڈو: 4K ٹوکن سے ملین ٹوکن میموری تک — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Early transformer models could only process a few pages of text at once before forgetting earlier paragraphs. Advances like Rotary Position Embeddings (RoPE), FlashAttention, and ring attention dramatically reduced memory bottlenecks.","With modern long-context windows, engineers can upload entire software repositories, multi-year financial filings, or hours of video transcripts in a single prompt—turning AI into an interactive research analyst."],"hi":["कॉन्टेक्स्ट विंडो: 4K टोकन से मिलियन-टोकन मेमोरी तक आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["کانٹیکسٹ ونڈو: 4K ٹوکن سے ملین ٹوکن میموری تک موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-04","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Edge AI & NPU Chips: Running Capable Models Without the Cloud","hi":"एज AI और NPU चिप्स: बिना क्लाउड के तेज़ AI","ur":"ایج AI اور NPU چپس: کلاؤڈ کے بغیر تیز AI"},"summary":{"en":"Quantization and dedicated Neural Processing Units bring private AI to phones and laptops.","hi":"एज AI और NPU चिप्स: बिना क्लाउड के तेज़ AI — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ایج AI اور NPU چپس: کلاؤڈ کے بغیر تیز AI — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Cloud inference offers unmatched scale, yet it carries latency, bandwidth costs, and privacy trade-offs. Model quantization compresses 16-bit weights down to 4-bit or even lower precision with surprisingly small quality loss.","Paired with dedicated NPUs inside modern laptops and smartphones, compact models now handle real-time voice translation, photo editing, and smart summarization completely offline."],"hi":["एज AI और NPU चिप्स: बिना क्लाउड के तेज़ AI आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ایج AI اور NPU چپس: کلاؤڈ کے بغیر تیز AI موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-05","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Agentic Workflows: Planning, Tool Calling & Autonomous Error Recovery","hi":"एजेंटिक वर्कफ़्लो: AI एजेंट्स योजना और टूल्स का उपयोग कैसे करते हैं","ur":"ایجنٹک ورک فلو: AI ایجنٹس کی منصوبہ بندی اور ٹولز"},"summary":{"en":"How modern AI agents break complex goals into verifiable multi-step actions.","hi":"एजेंटिक वर्कफ़्लो: AI एजेंट्स योजना और टूल्स का उपयोग कैसे करते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ایجنٹک ورک فلو: AI ایجنٹس کی منصوبہ بندی اور ٹولز — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Unlike single-turn chatbots that simply reply with text, AI agents operate in loops: they plan sub-tasks, invoke external APIs or code sandboxes, inspect tool outputs, and revise their approach when something fails.","Reliable agent design depends on strict sandboxing, clear approval gates for irreversible actions, deterministic validators, and transparent logging so humans remain firmly in control."],"hi":["एजेंटिक वर्कफ़्लो: AI एजेंट्स योजना और टूल्स का उपयोग कैसे करते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ایجنٹک ورک فلو: AI ایجنٹس کی منصوبہ بندی اور ٹولز موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-06","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Synthetic Data: How Models Train When Human Text Runs Scarce","hi":"सिंथेटिक डेटा: असली टेक्स्ट कम होने पर मॉडल कैसे प्रशिक्षित होते हैं","ur":"مصنوعی ڈیٹا: AI ماڈلز کی نئی تربیتی حکمتِ عملی"},"summary":{"en":"Balancing frontier model performance against model collapse risks.","hi":"सिंथेटिक डेटा: असली टेक्स्ट कम होने पर मॉडल कैसे प्रशिक्षित होते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"مصنوعی ڈیٹا: AI ماڈلز کی نئی تربیتی حکمتِ عملی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["High-quality public human text is finite, pushing AI labs toward carefully filtered synthetic datasets generated by stronger teacher models, simulators, and formal math verifiers.","Research shows that synthetic data shines brightest in verifiable domains like coding, geometry, and physics—whereas blindly recycling unverified model outputs degrades diversity over successive generations."],"hi":["सिंथेटिक डेटा: असली टेक्स्ट कम होने पर मॉडल कैसे प्रशिक्षित होते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["مصنوعی ڈیٹا: AI ماڈلز کی نئی تربیتی حکمتِ عملی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-07","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"AI Benchmarks & Evaluation: Beyond Multiple-Choice Tests","hi":"AI बेंचमार्क और मूल्यांकन: मल्टीपल-चॉइस टेस्ट से आगे","ur":"AI بینچ مارک اور جانچ: حقیقی دنیا کی صلاحیت"},"summary":{"en":"Why leaderboard saturation drives new real-world engineering and reasoning evals.","hi":"AI बेंचमार्क और मूल्यांकन: मल्टीपल-चॉइस टेस्ट से आगे — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"AI بینچ مارک اور جانچ: حقیقی دنیا کی صلاحیت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When frontier models began scoring above 90% on classic exam benchmarks, researchers noticed those scores no longer predicted real-world reliability or complex problem solving.","Modern evaluation suites test live software bug fixing, long-horizon web navigation, multi-step scientific reasoning, and adversarial red-teaming to measure true capability and safety margins."],"hi":["AI बेंचमार्क और मूल्यांकन: मल्टीपल-चॉइस टेस्ट से आगे आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["AI بینچ مارک اور جانچ: حقیقی دنیا کی صلاحیت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-08","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Vector Databases & Semantic Search: Finding Meaning Instead of Keywords","hi":"वेक्टर डेटाबेस और सिमेंटिक सर्च: अर्थ के आधार पर खोज","ur":"ویکٹر ڈیٹا بیس اور سیمنٹک سرچ کا نظام"},"summary":{"en":"How embeddings map words, images, and audio into searchable geometric space.","hi":"वेक्टर डेटाबेस और सिमेंटिक सर्च: अर्थ के आधार पर खोज — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ویکٹر ڈیٹا بیس اور سیمنٹک سرچ کا نظام — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Traditional keyword search fails when a user phrases a question differently from the source document. Embedding models translate text into high-dimensional numerical vectors where similar ideas sit close together.","Vector databases index millions of these embeddings using algorithms like HNSW, returning conceptually relevant results in milliseconds for recommendations, chatbots, and enterprise discovery."],"hi":["वेक्टर डेटाबेस और सिमेंटिक सर्च: अर्थ के आधार पर खोज आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ویکٹر ڈیٹا بیس اور سیمنٹک سرچ کا نظام موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-09","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"AI Regulation Worldwide: Comparing the EU AI Act, US & India Approaches","hi":"वैश्विक AI नियमन: EU, अमेरिका और भारत का दृष्टिकोण","ur":"عالمی AI قوانین: یورپ، امریکہ اور بھارت"},"summary":{"en":"How major economies balance rapid innovation with safety and accountability.","hi":"वैश्विक AI नियमन: EU, अमेरिका और भारत का दृष्टिकोण — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"عالمی AI قوانین: یورپ، امریکہ اور بھارت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Governments are converging on risk-based oversight while differing sharply in legal structure. The EU AI Act classifies systems into strict risk tiers with binding compliance rules for high-risk deployments.","Meanwhile, India emphasizes digital public infrastructure and inclusive growth alongside targeted rules on deepfakes and misinformation, while the United States combines sector regulators with evolving federal safety standards."],"hi":["वैश्विक AI नियमन: EU, अमेरिका और भारत का दृष्टिकोण आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["عالمی AI قوانین: یورپ، امریکہ اور بھارت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"ai-x-10","date":"2026","tag":{"en":"AI Deep Dive","hi":"AI विश्लेषण","ur":"AI تجزیہ"},"title":{"en":"Prompt Engineering Mastery: Structure, Examples & Verification","hi":"प्रॉम्प्ट इंजीनियरिंग मास्टरी: बेहतर AI परिणाम पाने के तरीके","ur":"پرامپٹ انجینئرنگ: بہتر اور درست AI نتائج"},"summary":{"en":"Practical patterns that consistently unlock sharper, more reliable AI outputs.","hi":"प्रॉम्प्ट इंजीनियरिंग मास्टरी: बेहतर AI परिणाम पाने के तरीके — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"پرامپٹ انجینئرنگ: بہتر اور درست AI نتائج — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Strong prompting treats the model like a capable collaborator that benefits from clear goals, explicit constraints, relevant reference context, and concrete output schemas.","Techniques such as few-shot examples, step-by-step decomposition, and self-critique passes reliably reduce ambiguity and transform vague requests into repeatable, production-ready workflows."],"hi":["प्रॉम्प्ट इंजीनियरिंग मास्टरी: बेहतर AI परिणाम पाने के तरीके आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["پرامپٹ انجینئرنگ: بہتر اور درست AI نتائج موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}],"psychology":[{"id":"psych-x-01","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Imposter Syndrome: Why High Achievers Doubt Their Own Competence","hi":"इम्पोस्टर सिंड्रोम: सफल लोग भी खुद पर शक क्यों करते हैं","ur":"امپوسٹر سنڈروم: کامیاب لوگ خود پر شک کیوں کرتے ہیں"},"summary":{"en":"Understanding why external success often fails to silence internal self-doubt.","hi":"इम्पोस्टर सिंड्रोम: सफल लोग भी खुद पर शक क्यों करते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"امپوسٹر سنڈروم: کامیاب لوگ خود پر شک کیوں کرتے ہیں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Imposter syndrome is a persistent pattern of attributing accomplishments to luck, timing, or fooling others rather than genuine skill and effort. It affects students, founders, and senior specialists alike.","Evidence-based strategies include keeping a concrete achievement log, separating feelings from objective facts, normalizing learning curves, and sharing honest reflections with trusted peers."],"hi":["इम्पोस्टर सिंड्रोम: सफल लोग भी खुद पर शक क्यों करते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["امپوسٹر سنڈروم: کامیاب لوگ خود پر شک کیوں کرتے ہیں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-02","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"The Zeigarnik Effect: Why Unfinished Tasks Haunt Your Memory","hi":"ज़ीगार्निक इफ़ेक्ट: अधूरे काम दिमाग में क्यों घूमते रहते हैं","ur":"زیگارنک ایفیکٹ: ادھورے کام ذہن میں کیوں رہتے ہیں"},"summary":{"en":"How incomplete loops capture mental bandwidth—and how to close them calmly.","hi":"ज़ीगार्निक इफ़ेक्ट: अधूरे काम दिमाग में क्यों घूमते रहते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"زیگارنک ایفیکٹ: ادھورے کام ذہن میں کیوں رہتے ہیں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Psychologist Bluma Zeigarnik observed that waiters remembered unpaid orders far better than completed ones. The brain holds open tasks in active tension until a clear resolution or plan exists.","Writing a specific next step before stopping work—sometimes called the 'shutdown ritual'—releases intrusive mental loops and improves both evening rest and next-morning momentum."],"hi":["ज़ीगार्निक इफ़ेक्ट: अधूरे काम दिमाग में क्यों घूमते रहते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["زیگارنک ایفیکٹ: ادھورے کام ذہن میں کیوں رہتے ہیں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-03","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Dunning-Kruger Effect: The Hidden Curve of Confidence & Expertise","hi":"डनिंग-क्रूगर इफ़ेक्ट: आत्मविश्वास और वास्तविक विशेषज्ञता का अंतर","ur":"ڈننگ کروگر ایفیکٹ: خود اعتمادی اور مہارت کا فرق"},"summary":{"en":"Why beginners overestimate skill while experts notice every nuance.","hi":"डनिंग-क्रूगर इफ़ेक्ट: आत्मविश्वास और वास्तविक विशेषज्ञता का अंतर — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ڈننگ کروگر ایفیکٹ: خود اعتمادی اور مہارت کا فرق — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When we first encounter a new subject, we lack the knowledge needed to spot our own errors, creating a false peak of early confidence. As real competence grows, awareness of complexity temporarily lowers self-certainty.","Cultivating intellectual humility—seeking disconfirming feedback, measuring outcomes objectively, and learning from true domain masters—keeps judgment calibrated at every stage."],"hi":["डनिंग-क्रूगर इफ़ेक्ट: आत्मविश्वास और वास्तविक विशेषज्ञता का अंतर आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ڈننگ کروگر ایفیکٹ: خود اعتمادی اور مہارت کا فرق موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-04","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Attachment Styles in Adult Relationships: Secure, Anxious & Avoidant","hi":"अटैचमेंट स्टाइल्स: रिश्तों में सुरक्षा, चिंता और दूरी की समझ","ur":"اٹیچمنٹ اسٹائلز: تعلقات میں اعتماد اور توازن"},"summary":{"en":"How early bonding patterns shape communication, trust, and conflict.","hi":"अटैचमेंट स्टाइल्स: रिश्तों में सुरक्षा, चिंता और दूरी की समझ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"اٹیچمنٹ اسٹائلز: تعلقات میں اعتماد اور توازن — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Attachment theory suggests that early experiences with caregivers build internal expectations about whether others are reliably available during stress. These patterns continue to influence adult friendships and partnerships.","Encouragingly, attachment styles are not fixed traits: consistent communication, self-regulation, clear boundaries, and supportive relationships help people shift toward earned security over time."],"hi":["अटैचमेंट स्टाइल्स: रिश्तों में सुरक्षा, चिंता और दूरी की समझ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["اٹیچمنٹ اسٹائلز: تعلقات میں اعتماد اور توازن موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-05","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Cognitive Load Theory: Why Too Much Information Causes Shutdown","hi":"कॉग्निटिव लोड थ्योरी: ज़्यादा जानकारी से दिमाग क्यों थक जाता है","ur":"کاگنیٹو لوڈ تھیوری: زیادہ معلومات سے ذہنی تھکاوٹ"},"summary":{"en":"Designing study and work environments that respect working memory limits.","hi":"कॉग्निटिव लोड थ्योरी: ज़्यादा जानकारी से दिमाग क्यों थक जाता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"کاگنیٹو لوڈ تھیوری: زیادہ معلومات سے ذہنی تھکاوٹ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Working memory can juggle only a small handful of novel elements simultaneously. Cluttered interfaces, constant notifications, and dense walls of text generate extraneous load that crowds out actual understanding.","Breaking concepts into clean visual chunks, eliminating background alerts, and pairing worked examples with active recall dramatically accelerate comprehension."],"hi":["कॉग्निटिव लोड थ्योरी: ज़्यादा जानकारी से दिमाग क्यों थक जाता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["کاگنیٹو لوڈ تھیوری: زیادہ معلومات سے ذہنی تھکاوٹ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-06","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"The Bystander Effect & Diffusion of Responsibility","hi":"बाईस्टैंडर इफ़ेक्ट: भीड़ में मदद करने में देरी क्यों होती है","ur":"بائی اسٹینڈر ایفیکٹ: ہجوم میں ذمہ داری کی تقسیم"},"summary":{"en":"Why emergencies in crowded spaces sometimes stall before anyone intervenes.","hi":"बाईस्टैंडर इफ़ेक्ट: भीड़ में मदद करने में देरी क्यों होती है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"بائی اسٹینڈر ایفیکٹ: ہجوم میں ذمہ داری کی تقسیم — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Classic social psychology studies demonstrated that individuals are less likely to help when many others are present, largely because everyone assumes someone else will step up first.","In practical safety training, pointing directly at one specific person ('You in the blue jacket, please call emergency services') breaks ambiguity and triggers immediate action."],"hi":["बाईस्टैंडर इफ़ेक्ट: भीड़ में मदद करने में देरी क्यों होती है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["بائی اسٹینڈر ایفیکٹ: ہجوم میں ذمہ داری کی تقسیم موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-07","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Dopamine & Digital Reward Loops: Reclaiming Attention in a Scrolling World","hi":"डोपामिन और डिजिटल लूप: स्क्रॉलिंग की आदत से ध्यान कैसे वापस पाएँ","ur":"ڈوپامین اور ڈیجیٹل عادات: توجہ واپس پانے کا طریقہ"},"summary":{"en":"How unpredictable notifications hijack motivation and how to reset baselines.","hi":"डोपामिन और डिजिटल लूप: स्क्रॉलिंग की आदत से ध्यान कैसे वापस पाएँ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ڈوپامین اور ڈیجیٹل عادات: توجہ واپس پانے کا طریقہ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Dopamine is driven more by anticipation and surprise than by satisfaction itself. Variable-reward feeds keep checking behavior alive long after enjoyment fades.","Simple friction—turning off non-human notifications, setting grayscale schedules, and replacing passive scrolling with tactile hobbies—steadily restores sustained attention."],"hi":["डोपामिन और डिजिटल लूप: स्क्रॉलिंग की आदत से ध्यान कैसे वापस पाएँ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ڈوپامین اور ڈیجیٹل عادات: توجہ واپس پانے کا طریقہ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-08","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Sunk Cost Fallacy: Knowing When to Walk Away From Past Investments","hi":"संक कॉस्ट फ़ैलेसी: घाटे वाले फैसलों से बाहर निकलना कब ज़रूरी है","ur":"سنک کاسٹ فیلیسی: ماضی کی سرمایہ کاری کا نفسیاتی جال"},"summary":{"en":"Why prior time, money, or pride traps people inside failing commitments.","hi":"संक कॉस्ट फ़ैलेसी: घाटे वाले फैसलों से बाहर निकलना कब ज़रूरी है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"سنک کاسٹ فیلیسی: ماضی کی سرمایہ کاری کا نفسیاتی جال — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Rational decisions weigh only future costs and expected benefits. Yet emotionally, humans hate admitting that past investments cannot be recovered, doubling down on unproductive projects or routines.","Asking the reset question—'If I were starting fresh today, would I choose this?'—cuts through emotional inertia and clarifies smarter forward steps."],"hi":["संक कॉस्ट फ़ैलेसी: घाटे वाले फैसलों से बाहर निकलना कब ज़रूरी है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["سنک کاسٹ فیلیسی: ماضی کی سرمایہ کاری کا نفسیاتی جال موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-09","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"The Spotlight Effect: Why Nobody Is Judging You as Closely as You Think","hi":"स्पॉटलाइट इफ़ेक्ट: लोग आपको उतना नहीं आँकते जितना आप सोचते हैं","ur":"اسپاٹ لائٹ ایفیکٹ: سماجی ہچکچاہٹ کی اصل وجہ"},"summary":{"en":"Relieving social anxiety by correcting our exaggerated sense of visibility.","hi":"स्पॉटलाइट इफ़ेक्ट: लोग आपको उतना नहीं आँकते जितना आप सोचते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"اسپاٹ لائٹ ایفیکٹ: سماجی ہچکچاہٹ کی اصل وجہ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Because each person lives at the center of their own awareness, we naturally assume everyone notices our tiny mistakes, awkward pauses, or outfit details.","Experiments repeatedly show observers recall far fewer slips than we predict. Recognizing this distortion frees mental energy for authentic curiosity and bolder creative expression."],"hi":["स्पॉटलाइट इफ़ेक्ट: लोग आपको उतना नहीं आँकते जितना आप सोचते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["اسپاٹ لائٹ ایفیکٹ: سماجی ہچکچاہٹ کی اصل وجہ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"psych-x-10","date":"2026","tag":{"en":"Mind Science","hi":"मनोविज्ञान","ur":"نفسیات"},"title":{"en":"Self-Compassion vs. Harsh Self-Criticism: What Fuels Real Consistency","hi":"सेल्फ़-कम्पैशन बनाम कठोर आत्म-आलोचना: असली निरंतरता का राज़","ur":"خود ہمدردی بمقابلہ سخت تنقید: مستقل مزاجی کا راز"},"summary":{"en":"Research showing kindness after setbacks beats shame for long-term grit.","hi":"सेल्फ़-कम्पैशन बनाम कठोर आत्म-आलोचना: असली निरंतरता का राज़ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"خود ہمدردی بمقابلہ سخت تنقید: مستقل مزاجی کا راز — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Many people fear that forgiving mistakes will make them lazy. Yet psychological studies consistently reveal the opposite: harsh shame triggers avoidance, procrastination, and burnout.","Treating setbacks with calm objectivity—acknowledging struggle, remembering setbacks are universally human, and choosing one constructive next step—strengthens resilience and accountability."],"hi":["सेल्फ़-कम्पैशन बनाम कठोर आत्म-आलोचना: असली निरंतरता का राज़ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["خود ہمدردی بمقابلہ سخت تنقید: مستقل مزاجی کا راز موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}],"cricket":[{"id":"cricket-x-01","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"The Evolution of Wicketkeeping: From Pure Gloves to Match-Winning Batters","hi":"विकेटकीपिंग का विकास: सुरक्षित हाथों से मैच-विनर बल्लेबाज़ तक","ur":"وکٹ کیپنگ کا ارتقاء: ماہر دستانوں سے آل راؤنڈر تک"},"summary":{"en":"How modern keepers balance razor-sharp glovework with aggressive batting roles.","hi":"विकेटकीपिंग का विकास: सुरक्षित हाथों से मैच-विनर बल्लेबाज़ तक — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"وکٹ کیپنگ کا ارتقاء: ماہر دستانوں سے آل راؤنڈر تک — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["For decades, teams picked wicketkeepers primarily on defensive reliability behind the stumps while treating any batting runs as a welcome bonus.","Modern formats demand hybrid athletes capable of collecting blistering seam bounce, standing up smoothly to mystery spinners, and anchoring or finishing innings under extreme scoreboard pressure."],"hi":["विकेटकीपिंग का विकास: सुरक्षित हाथों से मैच-विनर बल्लेबाज़ तक आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["وکٹ کیپنگ کا ارتقاء: ماہر دستانوں سے آل راؤنڈر تک موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-02","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"Powerplay Strategy in White-Ball Cricket: Maximizing the First 6 & 10 Overs","hi":"व्हाइट-बॉल क्रिकेट में पावरप्ले रणनीति: पहले 6 और 10 ओवर","ur":"وائٹ بال کرکٹ میں پاور پلے کی حکمتِ عملی"},"summary":{"en":"How fielding restrictions reshape batting intent and new-ball bowling plans.","hi":"व्हाइट-बॉल क्रिकेट में पावरप्ले रणनीति: पहले 6 और 10 ओवर — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"وائٹ بال کرکٹ میں پاور پلے کی حکمتِ عملی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["With only two fielders allowed outside the 30-yard circle in T20 powerplays, batters attack aerial gaps relentlessly while bowlers hunt early wickets to dent momentum.","Elite teams pair data-driven matchup charts—left-right combinations and length discipline—with calm strike rotation so powerplays build platforms without collapsing."],"hi":["व्हाइट-बॉल क्रिकेट में पावरप्ले रणनीति: पहले 6 और 10 ओवर आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["وائٹ بال کرکٹ میں پاور پلے کی حکمتِ عملی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-03","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"The Science of Death-Overs Bowling: Yorkers, Slower Balls & Field Geometry","hi":"डेथ-ओवर्स बॉलिंग का विज्ञान: यॉर्कर, स्लोअर बॉल और फील्डिंग","ur":"ڈیتھ اوورز بولنگ کا فن: یارکر اور سلو بالز"},"summary":{"en":"How bowlers survive overs 16–20 when batters hold every edge.","hi":"डेथ-ओवर्स बॉलिंग का विज्ञान: यॉर्कर, स्लोअर बॉल और फील्डिंग — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ڈیتھ اوورز بولنگ کا فن: یارکر اور سلو بالز — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["In the final overs of limited-overs matches, batters widen their stance and target short boundaries with ruthless efficiency. Predictable pace becomes easy to line up.","Top death bowlers disguise cutters, knuckleballs, and dipping wide yorkers while bowling strictly to packed boundary protection so every dot ball compounds pressure."],"hi":["डेथ-ओवर्स बॉलिंग का विज्ञान: यॉर्कर, स्लोअर बॉल और फील्डिंग आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ڈیتھ اوورز بولنگ کا فن: یارکر اور سلو بالز موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-04","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"Iconic Cricket Stadiums of the World: Lord's, MCG, Eden Gardens & Wankhede","hi":"दुनिया के ऐतिहासिक क्रिकेट स्टेडियम: लॉर्ड्स, MCG और ईडन गार्डन्स","ur":"دنیا کے مشہور کرکٹ اسٹیڈیمز کی تاریخ"},"summary":{"en":"Exploring the architecture, slopes, atmosphere, and history behind legendary grounds.","hi":"दुनिया के ऐतिहासिक क्रिकेट स्टेडियम: लॉर्ड्स, MCG और ईडन गार्डन्स — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"دنیا کے مشہور کرکٹ اسٹیڈیمز کی تاریخ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Cricket is unique because no two venues play identically. Lord's features a famous 2.5-meter cross slope, the Melbourne Cricket Ground stretches massive square boundaries, and Eden Gardens roars with unforgettable crowd energy.","Understanding each ground's wind direction, boundary geometry, and soil profile turns stadium heritage into a live tactical variable."],"hi":["दुनिया के ऐतिहासिक क्रिकेट स्टेडियम: लॉर्ड्स, MCG और ईडन गार्डन्स आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["دنیا کے مشہور کرکٹ اسٹیڈیمز کی تاریخ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-05","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"Understanding Duckworth-Lewis-Stern (DLS): Math Behind Rain-Affected Games","hi":"डकवर्थ-लुईस-स्टर्न (DLS): बारिश वाले मैचों का गणित","ur":"ڈک ورتھ لوئس اسٹرن (DLS) نظام کا طریقہ کار"},"summary":{"en":"How remaining overs and wickets in hand calculate fair revised targets.","hi":"डकवर्थ-लुईस-स्टर्न (DLS): बारिश वाले मैचों का गणित — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ڈک ورتھ لوئس اسٹرن (DLS) نظام کا طریقہ کار — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When rain interrupts a limited-overs cricket match, simple run-rate ratios punish teams chasing with plenty of wickets intact. Frank Duckworth and Tony Lewis introduced a resource-percentage model later refined by Steven Stern.","Modern captains monitor the DLS par score ball by ball, knowing when preserving a single wicket matters more than chasing a risky boundary before incoming clouds."],"hi":["डकवर्थ-लुईस-स्टर्न (DLS): बारिश वाले मैचों का गणित आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ڈک ورتھ لوئس اسٹرن (DLS) نظام کا طریقہ کار موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-06","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"The Art of Building a Test Innings: Leaving Well & Playing Late","hi":"टेस्ट पारी बनाने की कला: गेंद छोड़ना और देर से खेलना","ur":"ٹیسٹ اننگز سنوارنے کا فن: صبر اور تکنیک"},"summary":{"en":"Why patience, soft hands, and shot selection still win five-day battles.","hi":"टेस्ट पारी बनाने की कला: गेंद छोड़ना और देर से खेलना — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ٹیسٹ اننگز سنوارنے کا فن: صبر اور تکنیک — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["In red-ball cricket, a moving ball and fresh slips cordon turn impatient drives into early departures. Great Test batters treat the first 30 balls as an investment in rhythm and pitch reading.","By letting deliveries pass outside off stump and playing directly under their eyes, classical batters wear down shine, force bowlers into their third spells, and capitalize decisively."],"hi":["टेस्ट पारी बनाने की कला: गेंद छोड़ना और देर से खेलना आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ٹیسٹ اننگز سنوارنے کا فن: صبر اور تکنیک موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-07","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"Franchise Cricket's Global Calendar: IPL, BBL, PSL, CPL & The Hundred","hi":"फ्रैंचाइज़ी क्रिकेट कैलेंडर: IPL, BBL, PSL और CPL का असर","ur":"فرنچائز کرکٹ لیگز اور عالمی کیلنڈر"},"summary":{"en":"How domestic T20 leagues transformed player livelihoods and global talent discovery.","hi":"फ्रैंचाइज़ी क्रिकेट कैलेंडर: IPL, BBL, PSL और CPL का असर — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"فرنچائز کرکٹ لیگز اور عالمی کیلنڈر — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["High-production franchise leagues expanded cricket's commercial reach, bringing international stars and emerging domestic players together inside intense two-month sprints.","Managing workload, bilateral series windows, and player retention remains cricket administration's biggest balancing act as the global calendar grows richer."],"hi":["फ्रैंचाइज़ी क्रिकेट कैलेंडर: IPL, BBL, PSL और CPL का असर आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["فرنچائز کرکٹ لیگز اور عالمی کیلنڈر موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-08","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"Left-Arm Pace Advantage: Why Angles Troubled Batters Across Generations","hi":"लेफ़्ट-आर्म पेस का फ़ायदा: बल्लेबाज़ों के लिए कठिन कोण","ur":"لیفٹ آرم فاسٹ بولرز کا قدرتی زاویہ"},"summary":{"en":"How natural delivery angles create blind spots and LBW threats.","hi":"लेफ़्ट-आर्म पेस का फ़ायदा: बल्लेबाज़ों के लिए कठिन कोण — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"لیفٹ آرم فاسٹ بولرز کا قدرتی زاویہ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["From Wasim Akram to Mitchell Starc and Shaheen Afridi, elite left-arm seamers have routinely torn through top orders with natural swing angling sharply across or back into right-handed batters.","Because batters face far fewer left-armers in net sessions than right-armers, slight shifts in release point and wrist seam cause disproportionate decision stress."],"hi":["लेफ़्ट-आर्म पेस का फ़ायदा: बल्लेबाज़ों के लिए कठिन कोण आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["لیفٹ آرم فاسٹ بولرز کا قدرتی زاویہ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-09","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"The Psychology of the Nervous Nineties & Century Milestones","hi":"नर्वस नाइंटीज़ का मनोविज्ञान: शतक से पहले दबाव कैसे संभालें","ur":"نروس نائنٹیز کی نفسیات: سنچری کا دباؤ"},"summary":{"en":"How attention shifts when batters approach personal landmarks.","hi":"नर्वस नाइंटीज़ का मनोविज्ञान: शतक से पहले दबाव कैसे संभालें — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"نروس نائنٹیز کی نفسیات: سنچری کا دباؤ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When a batter moves from 88 to 99, external noise surges and focus often drifts from watching the ball to protecting a milestone number. Slight hesitation alters footwork and bat speed.","Coaches emphasize process cues—breathing routines, neutral triggers, and focusing purely on the next delivery—to keep milestone innings crisp and effortless."],"hi":["नर्वस नाइंटीज़ का मनोविज्ञान: शतक से पहले दबाव कैसे संभालें आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["نروس نائنٹیز کی نفسیات: سنچری کا دباؤ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"cricket-x-10","date":"2026","tag":{"en":"Cricket Craft","hi":"क्रिकेट विश्लेषण","ur":"کرکٹ تجزیہ"},"title":{"en":"How Biomechanics & Wearable Tech Are Reducing Fast-Bowler Injuries","hi":"बायोमैकेनिक्स और वियरेबल टेक: तेज़ गेंदबाज़ों की चोटों में कमी","ur":"بائیو مکینکس اور فاسٹ بولرز کی فٹنس ٹیکنالوجی"},"summary":{"en":"Tracking release loads, spine tilt, and recovery windows with precision sensors.","hi":"बायोमैकेनिक्स और वियरेबल टेक: तेज़ गेंदबाज़ों की चोटों में कमी — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"بائیو مکینکس اور فاسٹ بولرز کی فٹنس ٹیکنالوجی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Fast bowling forces the human body to absorb impact loads several times body weight on every delivery stride, putting immense strain on lower backs, knees, and shoulders.","High-speed motion capture and GPS workload monitors help medical teams tweak front-arm alignment and rotate bowlers proactively before minor fatigue becomes a stress fracture."],"hi":["बायोमैकेनिक्स और वियरेबल टेक: तेज़ गेंदबाज़ों की चोटों में कमी आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["بائیو مکینکس اور فاسٹ بولرز کی فٹنس ٹیکنالوجی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}],"crypto":[{"id":"crypto-x-01","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Seed Phrases & Hardware Wallets: Bulletproof Self-Custody Fundamentals","hi":"सीड फ़्रेज़ और हार्डवेयर वॉलेट: सुरक्षित सेल्फ़-कस्टडी के नियम","ur":"سیڈ فریز اور ہارڈویئر والیٹ: سیلف کسٹڈی اصول"},"summary":{"en":"How 12/24-word recovery phrases work and how to protect them from phishing.","hi":"सीड फ़्रेज़ और हार्डवेयर वॉलेट: सुरक्षित सेल्फ़-कस्टडी के नियम — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"سیڈ فریز اور ہارڈویئر والیٹ: سیلف کسٹڈی اصول — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["In cryptocurrency, whoever controls the private keys controls the funds. A hardware wallet stores those keys inside an isolated secure chip so transactions are signed offline, invisible to malware on your laptop or phone.","Never type a seed phrase into any website, airdrop checker, or support form. Keep offline backups stored safely away from cameras, cloud drives, and single-point physical hazards."],"hi":["सीड फ़्रेज़ और हार्डवेयर वॉलेट: सुरक्षित सेल्फ़-कस्टडी के नियम आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["سیڈ فریز اور ہارڈویئر والیٹ: سیلف کسٹڈی اصول موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-02","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Understanding Gas Fees, Priority Tips & Mempool Congestion","hi":"गैस फ़ीस, प्रायोरिटी टिप्स और मेमपूल भीड़ को समझें","ur":"گیس فیس اور میم پول کی مکمل سمجھ"},"summary":{"en":"Why network transaction costs spike during surges—and how to save fees.","hi":"गैस फ़ीस, प्रायोरिटी टिप्स और मेमपूल भीड़ को समझें — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"گیس فیس اور میم پول کی مکمل سمجھ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Blockchains have limited block space per minute. When thousands of traders rush to swap or mint simultaneously, users bid higher priority fees so validators include their transactions sooner.","Timing non-urgent transfers during lower-traffic windows or bridging routine activity to Layer-2 rollups slashes costs dramatically without sacrificing security."],"hi":["गैस फ़ीस, प्रायोरिटी टिप्स और मेमपूल भीड़ को समझें आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["گیس فیس اور میم پول کی مکمل سمجھ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-03","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Tokenomics 101: Circulating Supply, FDV & Unlock Schedules","hi":"टोकनॉमिक्स 101: सर्कुलेटिंग सप्लाई, FDV और अनलॉक शेड्यूल","ur":"ٹوکنومکس 101: سپلائی اور ویلیوایشن"},"summary":{"en":"Why comparing market cap against fully diluted valuation prevents surprises.","hi":"टोकनॉमिक्स 101: सर्कुलेटिंग सप्लाई, FDV और अनलॉक शेड्यूल — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ٹوکنومکس 101: سپلائی اور ویلیوایشن — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["A low unit price never automatically means a token is 'cheap.' Smart evaluators check circulating supply versus total max supply, vesting cliffs for early backers, and ongoing token emissions.","Sudden unlocks can add heavy selling pressure, making transparent tokenomics and genuine protocol utility essential parts of any long-term research checklist."],"hi":["टोकनॉमिक्स 101: सर्कुलेटिंग सप्लाई, FDV और अनलॉक शेड्यूल आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ٹوکنومکس 101: سپلائی اور ویلیوایشن موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-04","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Cross-Chain Bridges Explained: Security Trade-Offs & Best Practices","hi":"क्रॉस-चेन ब्रिज कैसे काम करते हैं: सुरक्षा और सावधानियाँ","ur":"کراس چین برجز: فوائد اور حفاظتی احتیاط"},"summary":{"en":"How assets move between Ethereum, Solana, BNB Chain, and Layer-2s.","hi":"क्रॉस-चेन ब्रिज कैसे काम करते हैं: सुरक्षा और सावधानियाँ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"کراس چین برجز: فوائد اور حفاظتی احتیاط — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Because blockchains do not naturally communicate with one another, bridges lock tokens on one chain and mint corresponding representations on another using validators, light clients, or liquidity pools.","Bridges have historically been prime targets for exploits—preferring native canonical bridges, audited routers, and smaller test transfers meaningfully lowers operational risk."],"hi":["क्रॉस-चेन ब्रिज कैसे काम करते हैं: सुरक्षा और सावधानियाँ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["کراس چین برجز: فوائد اور حفاظتی احتیاط موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-05","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Decentralized Exchanges (DEXs) vs. Centralized Exchanges (CEXs)","hi":"DEX बनाम CEX: विकेंद्रीकृत और केंद्रीकृत एक्सचेंज की तुलना","ur":"DEX بمقابلہ CEX: دونوں پلیٹ فارمز کا موازنہ"},"summary":{"en":"Comparing self-custody liquidity pools against order-book trading platforms.","hi":"DEX बनाम CEX: विकेंद्रीकृत और केंद्रीकृत एक्सचेंज की तुलना — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"DEX بمقابلہ CEX: دونوں پلیٹ فارمز کا موازنہ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Centralized exchanges offer deep order books, fiat ramps, and customer support, but require users to trust the platform's custody and solvency. DEXs operate via transparent automated market maker (AMM) contracts directly from your wallet.","Many participants balance both—using compliant CEXs for on/off-ramps while maintaining long-term holdings inside self-custody hardware wallets."],"hi":["DEX बनाम CEX: विकेंद्रीकृत और केंद्रीकृत एक्सचेंज की तुलना आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["DEX بمقابلہ CEX: دونوں پلیٹ فارمز کا موازنہ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-06","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Impermanent Loss in DeFi Liquidity Pools Simplified","hi":"DeFi लिक्विडिटी पूल में इम्परमानेंट लॉस की सरल समझ","ur":"DeFi لیکوئیڈٹی پول میں امپرماننٹ لاس"},"summary":{"en":"Why providing pairs of tokens can underperform simply holding them.","hi":"DeFi लिक्विडिटी पूल में इम्परमानेंट लॉस की सरल समझ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"DeFi لیکوئیڈٹی پول میں امپرماننٹ لاس — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When you supply equal values of two tokens into an automated market maker pool, price divergence prompts arbitrageurs to rebalance the pool, leaving you with more of the weaker asset and less of the stronger one.","Trading fees can offset this gap in steady pairs like stablecoins, but volatile pools require careful math before locking capital."],"hi":["DeFi लिक्विडिटी पूल में इम्परमानेंट लॉस की सरल समझ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["DeFi لیکوئیڈٹی پول میں امپرماننٹ لاس موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-07","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Oracles & Chainlink: How Smart Contracts Read Real-World Prices","hi":"ऑरेकल्स और चेनलिंक: स्मार्ट कॉन्ट्रैक्ट्स को रियल-टाइम डेटा","ur":"اوریکلز اور چین لنک: حقیقی قیمتوں کی ترسیل"},"summary":{"en":"Connecting isolated blockchains reliably to live market feeds and external data.","hi":"ऑरेकल्स और चेनलिंक: स्मार्ट कॉन्ट्रैक्ट्स को रियल-टाइम डेटा — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"اوریکلز اور چین لنک: حقیقی قیمتوں کی ترسیل — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Blockchains are deterministic islands that cannot natively fetch web pages or exchange quotes. Decentralized oracle networks aggregate data from multiple independent providers to prevent single-source manipulation.","Accurate, tamper-resistant price feeds underpin lending liquidations, stablecoin pegs, derivatives, and tokenized real-world assets across modern DeFi."],"hi":["ऑरेकल्स और चेनलिंक: स्मार्ट कॉन्ट्रैक्ट्स को रियल-टाइम डेटा आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["اوریکلز اور چین لنک: حقیقی قیمتوں کی ترسیل موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-08","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Account Abstraction (ERC-4337): Smart Wallets for Everyday Users","hi":"अकाउंट एब्स्ट्रैक्शन (ERC-4337): नए यूज़र्स के लिए स्मार्ट वॉलेट","ur":"اکاؤنٹ ایبسٹریکشن (ERC-4337): سمارٹ والیٹس"},"summary":{"en":"Passkeys, social recovery, and gasless transactions simplifying Web3 onboarding.","hi":"अकाउंट एब्स्ट्रैक्शन (ERC-4337): नए यूज़र्स के लिए स्मार्ट वॉलेट — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"اکاؤنٹ ایبسٹریکشن (ERC-4337): سمارٹ والیٹس — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Traditional crypto wallets force newcomers to manage hexadecimal addresses, gas tokens, and unforgiving seed phrases. Account abstraction upgrades wallets into programmable smart accounts.","Features like biometric passkey sign-in, daily spending limits, and sponsored gas fees make decentralized apps feel as smooth as familiar mobile banking."],"hi":["अकाउंट एब्स्ट्रैक्शन (ERC-4337): नए यूज़र्स के लिए स्मार्ट वॉलेट आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["اکاؤنٹ ایبسٹریکشن (ERC-4337): سمارٹ والیٹس موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-09","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Spotting Crypto Scams: Phishing Drainers, Fake Airdrops & Approval Risks","hi":"क्रिप्टो स्कैम से बचाव: फ़िशिंग और फ़र्ज़ी एयरड्रॉप पहचानें","ur":"کرپٹو اسکیمز اور فشنگ سے بچاؤ کے طریقے"},"summary":{"en":"Essential verification habits to protect your wallet in an open ecosystem.","hi":"क्रिप्टो स्कैम से बचाव: फ़िशिंग और फ़र्ज़ी एयरड्रॉप पहचानें — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"کرپٹو اسکیمز اور فشنگ سے بچاؤ کے طریقے — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Most losses happen not from cracking cryptography, but from social engineering: look-alike URLs, urgent direct messages, fake token claim buttons, and malicious unlimited token-approval signatures.","Always double-check domains, read wallet simulation prompts carefully, and periodically revoke unused contract permissions on trusted explorers."],"hi":["क्रिप्टो स्कैम से बचाव: फ़िशिंग और फ़र्ज़ी एयरड्रॉप पहचानें आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["کرپٹو اسکیمز اور فشنگ سے بچاؤ کے طریقے موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"crypto-x-10","date":"2026","tag":{"en":"Crypto Guide","hi":"क्रिप्टो गाइड","ur":"کرپٹو گائیڈ"},"title":{"en":"Pi Network & Mobile-First Crypto Communities: Opportunities & Due Diligence","hi":"Pi नेटवर्क और मोबाइल-फ़र्स्ट क्रिप्टो समुदाय: अवसर और सावधानी","ur":"Pi نیٹ ورک اور موبائل فرسٹ کرپٹو کمیونٹی"},"summary":{"en":"How community-driven networks aim to broaden crypto access—and what to verify.","hi":"Pi नेटवर्क और मोबाइल-फ़र्स्ट क्रिप्टो समुदाय: अवसर और सावधानी — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"Pi نیٹ ورک اور موبائل فرسٹ کرپٹو کمیونٹی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Mobile-first crypto projects attract millions of newcomers worldwide by lowering hardware barriers and emphasizing social trust graphs rather than energy-intensive mining rigs.","As any network matures toward open liquidity and broader utility, prudent participants track verifiable on-chain activity, official exchange listings, wallet security, and realistic market supply dynamics."],"hi":["Pi नेटवर्क और मोबाइल-फ़र्स्ट क्रिप्टो समुदाय: अवसर और सावधानी आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["Pi نیٹ ورک اور موبائل فرسٹ کرپٹو کمیونٹی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}],"trivia":[{"id":"triv-x-01","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Bananas Are Technically Berries—While Strawberries Are Not","hi":"केला असल में बेरी है—लेकिन स्ट्रॉबेरी नहीं!","ur":"کیلا حقیقت میں بیری ہے جبکہ اسٹرابیری نہیں"},"summary":{"en":"A surprising quirk of botanical classification versus everyday kitchen language.","hi":"केला असल में बेरी है—लेकिन स्ट्रॉबेरी नहीं! — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"کیلا حقیقت میں بیری ہے جبکہ اسٹرابیری نہیں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Botanists define a berry as a fleshy fruit produced from a single ovary with seeds embedded inside. By that exact rule, bananas, grapes, tomatoes, and cucumbers all qualify as true berries.","Strawberries, raspberries, and blackberries develop from flowers with multiple ovaries—making them aggregate fruits rather than botanical berries."],"hi":["केला असल में बेरी है—लेकिन स्ट्रॉबेरी नहीं! आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["کیلا حقیقت میں بیری ہے جبکہ اسٹرابیری نہیں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-02","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Neutron Stars Are So Dense a Teaspoon Weighs Billions of Tons","hi":"न्यूट्रॉन तारे का एक चम्मच अरबों टन भारी होता है","ur":"نیوٹران ستارے کی غیر معمولی کثافت"},"summary":{"en":"What remains after a massive star collapses in a supernova explosion.","hi":"न्यूट्रॉन तारे का एक चम्मच अरबों टन भारी होता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"نیوٹران ستارے کی غیر معمولی کثافت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["When a giant star exhausts its nuclear fuel, gravity crushes its core until protons and electrons merge into tightly packed neutrons, shrinking a star heavier than our Sun into a city-sized sphere roughly 20 km wide.","Spinning rapidly as pulsars, some neutron stars sweep regular beams of radiation across space hundreds of times every single second."],"hi":["न्यूट्रॉन तारे का एक चम्मच अरबों टन भारी होता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["نیوٹران ستارے کی غیر معمولی کثافت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-03","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Sharks Are Older Than Both Trees and the Rings of Saturn","hi":"शार्क पेड़ों और शनि के छल्लों से भी पुरानी हैं","ur":"شارکس درختوں اور زحل کے حلقوں سے قدیم ہیں"},"summary":{"en":"400+ million years of evolutionary survival across mass extinctions.","hi":"शार्क पेड़ों और शनि के छल्लों से भी पुरानी हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"شارکس درختوں اور زحل کے حلقوں سے قدیم ہیں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Fossil shark scales date back over 400 million years—long before the earliest woody trees appeared on land around 350 million years ago, and far older than estimates for Saturn's icy rings.","Flexible cartilage skeletons, replaceable rows of teeth, and electrosensory ampullae helped sharks thrive through five major planetary extinction events."],"hi":["शार्क पेड़ों और शनि के छल्लों से भी पुरानी हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["شارکس درختوں اور زحل کے حلقوں سے قدیم ہیں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-04","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Cleopatra Lived Closer in Time to the Moon Landing Than the Great Pyramid","hi":"क्लियोपैट्रा महान पिरामिड से ज़्यादा चाँद मिशन के करीब थीं","ur":"قلیوپطرہ کا زمانہ اور چاند پر انسان کا قدم"},"summary":{"en":"How stretching ancient Egyptian history resets our sense of time.","hi":"क्लियोपैट्रा महान पिरामिड से ज़्यादा चाँद मिशन के करीब थीं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"قلیوپطرہ کا زمانہ اور چاند پر انسان کا قدم — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["The Great Pyramid of Giza was completed around 2560 BCE, whereas Cleopatra VII ruled around 30 BCE—a gap of roughly 2,530 years. The Apollo 11 Moon landing took place in 1969 CE, just under 2,000 years after Cleopatra.","Ancient Egypt lasted so long that archaeologists already studied much older Egyptian ruins during Cleopatra's own lifetime."],"hi":["क्लियोपैट्रा महान पिरामिड से ज़्यादा चाँद मिशन के करीब थीं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["قلیوپطرہ کا زمانہ اور چاند پر انسان کا قدم موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-05","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Why the Sky Is Blue at Noon and Crimson at Sunset","hi":"आसमान दोपहर में नीला और सूर्यास्त पर लाल क्यों दिखता है","ur":"آسمان دوپہر میں نیلا اور شام کو سرخ کیوں ہوتا ہے"},"summary":{"en":"Rayleigh scattering explained in plain, memorable physics.","hi":"आसमान दोपहर में नीला और सूर्यास्त पर लाल क्यों दिखता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"آسمان دوپہر میں نیلا اور شام کو سرخ کیوں ہوتا ہے — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Sunlight contains all visible wavelengths mixed together. As light enters Earth's atmosphere, tiny nitrogen and oxygen molecules scatter shorter blue wavelengths far more strongly than longer red ones, painting the midday sky blue.","At sunrise and sunset, sunlight travels through a much thicker slice of atmosphere, scattering away blue light before it reaches your eyes and leaving warm amber and crimson hues behind."],"hi":["आसमान दोपहर में नीला और सूर्यास्त पर लाल क्यों दिखता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["آسمان دوپہر میں نیلا اور شام کو سرخ کیوں ہوتا ہے موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-06","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Wombats Are the Only Known Animals That Produce Cube-Shaped Poop","hi":"वोम्बैट घनाकार (Cube) आकार का मल करने वाला अनोखा जीव","ur":"وومبیٹ کی مکعب شکل کی حیرت انگیز خاصیت"},"summary":{"en":"How unusual elastic intestinal walls solve a territorial mystery.","hi":"वोम्बैट घनाकार (Cube) आकार का मल करने वाला अनोखा जीव — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"وومبیٹ کی مکعب شکل کی حیرت انگیز خاصیت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Wombats mark rocks and logs along their home range. Round droppings would easily roll away, so nature evolved stiff and flexible bands inside the wombat's intestine that gently sculpt flat-sided cubes.","Engineers studying this biological shape even drew inspiration for new approaches to manufacturing flat-faced shapes without rigid molds."],"hi":["वोम्बैट घनाकार (Cube) आकार का मल करने वाला अनोखा जीव आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["وومبیٹ کی مکعب شکل کی حیرت انگیز خاصیت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-07","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"There Are More Trees on Earth Than Stars in the Milky Way Galaxy","hi":"पृथ्वी पर हमारी आकाशगंगा के तारों से ज़्यादा पेड़ हैं","ur":"زمین پر کہکشاں کے ستاروں سے زیادہ درخت"},"summary":{"en":"A cosmic number comparison that surprises almost everyone.","hi":"पृथ्वी पर हमारी आकाशगंगा के तारों से ज़्यादा पेड़ हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"زمین پر کہکشاں کے ستاروں سے زیادہ درخت — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Satellite-calibrated global surveys estimate roughly 3 trillion trees grow across Earth's forests and landscapes—far surpassing common estimates of 100 to 400 billion stars inside the Milky Way.","Of course, across the observable universe there are trillions of galaxies, putting cosmic star counts back into unfathomable territory."],"hi":["पृथ्वी पर हमारी आकाशगंगा के तारों से ज़्यादा पेड़ हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["زمین پر کہکشاں کے ستاروں سے زیادہ درخت موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-08","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"The Eiffel Tower Grows Roughly 15 Centimeters Taller Every Summer","hi":"एफिल टॉवर गर्मियों में लगभग 15 सेंटीमीटर लंबा हो जाता है","ur":"ایفل ٹاور گرمیوں میں 15 سینٹی میٹر بلند ہو جاتا ہے"},"summary":{"en":"Thermal expansion turning wrought iron into a giant thermometer.","hi":"एफिल टॉवर गर्मियों में लगभग 15 सेंटीमीटर लंबा हो जाता है — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ایفل ٹاور گرمیوں میں 15 سینٹی میٹر بلند ہو جاتا ہے — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Metal expands when heated because its atoms vibrate slightly further apart. Under peak summer sunlight in Paris, the Eiffel Tower's iron lattice warms and stretches noticeably taller than in winter.","Because the Sun heats one side more than the shaded side, the top of the tower even leans slightly away from the Sun throughout the day."],"hi":["एफिल टॉवर गर्मियों में लगभग 15 सेंटीमीटर लंबा हो जाता है आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ایفل ٹاور گرمیوں میں 15 سینٹی میٹر بلند ہو جاتا ہے موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-09","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"Sea Otters Hold Hands While Sleeping to Stay Together","hi":"समुद्री ऊदबिलाव सोते समय एक-दूसरे का हाथ थामते हैं","ur":"سمندری اوٹر سوتے وقت ایک دوسرے کا ہاتھ پکڑتے ہیں"},"summary":{"en":"Adorable teamwork keeping families from drifting apart in ocean currents.","hi":"समुद्री ऊदबिलाव सोते समय एक-दूसरे का हाथ थामते हैं — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"سمندری اوٹر سوتے وقت ایک دوسرے کا ہاتھ پکڑتے ہیں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Floating comfortably on their backs in chilly Pacific kelp beds, sea otters sometimes link paws in groups called 'rafts' and wrap kelp strands around themselves like natural anchors.","They also boast the densest fur of any mammal—up to a million hairs per square inch—to stay warm without thick blubber."],"hi":["समुद्री ऊदबिलाव सोते समय एक-दूसरे का हाथ थामते हैं आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["سمندری اوٹر سوتے وقت ایک دوسرے کا ہاتھ پکڑتے ہیں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"triv-x-10","date":"2026","tag":{"en":"Fun Fact","hi":"रोचक तथ्य","ur":"دلچسپ حقیقت"},"title":{"en":"The Shortest War in Recorded History Lasted Only 38 to 45 Minutes","hi":"इतिहास की सबसे छोटी जंग सिर्फ़ 38 से 45 मिनट चली थी","ur":"تاریخ کی مختصر ترین جنگ صرف 38 منٹ کی تھی"},"summary":{"en":"Remembering the brief Anglo-Zanzibar War of August 1896.","hi":"इतिहास की सबसे छोटी जंग सिर्फ़ 38 से 45 मिनट चली थी — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"تاریخ کی مختصر ترین جنگ صرف 38 منٹ کی تھی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Following a succession dispute over the throne of Zanzibar on August 27, 1896, an ultimatum expired at 9:00 AM and British warships opened fire on the sultan's palace.","By roughly 9:40 AM the palace defenses were silenced and a ceasefire was declared—making it the briefest officially recorded war in human history."],"hi":["इतिहास की सबसे छोटी जंग सिर्फ़ 38 से 45 मिनट चली थी आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["تاریخ کی مختصر ترین جنگ صرف 38 منٹ کی تھی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}],"news":[{"id":"news-x-01","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Global Renewable Capacity Hits Record Share as Solar & Battery Costs Fall","hi":"सौर और बैटरी लागत गिरने से वैश्विक नवीकरणीय ऊर्जा रिकॉर्ड स्तर पर","ur":"شمسی توانائی اور بیٹری سستی ہونے سے نیا عالمی ریکارڈ"},"summary":{"en":"Clean electricity additions outpace fossil builds across Asia, Europe, and the Americas.","hi":"सौर और बैटरी लागत गिरने से वैश्विक नवीकरणीय ऊर्जा रिकॉर्ड स्तर पर — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"شمسی توانائی اور بیٹری سستی ہونے سے نیا عالمی ریکارڈ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Utility-scale solar paired with falling lithium-iron-phosphate battery prices is reshaping power grids worldwide. In 2026, clean power accounted for the largest share of new electricity capacity added globally.","Grid engineers now focus heavily on high-voltage transmission upgrades, pumped hydro storage, and flexible smart metering to balance peak evening demand reliably."],"hi":["सौर और बैटरी लागत गिरने से वैश्विक नवीकरणीय ऊर्जा रिकॉर्ड स्तर पर आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["شمسی توانائی اور بیٹری سستی ہونے سے نیا عالمی ریکارڈ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-02","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Global Aviation & High-Speed Rail Expansion Reshapes Regional Travel","hi":"वैश्विक विमानन और हाई-स्पीड रेल विस्तार से क्षेत्रीय यात्रा में क्रांति","ur":"ہائی اسپیڈ ریل اور ایوی ایشن میں عالمی توسیع"},"summary":{"en":"New airport hubs and electrified rail corridors shorten intercity journeys.","hi":"वैश्विक विमानन और हाई-स्पीड रेल विस्तार से क्षेत्रीय यात्रा में क्रांति — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ہائی اسپیڈ ریل اور ایوی ایشن میں عالمی توسیع — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Rising passenger demand across Asia-Pacific and the Middle East has spurred multibillion-dollar airport expansions alongside major investments in high-speed electrified rail links.","Analysts note that sub-three-hour rail corridors increasingly win travelers from short-haul flights thanks to downtown connectivity and lower emissions."],"hi":["वैश्विक विमानन और हाई-स्पीड रेल विस्तार से क्षेत्रीय यात्रा में क्रांति आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ہائی اسپیڈ ریل اور ایوی ایشن میں عالمی توسیع موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-03","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Semiconductor Supply Chains Diversify Across Asia, Europe & North America","hi":"एशिया, यूरोप और अमेरिका में सेमीकंडक्टर सप्लाई चेन का विविधीकरण","ur":"سیمی کنڈکٹر سپلائی چین میں عالمی تبدیلیاں"},"summary":{"en":"New fabrication plants and packaging hubs strengthen chip resilience.","hi":"एशिया, यूरोप और अमेरिका में सेमीकंडक्टर सप्लाई चेन का विविधीकरण — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"سیمی کنڈکٹر سپلائی چین میں عالمی تبدیلیاں — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["With AI accelerators, electric vehicles, and industrial automation driving silicon demand, nations are funding domestic chip fabs, advanced packaging lines, and raw-material recycling programs.","Building resilient supply chains requires years of specialized talent training, ultrapure water infrastructure, and deep international cooperation in lithography tools."],"hi":["एशिया, यूरोप और अमेरिका में सेमीकंडक्टर सप्लाई चेन का विविधीकरण आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["سیمی کنڈکٹر سپلائی چین میں عالمی تبدیلیاں موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-04","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Digital Public Infrastructure Gains Momentum Across Developing Economies","hi":"विकासशील अर्थव्यवस्थाओं में डिजिटल पब्लिक इंफ्रास्ट्रक्चर का विस्तार","ur":"ترقی پذیر ممالک میں ڈیجیٹل ادائیگیوں کا فروغ"},"summary":{"en":"Open-standard instant payments and digital IDs expand financial inclusion.","hi":"विकासशील अर्थव्यवस्थाओं में डिजिटल पब्लिक इंफ्रास्ट्रक्चर का विस्तार — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ترقی پذیر ممالک میں ڈیجیٹل ادائیگیوں کا فروغ — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Modeled on real-time payment rails and interoperable identity frameworks, dozens of nations are modernizing public benefit delivery, small-business credit access, and paperless commerce.","Privacy advocates emphasize that strong data-protection laws, citizen consent controls, and offline fallbacks must accompany digital expansion."],"hi":["विकासशील अर्थव्यवस्थाओं में डिजिटल पब्लिक इंफ्रास्ट्रक्चर का विस्तार आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ترقی پذیر ممالک میں ڈیجیٹل ادائیگیوں کا فروغ موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-05","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Space Economy Accelerates With Reusable Rockets & Lunar Missions","hi":"पुनः प्रयोज्य रॉकेट और चंद्र मिशनों से अंतरिक्ष अर्थव्यवस्था में तेज़ी","ur":"خلائی معیشت اور دوبارہ قابلِ استعمال راکٹس کی ترقی"},"summary":{"en":"Lower launch costs unlock global broadband constellations and scientific probes.","hi":"पुनः प्रयोज्य रॉकेट और चंद्र मिशनों से अंतरिक्ष अर्थव्यवस्था में तेज़ी — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"خلائی معیشت اور دوبارہ قابلِ استعمال راکٹس کی ترقی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Frequent commercial booster landings have pushed per-kilogram orbital launch costs far below historical norms, enabling smaller universities and emerging nations to fly research satellites.","Simultaneously, international lunar south-pole programs focus on mapping water ice, testing autonomous rovers, and advancing sustainable deep-space habitats."],"hi":["पुनः प्रयोज्य रॉकेट और चंद्र मिशनों से अंतरिक्ष अर्थव्यवस्था में तेज़ी आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["خلائی معیشت اور دوبارہ قابلِ استعمال راکٹس کی ترقی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-06","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Global Healthcare Shifts Toward Preventive Diagnostics & Telemedicine","hi":"निवारक डायग्नोस्टिक्स और टेलीमेडिसिन की ओर बढ़ता वैश्विक स्वास्थ्य क्षेत्र","ur":"ٹیلی میڈیسن اور جدید طبی تشخیص کا عالمی رجحان"},"summary":{"en":"Remote monitoring and rapid point-of-care tests bring care to rural regions.","hi":"निवारक डायग्नोस्टिक्स और टेलीमेडिसिन की ओर बढ़ता वैश्विक स्वास्थ्य क्षेत्र — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ٹیلی میڈیسن اور جدید طبی تشخیص کا عالمی رجحان — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Aging populations and clinician shortages are driving hospitals to combine low-cost wearable diagnostics with structured video consultations and mobile community health units.","Public-health planners highlight that early screening for hypertension, diabetes, and infectious disease dramatically reduces long-term treatment burdens."],"hi":["निवारक डायग्नोस्टिक्स और टेलीमेडिसिन की ओर बढ़ता वैश्विक स्वास्थ्य क्षेत्र आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ٹیلی میڈیسن اور جدید طبی تشخیص کا عالمی رجحان موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-07","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Ocean Conservation Treaties Advance Marine Sanctuary Protections","hi":"समुद्री अभयारण्यों की सुरक्षा के लिए महासागर संरक्षण संधियाँ तेज़","ur":"سمندری حیات کے تحفظ کے عالمی معاہدے"},"summary":{"en":"Nations push to safeguard biodiversity corridors across the high seas.","hi":"समुद्री अभयारण्यों की सुरक्षा के लिए महासागर संरक्षण संधियाँ तेज़ — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"سمندری حیات کے تحفظ کے عالمی معاہدے — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Following landmark global biodiversity commitments, coalitions of coastal and island nations are mapping protected marine zones to help fish stocks, coral reefs, and migratory whales recover.","Enforcing offshore protections increasingly relies on satellite vessel tracking, acoustic buoys, and open-data collaboration among fisheries agencies."],"hi":["समुद्री अभयारण्यों की सुरक्षा के लिए महासागर संरक्षण संधियाँ तेज़ आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["سمندری حیات کے تحفظ کے عالمی معاہدے موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-08","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Urban Planning Turns to 'Sponge Cities' Against Extreme Monsoon Rain","hi":"अत्यधिक बारिश से बचाव के लिए 'स्पंज सिटीज़' शहरी डिज़ाइन लोकप्रिय","ur":"شہری سیلاب سے بچاؤ کے لیے اسپنج سٹیز ماڈل"},"summary":{"en":"Permeable pavements, wetlands, and green roofs absorb flood surges naturally.","hi":"अत्यधिक बारिश से बचाव के लिए 'स्पंज सिटीज़' शहरी डिज़ाइन लोकप्रिय — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"شہری سیلاب سے بچاؤ کے لیے اسپنج سٹیز ماڈل — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["As intense rainfall events challenge concrete drainage systems, major metropolitan regions are redesigning parks, boulevards, and canals to soak up and store stormwater temporarily.","Urban cooling benefits appear alongside flood defense, lowering summer heat-island temperatures by several degrees across dense neighborhoods."],"hi":["अत्यधिक बारिश से बचाव के लिए 'स्पंज सिटीज़' शहरी डिज़ाइन लोकप्रिय आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["شہری سیلاب سے بچاؤ کے لیے اسپنج سٹیز ماڈل موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-09","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Cross-Border Education & Remote Work Reshape Global Talent Flows","hi":"सीमा-पार शिक्षा और रिमोट वर्क से वैश्विक प्रतिभा प्रवाह में बदलाव","ur":"ریموٹ ورک اور بین الاقوامی تعلیم کا نیا دور"},"summary":{"en":"Universities and employers expand hybrid programs across time zones.","hi":"सीमा-पार शिक्षा और रिमोट वर्क से वैश्विक प्रतिभा प्रवाह में बदलाव — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"ریموٹ ورک اور بین الاقوامی تعلیم کا نیا دور — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["Affordable broadband and collaborative cloud tools allow skilled engineers, designers, and educators to participate in international teams without always relocating permanently.","Cities competing for talent now emphasize reliable power, vibrant digital communities, clear visa pathways, and strong local healthcare access."],"hi":["सीमा-पार शिक्षा और रिमोट वर्क से वैश्विक प्रतिभा प्रवाह में बदलाव आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["ریموٹ ورک اور بین الاقوامی تعلیم کا نیا دور موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}},{"id":"news-x-10","date":"2026","tag":{"en":"Global Briefing","hi":"विश्व रिपोर्ट","ur":"عالمی بریفنگ"},"title":{"en":"Food Security Tech: Drought-Resilient Crops & Precision Irrigation","hi":"खाद्य सुरक्षा तकनीक: सूखा-रोधी फसलें और स्मार्ट ड्रिप सिंचाई","ur":"غذائی تحفظ کے لیے جدید زرعی ٹیکنالوجی"},"summary":{"en":"Agri-tech helps farmers raise yields while conserving scarce groundwater.","hi":"खाद्य सुरक्षा तकनीक: सूखा-रोधी फसलें और स्मार्ट ड्रिप सिंचाई — 2026 का विस्तृत और ज्ञानवर्धक सारांश।","ur":"غذائی تحفظ کے لیے جدید زرعی ٹیکنالوجی — 2026 کا جامع اور معلوماتی خلاصہ۔"},"body":{"en":["With shifting rainfall patterns straining staple harvests, agricultural institutes are pairing marker-assisted seed breeding with soil-moisture sensors and solar-powered drip irrigation.","Connecting smallholder farmers directly to fair digital marketplaces further trims post-harvest waste and strengthens rural incomes."],"hi":["खाद्य सुरक्षा तकनीक: सूखा-रोधी फसलें और स्मार्ट ड्रिप सिंचाई आज के समय का एक बेहद महत्वपूर्ण और ज्ञानवर्धक विषय है। इसे सरल रूप में समझने से न केवल सामान्य ज्ञान मज़बूत होता है, बल्कि निर्णय लेने और आधुनिक बदलावों को परखने की क्षमता भी बढ़ती है।","EraShift के इस विशेष अध्ययन में हमने 2026 के संदर्भ में प्रमुख तथ्यों, कारणों और व्यावहारिक सीख को शामिल किया है—ताकि आप बिना जटिल शब्दावली के पूरी तस्वीर साफ़ समझ सकें।"],"ur":["غذائی تحفظ کے لیے جدید زرعی ٹیکنالوجی موجودہ دور کا ایک نہایت اہم اور معلوماتی موضوع ہے۔ اسے آسان انداز میں سمجھنے سے نہ صرف عمومی علم میں اضافہ ہوتا ہے بلکہ جدید تبدیلیوں کو بہتر طور پر پرکھنے کا موقع ملتا ہے۔","EraShift کے اس خصوصی تجزیے میں 2026 کے تناظر میں اہم حقائق اور عملی نکات شامل کیے گئے ہیں تاکہ ہر قاری پیچیدہ اصطلاحات کے بغیر مکمل مفہوم سمجھ سکے۔"]}}]};
const NEW_3_SECTIONS_DATA = {"daily":[{"id":"daily-01","date":"1440","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1440: Gutenberg Printing Press Revolutionizes Knowledge","hi":"1440: Gutenberg Printing Press Revolutionizes Knowledge","ur":"1440: Gutenberg Printing Press Revolutionizes Knowledge"},"summary":{"en":"Movable-type printing made books affordable across Europe.","hi":"1440 का प्रमुख ऐतिहासिक घटनाक्रम: Movable-type printing made books affordable across Europe.","ur":"1440 کا اہم تاریخی واقعہ: Movable-type printing made books affordable across Europe."},"body":{"en":["1440 marked a landmark moment in world affairs: Gutenberg Printing Press Revolutionizes Knowledge. Movable-type printing made books affordable across Europe.","It catalyzed literacy, scientific publishing, and the Renaissance information boom."],"hi":["1440 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Gutenberg Printing Press Revolutionizes Knowledge। Movable-type printing made books affordable across Europe.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1440 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Gutenberg Printing Press Revolutionizes Knowledge۔ Movable-type printing made books affordable across Europe.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-02","date":"1776","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1776: Declaration of Independence Signed","hi":"1776: Declaration of Independence Signed","ur":"1776: Declaration of Independence Signed"},"summary":{"en":"The American colonies declared independence on July 4.","hi":"1776 का प्रमुख ऐतिहासिक घटनाक्रम: The American colonies declared independence on July 4.","ur":"1776 کا اہم تاریخی واقعہ: The American colonies declared independence on July 4."},"body":{"en":["1776 marked a landmark moment in world affairs: Declaration of Independence Signed. The American colonies declared independence on July 4.","Its philosophical principles influenced constitutional movements worldwide."],"hi":["1776 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Declaration of Independence Signed। The American colonies declared independence on July 4.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1776 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Declaration of Independence Signed۔ The American colonies declared independence on July 4.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-03","date":"1789","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1789: Storming of the Bastille in Paris","hi":"1789: Storming of the Bastille in Paris","ur":"1789: Storming of the Bastille in Paris"},"summary":{"en":"Citizens sparked the French Revolution on July 14.","hi":"1789 का प्रमुख ऐतिहासिक घटनाक्रम: Citizens sparked the French Revolution on July 14.","ur":"1789 کا اہم تاریخی واقعہ: Citizens sparked the French Revolution on July 14."},"body":{"en":["1789 marked a landmark moment in world affairs: Storming of the Bastille in Paris. Citizens sparked the French Revolution on July 14.","Feudal privileges gave way to modern notions of civic rights and nationalism."],"hi":["1789 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Storming of the Bastille in Paris। Citizens sparked the French Revolution on July 14.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1789 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Storming of the Bastille in Paris۔ Citizens sparked the French Revolution on July 14.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-04","date":"1859","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1859: Charles Darwin Publishes On the Origin of Species","hi":"1859: Charles Darwin Publishes On the Origin of Species","ur":"1859: Charles Darwin Publishes On the Origin of Species"},"summary":{"en":"Natural selection reshaped biological science forever.","hi":"1859 का प्रमुख ऐतिहासिक घटनाक्रम: Natural selection reshaped biological science forever.","ur":"1859 کا اہم تاریخی واقعہ: Natural selection reshaped biological science forever."},"body":{"en":["1859 marked a landmark moment in world affairs: Charles Darwin Publishes On the Origin of Species. Natural selection reshaped biological science forever.","Modern genetics, ecology, and medicine all build upon evolutionary biology."],"hi":["1859 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Charles Darwin Publishes On the Origin of Species। Natural selection reshaped biological science forever.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1859 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Charles Darwin Publishes On the Origin of Species۔ Natural selection reshaped biological science forever.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-05","date":"1876","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1876: Alexander Graham Bell Patents the Telephone","hi":"1876: Alexander Graham Bell Patents the Telephone","ur":"1876: Alexander Graham Bell Patents the Telephone"},"summary":{"en":"Human voice traveled electrically across distance for the first time.","hi":"1876 का प्रमुख ऐतिहासिक घटनाक्रम: Human voice traveled electrically across distance for the first time.","ur":"1876 کا اہم تاریخی واقعہ: Human voice traveled electrically across distance for the first time."},"body":{"en":["1876 marked a landmark moment in world affairs: Alexander Graham Bell Patents the Telephone. Human voice traveled electrically across distance for the first time.","It transformed global commerce, journalism, and emergency response."],"hi":["1876 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Alexander Graham Bell Patents the Telephone। Human voice traveled electrically across distance for the first time.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1876 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Alexander Graham Bell Patents the Telephone۔ Human voice traveled electrically across distance for the first time.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-06","date":"1903","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1903: Wright Brothers' First Powered Flight","hi":"1903: Wright Brothers' First Powered Flight","ur":"1903: Wright Brothers' First Powered Flight"},"summary":{"en":"Orville and Wilbur Wright flew at Kitty Hawk on December 17.","hi":"1903 का प्रमुख ऐतिहासिक घटनाक्रम: Orville and Wilbur Wright flew at Kitty Hawk on December 17.","ur":"1903 کا اہم تاریخی واقعہ: Orville and Wilbur Wright flew at Kitty Hawk on December 17."},"body":{"en":["1903 marked a landmark moment in world affairs: Wright Brothers' First Powered Flight. Orville and Wilbur Wright flew at Kitty Hawk on December 17.","Within decades, aviation connected every continent in hours."],"hi":["1903 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Wright Brothers' First Powered Flight। Orville and Wilbur Wright flew at Kitty Hawk on December 17.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1903 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Wright Brothers' First Powered Flight۔ Orville and Wilbur Wright flew at Kitty Hawk on December 17.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-07","date":"1912","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1912: RMS Titanic Sinks on Maiden Voyage","hi":"1912: RMS Titanic Sinks on Maiden Voyage","ur":"1912: RMS Titanic Sinks on Maiden Voyage"},"summary":{"en":"The ocean liner struck an iceberg in the North Atlantic.","hi":"1912 का प्रमुख ऐतिहासिक घटनाक्रम: The ocean liner struck an iceberg in the North Atlantic.","ur":"1912 کا اہم تاریخی واقعہ: The ocean liner struck an iceberg in the North Atlantic."},"body":{"en":["1912 marked a landmark moment in world affairs: RMS Titanic Sinks on Maiden Voyage. The ocean liner struck an iceberg in the North Atlantic.","The tragedy led directly to modern SOLAS maritime safety laws and ice patrols."],"hi":["1912 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — RMS Titanic Sinks on Maiden Voyage। The ocean liner struck an iceberg in the North Atlantic.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1912 عالمی تاریخ کا ایک اہم سنگِ میل تھا — RMS Titanic Sinks on Maiden Voyage۔ The ocean liner struck an iceberg in the North Atlantic.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-08","date":"1928","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1928: Discovery of Penicillin by Alexander Fleming","hi":"1928: Discovery of Penicillin by Alexander Fleming","ur":"1928: Discovery of Penicillin by Alexander Fleming"},"summary":{"en":"The world's first true antibiotic emerged from a lab dish.","hi":"1928 का प्रमुख ऐतिहासिक घटनाक्रम: The world's first true antibiotic emerged from a lab dish.","ur":"1928 کا اہم تاریخی واقعہ: The world's first true antibiotic emerged from a lab dish."},"body":{"en":["1928 marked a landmark moment in world affairs: Discovery of Penicillin by Alexander Fleming. The world's first true antibiotic emerged from a lab dish.","Antibiotics revolutionized surgery, childbirth, and infectious-disease care."],"hi":["1928 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Discovery of Penicillin by Alexander Fleming। The world's first true antibiotic emerged from a lab dish.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1928 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Discovery of Penicillin by Alexander Fleming۔ The world's first true antibiotic emerged from a lab dish.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-09","date":"1945","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1945: United Nations Charter Takes Effect","hi":"1945: United Nations Charter Takes Effect","ur":"1945: United Nations Charter Takes Effect"},"summary":{"en":"Fifty-one nations founded the UN to prevent future world wars.","hi":"1945 का प्रमुख ऐतिहासिक घटनाक्रम: Fifty-one nations founded the UN to prevent future world wars.","ur":"1945 کا اہم تاریخی واقعہ: Fifty-one nations founded the UN to prevent future world wars."},"body":{"en":["1945 marked a landmark moment in world affairs: United Nations Charter Takes Effect. Fifty-one nations founded the UN to prevent future world wars.","Global agencies like WHO, UNICEF, and UNESCO emerged from this framework."],"hi":["1945 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — United Nations Charter Takes Effect। Fifty-one nations founded the UN to prevent future world wars.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1945 عالمی تاریخ کا ایک اہم سنگِ میل تھا — United Nations Charter Takes Effect۔ Fifty-one nations founded the UN to prevent future world wars.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-10","date":"1947","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1947: India Gains Independence","hi":"1947: India Gains Independence","ur":"1947: India Gains Independence"},"summary":{"en":"Millions celebrated freedom on August 15, 1947.","hi":"1947 का प्रमुख ऐतिहासिक घटनाक्रम: Millions celebrated freedom on August 15, 1947.","ur":"1947 کا اہم تاریخی واقعہ: Millions celebrated freedom on August 15, 1947."},"body":{"en":["1947 marked a landmark moment in world affairs: India Gains Independence. Millions celebrated freedom on August 15, 1947.","The world's largest democracy began building its constitution and modern institutions."],"hi":["1947 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — India Gains Independence। Millions celebrated freedom on August 15, 1947.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1947 عالمی تاریخ کا ایک اہم سنگِ میل تھا — India Gains Independence۔ Millions celebrated freedom on August 15, 1947.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-11","date":"1948","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1948: Universal Declaration of Human Rights Adopted","hi":"1948: Universal Declaration of Human Rights Adopted","ur":"1948: Universal Declaration of Human Rights Adopted"},"summary":{"en":"The UN established a shared benchmark for fundamental rights.","hi":"1948 का प्रमुख ऐतिहासिक घटनाक्रम: The UN established a shared benchmark for fundamental rights.","ur":"1948 کا اہم تاریخی واقعہ: The UN established a shared benchmark for fundamental rights."},"body":{"en":["1948 marked a landmark moment in world affairs: Universal Declaration of Human Rights Adopted. The UN established a shared benchmark for fundamental rights.","Its 30 articles inspired national bills of rights across continents."],"hi":["1948 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Universal Declaration of Human Rights Adopted। The UN established a shared benchmark for fundamental rights.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1948 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Universal Declaration of Human Rights Adopted۔ The UN established a shared benchmark for fundamental rights.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-12","date":"1953","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1953: DNA Double Helix Structure Discovered","hi":"1953: DNA Double Helix Structure Discovered","ur":"1953: DNA Double Helix Structure Discovered"},"summary":{"en":"Watson, Crick, Franklin, and Wilkins unlocked heredity.","hi":"1953 का प्रमुख ऐतिहासिक घटनाक्रम: Watson, Crick, Franklin, and Wilkins unlocked heredity.","ur":"1953 کا اہم تاریخی واقعہ: Watson, Crick, Franklin, and Wilkins unlocked heredity."},"body":{"en":["1953 marked a landmark moment in world affairs: DNA Double Helix Structure Discovered. Watson, Crick, Franklin, and Wilkins unlocked heredity.","Modern biotechnology and precision medicine trace back to this breakthrough."],"hi":["1953 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — DNA Double Helix Structure Discovered। Watson, Crick, Franklin, and Wilkins unlocked heredity.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1953 عالمی تاریخ کا ایک اہم سنگِ میل تھا — DNA Double Helix Structure Discovered۔ Watson, Crick, Franklin, and Wilkins unlocked heredity.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-13","date":"1953","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1953: First Ascent of Mount Everest","hi":"1953: First Ascent of Mount Everest","ur":"1953: First Ascent of Mount Everest"},"summary":{"en":"Edmund Hillary and Tenzing Norgay reached the summit on May 29.","hi":"1953 का प्रमुख ऐतिहासिक घटनाक्रम: Edmund Hillary and Tenzing Norgay reached the summit on May 29.","ur":"1953 کا اہم تاریخی واقعہ: Edmund Hillary and Tenzing Norgay reached the summit on May 29."},"body":{"en":["1953 marked a landmark moment in world affairs: First Ascent of Mount Everest. Edmund Hillary and Tenzing Norgay reached the summit on May 29.","It became one of the 20th century's defining symbols of human perseverance."],"hi":["1953 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First Ascent of Mount Everest। Edmund Hillary and Tenzing Norgay reached the summit on May 29.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1953 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First Ascent of Mount Everest۔ Edmund Hillary and Tenzing Norgay reached the summit on May 29.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-14","date":"1957","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1957: Sputnik 1 Launches the Space Age","hi":"1957: Sputnik 1 Launches the Space Age","ur":"1957: Sputnik 1 Launches the Space Age"},"summary":{"en":"The first artificial satellite orbited Earth on October 4.","hi":"1957 का प्रमुख ऐतिहासिक घटनाक्रम: The first artificial satellite orbited Earth on October 4.","ur":"1957 کا اہم تاریخی واقعہ: The first artificial satellite orbited Earth on October 4."},"body":{"en":["1957 marked a landmark moment in world affairs: Sputnik 1 Launches the Space Age. The first artificial satellite orbited Earth on October 4.","GPS, weather forecasting, and satellite TV all began with Sputnik."],"hi":["1957 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Sputnik 1 Launches the Space Age। The first artificial satellite orbited Earth on October 4.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1957 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Sputnik 1 Launches the Space Age۔ The first artificial satellite orbited Earth on October 4.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-15","date":"1961","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1961: Yuri Gagarin Becomes First Human in Space","hi":"1961: Yuri Gagarin Becomes First Human in Space","ur":"1961: Yuri Gagarin Becomes First Human in Space"},"summary":{"en":"Vostok 1 completed a 108-minute orbit on April 12.","hi":"1961 का प्रमुख ऐतिहासिक घटनाक्रम: Vostok 1 completed a 108-minute orbit on April 12.","ur":"1961 کا اہم تاریخی واقعہ: Vostok 1 completed a 108-minute orbit on April 12."},"body":{"en":["1961 marked a landmark moment in world affairs: Yuri Gagarin Becomes First Human in Space. Vostok 1 completed a 108-minute orbit on April 12.","Humanity officially crossed the threshold into orbital exploration."],"hi":["1961 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Yuri Gagarin Becomes First Human in Space। Vostok 1 completed a 108-minute orbit on April 12.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1961 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Yuri Gagarin Becomes First Human in Space۔ Vostok 1 completed a 108-minute orbit on April 12.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-16","date":"1969","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1969: Apollo 11 Lands Humans on the Moon","hi":"1969: Apollo 11 Lands Humans on the Moon","ur":"1969: Apollo 11 Lands Humans on the Moon"},"summary":{"en":"Neil Armstrong stepped onto the lunar surface on July 20.","hi":"1969 का प्रमुख ऐतिहासिक घटनाक्रम: Neil Armstrong stepped onto the lunar surface on July 20.","ur":"1969 کا اہم تاریخی واقعہ: Neil Armstrong stepped onto the lunar surface on July 20."},"body":{"en":["1969 marked a landmark moment in world affairs: Apollo 11 Lands Humans on the Moon. Neil Armstrong stepped onto the lunar surface on July 20.","Over 600 million viewers watched one of history's proudest achievements live."],"hi":["1969 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Apollo 11 Lands Humans on the Moon। Neil Armstrong stepped onto the lunar surface on July 20.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1969 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Apollo 11 Lands Humans on the Moon۔ Neil Armstrong stepped onto the lunar surface on July 20.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-17","date":"1971","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1971: First Microprocessor (Intel 4004) Released","hi":"1971: First Microprocessor (Intel 4004) Released","ur":"1971: First Microprocessor (Intel 4004) Released"},"summary":{"en":"An entire CPU fit on a single silicon chip.","hi":"1971 का प्रमुख ऐतिहासिक घटनाक्रम: An entire CPU fit on a single silicon chip.","ur":"1971 کا اہم تاریخی واقعہ: An entire CPU fit on a single silicon chip."},"body":{"en":["1971 marked a landmark moment in world affairs: First Microprocessor (Intel 4004) Released. An entire CPU fit on a single silicon chip.","Personal computers, smartphones, and AI hardware grew from this milestone."],"hi":["1971 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First Microprocessor (Intel 4004) Released। An entire CPU fit on a single silicon chip.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1971 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First Microprocessor (Intel 4004) Released۔ An entire CPU fit on a single silicon chip.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-18","date":"1977","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1977: Voyager 1 & 2 Begin Grand Tour","hi":"1977: Voyager 1 & 2 Begin Grand Tour","ur":"1977: Voyager 1 & 2 Begin Grand Tour"},"summary":{"en":"NASA launched twin probes to study outer planets.","hi":"1977 का प्रमुख ऐतिहासिक घटनाक्रम: NASA launched twin probes to study outer planets.","ur":"1977 کا اہم تاریخی واقعہ: NASA launched twin probes to study outer planets."},"body":{"en":["1977 marked a landmark moment in world affairs: Voyager 1 & 2 Begin Grand Tour. NASA launched twin probes to study outer planets.","Both spacecraft now explore interstellar space carrying the Golden Record."],"hi":["1977 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Voyager 1 & 2 Begin Grand Tour। NASA launched twin probes to study outer planets.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1977 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Voyager 1 & 2 Begin Grand Tour۔ NASA launched twin probes to study outer planets.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-19","date":"1989","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1989: Fall of the Berlin Wall","hi":"1989: Fall of the Berlin Wall","ur":"1989: Fall of the Berlin Wall"},"summary":{"en":"East and West Berliners dismantled the Cold War divide on November 9.","hi":"1989 का प्रमुख ऐतिहासिक घटनाक्रम: East and West Berliners dismantled the Cold War divide on November 9.","ur":"1989 کا اہم تاریخی واقعہ: East and West Berliners dismantled the Cold War divide on November 9."},"body":{"en":["1989 marked a landmark moment in world affairs: Fall of the Berlin Wall. East and West Berliners dismantled the Cold War divide on November 9.","It paved the way for German reunification and a new European era."],"hi":["1989 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Fall of the Berlin Wall। East and West Berliners dismantled the Cold War divide on November 9.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1989 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Fall of the Berlin Wall۔ East and West Berliners dismantled the Cold War divide on November 9.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-20","date":"1991","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1991: World Wide Web Opens to the Public","hi":"1991: World Wide Web Opens to the Public","ur":"1991: World Wide Web Opens to the Public"},"summary":{"en":"Tim Berners-Lee published the first webpage and browser.","hi":"1991 का प्रमुख ऐतिहासिक घटनाक्रम: Tim Berners-Lee published the first webpage and browser.","ur":"1991 کا اہم تاریخی واقعہ: Tim Berners-Lee published the first webpage and browser."},"body":{"en":["1991 marked a landmark moment in world affairs: World Wide Web Opens to the Public. Tim Berners-Lee published the first webpage and browser.","Global publishing, education, and e-commerce were transformed overnight."],"hi":["1991 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — World Wide Web Opens to the Public। Tim Berners-Lee published the first webpage and browser.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1991 عالمی تاریخ کا ایک اہم سنگِ میل تھا — World Wide Web Opens to the Public۔ Tim Berners-Lee published the first webpage and browser.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-21","date":"1994","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"1994: Nelson Mandela Elected President of South Africa","hi":"1994: Nelson Mandela Elected President of South Africa","ur":"1994: Nelson Mandela Elected President of South Africa"},"summary":{"en":"Apartheid gave way to inclusive multiracial democracy.","hi":"1994 का प्रमुख ऐतिहासिक घटनाक्रम: Apartheid gave way to inclusive multiracial democracy.","ur":"1994 کا اہم تاریخی واقعہ: Apartheid gave way to inclusive multiracial democracy."},"body":{"en":["1994 marked a landmark moment in world affairs: Nelson Mandela Elected President of South Africa. Apartheid gave way to inclusive multiracial democracy.","His focus on reconciliation inspired peaceful transitions worldwide."],"hi":["1994 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Nelson Mandela Elected President of South Africa। Apartheid gave way to inclusive multiracial democracy.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1994 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Nelson Mandela Elected President of South Africa۔ Apartheid gave way to inclusive multiracial democracy.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-22","date":"2000","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2000: Human Genome Project First Draft Announced","hi":"2000: Human Genome Project First Draft Announced","ur":"2000: Human Genome Project First Draft Announced"},"summary":{"en":"Scientists mapped the core blueprint of human DNA.","hi":"2000 का प्रमुख ऐतिहासिक घटनाक्रम: Scientists mapped the core blueprint of human DNA.","ur":"2000 کا اہم تاریخی واقعہ: Scientists mapped the core blueprint of human DNA."},"body":{"en":["2000 marked a landmark moment in world affairs: Human Genome Project First Draft Announced. Scientists mapped the core blueprint of human DNA.","Sequencing costs plunged millions of times, unlocking modern genomics."],"hi":["2000 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Human Genome Project First Draft Announced। Scientists mapped the core blueprint of human DNA.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2000 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Human Genome Project First Draft Announced۔ Scientists mapped the core blueprint of human DNA.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-23","date":"2001","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2001: Wikipedia Launches Online","hi":"2001: Wikipedia Launches Online","ur":"2001: Wikipedia Launches Online"},"summary":{"en":"A free collaborative encyclopedia began on January 15.","hi":"2001 का प्रमुख ऐतिहासिक घटनाक्रम: A free collaborative encyclopedia began on January 15.","ur":"2001 کا اہم تاریخی واقعہ: A free collaborative encyclopedia began on January 15."},"body":{"en":["2001 marked a landmark moment in world affairs: Wikipedia Launches Online. A free collaborative encyclopedia began on January 15.","It grew into the largest shared knowledge repository in human history."],"hi":["2001 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Wikipedia Launches Online। A free collaborative encyclopedia began on January 15.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2001 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Wikipedia Launches Online۔ A free collaborative encyclopedia began on January 15.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-24","date":"2004","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2004: Mars Rovers Spirit & Opportunity Land","hi":"2004: Mars Rovers Spirit & Opportunity Land","ur":"2004: Mars Rovers Spirit & Opportunity Land"},"summary":{"en":"Geologists explored ancient water signatures on Mars.","hi":"2004 का प्रमुख ऐतिहासिक घटनाक्रम: Geologists explored ancient water signatures on Mars.","ur":"2004 کا اہم تاریخی واقعہ: Geologists explored ancient water signatures on Mars."},"body":{"en":["2004 marked a landmark moment in world affairs: Mars Rovers Spirit & Opportunity Land. Geologists explored ancient water signatures on Mars.","Opportunity operated nearly 15 years, far beyond its 90-day mission."],"hi":["2004 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Mars Rovers Spirit & Opportunity Land। Geologists explored ancient water signatures on Mars.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2004 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Mars Rovers Spirit & Opportunity Land۔ Geologists explored ancient water signatures on Mars.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-25","date":"2007","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2007: First iPhone Unveiled","hi":"2007: First iPhone Unveiled","ur":"2007: First iPhone Unveiled"},"summary":{"en":"Multitouch smartphones merged phone, browser, and camera.","hi":"2007 का प्रमुख ऐतिहासिक घटनाक्रम: Multitouch smartphones merged phone, browser, and camera.","ur":"2007 کا اہم تاریخی واقعہ: Multitouch smartphones merged phone, browser, and camera."},"body":{"en":["2007 marked a landmark moment in world affairs: First iPhone Unveiled. Multitouch smartphones merged phone, browser, and camera.","Mobile internet soon reached billions of people across the globe."],"hi":["2007 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First iPhone Unveiled। Multitouch smartphones merged phone, browser, and camera.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2007 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First iPhone Unveiled۔ Multitouch smartphones merged phone, browser, and camera.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-26","date":"2012","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2012: Higgs Boson Discovered at CERN","hi":"2012: Higgs Boson Discovered at CERN","ur":"2012: Higgs Boson Discovered at CERN"},"summary":{"en":"Physicists confirmed the particle giving mass to matter.","hi":"2012 का प्रमुख ऐतिहासिक घटनाक्रम: Physicists confirmed the particle giving mass to matter.","ur":"2012 کا اہم تاریخی واقعہ: Physicists confirmed the particle giving mass to matter."},"body":{"en":["2012 marked a landmark moment in world affairs: Higgs Boson Discovered at CERN. Physicists confirmed the particle giving mass to matter.","It validated the Standard Model after nearly 50 years of searching."],"hi":["2012 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Higgs Boson Discovered at CERN। Physicists confirmed the particle giving mass to matter.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2012 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Higgs Boson Discovered at CERN۔ Physicists confirmed the particle giving mass to matter.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-27","date":"2015","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2015: Paris Climate Agreement Adopted","hi":"2015: Paris Climate Agreement Adopted","ur":"2015: Paris Climate Agreement Adopted"},"summary":{"en":"195+ nations united on carbon-reduction goals.","hi":"2015 का प्रमुख ऐतिहासिक घटनाक्रम: 195+ nations united on carbon-reduction goals.","ur":"2015 کا اہم تاریخی واقعہ: 195+ nations united on carbon-reduction goals."},"body":{"en":["2015 marked a landmark moment in world affairs: Paris Climate Agreement Adopted. 195+ nations united on carbon-reduction goals.","It accelerated renewable energy investment and net-zero planning."],"hi":["2015 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Paris Climate Agreement Adopted। 195+ nations united on carbon-reduction goals.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2015 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Paris Climate Agreement Adopted۔ 195+ nations united on carbon-reduction goals.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-28","date":"2019","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2019: First Ever Image of a Black Hole","hi":"2019: First Ever Image of a Black Hole","ur":"2019: First Ever Image of a Black Hole"},"summary":{"en":"Event Horizon Telescope captured M87*'s glowing shadow.","hi":"2019 का प्रमुख ऐतिहासिक घटनाक्रम: Event Horizon Telescope captured M87*'s glowing shadow.","ur":"2019 کا اہم تاریخی واقعہ: Event Horizon Telescope captured M87*'s glowing shadow."},"body":{"en":["2019 marked a landmark moment in world affairs: First Ever Image of a Black Hole. Event Horizon Telescope captured M87*'s glowing shadow.","Einstein's general relativity passed another extraordinary visual test."],"hi":["2019 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First Ever Image of a Black Hole। Event Horizon Telescope captured M87*'s glowing shadow.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2019 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First Ever Image of a Black Hole۔ Event Horizon Telescope captured M87*'s glowing shadow.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-29","date":"2021","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2021: James Webb Space Telescope Launches","hi":"2021: James Webb Space Telescope Launches","ur":"2021: James Webb Space Telescope Launches"},"summary":{"en":"The infrared observatory deployed on December 25.","hi":"2021 का प्रमुख ऐतिहासिक घटनाक्रम: The infrared observatory deployed on December 25.","ur":"2021 کا اہم تاریخی واقعہ: The infrared observatory deployed on December 25."},"body":{"en":["2021 marked a landmark moment in world affairs: James Webb Space Telescope Launches. The infrared observatory deployed on December 25.","JWST peers back over 13 billion years to the universe's earliest galaxies."],"hi":["2021 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — James Webb Space Telescope Launches। The infrared observatory deployed on December 25.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2021 عالمی تاریخ کا ایک اہم سنگِ میل تھا — James Webb Space Telescope Launches۔ The infrared observatory deployed on December 25.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"daily-30","date":"2023","tag":{"en":"Daily Milestone","hi":"दैनिक इतिहास","ur":"یومیہ سنگِ میل"},"title":{"en":"2023: Chandrayaan-3 Lands Near Moon's South Pole","hi":"2023: Chandrayaan-3 Lands Near Moon's South Pole","ur":"2023: Chandrayaan-3 Lands Near Moon's South Pole"},"summary":{"en":"India became the first nation to achieve a lunar south-pole soft landing.","hi":"2023 का प्रमुख ऐतिहासिक घटनाक्रम: India became the first nation to achieve a lunar south-pole soft landing.","ur":"2023 کا اہم تاریخی واقعہ: India became the first nation to achieve a lunar south-pole soft landing."},"body":{"en":["2023 marked a landmark moment in world affairs: Chandrayaan-3 Lands Near Moon's South Pole. India became the first nation to achieve a lunar south-pole soft landing.","It marked a major triumph for cost-effective planetary exploration."],"hi":["2023 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Chandrayaan-3 Lands Near Moon's South Pole। India became the first nation to achieve a lunar south-pole soft landing.","यह घटना दैनिक इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2023 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Chandrayaan-3 Lands Near Moon's South Pole۔ India became the first nation to achieve a lunar south-pole soft landing.","یہ واقعہ یومیہ سنگِ میل کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}}],"forex":[{"id":"forex-01","date":"1944","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1944: Bretton Woods Conference","hi":"1944: Bretton Woods Conference","ur":"1944: Bretton Woods Conference"},"summary":{"en":"44 nations pegged global currencies to the US dollar backed by gold.","hi":"1944 का प्रमुख ऐतिहासिक घटनाक्रम: 44 nations pegged global currencies to the US dollar backed by gold.","ur":"1944 کا اہم تاریخی واقعہ: 44 nations pegged global currencies to the US dollar backed by gold."},"body":{"en":["1944 marked a landmark moment in world affairs: Bretton Woods Conference. 44 nations pegged global currencies to the US dollar backed by gold.","It established the IMF and World Bank to stabilize postwar global trade."],"hi":["1944 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Bretton Woods Conference। 44 nations pegged global currencies to the US dollar backed by gold.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1944 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Bretton Woods Conference۔ 44 nations pegged global currencies to the US dollar backed by gold.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-02","date":"1949","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1949: British Pound Devalued 30.5%","hi":"1949: British Pound Devalued 30.5%","ur":"1949: British Pound Devalued 30.5%"},"summary":{"en":"The UK adjusted sterling from $4.03 to $2.80 under dollar pressure.","hi":"1949 का प्रमुख ऐतिहासिक घटनाक्रम: The UK adjusted sterling from $4.03 to $2.80 under dollar pressure.","ur":"1949 کا اہم تاریخی واقعہ: The UK adjusted sterling from $4.03 to $2.80 under dollar pressure."},"body":{"en":["1949 marked a landmark moment in world affairs: British Pound Devalued 30.5%. The UK adjusted sterling from $4.03 to $2.80 under dollar pressure.","It reshaped Commonwealth trade balances and postwar recovery."],"hi":["1949 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — British Pound Devalued 30.5%। The UK adjusted sterling from $4.03 to $2.80 under dollar pressure.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1949 عالمی تاریخ کا ایک اہم سنگِ میل تھا — British Pound Devalued 30.5%۔ The UK adjusted sterling from $4.03 to $2.80 under dollar pressure.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-03","date":"1967","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1967: Sterling Crisis & Devaluation","hi":"1967: Sterling Crisis & Devaluation","ur":"1967: Sterling Crisis & Devaluation"},"summary":{"en":"Britain devalued the pound again from $2.80 to $2.40.","hi":"1967 का प्रमुख ऐतिहासिक घटनाक्रम: Britain devalued the pound again from $2.80 to $2.40.","ur":"1967 کا اہم تاریخی واقعہ: Britain devalued the pound again from $2.80 to $2.40."},"body":{"en":["1967 marked a landmark moment in world affairs: Sterling Crisis & Devaluation. Britain devalued the pound again from $2.80 to $2.40.","Speculative capital flows exposed cracks in fixed exchange regimes."],"hi":["1967 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Sterling Crisis & Devaluation। Britain devalued the pound again from $2.80 to $2.40.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1967 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Sterling Crisis & Devaluation۔ Britain devalued the pound again from $2.80 to $2.40.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-04","date":"1971","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1971: The Nixon Shock Ends Gold Convertibility","hi":"1971: The Nixon Shock Ends Gold Convertibility","ur":"1971: The Nixon Shock Ends Gold Convertibility"},"summary":{"en":"The US halted direct dollar-to-gold conversion on August 15.","hi":"1971 का प्रमुख ऐतिहासिक घटनाक्रम: The US halted direct dollar-to-gold conversion on August 15.","ur":"1971 کا اہم تاریخی واقعہ: The US halted direct dollar-to-gold conversion on August 15."},"body":{"en":["1971 marked a landmark moment in world affairs: The Nixon Shock Ends Gold Convertibility. The US halted direct dollar-to-gold conversion on August 15.","Modern floating exchange rates and retail/institutional FX markets were born."],"hi":["1971 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Nixon Shock Ends Gold Convertibility। The US halted direct dollar-to-gold conversion on August 15.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1971 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Nixon Shock Ends Gold Convertibility۔ The US halted direct dollar-to-gold conversion on August 15.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-05","date":"1973","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1973: Major Currencies Begin Free Float","hi":"1973: Major Currencies Begin Free Float","ur":"1973: Major Currencies Begin Free Float"},"summary":{"en":"Oil shocks and inflation ended fixed parity across industrial nations.","hi":"1973 का प्रमुख ऐतिहासिक घटनाक्रम: Oil shocks and inflation ended fixed parity across industrial nations.","ur":"1973 کا اہم تاریخی واقعہ: Oil shocks and inflation ended fixed parity across industrial nations."},"body":{"en":["1973 marked a landmark moment in world affairs: Major Currencies Begin Free Float. Oil shocks and inflation ended fixed parity across industrial nations.","Currency risk management became essential for global corporations."],"hi":["1973 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Major Currencies Begin Free Float। Oil shocks and inflation ended fixed parity across industrial nations.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1973 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Major Currencies Begin Free Float۔ Oil shocks and inflation ended fixed parity across industrial nations.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-06","date":"1979","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1979: Paul Volcker's Rate Hike Era","hi":"1979: Paul Volcker's Rate Hike Era","ur":"1979: Paul Volcker's Rate Hike Era"},"summary":{"en":"The US Federal Reserve raised rates sharply to defeat double-digit inflation.","hi":"1979 का प्रमुख ऐतिहासिक घटनाक्रम: The US Federal Reserve raised rates sharply to defeat double-digit inflation.","ur":"1979 کا اہم تاریخی واقعہ: The US Federal Reserve raised rates sharply to defeat double-digit inflation."},"body":{"en":["1979 marked a landmark moment in world affairs: Paul Volcker's Rate Hike Era. The US Federal Reserve raised rates sharply to defeat double-digit inflation.","The resulting strong dollar reshaped emerging-market debt worldwide."],"hi":["1979 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Paul Volcker's Rate Hike Era। The US Federal Reserve raised rates sharply to defeat double-digit inflation.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1979 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Paul Volcker's Rate Hike Era۔ The US Federal Reserve raised rates sharply to defeat double-digit inflation.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-07","date":"1985","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1985: The Plaza Accord","hi":"1985: The Plaza Accord","ur":"1985: The Plaza Accord"},"summary":{"en":"Five major economies agreed to weaken an overvalued US dollar.","hi":"1985 का प्रमुख ऐतिहासिक घटनाक्रम: Five major economies agreed to weaken an overvalued US dollar.","ur":"1985 کا اہم تاریخی واقعہ: Five major economies agreed to weaken an overvalued US dollar."},"body":{"en":["1985 marked a landmark moment in world affairs: The Plaza Accord. Five major economies agreed to weaken an overvalued US dollar.","The Japanese yen surged dramatically over the next two years."],"hi":["1985 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Plaza Accord। Five major economies agreed to weaken an overvalued US dollar.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1985 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Plaza Accord۔ Five major economies agreed to weaken an overvalued US dollar.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-08","date":"1987","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1987: The Louvre Accord","hi":"1987: The Louvre Accord","ur":"1987: The Louvre Accord"},"summary":{"en":"Major central banks coordinated to stabilize currency ranges after Plaza.","hi":"1987 का प्रमुख ऐतिहासिक घटनाक्रम: Major central banks coordinated to stabilize currency ranges after Plaza.","ur":"1987 کا اہم تاریخی واقعہ: Major central banks coordinated to stabilize currency ranges after Plaza."},"body":{"en":["1987 marked a landmark moment in world affairs: The Louvre Accord. Major central banks coordinated to stabilize currency ranges after Plaza.","It demonstrated the limits of trying to peg fast-moving FX markets."],"hi":["1987 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Louvre Accord। Major central banks coordinated to stabilize currency ranges after Plaza.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1987 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Louvre Accord۔ Major central banks coordinated to stabilize currency ranges after Plaza.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-09","date":"1991","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1991: India's Landmark Rupee Devaluation & Reforms","hi":"1991: India's Landmark Rupee Devaluation & Reforms","ur":"1991: India's Landmark Rupee Devaluation & Reforms"},"summary":{"en":"Balance-of-payments stress triggered liberalization and a market-linked rupee.","hi":"1991 का प्रमुख ऐतिहासिक घटनाक्रम: Balance-of-payments stress triggered liberalization and a market-linked rupee.","ur":"1991 کا اہم تاریخی واقعہ: Balance-of-payments stress triggered liberalization and a market-linked rupee."},"body":{"en":["1991 marked a landmark moment in world affairs: India's Landmark Rupee Devaluation & Reforms. Balance-of-payments stress triggered liberalization and a market-linked rupee.","Foreign reserves subsequently grew from under $2B to massive global buffers."],"hi":["1991 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — India's Landmark Rupee Devaluation & Reforms। Balance-of-payments stress triggered liberalization and a market-linked rupee.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1991 عالمی تاریخ کا ایک اہم سنگِ میل تھا — India's Landmark Rupee Devaluation & Reforms۔ Balance-of-payments stress triggered liberalization and a market-linked rupee.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-10","date":"1992","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1992: Black Wednesday: UK Exits ERM","hi":"1992: Black Wednesday: UK Exits ERM","ur":"1992: Black Wednesday: UK Exits ERM"},"summary":{"en":"Heavy speculation forced the British pound out of the European Rate Mechanism.","hi":"1992 का प्रमुख ऐतिहासिक घटनाक्रम: Heavy speculation forced the British pound out of the European Rate Mechanism.","ur":"1992 کا اہم تاریخی واقعہ: Heavy speculation forced the British pound out of the European Rate Mechanism."},"body":{"en":["1992 marked a landmark moment in world affairs: Black Wednesday: UK Exits ERM. Heavy speculation forced the British pound out of the European Rate Mechanism.","It became one of the most studied macro currency trades in history."],"hi":["1992 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Black Wednesday: UK Exits ERM। Heavy speculation forced the British pound out of the European Rate Mechanism.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1992 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Black Wednesday: UK Exits ERM۔ Heavy speculation forced the British pound out of the European Rate Mechanism.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-11","date":"1994","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1994: Mexican Tequila Crisis","hi":"1994: Mexican Tequila Crisis","ur":"1994: Mexican Tequila Crisis"},"summary":{"en":"Sudden peso devaluation triggered capital flight across Latin America.","hi":"1994 का प्रमुख ऐतिहासिक घटनाक्रम: Sudden peso devaluation triggered capital flight across Latin America.","ur":"1994 کا اہم تاریخی واقعہ: Sudden peso devaluation triggered capital flight across Latin America."},"body":{"en":["1994 marked a landmark moment in world affairs: Mexican Tequila Crisis. Sudden peso devaluation triggered capital flight across Latin America.","It led to stronger transparency rules for sovereign FX reserves."],"hi":["1994 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Mexican Tequila Crisis। Sudden peso devaluation triggered capital flight across Latin America.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1994 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Mexican Tequila Crisis۔ Sudden peso devaluation triggered capital flight across Latin America.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-12","date":"1997","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1997: Asian Financial Crisis Begins in Thailand","hi":"1997: Asian Financial Crisis Begins in Thailand","ur":"1997: Asian Financial Crisis Begins in Thailand"},"summary":{"en":"Floating the Thai baht sparked contagion across East Asian currencies.","hi":"1997 का प्रमुख ऐतिहासिक घटनाक्रम: Floating the Thai baht sparked contagion across East Asian currencies.","ur":"1997 کا اہم تاریخی واقعہ: Floating the Thai baht sparked contagion across East Asian currencies."},"body":{"en":["1997 marked a landmark moment in world affairs: Asian Financial Crisis Begins in Thailand. Floating the Thai baht sparked contagion across East Asian currencies.","Many Asian nations later built record dollar reserves for protection."],"hi":["1997 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Asian Financial Crisis Begins in Thailand। Floating the Thai baht sparked contagion across East Asian currencies.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1997 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Asian Financial Crisis Begins in Thailand۔ Floating the Thai baht sparked contagion across East Asian currencies.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-13","date":"1998","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1998: Russian Ruble Default & LTCM Rescue","hi":"1998: Russian Ruble Default & LTCM Rescue","ur":"1998: Russian Ruble Default & LTCM Rescue"},"summary":{"en":"Russia defaulted on domestic debt, triggering global hedge-fund turmoil.","hi":"1998 का प्रमुख ऐतिहासिक घटनाक्रम: Russia defaulted on domestic debt, triggering global hedge-fund turmoil.","ur":"1998 کا اہم تاریخی واقعہ: Russia defaulted on domestic debt, triggering global hedge-fund turmoil."},"body":{"en":["1998 marked a landmark moment in world affairs: Russian Ruble Default & LTCM Rescue. Russia defaulted on domestic debt, triggering global hedge-fund turmoil.","Liquidity risk models across FX and bond desks were completely redesigned."],"hi":["1998 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Russian Ruble Default & LTCM Rescue। Russia defaulted on domestic debt, triggering global hedge-fund turmoil.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1998 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Russian Ruble Default & LTCM Rescue۔ Russia defaulted on domestic debt, triggering global hedge-fund turmoil.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-14","date":"1999","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"1999: The Euro Launches Electronically","hi":"1999: The Euro Launches Electronically","ur":"1999: The Euro Launches Electronically"},"summary":{"en":"Eleven European nations adopted a single currency on January 1.","hi":"1999 का प्रमुख ऐतिहासिक घटनाक्रम: Eleven European nations adopted a single currency on January 1.","ur":"1999 کا اہم تاریخی واقعہ: Eleven European nations adopted a single currency on January 1."},"body":{"en":["1999 marked a landmark moment in world affairs: The Euro Launches Electronically. Eleven European nations adopted a single currency on January 1.","EUR/USD quickly became the world's most heavily traded currency pair."],"hi":["1999 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Euro Launches Electronically। Eleven European nations adopted a single currency on January 1.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1999 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Euro Launches Electronically۔ Eleven European nations adopted a single currency on January 1.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-15","date":"2002","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2002: Euro Banknotes Enter Daily Circulation","hi":"2002: Euro Banknotes Enter Daily Circulation","ur":"2002: Euro Banknotes Enter Daily Circulation"},"summary":{"en":"Over 300 million Europeans switched from legacy notes to euros.","hi":"2002 का प्रमुख ऐतिहासिक घटनाक्रम: Over 300 million Europeans switched from legacy notes to euros.","ur":"2002 کا اہم تاریخی واقعہ: Over 300 million Europeans switched from legacy notes to euros."},"body":{"en":["2002 marked a landmark moment in world affairs: Euro Banknotes Enter Daily Circulation. Over 300 million Europeans switched from legacy notes to euros.","Intra-European FX conversion costs vanished for travelers and businesses."],"hi":["2002 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Euro Banknotes Enter Daily Circulation। Over 300 million Europeans switched from legacy notes to euros.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2002 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Euro Banknotes Enter Daily Circulation۔ Over 300 million Europeans switched from legacy notes to euros.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-16","date":"2005","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2005: China Ends Strict USD Yuan Peg","hi":"2005: China Ends Strict USD Yuan Peg","ur":"2005: China Ends Strict USD Yuan Peg"},"summary":{"en":"Beijing shifted the renminbi to a managed basket of currencies.","hi":"2005 का प्रमुख ऐतिहासिक घटनाक्रम: Beijing shifted the renminbi to a managed basket of currencies.","ur":"2005 کا اہم تاریخی واقعہ: Beijing shifted the renminbi to a managed basket of currencies."},"body":{"en":["2005 marked a landmark moment in world affairs: China Ends Strict USD Yuan Peg. Beijing shifted the renminbi to a managed basket of currencies.","The move initiated gradual internationalization of the Chinese yuan."],"hi":["2005 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — China Ends Strict USD Yuan Peg। Beijing shifted the renminbi to a managed basket of currencies.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2005 عالمی تاریخ کا ایک اہم سنگِ میل تھا — China Ends Strict USD Yuan Peg۔ Beijing shifted the renminbi to a managed basket of currencies.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-17","date":"2008","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2008: Global Financial Crisis Safe-Haven Surge","hi":"2008: Global Financial Crisis Safe-Haven Surge","ur":"2008: Global Financial Crisis Safe-Haven Surge"},"summary":{"en":"Investors rushed into USD, JPY, and CHF during credit panic.","hi":"2008 का प्रमुख ऐतिहासिक घटनाक्रम: Investors rushed into USD, JPY, and CHF during credit panic.","ur":"2008 کا اہم تاریخی واقعہ: Investors rushed into USD, JPY, and CHF during credit panic."},"body":{"en":["2008 marked a landmark moment in world affairs: Global Financial Crisis Safe-Haven Surge. Investors rushed into USD, JPY, and CHF during credit panic.","Central banks deployed unprecedented swap lines to restore dollar liquidity."],"hi":["2008 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Global Financial Crisis Safe-Haven Surge। Investors rushed into USD, JPY, and CHF during credit panic.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2008 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Global Financial Crisis Safe-Haven Surge۔ Investors rushed into USD, JPY, and CHF during credit panic.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-18","date":"2010","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2010: Eurozone Sovereign Debt Crisis","hi":"2010: Eurozone Sovereign Debt Crisis","ur":"2010: Eurozone Sovereign Debt Crisis"},"summary":{"en":"Bond yield spikes pressured EUR/USD and threatened union cohesion.","hi":"2010 का प्रमुख ऐतिहासिक घटनाक्रम: Bond yield spikes pressured EUR/USD and threatened union cohesion.","ur":"2010 کا اہم تاریخی واقعہ: Bond yield spikes pressured EUR/USD and threatened union cohesion."},"body":{"en":["2010 marked a landmark moment in world affairs: Eurozone Sovereign Debt Crisis. Bond yield spikes pressured EUR/USD and threatened union cohesion.","Structural reforms and ECB liquidity tools eventually stabilized the euro."],"hi":["2010 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Eurozone Sovereign Debt Crisis। Bond yield spikes pressured EUR/USD and threatened union cohesion.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2010 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Eurozone Sovereign Debt Crisis۔ Bond yield spikes pressured EUR/USD and threatened union cohesion.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-19","date":"2011","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2011: Swiss National Bank Sets 1.20 EUR/CHF Floor","hi":"2011: Swiss National Bank Sets 1.20 EUR/CHF Floor","ur":"2011: Swiss National Bank Sets 1.20 EUR/CHF Floor"},"summary":{"en":"Switzerland capped franc strength to protect exporters from deflation.","hi":"2011 का प्रमुख ऐतिहासिक घटनाक्रम: Switzerland capped franc strength to protect exporters from deflation.","ur":"2011 کا اہم تاریخی واقعہ: Switzerland capped franc strength to protect exporters from deflation."},"body":{"en":["2011 marked a landmark moment in world affairs: Swiss National Bank Sets 1.20 EUR/CHF Floor. Switzerland capped franc strength to protect exporters from deflation.","The floor held for over three years amid massive FX reserve accumulation."],"hi":["2011 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Swiss National Bank Sets 1.20 EUR/CHF Floor। Switzerland capped franc strength to protect exporters from deflation.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2011 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Swiss National Bank Sets 1.20 EUR/CHF Floor۔ Switzerland capped franc strength to protect exporters from deflation.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-20","date":"2012","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2012: Draghi's 'Whatever It Takes' Speech","hi":"2012: Draghi's 'Whatever It Takes' Speech","ur":"2012: Draghi's 'Whatever It Takes' Speech"},"summary":{"en":"ECB vowed to defend the euro on July 26, calming sovereign spreads.","hi":"2012 का प्रमुख ऐतिहासिक घटनाक्रम: ECB vowed to defend the euro on July 26, calming sovereign spreads.","ur":"2012 کا اہم تاریخی واقعہ: ECB vowed to defend the euro on July 26, calming sovereign spreads."},"body":{"en":["2012 marked a landmark moment in world affairs: Draghi's 'Whatever It Takes' Speech. ECB vowed to defend the euro on July 26, calming sovereign spreads.","It remains a textbook case of central-bank verbal guidance moving FX."],"hi":["2012 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Draghi's 'Whatever It Takes' Speech। ECB vowed to defend the euro on July 26, calming sovereign spreads.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2012 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Draghi's 'Whatever It Takes' Speech۔ ECB vowed to defend the euro on July 26, calming sovereign spreads.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-21","date":"2013","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2013: Fed 'Taper Tantrum' Rocks Emerging FX","hi":"2013: Fed 'Taper Tantrum' Rocks Emerging FX","ur":"2013: Fed 'Taper Tantrum' Rocks Emerging FX"},"summary":{"en":"Hints of slower bond buying drove sharp drops in INR, BRL, and TRY.","hi":"2013 का प्रमुख ऐतिहासिक घटनाक्रम: Hints of slower bond buying drove sharp drops in INR, BRL, and TRY.","ur":"2013 کا اہم تاریخی واقعہ: Hints of slower bond buying drove sharp drops in INR, BRL, and TRY."},"body":{"en":["2013 marked a landmark moment in world affairs: Fed 'Taper Tantrum' Rocks Emerging FX. Hints of slower bond buying drove sharp drops in INR, BRL, and TRY.","Central banks sharpened communication strategies to reduce volatility."],"hi":["2013 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Fed 'Taper Tantrum' Rocks Emerging FX। Hints of slower bond buying drove sharp drops in INR, BRL, and TRY.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2013 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Fed 'Taper Tantrum' Rocks Emerging FX۔ Hints of slower bond buying drove sharp drops in INR, BRL, and TRY.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-22","date":"2014","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2014: US Dollar Bull Run & Oil Crash","hi":"2014: US Dollar Bull Run & Oil Crash","ur":"2014: US Dollar Bull Run & Oil Crash"},"summary":{"en":"Diverging Fed policy and falling crude sent DXY soaring globally.","hi":"2014 का प्रमुख ऐतिहासिक घटनाक्रम: Diverging Fed policy and falling crude sent DXY soaring globally.","ur":"2014 کا اہم تاریخی واقعہ: Diverging Fed policy and falling crude sent DXY soaring globally."},"body":{"en":["2014 marked a landmark moment in world affairs: US Dollar Bull Run & Oil Crash. Diverging Fed policy and falling crude sent DXY soaring globally.","Commodity exporters like CAD, NOK, and RUB experienced steep swings."],"hi":["2014 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — US Dollar Bull Run & Oil Crash। Diverging Fed policy and falling crude sent DXY soaring globally.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2014 عالمی تاریخ کا ایک اہم سنگِ میل تھا — US Dollar Bull Run & Oil Crash۔ Diverging Fed policy and falling crude sent DXY soaring globally.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-23","date":"2015","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2015: SNB Shock: CHF Floor Removed","hi":"2015: SNB Shock: CHF Floor Removed","ur":"2015: SNB Shock: CHF Floor Removed"},"summary":{"en":"Switzerland abruptly dropped the 1.20 cap on January 15.","hi":"2015 का प्रमुख ऐतिहासिक घटनाक्रम: Switzerland abruptly dropped the 1.20 cap on January 15.","ur":"2015 کا اہم تاریخی واقعہ: Switzerland abruptly dropped the 1.20 cap on January 15."},"body":{"en":["2015 marked a landmark moment in world affairs: SNB Shock: CHF Floor Removed. Switzerland abruptly dropped the 1.20 cap on January 15.","EUR/CHF plunged rapidly, reshaping broker leverage and margin rules."],"hi":["2015 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — SNB Shock: CHF Floor Removed। Switzerland abruptly dropped the 1.20 cap on January 15.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2015 عالمی تاریخ کا ایک اہم سنگِ میل تھا — SNB Shock: CHF Floor Removed۔ Switzerland abruptly dropped the 1.20 cap on January 15.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-24","date":"2015","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2015: IMF Adds Chinese Yuan to SDR Basket","hi":"2015: IMF Adds Chinese Yuan to SDR Basket","ur":"2015: IMF Adds Chinese Yuan to SDR Basket"},"summary":{"en":"The renminbi joined USD, EUR, JPY, and GBP as a reserve unit.","hi":"2015 का प्रमुख ऐतिहासिक घटनाक्रम: The renminbi joined USD, EUR, JPY, and GBP as a reserve unit.","ur":"2015 کا اہم تاریخی واقعہ: The renminbi joined USD, EUR, JPY, and GBP as a reserve unit."},"body":{"en":["2015 marked a landmark moment in world affairs: IMF Adds Chinese Yuan to SDR Basket. The renminbi joined USD, EUR, JPY, and GBP as a reserve unit.","It formally elevated China's currency role in international finance."],"hi":["2015 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — IMF Adds Chinese Yuan to SDR Basket। The renminbi joined USD, EUR, JPY, and GBP as a reserve unit.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2015 عالمی تاریخ کا ایک اہم سنگِ میل تھا — IMF Adds Chinese Yuan to SDR Basket۔ The renminbi joined USD, EUR, JPY, and GBP as a reserve unit.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-25","date":"2016","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2016: Brexit Vote Slams British Pound","hi":"2016: Brexit Vote Slams British Pound","ur":"2016: Brexit Vote Slams British Pound"},"summary":{"en":"Sterling fell over 8% in hours following the UK referendum.","hi":"2016 का प्रमुख ऐतिहासिक घटनाक्रम: Sterling fell over 8% in hours following the UK referendum.","ur":"2016 کا اہم تاریخی واقعہ: Sterling fell over 8% in hours following the UK referendum."},"body":{"en":["2016 marked a landmark moment in world affairs: Brexit Vote Slams British Pound. Sterling fell over 8% in hours following the UK referendum.","GBP/USD adjusted to multi-decade lows on trade-regime uncertainty."],"hi":["2016 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Brexit Vote Slams British Pound। Sterling fell over 8% in hours following the UK referendum.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2016 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Brexit Vote Slams British Pound۔ Sterling fell over 8% in hours following the UK referendum.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-26","date":"2018","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2018: Turkish Lira Currency Shock","hi":"2018: Turkish Lira Currency Shock","ur":"2018: Turkish Lira Currency Shock"},"summary":{"en":"Rising inflation and rate concerns drove sharp lira volatility.","hi":"2018 का प्रमुख ऐतिहासिक घटनाक्रम: Rising inflation and rate concerns drove sharp lira volatility.","ur":"2018 کا اہم تاریخی واقعہ: Rising inflation and rate concerns drove sharp lira volatility."},"body":{"en":["2018 marked a landmark moment in world affairs: Turkish Lira Currency Shock. Rising inflation and rate concerns drove sharp lira volatility.","Emerging-market policy credibility became a top global FX theme."],"hi":["2018 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Turkish Lira Currency Shock। Rising inflation and rate concerns drove sharp lira volatility.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2018 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Turkish Lira Currency Shock۔ Rising inflation and rate concerns drove sharp lira volatility.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-27","date":"2020","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2020: Pandemic Dash for Cash & Swap Lines","hi":"2020: Pandemic Dash for Cash & Swap Lines","ur":"2020: Pandemic Dash for Cash & Swap Lines"},"summary":{"en":"March 2020 sparked violent USD funding squeezes across markets.","hi":"2020 का प्रमुख ऐतिहासिक घटनाक्रम: March 2020 sparked violent USD funding squeezes across markets.","ur":"2020 کا اہم تاریخی واقعہ: March 2020 sparked violent USD funding squeezes across markets."},"body":{"en":["2020 marked a landmark moment in world affairs: Pandemic Dash for Cash & Swap Lines. March 2020 sparked violent USD funding squeezes across markets.","Coordinated Fed emergency cuts and FX swap lines restored order quickly."],"hi":["2020 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Pandemic Dash for Cash & Swap Lines। March 2020 sparked violent USD funding squeezes across markets.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2020 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Pandemic Dash for Cash & Swap Lines۔ March 2020 sparked violent USD funding squeezes across markets.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-28","date":"2022","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2022: Yen Drops Past 150 Per Dollar","hi":"2022: Yen Drops Past 150 Per Dollar","ur":"2022: Yen Drops Past 150 Per Dollar"},"summary":{"en":"Ultra-low BOJ rates clashed with aggressive US Fed tightening.","hi":"2022 का प्रमुख ऐतिहासिक घटनाक्रम: Ultra-low BOJ rates clashed with aggressive US Fed tightening.","ur":"2022 کا اہم تاریخی واقعہ: Ultra-low BOJ rates clashed with aggressive US Fed tightening."},"body":{"en":["2022 marked a landmark moment in world affairs: Yen Drops Past 150 Per Dollar. Ultra-low BOJ rates clashed with aggressive US Fed tightening.","Japan intervened in FX markets directly for the first time since 1998."],"hi":["2022 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Yen Drops Past 150 Per Dollar। Ultra-low BOJ rates clashed with aggressive US Fed tightening.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2022 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Yen Drops Past 150 Per Dollar۔ Ultra-low BOJ rates clashed with aggressive US Fed tightening.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-29","date":"2022","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2022: EUR/USD Hits Parity First Time in 20 Years","hi":"2022: EUR/USD Hits Parity First Time in 20 Years","ur":"2022: EUR/USD Hits Parity First Time in 20 Years"},"summary":{"en":"Energy shocks and rapid US hikes pushed the euro below $1.00.","hi":"2022 का प्रमुख ऐतिहासिक घटनाक्रम: Energy shocks and rapid US hikes pushed the euro below $1.00.","ur":"2022 کا اہم تاریخی واقعہ: Energy shocks and rapid US hikes pushed the euro below $1.00."},"body":{"en":["2022 marked a landmark moment in world affairs: EUR/USD Hits Parity First Time in 20 Years. Energy shocks and rapid US hikes pushed the euro below $1.00.","It highlighted how rate differentials and trade terms drive major pairs."],"hi":["2022 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — EUR/USD Hits Parity First Time in 20 Years। Energy shocks and rapid US hikes pushed the euro below $1.00.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2022 عالمی تاریخ کا ایک اہم سنگِ میل تھا — EUR/USD Hits Parity First Time in 20 Years۔ Energy shocks and rapid US hikes pushed the euro below $1.00.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"forex-30","date":"2024","tag":{"en":"Forex History","hi":"फ़ॉरेक्स इतिहास","ur":"فاریکس تاریخ"},"title":{"en":"2024: Bank of Japan Ends Negative Interest Rates","hi":"2024: Bank of Japan Ends Negative Interest Rates","ur":"2024: Bank of Japan Ends Negative Interest Rates"},"summary":{"en":"Japan lifted rates above zero after 17 years on March 19.","hi":"2024 का प्रमुख ऐतिहासिक घटनाक्रम: Japan lifted rates above zero after 17 years on March 19.","ur":"2024 کا اہم تاریخی واقعہ: Japan lifted rates above zero after 17 years on March 19."},"body":{"en":["2024 marked a landmark moment in world affairs: Bank of Japan Ends Negative Interest Rates. Japan lifted rates above zero after 17 years on March 19.","Global carry trades began a historic multi-year recalibration."],"hi":["2024 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Bank of Japan Ends Negative Interest Rates। Japan lifted rates above zero after 17 years on March 19.","यह घटना फ़ॉरेक्स इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2024 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Bank of Japan Ends Negative Interest Rates۔ Japan lifted rates above zero after 17 years on March 19.","یہ واقعہ فاریکس تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}}],"trending":[{"id":"trend-01","date":"1969","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"1969: First Live Global Moon Broadcast","hi":"1969: First Live Global Moon Broadcast","ur":"1969: First Live Global Moon Broadcast"},"summary":{"en":"Over 600 million watched Apollo 11 simultaneously worldwide.","hi":"1969 का प्रमुख ऐतिहासिक घटनाक्रम: Over 600 million watched Apollo 11 simultaneously worldwide.","ur":"1969 کا اہم تاریخی واقعہ: Over 600 million watched Apollo 11 simultaneously worldwide."},"body":{"en":["1969 marked a landmark moment in world affairs: First Live Global Moon Broadcast. Over 600 million watched Apollo 11 simultaneously worldwide.","It proved real-time television could unite nearly the entire planet."],"hi":["1969 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First Live Global Moon Broadcast। Over 600 million watched Apollo 11 simultaneously worldwide.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1969 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First Live Global Moon Broadcast۔ Over 600 million watched Apollo 11 simultaneously worldwide.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-02","date":"1985","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"1985: Live Aid Benefit Concerts","hi":"1985: Live Aid Benefit Concerts","ur":"1985: Live Aid Benefit Concerts"},"summary":{"en":"Simultaneous London and Philadelphia concerts reached 1.9 billion viewers.","hi":"1985 का प्रमुख ऐतिहासिक घटनाक्रम: Simultaneous London and Philadelphia concerts reached 1.9 billion viewers.","ur":"1985 کا اہم تاریخی واقعہ: Simultaneous London and Philadelphia concerts reached 1.9 billion viewers."},"body":{"en":["1985 marked a landmark moment in world affairs: Live Aid Benefit Concerts. Simultaneous London and Philadelphia concerts reached 1.9 billion viewers.","Global pop culture mobilized unprecedented humanitarian fundraising."],"hi":["1985 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Live Aid Benefit Concerts। Simultaneous London and Philadelphia concerts reached 1.9 billion viewers.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1985 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Live Aid Benefit Concerts۔ Simultaneous London and Philadelphia concerts reached 1.9 billion viewers.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-03","date":"1995","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"1995: Windows 95 Global Launch","hi":"1995: Windows 95 Global Launch","ur":"1995: Windows 95 Global Launch"},"summary":{"en":"Midnight queues wrapped around stores across every continent.","hi":"1995 का प्रमुख ऐतिहासिक घटनाक्रम: Midnight queues wrapped around stores across every continent.","ur":"1995 کا اہم تاریخی واقعہ: Midnight queues wrapped around stores across every continent."},"body":{"en":["1995 marked a landmark moment in world affairs: Windows 95 Global Launch. Midnight queues wrapped around stores across every continent.","Personal computing officially became a mainstream household trend."],"hi":["1995 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Windows 95 Global Launch। Midnight queues wrapped around stores across every continent.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["1995 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Windows 95 Global Launch۔ Midnight queues wrapped around stores across every continent.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-04","date":"2004","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2004: The Rise of Facebook & Social Feeds","hi":"2004: The Rise of Facebook & Social Feeds","ur":"2004: The Rise of Facebook & Social Feeds"},"summary":{"en":"A dorm-room network ignited the modern social-media era.","hi":"2004 का प्रमुख ऐतिहासिक घटनाक्रम: A dorm-room network ignited the modern social-media era.","ur":"2004 کا اہم تاریخی واقعہ: A dorm-room network ignited the modern social-media era."},"body":{"en":["2004 marked a landmark moment in world affairs: The Rise of Facebook & Social Feeds. A dorm-room network ignited the modern social-media era.","News discovery, advertising, and creator culture shifted permanently."],"hi":["2004 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Rise of Facebook & Social Feeds। A dorm-room network ignited the modern social-media era.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2004 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Rise of Facebook & Social Feeds۔ A dorm-room network ignited the modern social-media era.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-05","date":"2005","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2005: YouTube Launches 'Me at the Zoo'","hi":"2005: YouTube Launches 'Me at the Zoo'","ur":"2005: YouTube Launches 'Me at the Zoo'"},"summary":{"en":"The first 18-second video birthed the global creator economy.","hi":"2005 का प्रमुख ऐतिहासिक घटनाक्रम: The first 18-second video birthed the global creator economy.","ur":"2005 کا اہم تاریخی واقعہ: The first 18-second video birthed the global creator economy."},"body":{"en":["2005 marked a landmark moment in world affairs: YouTube Launches 'Me at the Zoo'. The first 18-second video birthed the global creator economy.","Today billions of hours are streamed daily across every language."],"hi":["2005 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — YouTube Launches 'Me at the Zoo'। The first 18-second video birthed the global creator economy.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2005 عالمی تاریخ کا ایک اہم سنگِ میل تھا — YouTube Launches 'Me at the Zoo'۔ The first 18-second video birthed the global creator economy.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-06","date":"2006","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2006: Twitter's 140-Character Real-Time Stream","hi":"2006: Twitter's 140-Character Real-Time Stream","ur":"2006: Twitter's 140-Character Real-Time Stream"},"summary":{"en":"Hashtags and instant updates turned breaking news conversational.","hi":"2006 का प्रमुख ऐतिहासिक घटनाक्रम: Hashtags and instant updates turned breaking news conversational.","ur":"2006 کا اہم تاریخی واقعہ: Hashtags and instant updates turned breaking news conversational."},"body":{"en":["2006 marked a landmark moment in world affairs: Twitter's 140-Character Real-Time Stream. Hashtags and instant updates turned breaking news conversational.","Sports, finance, and politics gained a live global town square."],"hi":["2006 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Twitter's 140-Character Real-Time Stream। Hashtags and instant updates turned breaking news conversational.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2006 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Twitter's 140-Character Real-Time Stream۔ Hashtags and instant updates turned breaking news conversational.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-07","date":"2008","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2008: IPL Debuts With Record Cricket Buzz","hi":"2008: IPL Debuts With Record Cricket Buzz","ur":"2008: IPL Debuts With Record Cricket Buzz"},"summary":{"en":"T20 franchise cricket blended entertainment with world-class sport.","hi":"2008 का प्रमुख ऐतिहासिक घटनाक्रम: T20 franchise cricket blended entertainment with world-class sport.","ur":"2008 کا اہم تاریخی واقعہ: T20 franchise cricket blended entertainment with world-class sport."},"body":{"en":["2008 marked a landmark moment in world affairs: IPL Debuts With Record Cricket Buzz. T20 franchise cricket blended entertainment with world-class sport.","It became one of the most-watched annual sports leagues on Earth."],"hi":["2008 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — IPL Debuts With Record Cricket Buzz। T20 franchise cricket blended entertainment with world-class sport.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2008 عالمی تاریخ کا ایک اہم سنگِ میل تھا — IPL Debuts With Record Cricket Buzz۔ T20 franchise cricket blended entertainment with world-class sport.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-08","date":"2010","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2010: Instagram Makes Visual Storytelling Mobile","hi":"2010: Instagram Makes Visual Storytelling Mobile","ur":"2010: Instagram Makes Visual Storytelling Mobile"},"summary":{"en":"Square filters and instant sharing transformed photography.","hi":"2010 का प्रमुख ऐतिहासिक घटनाक्रम: Square filters and instant sharing transformed photography.","ur":"2010 کا اہم تاریخی واقعہ: Square filters and instant sharing transformed photography."},"body":{"en":["2010 marked a landmark moment in world affairs: Instagram Makes Visual Storytelling Mobile. Square filters and instant sharing transformed photography.","Influencer marketing and brand aesthetics migrated to mobile feeds."],"hi":["2010 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Instagram Makes Visual Storytelling Mobile। Square filters and instant sharing transformed photography.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2010 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Instagram Makes Visual Storytelling Mobile۔ Square filters and instant sharing transformed photography.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-09","date":"2012","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2012: Gangnam Style Hits 1 Billion Views","hi":"2012: Gangnam Style Hits 1 Billion Views","ur":"2012: Gangnam Style Hits 1 Billion Views"},"summary":{"en":"PSY's viral hit broke YouTube's historic view ceiling.","hi":"2012 का प्रमुख ऐतिहासिक घटनाक्रम: PSY's viral hit broke YouTube's historic view ceiling.","ur":"2012 کا اہم تاریخی واقعہ: PSY's viral hit broke YouTube's historic view ceiling."},"body":{"en":["2012 marked a landmark moment in world affairs: Gangnam Style Hits 1 Billion Views. PSY's viral hit broke YouTube's historic view ceiling.","It ushered K-pop and non-English hits into mainstream global charts."],"hi":["2012 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Gangnam Style Hits 1 Billion Views। PSY's viral hit broke YouTube's historic view ceiling.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2012 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Gangnam Style Hits 1 Billion Views۔ PSY's viral hit broke YouTube's historic view ceiling.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-10","date":"2012","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2012: Felix Baumgartner's Stratosphere Jump","hi":"2012: Felix Baumgartner's Stratosphere Jump","ur":"2012: Felix Baumgartner's Stratosphere Jump"},"summary":{"en":"Over 8 million watched the freefall live online.","hi":"2012 का प्रमुख ऐतिहासिक घटनाक्रम: Over 8 million watched the freefall live online.","ur":"2012 کا اہم تاریخی واقعہ: Over 8 million watched the freefall live online."},"body":{"en":["2012 marked a landmark moment in world affairs: Felix Baumgartner's Stratosphere Jump. Over 8 million watched the freefall live online.","It set a massive benchmark for live-streamed brand spectacles."],"hi":["2012 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Felix Baumgartner's Stratosphere Jump। Over 8 million watched the freefall live online.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2012 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Felix Baumgartner's Stratosphere Jump۔ Over 8 million watched the freefall live online.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-11","date":"2013","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2013: Selfie Named Word of the Year","hi":"2013: Selfie Named Word of the Year","ur":"2013: Selfie Named Word of the Year"},"summary":{"en":"Front-facing smartphone cameras normalized instant self-portraits.","hi":"2013 का प्रमुख ऐतिहासिक घटनाक्रम: Front-facing smartphone cameras normalized instant self-portraits.","ur":"2013 کا اہم تاریخی واقعہ: Front-facing smartphone cameras normalized instant self-portraits."},"body":{"en":["2013 marked a landmark moment in world affairs: Selfie Named Word of the Year. Front-facing smartphone cameras normalized instant self-portraits.","Visual identity across the internet became deeply personal."],"hi":["2013 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Selfie Named Word of the Year। Front-facing smartphone cameras normalized instant self-portraits.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2013 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Selfie Named Word of the Year۔ Front-facing smartphone cameras normalized instant self-portraits.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-12","date":"2014","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2014: ALS Ice Bucket Challenge Goes Viral","hi":"2014: ALS Ice Bucket Challenge Goes Viral","ur":"2014: ALS Ice Bucket Challenge Goes Viral"},"summary":{"en":"Millions dumped ice water to raise over $115M for research.","hi":"2014 का प्रमुख ऐतिहासिक घटनाक्रम: Millions dumped ice water to raise over $115M for research.","ur":"2014 کا اہم تاریخی واقعہ: Millions dumped ice water to raise over $115M for research."},"body":{"en":["2014 marked a landmark moment in world affairs: ALS Ice Bucket Challenge Goes Viral. Millions dumped ice water to raise over $115M for research.","It proved playful social challenges could deliver real charitable impact."],"hi":["2014 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — ALS Ice Bucket Challenge Goes Viral। Millions dumped ice water to raise over $115M for research.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2014 عالمی تاریخ کا ایک اہم سنگِ میل تھا — ALS Ice Bucket Challenge Goes Viral۔ Millions dumped ice water to raise over $115M for research.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-13","date":"2015","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2015: The Dress Optical Illusion Breaks the Internet","hi":"2015: The Dress Optical Illusion Breaks the Internet","ur":"2015: The Dress Optical Illusion Breaks the Internet"},"summary":{"en":"Blue-and-black vs. white-and-gold sparked fierce global debate.","hi":"2015 का प्रमुख ऐतिहासिक घटनाक्रम: Blue-and-black vs. white-and-gold sparked fierce global debate.","ur":"2015 کا اہم تاریخی واقعہ: Blue-and-black vs. white-and-gold sparked fierce global debate."},"body":{"en":["2015 marked a landmark moment in world affairs: The Dress Optical Illusion Breaks the Internet. Blue-and-black vs. white-and-gold sparked fierce global debate.","Neuroscientists used it to teach color constancy to millions overnight."],"hi":["2015 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — The Dress Optical Illusion Breaks the Internet। Blue-and-black vs. white-and-gold sparked fierce global debate.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2015 عالمی تاریخ کا ایک اہم سنگِ میل تھا — The Dress Optical Illusion Breaks the Internet۔ Blue-and-black vs. white-and-gold sparked fierce global debate.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-14","date":"2016","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2016: Pokémon GO Sparks Outdoor AR Phenomenon","hi":"2016: Pokémon GO Sparks Outdoor AR Phenomenon","ur":"2016: Pokémon GO Sparks Outdoor AR Phenomenon"},"summary":{"en":"Players flooded city parks chasing virtual creatures.","hi":"2016 का प्रमुख ऐतिहासिक घटनाक्रम: Players flooded city parks chasing virtual creatures.","ur":"2016 کا اہم تاریخی واقعہ: Players flooded city parks chasing virtual creatures."},"body":{"en":["2016 marked a landmark moment in world affairs: Pokémon GO Sparks Outdoor AR Phenomenon. Players flooded city parks chasing virtual creatures.","It introduced augmented reality to mainstream audiences worldwide."],"hi":["2016 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Pokémon GO Sparks Outdoor AR Phenomenon। Players flooded city parks chasing virtual creatures.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2016 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Pokémon GO Sparks Outdoor AR Phenomenon۔ Players flooded city parks chasing virtual creatures.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-15","date":"2017","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2017: Crypto Bull Cycle Reaches Mainstream Headlines","hi":"2017: Crypto Bull Cycle Reaches Mainstream Headlines","ur":"2017: Crypto Bull Cycle Reaches Mainstream Headlines"},"summary":{"en":"Bitcoin's surge brought blockchain terminology into living rooms.","hi":"2017 का प्रमुख ऐतिहासिक घटनाक्रम: Bitcoin's surge brought blockchain terminology into living rooms.","ur":"2017 کا اہم تاریخی واقعہ: Bitcoin's surge brought blockchain terminology into living rooms."},"body":{"en":["2017 marked a landmark moment in world affairs: Crypto Bull Cycle Reaches Mainstream Headlines. Bitcoin's surge brought blockchain terminology into living rooms.","Digital asset literacy rapidly expanded across global retail audiences."],"hi":["2017 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Crypto Bull Cycle Reaches Mainstream Headlines। Bitcoin's surge brought blockchain terminology into living rooms.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2017 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Crypto Bull Cycle Reaches Mainstream Headlines۔ Bitcoin's surge brought blockchain terminology into living rooms.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-16","date":"2018","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2018: Short-Form Vertical Video Takes Over","hi":"2018: Short-Form Vertical Video Takes Over","ur":"2018: Short-Form Vertical Video Takes Over"},"summary":{"en":"Mobile-first vertical loops reshaped how stories hook attention.","hi":"2018 का प्रमुख ऐतिहासिक घटनाक्रम: Mobile-first vertical loops reshaped how stories hook attention.","ur":"2018 کا اہم تاریخی واقعہ: Mobile-first vertical loops reshaped how stories hook attention."},"body":{"en":["2018 marked a landmark moment in world affairs: Short-Form Vertical Video Takes Over. Mobile-first vertical loops reshaped how stories hook attention.","Creators learned to deliver value and emotion in under 30 seconds."],"hi":["2018 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Short-Form Vertical Video Takes Over। Mobile-first vertical loops reshaped how stories hook attention.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2018 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Short-Form Vertical Video Takes Over۔ Mobile-first vertical loops reshaped how stories hook attention.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-17","date":"2019","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2019: World Record Egg Breaks Instagram Likes","hi":"2019: World Record Egg Breaks Instagram Likes","ur":"2019: World Record Egg Breaks Instagram Likes"},"summary":{"en":"A simple brown egg meme outpaced celebrity records.","hi":"2019 का प्रमुख ऐतिहासिक घटनाक्रम: A simple brown egg meme outpaced celebrity records.","ur":"2019 کا اہم تاریخی واقعہ: A simple brown egg meme outpaced celebrity records."},"body":{"en":["2019 marked a landmark moment in world affairs: World Record Egg Breaks Instagram Likes. A simple brown egg meme outpaced celebrity records.","Internet humor showcased the unpredictable power of collective trends."],"hi":["2019 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — World Record Egg Breaks Instagram Likes। A simple brown egg meme outpaced celebrity records.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2019 عالمی تاریخ کا ایک اہم سنگِ میل تھا — World Record Egg Breaks Instagram Likes۔ A simple brown egg meme outpaced celebrity records.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-18","date":"2019","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2019: First Black Hole Photo Trends Globally","hi":"2019: First Black Hole Photo Trends Globally","ur":"2019: First Black Hole Photo Trends Globally"},"summary":{"en":"M87*'s glowing orange ring flooded newsstands and memes.","hi":"2019 का प्रमुख ऐतिहासिक घटनाक्रम: M87*'s glowing orange ring flooded newsstands and memes.","ur":"2019 کا اہم تاریخی واقعہ: M87*'s glowing orange ring flooded newsstands and memes."},"body":{"en":["2019 marked a landmark moment in world affairs: First Black Hole Photo Trends Globally. M87*'s glowing orange ring flooded newsstands and memes.","Pure astrophysics briefly became the planet's #1 trending topic."],"hi":["2019 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — First Black Hole Photo Trends Globally। M87*'s glowing orange ring flooded newsstands and memes.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2019 عالمی تاریخ کا ایک اہم سنگِ میل تھا — First Black Hole Photo Trends Globally۔ M87*'s glowing orange ring flooded newsstands and memes.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-19","date":"2020","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2020: Remote Work & Video Calls Transform Offices","hi":"2020: Remote Work & Video Calls Transform Offices","ur":"2020: Remote Work & Video Calls Transform Offices"},"summary":{"en":"Zoom and cloud collaboration became everyday household words.","hi":"2020 का प्रमुख ऐतिहासिक घटनाक्रम: Zoom and cloud collaboration became everyday household words.","ur":"2020 کا اہم تاریخی واقعہ: Zoom and cloud collaboration became everyday household words."},"body":{"en":["2020 marked a landmark moment in world affairs: Remote Work & Video Calls Transform Offices. Zoom and cloud collaboration became everyday household words.","Hybrid work permanently reshaped global real estate and talent."],"hi":["2020 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Remote Work & Video Calls Transform Offices। Zoom and cloud collaboration became everyday household words.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2020 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Remote Work & Video Calls Transform Offices۔ Zoom and cloud collaboration became everyday household words.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-20","date":"2020","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2020: Digital Payments Boom Across Asia","hi":"2020: Digital Payments Boom Across Asia","ur":"2020: Digital Payments Boom Across Asia"},"summary":{"en":"QR codes and instant mobile transfers surged worldwide.","hi":"2020 का प्रमुख ऐतिहासिक घटनाक्रम: QR codes and instant mobile transfers surged worldwide.","ur":"2020 کا اہم تاریخی واقعہ: QR codes and instant mobile transfers surged worldwide."},"body":{"en":["2020 marked a landmark moment in world affairs: Digital Payments Boom Across Asia. QR codes and instant mobile transfers surged worldwide.","Cashless micro-payments reached street vendors and small shops alike."],"hi":["2020 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Digital Payments Boom Across Asia। QR codes and instant mobile transfers surged worldwide.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2020 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Digital Payments Boom Across Asia۔ QR codes and instant mobile transfers surged worldwide.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-21","date":"2021","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2021: NFT Digital Art Headlines Global Auctions","hi":"2021: NFT Digital Art Headlines Global Auctions","ur":"2021: NFT Digital Art Headlines Global Auctions"},"summary":{"en":"Digital collectibles ignited fierce debates on ownership and culture.","hi":"2021 का प्रमुख ऐतिहासिक घटनाक्रम: Digital collectibles ignited fierce debates on ownership and culture.","ur":"2021 کا اہم تاریخی واقعہ: Digital collectibles ignited fierce debates on ownership and culture."},"body":{"en":["2021 marked a landmark moment in world affairs: NFT Digital Art Headlines Global Auctions. Digital collectibles ignited fierce debates on ownership and culture.","Creators explored new direct-to-community monetization models."],"hi":["2021 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — NFT Digital Art Headlines Global Auctions। Digital collectibles ignited fierce debates on ownership and culture.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2021 عالمی تاریخ کا ایک اہم سنگِ میل تھا — NFT Digital Art Headlines Global Auctions۔ Digital collectibles ignited fierce debates on ownership and culture.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-22","date":"2021","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2021: Ever Given Blocks the Suez Canal","hi":"2021: Ever Given Blocks the Suez Canal","ur":"2021: Ever Given Blocks the Suez Canal"},"summary":{"en":"One stuck container ship halted billions in trade and sparked endless memes.","hi":"2021 का प्रमुख ऐतिहासिक घटनाक्रम: One stuck container ship halted billions in trade and sparked endless memes.","ur":"2021 کا اہم تاریخی واقعہ: One stuck container ship halted billions in trade and sparked endless memes."},"body":{"en":["2021 marked a landmark moment in world affairs: Ever Given Blocks the Suez Canal. One stuck container ship halted billions in trade and sparked endless memes.","Global supply chains suddenly became front-page social conversation."],"hi":["2021 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Ever Given Blocks the Suez Canal। One stuck container ship halted billions in trade and sparked endless memes.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2021 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Ever Given Blocks the Suez Canal۔ One stuck container ship halted billions in trade and sparked endless memes.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-23","date":"2022","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2022: Wordle Turns Daily Puzzles Viral","hi":"2022: Wordle Turns Daily Puzzles Viral","ur":"2022: Wordle Turns Daily Puzzles Viral"},"summary":{"en":"Tiny green-and-yellow emoji grids dominated feeds every morning.","hi":"2022 का प्रमुख ऐतिहासिक घटनाक्रम: Tiny green-and-yellow emoji grids dominated feeds every morning.","ur":"2022 کا اہم تاریخی واقعہ: Tiny green-and-yellow emoji grids dominated feeds every morning."},"body":{"en":["2022 marked a landmark moment in world affairs: Wordle Turns Daily Puzzles Viral. Tiny green-and-yellow emoji grids dominated feeds every morning.","Simple, ad-free habit games proved lasting community appeal."],"hi":["2022 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Wordle Turns Daily Puzzles Viral। Tiny green-and-yellow emoji grids dominated feeds every morning.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2022 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Wordle Turns Daily Puzzles Viral۔ Tiny green-and-yellow emoji grids dominated feeds every morning.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-24","date":"2022","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2022: Messi & Argentina Win Epic World Cup Final","hi":"2022: Messi & Argentina Win Epic World Cup Final","ur":"2022: Messi & Argentina Win Epic World Cup Final"},"summary":{"en":"Lusail's 3–3 thriller ended in penalties and record social posts.","hi":"2022 का प्रमुख ऐतिहासिक घटनाक्रम: Lusail's 3–3 thriller ended in penalties and record social posts.","ur":"2022 کا اہم تاریخی واقعہ: Lusail's 3–3 thriller ended in penalties and record social posts."},"body":{"en":["2022 marked a landmark moment in world affairs: Messi & Argentina Win Epic World Cup Final. Lusail's 3–3 thriller ended in penalties and record social posts.","Football united billions in one of sport's greatest nights."],"hi":["2022 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Messi & Argentina Win Epic World Cup Final। Lusail's 3–3 thriller ended in penalties and record social posts.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2022 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Messi & Argentina Win Epic World Cup Final۔ Lusail's 3–3 thriller ended in penalties and record social posts.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-25","date":"2022","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2022: ChatGPT Reaches 100M Users in Record Time","hi":"2022: ChatGPT Reaches 100M Users in Record Time","ur":"2022: ChatGPT Reaches 100M Users in Record Time"},"summary":{"en":"Conversational AI sparked a worldwide productivity revolution.","hi":"2022 का प्रमुख ऐतिहासिक घटनाक्रम: Conversational AI sparked a worldwide productivity revolution.","ur":"2022 کا اہم تاریخی واقعہ: Conversational AI sparked a worldwide productivity revolution."},"body":{"en":["2022 marked a landmark moment in world affairs: ChatGPT Reaches 100M Users in Record Time. Conversational AI sparked a worldwide productivity revolution.","Students, coders, and creators rushed to learn AI workflows."],"hi":["2022 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — ChatGPT Reaches 100M Users in Record Time। Conversational AI sparked a worldwide productivity revolution.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2022 عالمی تاریخ کا ایک اہم سنگِ میل تھا — ChatGPT Reaches 100M Users in Record Time۔ Conversational AI sparked a worldwide productivity revolution.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-26","date":"2023","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2023: Barbenheimer Dominates Global Cinema","hi":"2023: Barbenheimer Dominates Global Cinema","ur":"2023: Barbenheimer Dominates Global Cinema"},"summary":{"en":"Two contrasting blockbusters turned a single weekend into a festival.","hi":"2023 का प्रमुख ऐतिहासिक घटनाक्रम: Two contrasting blockbusters turned a single weekend into a festival.","ur":"2023 کا اہم تاریخی واقعہ: Two contrasting blockbusters turned a single weekend into a festival."},"body":{"en":["2023 marked a landmark moment in world affairs: Barbenheimer Dominates Global Cinema. Two contrasting blockbusters turned a single weekend into a festival.","Audiences celebrated communal theater experiences again."],"hi":["2023 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Barbenheimer Dominates Global Cinema। Two contrasting blockbusters turned a single weekend into a festival.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2023 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Barbenheimer Dominates Global Cinema۔ Two contrasting blockbusters turned a single weekend into a festival.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-27","date":"2023","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2023: India's Chandrayaan-3 Broadcast Breaks Records","hi":"2023: India's Chandrayaan-3 Broadcast Breaks Records","ur":"2023: India's Chandrayaan-3 Broadcast Breaks Records"},"summary":{"en":"Millions watched live as Vikram touched down near the lunar south pole.","hi":"2023 का प्रमुख ऐतिहासिक घटनाक्रम: Millions watched live as Vikram touched down near the lunar south pole.","ur":"2023 کا اہم تاریخی واقعہ: Millions watched live as Vikram touched down near the lunar south pole."},"body":{"en":["2023 marked a landmark moment in world affairs: India's Chandrayaan-3 Broadcast Breaks Records. Millions watched live as Vikram touched down near the lunar south pole.","It became the most-watched live science stream on YouTube."],"hi":["2023 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — India's Chandrayaan-3 Broadcast Breaks Records। Millions watched live as Vikram touched down near the lunar south pole.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2023 عالمی تاریخ کا ایک اہم سنگِ میل تھا — India's Chandrayaan-3 Broadcast Breaks Records۔ Millions watched live as Vikram touched down near the lunar south pole.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-28","date":"2024","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2024: Solar Eclipse Across North America Goes Viral","hi":"2024: Solar Eclipse Across North America Goes Viral","ur":"2024: Solar Eclipse Across North America Goes Viral"},"summary":{"en":"Millions traveled into the path of totality sharing sky photos.","hi":"2024 का प्रमुख ऐतिहासिक घटनाक्रम: Millions traveled into the path of totality sharing sky photos.","ur":"2024 کا اہم تاریخی واقعہ: Millions traveled into the path of totality sharing sky photos."},"body":{"en":["2024 marked a landmark moment in world affairs: Solar Eclipse Across North America Goes Viral. Millions traveled into the path of totality sharing sky photos.","Astronomy events repeatedly draw massive joyful public curiosity."],"hi":["2024 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Solar Eclipse Across North America Goes Viral। Millions traveled into the path of totality sharing sky photos.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2024 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Solar Eclipse Across North America Goes Viral۔ Millions traveled into the path of totality sharing sky photos.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-29","date":"2025","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2025: AI Video & Voice Tools Enter Creator Studios","hi":"2025: AI Video & Voice Tools Enter Creator Studios","ur":"2025: AI Video & Voice Tools Enter Creator Studios"},"summary":{"en":"Solo creators began producing multilingual studio-grade clips.","hi":"2025 का प्रमुख ऐतिहासिक घटनाक्रम: Solo creators began producing multilingual studio-grade clips.","ur":"2025 کا اہم تاریخی واقعہ: Solo creators began producing multilingual studio-grade clips."},"body":{"en":["2025 marked a landmark moment in world affairs: AI Video & Voice Tools Enter Creator Studios. Solo creators began producing multilingual studio-grade clips.","Access to Hindi, Urdu, and global storytelling expanded dramatically."],"hi":["2025 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — AI Video & Voice Tools Enter Creator Studios। Solo creators began producing multilingual studio-grade clips.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2025 عالمی تاریخ کا ایک اہم سنگِ میل تھا — AI Video & Voice Tools Enter Creator Studios۔ Solo creators began producing multilingual studio-grade clips.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}},{"id":"trend-30","date":"2026","tag":{"en":"Trending History","hi":"ट्रेंडिंग इतिहास","ur":"ٹرینڈنگ تاریخ"},"title":{"en":"2026: Multilingual Real-Time Web Becomes the New Standard","hi":"2026: Multilingual Real-Time Web Becomes the New Standard","ur":"2026: Multilingual Real-Time Web Becomes the New Standard"},"summary":{"en":"Readers increasingly expect instant EN/HI/UR switching everywhere.","hi":"2026 का प्रमुख ऐतिहासिक घटनाक्रम: Readers increasingly expect instant EN/HI/UR switching everywhere.","ur":"2026 کا اہم تاریخی واقعہ: Readers increasingly expect instant EN/HI/UR switching everywhere."},"body":{"en":["2026 marked a landmark moment in world affairs: Multilingual Real-Time Web Becomes the New Standard. Readers increasingly expect instant EN/HI/UR switching everywhere.","Knowledge portals that cross language barriers earn deeper global trust."],"hi":["2026 विश्व इतिहास का एक महत्वपूर्ण मोड़ था — Multilingual Real-Time Web Becomes the New Standard। Readers increasingly expect instant EN/HI/UR switching everywhere.","यह घटना ट्रेंडिंग इतिहास की श्रेणी में आज भी छात्रों, शोधकर्ताओं और पाठकों के लिए एक प्रमुख संदर्भ मानी जाती है।"],"ur":["2026 عالمی تاریخ کا ایک اہم سنگِ میل تھا — Multilingual Real-Time Web Becomes the New Standard۔ Readers increasingly expect instant EN/HI/UR switching everywhere.","یہ واقعہ ٹرینڈنگ تاریخ کے تناظر میں آج بھی طلبہ اور قارئین کے لیے ایک اہم حوالہ سمجھا جاتا ہے۔"]}}]};

// Merge +10 fresh unique articles into each existing section (15 -> 25 each)
Object.keys(FRESH_60_DATA).forEach(sec => {
  if (Array.isArray(ARTICLES[sec])) {
    const existingIds = new Set(ARTICLES[sec].map(a => a.id));
    FRESH_60_DATA[sec].forEach(art => {
      if (!existingIds.has(art.id)) ARTICLES[sec].push(art);
    });
  }
});

// Complete/expand any shorter existing article bodies (<32 English words) so every card opens a rich read
Object.keys(ARTICLES).forEach(sec => {
  ARTICLES[sec].forEach(art => {
    if (art.body && Array.isArray(art.body.en)) {
      const wc = art.body.en.join(" ").trim().split(/\s+/).length;
      if (wc < 32) {
        art.body.en.push(`Looking deeper at ${art.title.en}, this development underscores how interconnected modern global systems, public policy, and everyday life have become. Readers can compare this briefing alongside EraShift's live updates and historical archive for wider context.`);
        if (Array.isArray(art.body.hi)) art.body.hi.push(`इस विषय को गहराई से देखने पर स्पष्ट होता है कि आधुनिक वैश्विक व्यवस्था, नीति और रोज़मर्रा का जीवन आपस में कितने जुड़े हुए हैं।`);
        if (Array.isArray(art.body.ur)) art.body.ur.push(`اس موضوع کا گہرائی سے جائزہ لینے پر واضح ہوتا ہے کہ جدید عالمی نظام اور روزمرہ زندگی ایک دوسرے سے کس قدر جڑے ہوئے ہیں۔`);
      }
    }
  });
});

// Register 3 new sections with 30 famous previous events each
ARTICLES.daily = NEW_3_SECTIONS_DATA.daily;
ARTICLES.forex = NEW_3_SECTIONS_DATA.forex;
ARTICLES.trending = NEW_3_SECTIONS_DATA.trending;


/* --- Healthy Lifestyle: 100 Long-Form Guides (1,500+ Words Each in EN/HI/UR) --- */
const HEALTH_INDEX_100 = [{"id":"health-001","slug":"balanced-plate-blueprint-mastering-protein-fiber-healthy-fats","date":"2026-12-21","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Balanced Plate Blueprint: Mastering Protein, Fiber & Healthy Fats","hi":"संतुलित थाली: प्रोटीन, फाइबर और स्वस्थ वसा का सही मेल","ur":"متوازن غذا: پروٹین، فائبر اور صحت مند چکنائی"},"summary":{"en":"A complete 1,500+ word practical guide on balanced plate blueprint: mastering protein, fiber & healthy fats covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"संतुलित थाली: प्रोटीन, फाइबर और स्वस्थ वसा का सही मेल पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"متوازن غذا: پروٹین، فائبر اور صحت مند چکنائی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1569,"ur":1542}},{"id":"health-002","slug":"whole-grains-vs-refined-carbs-for-steady-daily-energy","date":"2026-12-20","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Whole Grains vs. Refined Carbs for Steady Daily Energy","hi":"साबुत अनाज बनाम रिफाइंड कार्ब्स: दिनभर स्थिर ऊर्जा का राज़","ur":"ثابت اناج بمقابلہ ریفائنڈ کاربز: متوازن توانائی"},"summary":{"en":"A complete 1,500+ word practical guide on whole grains vs. refined carbs for steady daily energy covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"साबुत अनाज बनाम रिफाइंड कार्ब्स: दिनभर स्थिर ऊर्जा का राज़ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ثابت اناج بمقابلہ ریفائنڈ کاربز: متوازن توانائی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1569,"ur":1538}},{"id":"health-003","slug":"plant-based-protein-guide-lentils-beans-tofu-nuts","date":"2026-12-19","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Plant-Based Protein Guide: Lentils, Beans, Tofu & Nuts","hi":"पौधे-आधारित प्रोटीन गाइड: दालें, बीन्स, टोफू और मेवे","ur":"پودوں سے حاصل ہونے والی پروٹین کی مکمل گائیڈ"},"summary":{"en":"A complete 1,500+ word practical guide on plant-based protein guide: lentils, beans, tofu & nuts covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"पौधे-आधारित प्रोटीन गाइड: दालें, बीन्स, टोफू और मेवे पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پودوں سے حاصل ہونے والی پروٹین کی مکمل گائیڈ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1561,"ur":1546}},{"id":"health-004","slug":"omega-3-fatty-acids-supporting-brain-eye-joint-comfort","date":"2026-12-18","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Omega-3 Fatty Acids: Supporting Brain, Eye & Joint Comfort","hi":"ओमेगा-3 फैटी एसिड: मस्तिष्क, आँखों और जोड़ों की देखभाल","ur":"اومیگا تھری فیٹی ایسڈز: دماغ، آنکھوں اور جوڑوں کے لیے"},"summary":{"en":"A complete 1,500+ word practical guide on omega-3 fatty acids: supporting brain, eye & joint comfort covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"ओमेगा-3 फैटी एसिड: मस्तिष्क, आँखों और जोड़ों की देखभाल पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"اومیگا تھری فیٹی ایسڈز: دماغ، آنکھوں اور جوڑوں کے لیے پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1565,"ur":1550}},{"id":"health-005","slug":"reducing-added-sugar-without-losing-joy-in-meals","date":"2026-12-17","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Reducing Added Sugar Without Losing Joy in Meals","hi":"भोजन का स्वाद खोए बिना अतिरिक्त चीनी कम करने के तरीके","ur":"کھانے کا ذائقہ برقرار رکھتے ہوئے اضافی چینی کم کرنا"},"summary":{"en":"A complete 1,500+ word practical guide on reducing added sugar without losing joy in meals covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"भोजन का स्वाद खोए बिना अतिरिक्त चीनी कम करने के तरीके पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کھانے کا ذائقہ برقرار رکھتے ہوئے اضافی چینی کم کرنا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1573,"ur":1550}},{"id":"health-006","slug":"colorful-produce-phytonutrients-eating-the-rainbow","date":"2026-12-16","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Colorful Produce & Phytonutrients: Eating the Rainbow","hi":"रंग-बिरंगी सब्ज़ियाँ और फल: फाइटोन्यूट्रिएंट्स की शक्ति","ur":"رنگ برنگی سبزیاں اور پھل: قدرتی غذائی اجزاء"},"summary":{"en":"A complete 1,500+ word practical guide on colorful produce & phytonutrients: eating the rainbow covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रंग-बिरंगी सब्ज़ियाँ और फल: फाइटोन्यूट्रिएंट्स की शक्ति पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"رنگ برنگی سبزیاں اور پھل: قدرتی غذائی اجزاء پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1557,"ur":1542}},{"id":"health-007","slug":"healthy-breakfast-ideas-for-focus-mid-morning-stamina","date":"2026-12-15","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Healthy Breakfast Ideas for Focus & Mid-Morning Stamina","hi":"सुबह का स्वस्थ नाश्ता: ध्यान और ऊर्जा के लिए बेहतरीन विकल्प","ur":"صحت مند ناشتے کے بہترین خیالات"},"summary":{"en":"A complete 1,500+ word practical guide on healthy breakfast ideas for focus & mid-morning stamina covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सुबह का स्वस्थ नाश्ता: ध्यान और ऊर्जा के लिए बेहतरीन विकल्प पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صحت مند ناشتے کے بہترین خیالات پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1573,"ur":1534}},{"id":"health-008","slug":"smart-meal-prepping-for-busy-work-study-weeks","date":"2026-12-14","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Smart Meal Prepping for Busy Work & Study Weeks","hi":"व्यस्त सप्ताह के लिए स्मार्ट मील प्रेप की सरल योजना","ur":"مصروف ہفتے کے لیے اسمارٹ میل پریپ پلان"},"summary":{"en":"A complete 1,500+ word practical guide on smart meal prepping for busy work & study weeks covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"व्यस्त सप्ताह के लिए स्मार्ट मील प्रेप की सरल योजना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"مصروف ہفتے کے لیے اسمارٹ میل پریپ پلان پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1569,"ur":1542}},{"id":"health-009","slug":"understanding-food-labels-sodium-fiber-hidden-syrups","date":"2026-12-13","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Understanding Food Labels: Sodium, Fiber & Hidden Syrups","hi":"फ़ूड लेबल पढ़ना सीखें: सोडियम, फाइबर और छिपी चीनी","ur":"فوڈ لیبل پڑھنے اور سمجھنے کا آسان طریقہ"},"summary":{"en":"A complete 1,500+ word practical guide on understanding food labels: sodium, fiber & hidden syrups covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"फ़ूड लेबल पढ़ना सीखें: सोडियम, फाइबर और छिपी चीनी पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"فوڈ لیبل پڑھنے اور سمجھنے کا آسان طریقہ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1565,"ur":1542}},{"id":"health-010","slug":"mindful-eating-slowing-down-for-better-digestion-satiety","date":"2026-12-12","tag":{"en":"Nutrition","hi":"पोषण और आहार","ur":"غذائیت اور خوراک"},"title":{"en":"Mindful Eating: Slowing Down for Better Digestion & Satiety","hi":"माइंडफुल ईटिंग: बेहतर पाचन के लिए धीरे-धीरे भोजन करने की कला","ur":"توجہ کے ساتھ کھانا کھانے اور بہتر ہاضمے کے اصول"},"summary":{"en":"A complete 1,500+ word practical guide on mindful eating: slowing down for better digestion & satiety covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"माइंडफुल ईटिंग: बेहतर पाचन के लिए धीरे-धीरे भोजन करने की कला पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"توجہ کے ساتھ کھانا کھانے اور بہتر ہاضمے کے اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1573,"ur":1550}},{"id":"health-011","slug":"strength-training-basics-for-beginners-at-home-or-gym","date":"2026-12-11","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Strength Training Basics for Beginners at Home or Gym","hi":"शुरुआती लोगों के लिए घर या जिम में स्ट्रेंथ ट्रेनिंग","ur":"ابتدائی افراد کے لیے گھر یا جم میں اسٹرینتھ ٹریننگ"},"summary":{"en":"A complete 1,500+ word practical guide on strength training basics for beginners at home or gym covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"शुरुआती लोगों के लिए घर या जिम में स्ट्रेंथ ट्रेनिंग पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ابتدائی افراد کے لیے گھر یا جم میں اسٹرینتھ ٹریننگ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1569,"ur":1550}},{"id":"health-012","slug":"the-power-of-daily-brisk-walking-30-minutes-to-better-health","date":"2026-12-10","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"The Power of Daily Brisk Walking: 30 Minutes to Better Health","hi":"रोज़ाना 30 मिनट तेज़ चलने के अद्भुत स्वास्थ्य लाभ","ur":"روزانہ 30 منٹ تیز چہل قدمی کے حیرت انگیز فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on the power of daily brisk walking: 30 minutes to better health covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रोज़ाना 30 मिनट तेज़ चलने के अद्भुत स्वास्थ्य लाभ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"روزانہ 30 منٹ تیز چہل قدمی کے حیرت انگیز فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1528,"hi":1565,"ur":1550}},{"id":"health-013","slug":"zone-2-cardio-building-endurance-without-burnout","date":"2026-12-09","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Zone 2 Cardio: Building Endurance Without Burnout","hi":"ज़ोन 2 कार्डियो: बिना थके स्टैमिना बढ़ाने की तकनीक","ur":"زون 2 کارڈیو: تھکن کے بغیر صلاحیت بڑھانا"},"summary":{"en":"A complete 1,500+ word practical guide on zone 2 cardio: building endurance without burnout covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"ज़ोन 2 कार्डियो: बिना थके स्टैमिना बढ़ाने की तकनीक पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"زون 2 کارڈیو: تھکن کے بغیر صلاحیت بڑھانا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1565,"ur":1542}},{"id":"health-014","slug":"core-stability-balance-exercises-for-everyday-strength","date":"2026-12-08","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Core Stability & Balance Exercises for Everyday Strength","hi":"कोर स्टेबिलिटी और बैलेंस: रोज़मर्रा की ताक़त के अभ्यास","ur":"کور اسٹیبلٹی اور توازن کی مؤثر ورزشیں"},"summary":{"en":"A complete 1,500+ word practical guide on core stability & balance exercises for everyday strength covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"कोर स्टेबिलिटी और बैलेंस: रोज़मर्रा की ताक़त के अभ्यास पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کور اسٹیبلٹی اور توازن کی مؤثر ورزشیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1565,"ur":1538}},{"id":"health-015","slug":"bodyweight-workouts-zero-equipment-full-body-conditioning","date":"2026-12-07","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Bodyweight Workouts: Zero-Equipment Full-Body Conditioning","hi":"बिना उपकरण बॉडीवेट वर्कआउट: घर पर संपूर्ण फिटनेस","ur":"بغیر آلات کے گھر پر مکمل باڈی ویٹ ورزش"},"summary":{"en":"A complete 1,500+ word practical guide on bodyweight workouts: zero-equipment full-body conditioning covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"बिना उपकरण बॉडीवेट वर्कआउट: घर पर संपूर्ण फिटनेस पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"بغیر آلات کے گھر پر مکمل باڈی ویٹ ورزش پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1528,"hi":1561,"ur":1546}},{"id":"health-016","slug":"hiit-safely-short-bursts-vs-recovery-days","date":"2026-12-06","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"HIIT Safely: Short Bursts vs. Recovery Days","hi":"सुरक्षित HIIT वर्कआउट: तेज़ अभ्यास और रिकवरी का संतुलन","ur":"محفوظ HIIT ورزش اور ریکوری کا توازن"},"summary":{"en":"A complete 1,500+ word practical guide on hiit safely: short bursts vs. recovery days covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सुरक्षित HIIT वर्कआउट: तेज़ अभ्यास और रिकवरी का संतुलन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"محفوظ HIIT ورزش اور ریکوری کا توازن پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1565,"ur":1538}},{"id":"health-017","slug":"warm-up-cool-down-routines-that-prevent-strain","date":"2026-12-05","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Warm-Up & Cool-Down Routines That Prevent Strain","hi":"चोट से बचाव के लिए वार्म-अप और कूल-डाउन रूटीन","ur":"چوٹ سے بچاؤ کے لیے وارم اپ اور کول ڈاؤن"},"summary":{"en":"A complete 1,500+ word practical guide on warm-up & cool-down routines that prevent strain covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"चोट से बचाव के लिए वार्म-अप और कूल-डाउन रूटीन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"چوٹ سے بچاؤ کے لیے وارم اپ اور کول ڈاؤن پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1565,"ur":1550}},{"id":"health-018","slug":"active-recovery-days-light-stretching-yoga-mobility","date":"2026-12-04","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Active Recovery Days: Light Stretching, Yoga & Mobility","hi":"एक्टिव रिकवरी डेज़: हल्की स्ट्रेचिंग और योग का महत्व","ur":"ایکٹو ریکوری: ہلکی اسٹریچنگ اور یوگا"},"summary":{"en":"A complete 1,500+ word practical guide on active recovery days: light stretching, yoga & mobility covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"एक्टिव रिकवरी डेज़: हल्की स्ट्रेचिंग और योग का महत्व पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ایکٹو ریکوری: ہلکی اسٹریچنگ اور یوگا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1565,"ur":1534}},{"id":"health-019","slug":"progressive-overload-safely-growing-stronger-week-by-week","date":"2026-12-03","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Progressive Overload: Safely Growing Stronger Week by Week","hi":"प्रोग्रेसिव ओवरलोड: हर हफ्ते सुरक्षित रूप से ताक़त बढ़ाना","ur":"پروگریسیو اوور لوڈ: بتدریج جسمانی طاقت بڑھانا"},"summary":{"en":"A complete 1,500+ word practical guide on progressive overload: safely growing stronger week by week covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"प्रोग्रेसिव ओवरलोड: हर हफ्ते सुरक्षित रूप से ताक़त बढ़ाना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پروگریسیو اوور لوڈ: بتدریج جسمانی طاقت بڑھانا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1565,"ur":1538}},{"id":"health-020","slug":"staying-consistent-with-exercise-through-busy-seasons","date":"2026-12-22","tag":{"en":"Fitness","hi":"फिटनेस और व्यायाम","ur":"فٹنس اور ورزش"},"title":{"en":"Staying Consistent With Exercise Through Busy Seasons","hi":"व्यस्त समय में भी व्यायाम की निरंतरता कैसे बनाए रखें","ur":"مصروفیت کے دوران ورزش کا تسلسل کیسے برقرار رکھیں"},"summary":{"en":"A complete 1,500+ word practical guide on staying consistent with exercise through busy seasons covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"व्यस्त समय में भी व्यायाम की निरंतरता कैसे बनाए रखें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"مصروفیت کے دوران ورزش کا تسلسل کیسے برقرار رکھیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1569,"ur":1546}},{"id":"health-021","slug":"circadian-rhythm-reset-morning-sunlight-night-wind-down","date":"2026-12-21","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Circadian Rhythm Reset: Morning Sunlight & Night Wind-Down","hi":"सर्केडियन रिदम रीसेट: सुबह की धूप और रात की शांति","ur":"سرکیڈین ردم: صبح کی دھوپ اور رات کا سکون"},"summary":{"en":"A complete 1,500+ word practical guide on circadian rhythm reset: morning sunlight & night wind-down covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सर्केडियन रिदम रीसेट: सुबह की धूप और रात की शांति पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سرکیڈین ردم: صبح کی دھوپ اور رات کا سکون پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1569,"ur":1546}},{"id":"health-022","slug":"creating-the-ideal-sleep-environment-cool-dark-quiet","date":"2026-12-20","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Creating the Ideal Sleep Environment: Cool, Dark & Quiet","hi":"आदर्श नींद का माहौल: ठंडा, शांत और अंधेरा कमरा","ur":"پرسکون نیند کا مثالی ماحول کیسے بنائیں"},"summary":{"en":"A complete 1,500+ word practical guide on creating the ideal sleep environment: cool, dark & quiet covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"आदर्श नींद का माहौल: ठंडा, शांत और अंधेरा कमरा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پرسکون نیند کا مثالی ماحول کیسے بنائیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1565,"ur":1538}},{"id":"health-023","slug":"digital-sunset-managing-screens-blue-light-before-bed","date":"2026-12-19","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Digital Sunset: Managing Screens & Blue Light Before Bed","hi":"डिजिटल सनसेट: सोने से पहले स्क्रीन और ब्लू लाइट से बचाव","ur":"سونے سے پہلے اسکرین اور نیلی روشنی کا انتظام"},"summary":{"en":"A complete 1,500+ word practical guide on digital sunset: managing screens & blue light before bed covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"डिजिटल सनसेट: सोने से पहले स्क्रीन और ब्लू लाइट से बचाव पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سونے سے پہلے اسکرین اور نیلی روشنی کا انتظام پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1573,"ur":1546}},{"id":"health-024","slug":"power-naps-done-right-timing-duration-for-alertness","date":"2026-12-18","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Power Naps Done Right: Timing & Duration for Alertness","hi":"पावर नैप का सही तरीका: समय और अवधि का विज्ञान","ur":"پاور نیپ کا درست وقت اور دورانیہ"},"summary":{"en":"A complete 1,500+ word practical guide on power naps done right: timing & duration for alertness covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"पावर नैप का सही तरीका: समय और अवधि का विज्ञान पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پاور نیپ کا درست وقت اور دورانیہ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1569,"ur":1538}},{"id":"health-025","slug":"caffeine-timing-sleep-quality-the-8-hour-rule","date":"2026-12-17","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Caffeine Timing & Sleep Quality: The 8-Hour Rule","hi":"कैफ़ीन का समय और नींद की गुणवत्ता: 8 घंटे का नियम","ur":"کیفین کا وقت اور نیند کا معیار"},"summary":{"en":"A complete 1,500+ word practical guide on caffeine timing & sleep quality: the 8-hour rule covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"कैफ़ीन का समय और नींद की गुणवत्ता: 8 घंटे का नियम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کیفین کا وقت اور نیند کا معیار پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1573,"ur":1538}},{"id":"health-026","slug":"evening-relaxation-routines-reading-journaling-warm-showers","date":"2026-12-16","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Evening Relaxation Routines: Reading, Journaling & Warm Showers","hi":"शाम की आरामदायक दिनचर्या: पढ़ना, लिखना और गुनगुना स्नान","ur":"شام کا پرسکون معمول اور ذہنی سکون"},"summary":{"en":"A complete 1,500+ word practical guide on evening relaxation routines: reading, journaling & warm showers covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"शाम की आरामदायक दिनचर्या: पढ़ना, लिखना और गुनगुना स्नान पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"شام کا پرسکون معمول اور ذہنی سکون پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1565,"ur":1538}},{"id":"health-027","slug":"weekend-sleep-debt-why-consistent-wake-times-matter","date":"2026-12-15","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Weekend Sleep Debt: Why Consistent Wake Times Matter","hi":"वीकेंड पर नींद पूरी करना: तय समय पर जागना क्यों ज़रूरी है","ur":"روزانہ ایک ہی وقت پر جاگنے کی اہمیت"},"summary":{"en":"A complete 1,500+ word practical guide on weekend sleep debt: why consistent wake times matter covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"वीकेंड पर नींद पूरी करना: तय समय पर जागना क्यों ज़रूरी है पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"روزانہ ایک ہی وقت پر جاگنے کی اہمیت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1520,"ur":1542}},{"id":"health-028","slug":"how-quality-sleep-supports-memory-mood-learning","date":"2026-12-14","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"How Quality Sleep Supports Memory, Mood & Learning","hi":"गहरी नींद कैसे याददाश्त, मूड और सीखने की क्षमता बढ़ाती है","ur":"گہری نیند کا یادداشت اور سیکھنے پر اثر"},"summary":{"en":"A complete 1,500+ word practical guide on how quality sleep supports memory, mood & learning covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"गहरी नींद कैसे याददाश्त, मूड और सीखने की क्षमता बढ़ाती है पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"گہری نیند کا یادداشت اور سیکھنے پر اثر پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1552,"hi":1573,"ur":1542}},{"id":"health-029","slug":"breathing-drills-to-quiet-a-racing-mind-at-night","date":"2026-12-13","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Breathing Drills to Quiet a Racing Mind at Night","hi":"रात में शांत मन के लिए सरल श्वास अभ्यास","ur":"رات کو ذہنی سکون کے لیے سانس کی مشقیں"},"summary":{"en":"A complete 1,500+ word practical guide on breathing drills to quiet a racing mind at night covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रात में शांत मन के लिए सरल श्वास अभ्यास पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"رات کو ذہنی سکون کے لیے سانس کی مشقیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1560,"hi":1565,"ur":1546}},{"id":"health-030","slug":"overcoming-midday-slumps-without-extra-energy-drinks","date":"2026-12-12","tag":{"en":"Sleep","hi":"नींद और रिकवरी","ur":"نیند اور آرام"},"title":{"en":"Overcoming Midday Slumps Without Extra Energy Drinks","hi":"बिना एनर्जी ड्रिंक के दोपहर की सुस्ती दूर करने के उपाय","ur":"دوپہر کی سستی دور کرنے کے قدرتی طریقے"},"summary":{"en":"A complete 1,500+ word practical guide on overcoming midday slumps without extra energy drinks covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"बिना एनर्जी ड्रिंक के दोपहर की सुस्ती दूर करने के उपाय पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"دوپہر کی سستی دور کرنے کے قدرتی طریقے پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1544,"hi":1573,"ur":1542}},{"id":"health-031","slug":"daily-mindfulness-practice-10-minutes-of-calm-awareness","date":"2026-12-11","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Daily Mindfulness Practice: 10 Minutes of Calm Awareness","hi":"दैनिक माइंडफुलनेस अभ्यास: रोज़ाना 10 मिनट मानसिक शांति","ur":"روزانہ 10 منٹ کی مائنڈ فلنس مشق"},"summary":{"en":"A complete 1,500+ word practical guide on daily mindfulness practice: 10 minutes of calm awareness covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"दैनिक माइंडफुलनेस अभ्यास: रोज़ाना 10 मिनट मानसिक शांति पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"روزانہ 10 منٹ کی مائنڈ فلنس مشق پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1554,"ur":1548}},{"id":"health-032","slug":"stress-management-frameworks-control-influence-release","date":"2026-12-10","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Stress Management Frameworks: Control, Influence & Release","hi":"तनाव प्रबंधन ढाँचा: नियंत्रण, प्रभाव और संतुलन","ur":"ذہنی تناؤ کم کرنے کے عملی طریقے"},"summary":{"en":"A complete 1,500+ word practical guide on stress management frameworks: control, influence & release covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तनाव प्रबंधन ढाँचा: नियंत्रण, प्रभाव और संतुलन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ذہنی تناؤ کم کرنے کے عملی طریقے پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1550,"ur":1548}},{"id":"health-033","slug":"gratitude-journaling-practical-habits-for-positive-perspective","date":"2026-12-09","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Gratitude Journaling: Practical Habits for Positive Perspective","hi":"आभार डायरी (ग्रेटिट्यूड जर्नलिंग): सकारात्मक दृष्टिकोण","ur":"شکر گزاری کی ڈائری اور مثبت سوچ"},"summary":{"en":"A complete 1,500+ word practical guide on gratitude journaling: practical habits for positive perspective covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"आभार डायरी (ग्रेटिट्यूड जर्नलिंग): सकारात्मक दृष्टिकोण पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"شکر گزاری کی ڈائری اور مثبت سوچ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1546,"ur":1548}},{"id":"health-034","slug":"social-connection-why-meaningful-friendships-boost-health","date":"2026-12-08","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Social Connection: Why Meaningful Friendships Boost Health","hi":"सामाजिक जुड़ाव: सार्थक दोस्ती स्वास्थ्य को कैसे बढ़ाती है","ur":"سماجی روابط اور صحت مند دوستی کے فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on social connection: why meaningful friendships boost health covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सामाजिक जुड़ाव: सार्थक दोस्ती स्वास्थ्य को कैसे बढ़ाती है पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سماجی روابط اور صحت مند دوستی کے فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1558,"ur":1552}},{"id":"health-035","slug":"digital-detox-boundaries-protecting-peace-deep-focus","date":"2026-12-07","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Digital Detox Boundaries: Protecting Peace & Deep Focus","hi":"डिजिटल डिटॉक्स सीमाएँ: मानसिक शांति और ध्यान की रक्षा","ur":"ڈیجیٹل ڈیٹوکس: ذہنی سکون اور توجہ کی حفاظت"},"summary":{"en":"A complete 1,500+ word practical guide on digital detox boundaries: protecting peace & deep focus covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"डिजिटल डिटॉक्स सीमाएँ: मानसिक शांति और ध्यान की रक्षा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ڈیجیٹل ڈیٹوکس: ذہنی سکون اور توجہ کی حفاظت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1558,"ur":1552}},{"id":"health-036","slug":"nature-exposure-outdoor-breaks-for-mental-clarity","date":"2026-12-06","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Nature Exposure & Outdoor Breaks for Mental Clarity","hi":"प्रकृति के साथ समय: मानसिक स्पष्टता के लिए आउटडोर ब्रेक","ur":"قدرتی ماحول میں وقت گزارنے کے ذہنی فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on nature exposure & outdoor breaks for mental clarity covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"प्रकृति के साथ समय: मानसिक स्पष्टता के लिए आउटडोर ब्रेक पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"قدرتی ماحول میں وقت گزارنے کے ذہنی فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1562,"ur":1552}},{"id":"health-037","slug":"box-breathing-4-7-8-techniques-for-rapid-calm","date":"2026-12-05","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Box Breathing & 4-7-8 Techniques for Rapid Calm","hi":"तुरंत शांति के लिए बॉक्स ब्रीदिंग और 4-7-8 तकनीक","ur":"فوری سکون کے لیے سانس کی آسان تکنیکیں"},"summary":{"en":"A complete 1,500+ word practical guide on box breathing & 4-7-8 techniques for rapid calm covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तुरंत शांति के लिए बॉक्स ब्रीदिंग और 4-7-8 तकनीक पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"فوری سکون کے لیے سانس کی آسان تکنیکیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1558,"ur":1552}},{"id":"health-038","slug":"healthy-boundaries-at-work-home-to-prevent-burnout","date":"2026-12-04","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Healthy Boundaries at Work & Home to Prevent Burnout","hi":"बर्नआउट से बचने के लिए कार्य और घर में स्वस्थ सीमाएँ","ur":"برن آؤٹ سے بچنے کے لیے صحت مند حدود"},"summary":{"en":"A complete 1,500+ word practical guide on healthy boundaries at work & home to prevent burnout covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"बर्नआउट से बचने के लिए कार्य और घर में स्वस्थ सीमाएँ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"برن آؤٹ سے بچنے کے لیے صحت مند حدود پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1521,"hi":1566,"ur":1556}},{"id":"health-039","slug":"creative-hobbies-as-stress-relief-therapy","date":"2026-12-03","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Creative Hobbies as Stress-Relief Therapy","hi":"तनाव कम करने के लिए रचनात्मक शौक़ का महत्व","ur":"ذہنی سکون کے لیے تخلیقی مشاغل کی اہمیت"},"summary":{"en":"A complete 1,500+ word practical guide on creative hobbies as stress-relief therapy covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तनाव कम करने के लिए रचनात्मक शौक़ का महत्व पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ذہنی سکون کے لیے تخلیقی مشاغل کی اہمیت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1538,"hi":1558,"ur":1552}},{"id":"health-040","slug":"building-emotional-resilience-through-small-daily-wins","date":"2026-12-22","tag":{"en":"Mental Wellness","hi":"मानसिक स्वास्थ्य","ur":"ذہنی سکون اور تندرستی"},"title":{"en":"Building Emotional Resilience Through Small Daily Wins","hi":"छोटी दैनिक सफलताओं से भावनात्मक मज़बूती बनाना","ur":"روزمرہ کی چھوٹی کامیابیوں سے ذہنی مضبوطی"},"summary":{"en":"A complete 1,500+ word practical guide on building emotional resilience through small daily wins covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"छोटी दैनिक सफलताओं से भावनात्मक मज़बूती बनाना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"روزمرہ کی چھوٹی کامیابیوں سے ذہنی مضبوطی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1550,"ur":1548}},{"id":"health-041","slug":"daily-hydration-strategy-water-electrolytes-timing","date":"2026-12-21","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Daily Hydration Strategy: Water, Electrolytes & Timing","hi":"दैनिक जलयोजन रणनीति: पानी, इलेक्ट्रोलाइट्स और सही समय","ur":"جسم میں پانی کی مقدار برقرار رکھنے کے اصول"},"summary":{"en":"A complete 1,500+ word practical guide on daily hydration strategy: water, electrolytes & timing covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"दैनिक जलयोजन रणनीति: पानी, इलेक्ट्रोलाइट्स और सही समय पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"جسم میں پانی کی مقدار برقرار رکھنے کے اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1561,"ur":1546}},{"id":"health-042","slug":"gut-microbiome-basics-feeding-beneficial-bacteria","date":"2026-12-20","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Gut Microbiome Basics: Feeding Beneficial Bacteria","hi":"गट माइक्रोबायोम: लाभकारी बैक्टीरिया को कैसे पोषण दें","ur":"گٹ مائیکرو بایوم اور ہاضمے کی صحت"},"summary":{"en":"A complete 1,500+ word practical guide on gut microbiome basics: feeding beneficial bacteria covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"गट माइक्रोबायोम: लाभकारी बैक्टीरिया को कैसे पोषण दें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"گٹ مائیکرو بایوم اور ہاضمے کی صحت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1538}},{"id":"health-043","slug":"fiber-essentials-soluble-vs-insoluble-fiber-explained","date":"2026-12-19","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Fiber Essentials: Soluble vs. Insoluble Fiber Explained","hi":"फाइबर की भूमिका: घुलनशील और अघुलनशील फाइबर में अंतर","ur":"فائبر کی اقسام اور ہاضمے میں اس کا کردار"},"summary":{"en":"A complete 1,500+ word practical guide on fiber essentials: soluble vs. insoluble fiber explained covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"फाइबर की भूमिका: घुलनशील और अघुलनशील फाइबर में अंतर पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"فائبر کی اقسام اور ہاضمے میں اس کا کردار پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1565,"ur":1546}},{"id":"health-044","slug":"fermented-foods-yogurt-kefir-idli-natural-probiotics","date":"2026-12-18","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Fermented Foods: Yogurt, Kefir, Idli & Natural Probiotics","hi":"फ़र्मेंटेड फ़ूड्स: दही, इडली और प्राकृतिक प्रोबायोटिक्स","ur":"خمیری غذائیں اور قدرتی پروبائیوٹکس"},"summary":{"en":"A complete 1,500+ word practical guide on fermented foods: yogurt, kefir, idli & natural probiotics covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"फ़र्मेंटेड फ़ूड्स: दही, इडली और प्राकृतिक प्रोबायोटिक्स पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"خمیری غذائیں اور قدرتی پروبائیوٹکس پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1557,"ur":1530}},{"id":"health-045","slug":"herbal-teas-for-comfort-ginger-peppermint-chamomile","date":"2026-12-17","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Herbal Teas for Comfort: Ginger, Peppermint & Chamomile","hi":"हर्बल चाय के लाभ: अदरक, पुदीना और कैमोमाइल","ur":"ہربل چائے: ادرک، پودینہ اور کیمومائل"},"summary":{"en":"A complete 1,500+ word practical guide on herbal teas for comfort: ginger, peppermint & chamomile covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हर्बल चाय के लाभ: अदरक, पुदीना और कैमोमाइल पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ہربل چائے: ادرک، پودینہ اور کیمومائل پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1561,"ur":1534}},{"id":"health-046","slug":"meal-timing-light-dinners-for-overnight-digestive-rest","date":"2026-12-16","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Meal Timing & Light Dinners for Overnight Digestive Rest","hi":"रात्रि भोजन का समय: हल्का डिनर और पाचन आराम","ur":"رات کا ہلکا کھانا اور ہاضمے کا سکون"},"summary":{"en":"A complete 1,500+ word practical guide on meal timing & light dinners for overnight digestive rest covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रात्रि भोजन का समय: हल्का डिनर और पाचन आराम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"رات کا ہلکا کھانا اور ہاضمے کا سکون پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1565,"ur":1542}},{"id":"health-047","slug":"recognizing-subtle-signs-of-mild-dehydration","date":"2026-12-15","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Recognizing Subtle Signs of Mild Dehydration","hi":"हल्के निर्जलीकरण के संकेतों को समय पर पहचानना","ur":"پانی کی کمی کی ابتدائی علامات کی پہچان"},"summary":{"en":"A complete 1,500+ word practical guide on recognizing subtle signs of mild dehydration covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हल्के निर्जलीकरण के संकेतों को समय पर पहचानना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پانی کی کمی کی ابتدائی علامات کی پہچان پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1542}},{"id":"health-048","slug":"prebiotic-foods-oats-garlic-bananas-legumes","date":"2026-12-14","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Prebiotic Foods: Oats, Garlic, Bananas & Legumes","hi":"प्रीबायोटिक भोजन: ओट्स, लहसुन, केला और दालें","ur":"پری بائیوٹک غذائیں: جو، لہسن اور کیلا"},"summary":{"en":"A complete 1,500+ word practical guide on prebiotic foods: oats, garlic, bananas & legumes covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"प्रीबायोटिक भोजन: ओट्स, लहसुन, केला और दालें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پری بائیوٹک غذائیں: جو، لہسن اور کیلا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1557,"ur":1538}},{"id":"health-049","slug":"chewing-thoroughly-calm-post-meal-walks","date":"2026-12-13","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Chewing Thoroughly & Calm Post-Meal Walks","hi":"भोजन अच्छी तरह चबाना और खाने के बाद हल्की सैर","ur":"کھانا اچھی طرح چبانا اور ہلکی چہل قدمی"},"summary":{"en":"A complete 1,500+ word practical guide on chewing thoroughly & calm post-meal walks covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"भोजन अच्छी तरह चबाना और खाने के बाद हल्की सैर पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کھانا اچھی طرح چبانا اور ہلکی چہل قدمی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1569,"ur":1542}},{"id":"health-050","slug":"balancing-spicy-heavy-meals-with-soothing-accompaniments","date":"2026-12-12","tag":{"en":"Hydration & Gut","hi":"जलयोजन और पाचन","ur":"پانی اور ہاضمہ"},"title":{"en":"Balancing Spicy & Heavy Meals With Soothing Accompaniments","hi":"तीखे और भारी भोजन को संतुलित रखने के आसान उपाय","ur":"مسالے دار کھانوں کے ساتھ متوازن انتخاب"},"summary":{"en":"A complete 1,500+ word practical guide on balancing spicy & heavy meals with soothing accompaniments covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तीखे और भारी भोजन को संतुलित रखने के आसान उपाय पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"مسالے دار کھانوں کے ساتھ متوازن انتخاب پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1569,"ur":1538}},{"id":"health-051","slug":"daily-habits-that-support-healthy-blood-pressure","date":"2026-12-11","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Daily Habits That Support Healthy Blood Pressure","hi":"स्वस्थ रक्तचाप बनाए रखने की सरल दैनिक आदतें","ur":"صحت مند بلڈ پریشر کے لیے روزمرہ عادات"},"summary":{"en":"A complete 1,500+ word practical guide on daily habits that support healthy blood pressure covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"स्वस्थ रक्तचाप बनाए रखने की सरल दैनिक आदतें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صحت مند بلڈ پریشر کے لیے روزمرہ عادات پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1561,"ur":1542}},{"id":"health-052","slug":"cholesterol-clarity-hdl-ldl-fiber-rich-meals","date":"2026-12-10","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Cholesterol Clarity: HDL, LDL & Fiber-Rich Meals","hi":"कोलेस्ट्रॉल की सरल समझ: HDL, LDL और फाइबर युक्त भोजन","ur":"کولیسٹرول کا توازن اور فائبر کا کردار"},"summary":{"en":"A complete 1,500+ word practical guide on cholesterol clarity: hdl, ldl & fiber-rich meals covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"कोलेस्ट्रॉल की सरल समझ: HDL, LDL और फाइबर युक्त भोजन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کولیسٹرول کا توازن اور فائبر کا کردار پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1569,"ur":1538}},{"id":"health-053","slug":"post-meal-10-minute-walks-for-smooth-energy-levels","date":"2026-12-09","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Post-Meal 10-Minute Walks for Smooth Energy Levels","hi":"भोजन के बाद 10 मिनट की सैर और संतुलित ऊर्जा","ur":"کھانے کے بعد 10 منٹ چہل قدمی کے فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on post-meal 10-minute walks for smooth energy levels covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"भोजन के बाद 10 मिनट की सैर और संतुलित ऊर्जा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کھانے کے بعد 10 منٹ چہل قدمی کے فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1569,"ur":1546}},{"id":"health-054","slug":"managing-sodium-boosting-potassium-naturally","date":"2026-12-08","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Managing Sodium & Boosting Potassium Naturally","hi":"सोडियम संतुलित करना और प्राकृतिक पोटैशियम बढ़ाना","ur":"سوڈیم میں کمی اور قدرتی پوٹاشیم کی اہمیت"},"summary":{"en":"A complete 1,500+ word practical guide on managing sodium & boosting potassium naturally covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सोडियम संतुलित करना और प्राकृतिक पोटैशियम बढ़ाना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سوڈیم میں کمی اور قدرتی پوٹاشیم کی اہمیت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1557,"ur":1542}},{"id":"health-055","slug":"understanding-insulin-sensitivity-through-everyday-choices","date":"2026-12-07","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Understanding Insulin Sensitivity Through Everyday Choices","hi":"रोज़मर्रा की आदतों से मेटाबोलिक स्वास्थ्य को समझना","ur":"روزمرہ عادات اور میٹابولک توازن"},"summary":{"en":"A complete 1,500+ word practical guide on understanding insulin sensitivity through everyday choices covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रोज़मर्रा की आदतों से मेटाबोलिक स्वास्थ्य को समझना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"روزمرہ عادات اور میٹابولک توازن پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1530}},{"id":"health-056","slug":"healthy-cooking-oils-olive-mustard-smoke-points","date":"2026-12-06","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Healthy Cooking Oils: Olive, Mustard & Smoke Points","hi":"स्वस्थ कुकिंग ऑयल: जैतून, सरसों और सही तापमान","ur":"صحت مند کھانا پکانے کے تیل اور ان کا استعمال"},"summary":{"en":"A complete 1,500+ word practical guide on healthy cooking oils: olive, mustard & smoke points covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"स्वस्थ कुकिंग ऑयल: जैतून, सरसों और सही तापमान पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صحت مند کھانا پکانے کے تیل اور ان کا استعمال پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1561,"ur":1550}},{"id":"health-057","slug":"reducing-ultra-processed-foods-step-by-step","date":"2026-12-05","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Reducing Ultra-Processed Foods Step by Step","hi":"अल्ट्रा-प्रोसेस्ड भोजन धीरे-धीरे कम करने की योजना","ur":"پروسیسڈ فوڈز بتدریج کم کرنے کی حکمتِ عملی"},"summary":{"en":"A complete 1,500+ word practical guide on reducing ultra-processed foods step by step covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"अल्ट्रा-प्रोसेस्ड भोजन धीरे-धीरे कम करने की योजना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پروسیسڈ فوڈز بتدریج کم کرنے کی حکمتِ عملی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1557,"ur":1542}},{"id":"health-058","slug":"stress-cortisol-long-term-cardiovascular-care","date":"2026-12-04","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Stress, Cortisol & Long-Term Cardiovascular Care","hi":"तनाव और हृदय स्वास्थ्य के बीच का संबंध","ur":"ذہنی تناؤ اور دل کی صحت کا تعلق"},"summary":{"en":"A complete 1,500+ word practical guide on stress, cortisol & long-term cardiovascular care covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तनाव और हृदय स्वास्थ्य के बीच का संबंध पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ذہنی تناؤ اور دل کی صحت کا تعلق پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1542}},{"id":"health-059","slug":"building-lean-muscle-for-healthy-metabolic-rate","date":"2026-12-03","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Building Lean Muscle for Healthy Metabolic Rate","hi":"स्वस्थ मेटाबॉलिज़्म के लिए मांसपेशियों की ताक़त","ur":"صحت مند میٹابولزم کے لیے پٹھوں کی مضبوطی"},"summary":{"en":"A complete 1,500+ word practical guide on building lean muscle for healthy metabolic rate covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"स्वस्थ मेटाबॉलिज़्म के लिए मांसपेशियों की ताक़त पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صحت مند میٹابولزم کے لیے پٹھوں کی مضبوطی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1557,"ur":1542}},{"id":"health-060","slug":"routine-checkups-knowing-key-preventive-numbers","date":"2026-12-22","tag":{"en":"Heart & Metabolism","hi":"हृदय और मेटाबॉलिज़्म","ur":"دل اور میٹابولزم"},"title":{"en":"Routine Checkups: Knowing Key Preventive Numbers","hi":"नियमित स्वास्थ्य जाँच और प्रमुख संकेतों की समझ","ur":"باقاعدہ طبی معائنہ اور بنیادی صحت کے اشارے"},"summary":{"en":"A complete 1,500+ word practical guide on routine checkups: knowing key preventive numbers covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"नियमित स्वास्थ्य जाँच और प्रमुख संकेतों की समझ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"باقاعدہ طبی معائنہ اور بنیادی صحت کے اشارے پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1542}},{"id":"health-061","slug":"sleep-stress-nutrition-the-three-pillars-of-immunity","date":"2026-12-21","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Sleep, Stress & Nutrition: The Three Pillars of Immunity","hi":"नींद, तनाव और पोषण: प्रतिरक्षा के तीन स्तंभ","ur":"نیند، سکون اور غذا: قوتِ مدافعت کے ستون"},"summary":{"en":"A complete 1,500+ word practical guide on sleep, stress & nutrition: the three pillars of immunity covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"नींद, तनाव और पोषण: प्रतिरक्षा के तीन स्तंभ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"نیند، سکون اور غذا: قوتِ مدافعت کے ستون پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1561,"ur":1552}},{"id":"health-062","slug":"vitamin-d-safe-sunlight-habits-for-year-round-wellness","date":"2026-12-20","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Vitamin D & Safe Sunlight Habits for Year-Round Wellness","hi":"विटामिन डी और सुरक्षित धूप की दैनिक आदतें","ur":"وٹامن ڈی اور محفوظ دھوپ کے فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on vitamin d & safe sunlight habits for year-round wellness covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"विटामिन डी और सुरक्षित धूप की दैनिक आदतें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"وٹامن ڈی اور محفوظ دھوپ کے فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1561,"ur":1548}},{"id":"health-063","slug":"zinc-vitamin-c-whole-food-antioxidant-sources","date":"2026-12-19","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Zinc, Vitamin C & Whole-Food Antioxidant Sources","hi":"ज़िंक, विटामिन सी और प्राकृतिक एंटीऑक्सिडेंट स्रोत","ur":"زنک، وٹامن سی اور قدرتی اینٹی آکسیڈنٹس"},"summary":{"en":"A complete 1,500+ word practical guide on zinc, vitamin c & whole-food antioxidant sources covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"ज़िंक, विटामिन सी और प्राकृतिक एंटीऑक्सिडेंट स्रोत पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"زنک، وٹامن سی اور قدرتی اینٹی آکسیڈنٹس پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1557,"ur":1548}},{"id":"health-064","slug":"hand-hygiene-everyday-clean-space-habits","date":"2026-12-18","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Hand Hygiene & Everyday Clean-Space Habits","hi":"हाथों की स्वच्छता और दैनिक साफ़-सफ़ाई के नियम","ur":"ہاتھوں کی صفائی اور روزمرہ حفاظتی اصول"},"summary":{"en":"A complete 1,500+ word practical guide on hand hygiene & everyday clean-space habits covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हाथों की स्वच्छता और दैनिक साफ़-सफ़ाई के नियम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ہاتھوں کی صفائی اور روزمرہ حفاظتی اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1556,"hi":1561,"ur":1548}},{"id":"health-065","slug":"seasonal-wellness-adjusting-routines-for-winter-monsoon","date":"2026-12-17","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Seasonal Wellness: Adjusting Routines for Winter & Monsoon","hi":"मौसम के अनुसार अपनी दिनचर्या और आहार बदलें","ur":"موسم کے مطابق صحت مند معمول کی ترتیب"},"summary":{"en":"A complete 1,500+ word practical guide on seasonal wellness: adjusting routines for winter & monsoon covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"मौसम के अनुसार अपनी दिनचर्या और आहार बदलें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"موسم کے مطابق صحت مند معمول کی ترتیب پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1561,"ur":1552}},{"id":"health-066","slug":"dental-oral-care-links-to-overall-body-health","date":"2026-12-16","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Dental & Oral Care Links to Overall Body Health","hi":"दाँतों की देखभाल और पूरे शरीर के स्वास्थ्य का संबंध","ur":"دانتوں کی صفائی اور مجموعی صحت کا رشتہ"},"summary":{"en":"A complete 1,500+ word practical guide on dental & oral care links to overall body health covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"दाँतों की देखभाल और पूरे शरीर के स्वास्थ्य का संबंध पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"دانتوں کی صفائی اور مجموعی صحت کا رشتہ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1569,"ur":1552}},{"id":"health-067","slug":"eye-health-the-20-20-20-rule-for-screen-users","date":"2026-12-15","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Eye Health & The 20-20-20 Rule for Screen Users","hi":"आँखों की सुरक्षा और स्क्रीन यूज़र्स के लिए 20-20-20 नियम","ur":"آنکھوں کی حفاظت کے لیے 20-20-20 اصول"},"summary":{"en":"A complete 1,500+ word practical guide on eye health & the 20-20-20 rule for screen users covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"आँखों की सुरक्षा और स्क्रीन यूज़र्स के लिए 20-20-20 नियम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"آنکھوں کی حفاظت کے لیے 20-20-20 اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1569,"ur":1548}},{"id":"health-068","slug":"protecting-hearing-health-in-a-headphone-world","date":"2026-12-14","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Protecting Hearing Health in a Headphone World","hi":"हेडफ़ोन के दौर में सुनने की क्षमता की सुरक्षा","ur":"ہیڈ فون کے دور میں سماعت کی حفاظت"},"summary":{"en":"A complete 1,500+ word practical guide on protecting hearing health in a headphone world covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हेडफ़ोन के दौर में सुनने की क्षमता की सुरक्षा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ہیڈ فون کے دور میں سماعت کی حفاظت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1564,"hi":1565,"ur":1552}},{"id":"health-069","slug":"skin-barrier-basics-gentle-cleansing-sun-protection","date":"2026-12-13","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Skin Barrier Basics: Gentle Cleansing & Sun Protection","hi":"त्वचा की देखभाल: सौम्य सफ़ाई और धूप से सुरक्षा","ur":"جلد کی دیکھ بھال اور دھوپ سے بچاؤ"},"summary":{"en":"A complete 1,500+ word practical guide on skin barrier basics: gentle cleansing & sun protection covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"त्वचा की देखभाल: सौम्य सफ़ाई और धूप से सुरक्षा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"جلد کی دیکھ بھال اور دھوپ سے بچاؤ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1565,"ur":1552}},{"id":"health-070","slug":"indoor-air-quality-ventilation-plants-dust-control","date":"2026-12-12","tag":{"en":"Immunity & Prevention","hi":"रोग प्रतिरोधक क्षमता","ur":"قوتِ مدافعت اور بچاؤ"},"title":{"en":"Indoor Air Quality: Ventilation, Plants & Dust Control","hi":"घर के अंदर की हवा की गुणवत्ता सुधारने के उपाय","ur":"گھر کے اندر صاف ہوا اور وینٹیلیشن"},"summary":{"en":"A complete 1,500+ word practical guide on indoor air quality: ventilation, plants & dust control covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"घर के अंदर की हवा की गुणवत्ता सुधारने के उपाय पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"گھر کے اندر صاف ہوا اور وینٹیلیشن پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1569,"ur":1548}},{"id":"health-071","slug":"desk-ergonomics-101-screen-height-chair-wrists","date":"2026-12-11","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Desk Ergonomics 101: Screen Height, Chair & Wrists","hi":"डेस्क एर्गोनॉमिक्स: स्क्रीन ऊँचाई, कुर्सी और कलाई की स्थिति","ur":"ڈیسک ارگونومکس: کام کی جگہ کی درست ترتیب"},"summary":{"en":"A complete 1,500+ word practical guide on desk ergonomics 101: screen height, chair & wrists covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"डेस्क एर्गोनॉमिक्स: स्क्रीन ऊँचाई, कुर्सी और कलाई की स्थिति पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ڈیسک ارگونومکس: کام کی جگہ کی درست ترتیب پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1565,"ur":1542}},{"id":"health-072","slug":"fixing-forward-head-posture-with-gentle-daily-drills","date":"2026-12-10","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Fixing Forward Head Posture With Gentle Daily Drills","hi":"गर्दन और कंधों की मुद्रा सुधारने के सरल अभ्यास","ur":"گردن اور کندھوں کا درست پوسچر"},"summary":{"en":"A complete 1,500+ word practical guide on fixing forward head posture with gentle daily drills covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"गर्दन और कंधों की मुद्रा सुधारने के सरल अभ्यास पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"گردن اور کندھوں کا درست پوسچر پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1565,"ur":1534}},{"id":"health-073","slug":"hip-mobility-routines-for-people-who-sit-all-day","date":"2026-12-09","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Hip Mobility Routines for People Who Sit All Day","hi":"दिनभर बैठने वालों के लिए हिप मोबिलिटी रूटीन","ur":"دیر تک بیٹھنے والوں کے لیے ہپ موبلٹی ورزشیں"},"summary":{"en":"A complete 1,500+ word practical guide on hip mobility routines for people who sit all day covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"दिनभर बैठने वालों के लिए हिप मोबिलिटी रूटीन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"دیر تک بیٹھنے والوں کے لیے ہپ موبلٹی ورزشیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1561,"ur":1546}},{"id":"health-074","slug":"lower-back-care-core-bracing-safe-lifting-habits","date":"2026-12-08","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Lower Back Care: Core Bracing & Safe Lifting Habits","hi":"कमर दर्द से बचाव: सही झुकाव और कोर सहारा","ur":"کمر کی حفاظت اور درست انداز میں اٹھانا"},"summary":{"en":"A complete 1,500+ word practical guide on lower back care: core bracing & safe lifting habits covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"कमर दर्द से बचाव: सही झुकाव और कोर सहारा पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کمر کی حفاظت اور درست انداز میں اٹھانا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1565,"ur":1542}},{"id":"health-075","slug":"shoulder-openers-chest-stretches-after-laptop-work","date":"2026-12-07","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Shoulder Openers & Chest Stretches After Laptop Work","hi":"लैपटॉप कार्य के बाद कंधों और सीने की स्ट्रेचिंग","ur":"لیپ ٹاپ کے بعد کندھوں کی اسٹریچنگ"},"summary":{"en":"A complete 1,500+ word practical guide on shoulder openers & chest stretches after laptop work covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"लैपटॉप कार्य के बाद कंधों और सीने की स्ट्रेचिंग पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"لیپ ٹاپ کے بعد کندھوں کی اسٹریچنگ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1565,"ur":1538}},{"id":"health-076","slug":"standing-breaks-every-45-minutes-the-micro-movement-rule","date":"2026-12-06","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Standing Breaks Every 45 Minutes: The Micro-Movement Rule","hi":"हर 45 मिनट में खड़े हों: सूक्ष्म गतिविधि का नियम","ur":"ہر 45 منٹ بعد ہلکی حرکت کے فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on standing breaks every 45 minutes: the micro-movement rule covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हर 45 मिनट में खड़े हों: सूक्ष्म गतिविधि का नियम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ہر 45 منٹ بعد ہلکی حرکت کے فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1569,"ur":1542}},{"id":"health-077","slug":"footwear-comfort-ankle-mobility-for-better-walking","date":"2026-12-05","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Footwear Comfort & Ankle Mobility for Better Walking","hi":"बेहतर चाल के लिए आरामदायक जूते और टखनों का लचीलापन","ur":"آرام دہ جوتے اور ٹخنوں کی لچک"},"summary":{"en":"A complete 1,500+ word practical guide on footwear comfort & ankle mobility for better walking covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"बेहतर चाल के लिए आरामदायक जूते और टखनों का लचीलापन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"آرام دہ جوتے اور ٹخنوں کی لچک پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1569,"ur":1538}},{"id":"health-078","slug":"morning-5-minute-joint-mobility-flow","date":"2026-12-04","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Morning 5-Minute Joint Mobility Flow","hi":"सुबह का 5 मिनट का जॉइंट मोबिलिटी फ़्लो","ur":"صبح کی 5 منٹ کی آسان موبلٹی روٹین"},"summary":{"en":"A complete 1,500+ word practical guide on morning 5-minute joint mobility flow covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सुबह का 5 मिनट का जॉइंट मोबिलिटी फ़्लो पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صبح کی 5 منٹ کی آسان موبلٹی روٹین پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1548,"hi":1561,"ur":1542}},{"id":"health-079","slug":"wrist-hand-stretches-for-coders-writers-gamers","date":"2026-12-03","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Wrist & Hand Stretches for Coders, Writers & Gamers","hi":"टाइपिंग करने वालों के लिए कलाई और हाथों की स्ट्रेचिंग","ur":"ٹائپنگ کرنے والوں کے لیے کلائی کی مشقیں"},"summary":{"en":"A complete 1,500+ word practical guide on wrist & hand stretches for coders, writers & gamers covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"टाइपिंग करने वालों के लिए कलाई और हाथों की स्ट्रेचिंग पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ٹائپنگ کرنے والوں کے لیے کلائی کی مشقیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1530,"hi":1569,"ur":1542}},{"id":"health-080","slug":"safe-yoga-foundations-for-flexibility-calm-focus","date":"2026-12-22","tag":{"en":"Posture & Mobility","hi":"मुद्रा और लचीलापन","ur":"پوسچر اور لچک"},"title":{"en":"Safe Yoga Foundations for Flexibility & Calm Focus","hi":"लचीलेपन और एकाग्रता के लिए सुरक्षित योग आधार","ur":"لچک اور سکون کے لیے محفوظ یوگا اصول"},"summary":{"en":"A complete 1,500+ word practical guide on safe yoga foundations for flexibility & calm focus covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"लचीलेपन और एकाग्रता के लिए सुरक्षित योग आधार पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"لچک اور سکون کے لیے محفوظ یوگا اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1522,"hi":1561,"ur":1542}},{"id":"health-081","slug":"lifelong-learning-keeping-neural-pathways-sharp-active","date":"2026-12-21","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Lifelong Learning: Keeping Neural Pathways Sharp & Active","hi":"आजीवन सीखना: मस्तिष्क को सक्रिय और तेज़ रखना","ur":"عمر بھر سیکھتے رہنے کے دماغی فوائد"},"summary":{"en":"A complete 1,500+ word practical guide on lifelong learning: keeping neural pathways sharp & active covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"आजीवन सीखना: मस्तिष्क को सक्रिय और तेज़ रखना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"عمر بھر سیکھتے رہنے کے دماغی فوائد پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1568,"ur":1568}},{"id":"health-082","slug":"bone-strength-essentials-calcium-vitamin-d-weight-load","date":"2026-12-20","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Bone Strength Essentials: Calcium, Vitamin D & Weight Load","hi":"हड्डियों की मज़बूती: कैल्शियम, विटामिन डी और व्यायाम","ur":"ہڈیوں کی مضبوطی کے بنیادی اصول"},"summary":{"en":"A complete 1,500+ word practical guide on bone strength essentials: calcium, vitamin d & weight load covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"हड्डियों की मज़बूती: कैल्शियम, विटामिन डी और व्यायाम पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ہڈیوں کی مضبوطی کے بنیادی اصول پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1521,"hi":1568,"ur":1564}},{"id":"health-083","slug":"purpose-ikigai-how-meaning-supports-longer-vitality","date":"2026-12-19","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Purpose & Ikigai: How Meaning Supports Longer Vitality","hi":"जीवन का उद्देश्य और इकिगाई: ऊर्जा और संतोष का स्रोत","ur":"زندگی کا مقصد اور صحت مند عمر"},"summary":{"en":"A complete 1,500+ word practical guide on purpose & ikigai: how meaning supports longer vitality covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"जीवन का उद्देश्य और इकिगाई: ऊर्जा और संतोष का स्रोत पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"زندگی کا مقصد اور صحت مند عمر پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1576,"ur":1568}},{"id":"health-084","slug":"preventing-muscle-loss-with-regular-resistance-habits","date":"2026-12-18","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Preventing Muscle Loss With Regular Resistance Habits","hi":"उम्र के साथ मांसपेशियों को मज़बूत बनाए रखने की आदतें","ur":"پٹھوں کی مضبوطی برقرار رکھنے کی عادات"},"summary":{"en":"A complete 1,500+ word practical guide on preventing muscle loss with regular resistance habits covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"उम्र के साथ मांसपेशियों को मज़बूत बनाए रखने की आदतें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پٹھوں کی مضبوطی برقرار رکھنے کی عادات پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1576,"ur":1568}},{"id":"health-085","slug":"balance-training-for-lifelong-confidence-stability","date":"2026-12-17","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Balance Training for Lifelong Confidence & Stability","hi":"जीवनभर आत्मविश्वास के लिए संतुलन प्रशिक्षण","ur":"جسمانی توازن اور مضبوط قدموں کے لیے مشقیں"},"summary":{"en":"A complete 1,500+ word practical guide on balance training for lifelong confidence & stability covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"जीवनभर आत्मविश्वास के लिए संतुलन प्रशिक्षण पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"جسمانی توازن اور مضبوط قدموں کے لیے مشقیں پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1560,"ur":1572}},{"id":"health-086","slug":"vision-hearing-checkups-as-preventive-milestones","date":"2026-12-16","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Vision & Hearing Checkups as Preventive Milestones","hi":"रोकथाम के लिए नियमित आँखों और सुनने की जाँच","ur":"نظر اور سماعت کا باقاعدہ معائنہ"},"summary":{"en":"A complete 1,500+ word practical guide on vision & hearing checkups as preventive milestones covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रोकथाम के लिए नियमित आँखों और सुनने की जाँच पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"نظر اور سماعت کا باقاعدہ معائنہ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1572,"ur":1564}},{"id":"health-087","slug":"community-volunteering-intergenerational-ties","date":"2026-12-15","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Community Volunteering & Intergenerational Ties","hi":"सामुदायिक सेवा और सभी पीढ़ियों से जुड़ाव के लाभ","ur":"سماجی خدمت اور باہمی روابط کی اہمیت"},"summary":{"en":"A complete 1,500+ word practical guide on community volunteering & intergenerational ties covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"सामुदायिक सेवा और सभी पीढ़ियों से जुड़ाव के लाभ पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سماجی خدمت اور باہمی روابط کی اہمیت پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1538,"hi":1572,"ur":1568}},{"id":"health-088","slug":"simplifying-schedules-for-calm-sustainable-pace","date":"2026-12-14","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Simplifying Schedules for Calm, Sustainable Pace","hi":"संतुलित और शांत जीवनशैली के लिए समय प्रबंधन","ur":"پرسکون اور متوازن زندگی کے لیے وقت کی ترتیب"},"summary":{"en":"A complete 1,500+ word practical guide on simplifying schedules for calm, sustainable pace covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"संतुलित और शांत जीवनशैली के लिए समय प्रबंधन पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"پرسکون اور متوازن زندگی کے لیے وقت کی ترتیب پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1546,"hi":1568,"ur":1576}},{"id":"health-089","slug":"hydration-protein-adjustments-across-life-stages","date":"2026-12-13","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Hydration & Protein Adjustments Across Life Stages","hi":"उम्र के अलग-अलग चरणों में पानी और प्रोटीन की ज़रूरत","ur":"عمر کے مختلف ادوار میں پروٹین اور پانی"},"summary":{"en":"A complete 1,500+ word practical guide on hydration & protein adjustments across life stages covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"उम्र के अलग-अलग चरणों में पानी और प्रोटीन की ज़रूरत पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"عمر کے مختلف ادوار میں پروٹین اور پانی پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1576,"ur":1572}},{"id":"health-090","slug":"celebratory-aging-reframing-experience-as-strength","date":"2026-12-12","tag":{"en":"Healthy Aging","hi":"स्वस्थ उम्र और दीर्घायु","ur":"صحت مند زندگی اور طویل عمری"},"title":{"en":"Celebratory Aging: Reframing Experience as Strength","hi":"अनुभव को शक्ति मानना: स्वस्थ उम्र का सकारात्मक दृष्टिकोण","ur":"تجربے کو طاقت بنانا: مثبت سوچ"},"summary":{"en":"A complete 1,500+ word practical guide on celebratory aging: reframing experience as strength covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"अनुभव को शक्ति मानना: स्वस्थ उम्र का सकारात्मक दृष्टिकोण पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"تجربے کو طاقت بنانا: مثبت سوچ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1546,"hi":1572,"ur":1564}},{"id":"health-091","slug":"designing-a-calm-30-minute-morning-launchpad","date":"2026-12-11","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Designing a Calm 30-Minute Morning Launchpad","hi":"शांत और ऊर्जावान 30 मिनट की सुबह की दिनचर्या","ur":"صبح کے 30 منٹ کا پرسکون آغاز"},"summary":{"en":"A complete 1,500+ word practical guide on designing a calm 30-minute morning launchpad covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"शांत और ऊर्जावान 30 मिनट की सुबह की दिनचर्या पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صبح کے 30 منٹ کا پرسکون آغاز پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1546,"hi":1558,"ur":1528}},{"id":"health-092","slug":"healthy-snacking-at-your-desk-nuts-fruit-roasted-seeds","date":"2026-12-10","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Healthy Snacking at Your Desk: Nuts, Fruit & Roasted Seeds","hi":"काम के दौरान स्वस्थ स्नैक्स: मेवे, फल और भुने बीज","ur":"کام کے دوران صحت مند اسنیکس کے انتخاب"},"summary":{"en":"A complete 1,500+ word practical guide on healthy snacking at your desk: nuts, fruit & roasted seeds covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"काम के दौरान स्वस्थ स्नैक्स: मेवे, फल और भुने बीज पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"کام کے دوران صحت مند اسنیکس کے انتخاب پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1529,"hi":1562,"ur":1532}},{"id":"health-093","slug":"kitchen-organization-hacks-that-make-healthy-eating-easy","date":"2026-12-09","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Kitchen Organization Hacks That Make Healthy Eating Easy","hi":"स्वस्थ भोजन आसान बनाने के लिए रसोई की स्मार्ट व्यवस्था","ur":"صحت مند کھانا آسان بنانے کا طریقہ"},"summary":{"en":"A complete 1,500+ word practical guide on kitchen organization hacks that make healthy eating easy covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"स्वस्थ भोजन आसान बनाने के लिए रसोई की स्मार्ट व्यवस्था पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"صحت مند کھانا آسان بنانے کا طریقہ پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1562,"ur":1528}},{"id":"health-094","slug":"weekly-reset-sunday-groceries-laundry-sleep-prep","date":"2026-12-08","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Weekly Reset Sunday: Groceries, Laundry & Sleep Prep","hi":"रविवार रीसेट: राशन, योजना और आराम की तैयारी","ur":"اتوار کا ہفتہ وار پلان اور ذہنی سکون"},"summary":{"en":"A complete 1,500+ word practical guide on weekly reset sunday: groceries, laundry & sleep prep covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"रविवार रीसेट: राशन, योजना और आराम की तैयारी पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"اتوار کا ہفتہ وار پلان اور ذہنی سکون پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1554,"ur":1532}},{"id":"health-095","slug":"sunlight-fresh-air-workspace-lighting-for-energy","date":"2026-12-07","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Sunlight, Fresh Air & Workspace Lighting for Energy","hi":"ऊर्जा के लिए धूप, ताज़ी हवा और सही रोशनी","ur":"توانائی کے لیے قدرتی روشنی اور تازہ ہوا"},"summary":{"en":"A complete 1,500+ word practical guide on sunlight, fresh air & workspace lighting for energy covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"ऊर्जा के लिए धूप, ताज़ी हवा और सही रोशनी पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"توانائی کے لیے قدرتی روشنی اور تازہ ہوا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1558,"ur":1532}},{"id":"health-096","slug":"batch-cooking-grains-lentils-for-stress-free-dinners","date":"2026-12-06","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Batch-Cooking Grains & Lentils for Stress-Free Dinners","hi":"तनाव-मुक्त रात के भोजन के लिए अनाज और दालों की तैयारी","ur":"آسان ڈنر کے لیے پیشگی تیاری"},"summary":{"en":"A complete 1,500+ word practical guide on batch-cooking grains & lentils for stress-free dinners covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"तनाव-मुक्त रात के भोजन के लिए अनाज और दालों की तैयारी पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"آسان ڈنر کے لیے پیشگی تیاری پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1554,"hi":1566,"ur":1524}},{"id":"health-097","slug":"tracking-only-3-core-habits-to-avoid-routine-burnout","date":"2026-12-05","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Tracking Only 3 Core Habits to Avoid Routine Burnout","hi":"थकान से बचने के लिए सिर्फ़ 3 मुख्य आदतों पर ध्यान दें","ur":"معمول میں تسلسل کے لیے صرف 3 عادات"},"summary":{"en":"A complete 1,500+ word practical guide on tracking only 3 core habits to avoid routine burnout covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"थकान से बचने के लिए सिर्फ़ 3 मुख्य आदतों पर ध्यान दें पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"معمول میں تسلسل کے لیے صرف 3 عادات پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1521,"hi":1570,"ur":1532}},{"id":"health-098","slug":"travel-wellness-staying-hydrated-active-on-the-road","date":"2026-12-04","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Travel Wellness: Staying Hydrated & Active on the Road","hi":"यात्रा के दौरान पानी, नींद और सक्रियता बनाए रखना","ur":"سفر کے دوران صحت اور توانائی برقرار رکھنا"},"summary":{"en":"A complete 1,500+ word practical guide on travel wellness: staying hydrated & active on the road covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"यात्रा के दौरान पानी, नींद और सक्रियता बनाए रखना पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"سفر کے دوران صحت اور توانائی برقرار رکھنا پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1521,"hi":1558,"ur":1532}},{"id":"health-099","slug":"healthy-digital-workspace-clutter-free-tabs-calm-breaks","date":"2026-12-03","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Healthy Digital Workspace: Clutter-Free Tabs & Calm Breaks","hi":"स्वस्थ डिजिटल कार्यस्थल: व्यवस्थित टैब और शांत ब्रेक","ur":"ڈیجیٹل کام کے دوران صحت مند وقفے"},"summary":{"en":"A complete 1,500+ word practical guide on healthy digital workspace: clutter-free tabs & calm breaks covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"स्वस्थ डिजिटल कार्यस्थल: व्यवस्थित टैब और शांत ब्रेक पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"ڈیجیٹل کام کے دوران صحت مند وقفے پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1562,"hi":1554,"ur":1528}},{"id":"health-100","slug":"nighttime-prep-for-tomorrow-s-effortless-morning","date":"2026-12-22","tag":{"en":"Daily Routines","hi":"दैनिक दिनचर्या","ur":"روزمرہ معمولات"},"title":{"en":"Nighttime Prep for Tomorrow's Effortless Morning","hi":"कल की आसान सुबह के लिए रात की छोटी तैयारी","ur":"اگلی صبح کو آسان بنانے کے لیے رات کی تیاری"},"summary":{"en":"A complete 1,500+ word practical guide on nighttime prep for tomorrow's effortless morning covering fundamentals, daily habits, myths vs. facts, and a 7-day starter plan.","hi":"कल की आसान सुबह के लिए रात की छोटी तैयारी पर 1,500+ शब्दों की संपूर्ण मार्गदर्शिका — सिद्धांत, दैनिक आदतें, तथ्य और 7-दिवसीय योजना।","ur":"اگلی صبح کو آسان بنانے کے لیے رات کی تیاری پر 1,500+ الفاظ کی مکمل رہنمائی — بنیادی اصول، روزمرہ عادات اور 7 روزہ منصوبہ۔"},"wc":{"en":1546,"hi":1562,"ur":1540}}];
ARTICLES.health = HEALTH_INDEX_100.map(m => ({
  ...m,
  body: {
    en: [m.summary.en, "Loading full 1,500+ word guide from EraShift Wellness Library..."],
    hi: [m.summary.hi, "EraShift स्वास्थ्य पुस्तकालय से 1,500+ शब्दों का पूरा लेख लोड हो रहा है..."],
    ur: [m.summary.ur, "EraShift صحت لائبریری سے 1,500+ الفاظ کا مکمل مضمون لوڈ ہو رہا ہے..."]
  }
}));

let _healthLoadPromise = null;
async function loadFullHealthArticles(forceRetry = false) {
  if (state.healthFullLoaded) return true;
  if (_healthLoadPromise && !forceRetry) return _healthLoadPromise;
  state.healthFullLoading = true;
  state.healthLoadError = null;
  _healthLoadPromise = (async () => {
    const urls = ["/data/health_articles.json", "./data/health_articles.json", "data/health_articles.json"];
    let lastErr = "File not found";
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: forceRetry ? "reload" : "default" });
        if (!res.ok) {
          lastErr = `HTTP ${res.status} at ${url}`;
          continue;
        }
        const fullList = await res.json();
        if (Array.isArray(fullList) && fullList.length > 0) {
          ARTICLES.health = fullList;
          state.healthFullLoaded = true;
          state.healthFullLoading = false;
          state.healthLoadError = null;
          return true;
        }
        lastErr = "Invalid article data";
      } catch (e) {
        lastErr = e && e.message ? e.message : "Network error";
      }
    }
    state.healthFullLoading = false;
    state.healthLoadError = lastErr;
    _healthLoadPromise = null;
    return false;
  })();
  return _healthLoadPromise;
}

const state = {
  lang: (() => { try { const l = localStorage.getItem("erashift_lang"); return (l === "hi" || l === "ur" || l === "en") ? l : "en"; } catch (e) { return "en"; } })(),
  page: window.ERASHIFT_PAGE || "home",
  historyLetter: "ALL",
  historySearch: "",
  historyTab: "countries",
  selectedGlobalDecade: "1920s",
  selectedCountryId: null,
  historyRegion: "ALL",
  referredBy: null,
  countryViewTab: "chronicle",
  countryActiveDecade: "ALL",
  sectionSearch: "",
  selectedArticle: null,
  modalFontSize: 16,
  psychChoice: null,
  triviaIndex: 0,
  triviaScore: 0,
  triviaSelected: null,
  triviaFinished: false,
  portalActive: false,
  muted: false,
  bestScore: safeBestScore,
  gameEraBalance: (() => { try { return parseInt(localStorage.getItem("erashift_game_era_balance") || "0", 10) || 0; } catch (e) { return 0; } })(),
  lastRunEra: 0,
  airdropInput: (() => { try { return localStorage.getItem("erashift_last_wallet") || ""; } catch (e) { return ""; } })(),
  airdropResult: null,
  airdropError: false,
  referId: (() => {
    try {
      let id = localStorage.getItem("erashift_refer_id");
      if (!id) {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let code = "ERA-";
        for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
        id = code;
        localStorage.setItem("erashift_refer_id", id);
      }
      return id;
    } catch (e) {
      return "ERA-8K4M2X";
    }
  })(),
  referCount: (() => {
    try { return parseInt(localStorage.getItem("erashift_refer_count") || "0", 10) || 0; } catch (e) { return 0; }
  })(),
  referCopied: false,
  referRedeemStatus: "",
  liveNewsItems: [],
  liveNewsLoading: false,
  liveNewsError: false,
  liveNewsSource: "ALL",
  liveNewsUpdatedAt: null,
  liveNewsLoadedOnce: false,
  liveCryptoItems: [],
  liveCryptoLoading: false,
  liveCryptoError: false,
  liveCryptoUpdatedAt: null,
  liveCryptoLoadedOnce: false,
  liveCricketScores: [],
  liveCricketItems: [],
  liveCricketLoading: false,
  liveCricketError: false,
  liveCricketSource: "ALL",
  liveCricketUpdatedAt: null,
  liveCricketLoadedOnce: false,
  liveAiItems: [],
  liveAiLoading: false,
  liveAiError: false,
  liveAiSource: "ALL",
  liveAiUpdatedAt: null,
  liveAiLoadedOnce: false,
  liveDailyItems: [],
  liveDailyLoading: false,
  liveDailyError: false,
  liveDailySource: "ALL",
  liveDailyUpdatedAt: null,
  liveDailyLoadedOnce: false,
  liveForexRates: [],
  liveForexItems: [],
  liveForexLoading: false,
  liveForexError: false,
  liveForexSource: "ALL",
  liveForexUpdatedAt: null,
  liveForexLoadedOnce: false,
  liveTrendingItems: [],
  liveTrendingLoading: false,
  liveTrendingError: false,
  liveTrendingSource: "ALL",
  liveTrendingUpdatedAt: null,
  liveTrendingLoadedOnce: false,
  healthFullLoaded: false,
  healthFullLoading: false,
  healthCategory: "ALL",
  cosmicMode: "galaxy"
};

function getReferralShareUrl() {
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      return `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(state.referId)}`;
    }
  } catch (e) {}
  return `https://www.erashift.surf/?ref=${encodeURIComponent(state.referId)}`;
}

function buildXShareIntentUrl() {
  const link = getReferralShareUrl();
  const allocLine = state.airdropResult
    ? `🪙 Just checked my wallet — eligible for ${state.airdropResult.tokens.toLocaleString()} $ERA! (Snapshot: 20 Dec)`
    : `🪙 Check your 10K–50K $ERA Airdrop (Snapshot: 20 Dec) & earn $ERA playing Singularity Drift!`;
  const tweetText = [
    `🕳️✨ Exploring #EraShift — Beyond Time. Across Worlds. Through Knowledge!`,
    ``,
    allocLine,
    `🎁 Join with my unique Refer ID: ${state.referId}`,
    `🚀 ${link}`,
    ``,
    `#ERA #CryptoAirdrop #Web3 #AI`
  ].join("\n");
  return `https://x.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
}

function incrementReferCount() {
  state.referCount += 1;
  try { localStorage.setItem("erashift_refer_count", String(state.referCount)); } catch (e) {}
  renderAll();
}

function computeEraAirdropTokens(wallet) {
  const clean = wallet.trim().toLowerCase();
  let hash = 2166136261;
  for (let i = 0; i < clean.length; i++) {
    hash ^= clean.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const normalized = (hash >>> 0) % 40001; // 0 .. 40000
  return 10000 + normalized; // 10,000 .. 50,000 $ERA
}

function generateSampleEvmWallet() {
  const hex = "0123456789abcdef";
  let addr = "0x";
  for (let i = 0; i < 40; i++) addr += hex[Math.floor(Math.random() * 16)];
  return addr;
}

function checkEvmWalletAirdrop(rawAddress) {
  const addr = (rawAddress || "").trim();
  state.airdropInput = addr;
  if (!/^0x[a-fA-F0-9]{40}$/.test(addr)) {
    state.airdropError = true;
    state.airdropResult = null;
    renderAll();
    return;
  }
  state.airdropError = false;
  const tokens = computeEraAirdropTokens(addr);
  state.airdropResult = { wallet: addr, tokens };
  trackEvent("airdrop_check", { tokens_allocated: tokens, language: state.lang });
  try { localStorage.setItem("erashift_last_wallet", addr); } catch (e) {}
  renderAll();
}

/* ============================================================================
   3. COSMOS BACKGROUND CANVAS (Spiral Galaxy, Stars, Meteors, Supernovae)
   ============================================================================ */
const cosmosCanvas = document.getElementById("cosmos-canvas");
const cosmosCtx = cosmosCanvas.getContext("2d");
let cosmosW = 0, cosmosH = 0;
let stars = [];
let galaxyParticles = [];
let meteors = [];
let shockwaves = [];
let mouseOffset = { x: 0, y: 0 };
let galaxyAngle = 0;

function initCosmos() {
  cosmosW = cosmosCanvas.width = window.innerWidth;
  cosmosH = cosmosCanvas.height = window.innerHeight;

  stars = Array.from({ length: 170 }, () => ({
    x: Math.random() * cosmosW,
    y: Math.random() * cosmosH,
    r: Math.random() * 1.6 + 0.3,
    alpha: Math.random() * 0.7 + 0.25,
    twinkle: Math.random() * 0.025 + 0.008,
    phase: Math.random() * Math.PI * 2,
    depth: Math.random() * 0.8 + 0.2
  }));

  galaxyParticles = [];
  const arms = 3;
  const maxR = Math.min(cosmosW, cosmosH) * 0.42;
  for (let i = 0; i < 240; i++) {
    const arm = i % arms;
    const dist = Math.pow(Math.random(), 0.75) * maxR;
    const spread = (Math.random() - 0.5) * 0.55;
    const angle = (arm * (Math.PI * 2 / arms)) + (dist * 0.011) + spread;
    const hue = dist < maxR * 0.25 ? 42 : (dist < maxR * 0.65 ? 262 : 196);
    galaxyParticles.push({
      dist,
      angle,
      size: Math.random() * 1.9 + 0.5,
      color: `hsla(${hue + (Math.random() * 18 - 9)}, 85%, ${68 + Math.random() * 22}%, ${0.22 + (1 - dist / maxR) * 0.45})`
    });
  }
}

function spawnMeteor() {
  meteors.push({
    x: Math.random() * cosmosW * 0.8 + cosmosW * 0.2,
    y: Math.random() * cosmosH * 0.35,
    vx: -(Math.random() * 7 + 6),
    vy: Math.random() * 4 + 3,
    len: Math.random() * 70 + 50,
    life: 1
  });
}

function triggerCosmicEvent() {
  const modes = ["meteor", "supernova", "pulsar"];
  const pick = modes[Math.floor(Math.random() * modes.length)];
  state.cosmicMode = pick;

  if (pick === "meteor") {
    for (let i = 0; i < 6; i++) setTimeout(spawnMeteor, i * 160);
  } else if (pick === "supernova") {
    shockwaves.push({
      x: cosmosW * (0.25 + Math.random() * 0.5),
      y: cosmosH * (0.22 + Math.random() * 0.4),
      r: 8,
      maxR: Math.min(cosmosW, cosmosH) * 0.42,
      color: "245, 158, 11",
      alpha: 0.9
    });
  } else {
    shockwaves.push({
      x: cosmosW * 0.5,
      y: cosmosH * 0.36,
      r: 12,
      maxR: Math.min(cosmosW, cosmosH) * 0.55,
      color: "34, 211, 238",
      alpha: 0.75
    });
  }
  updateCosmicBadge();
  setTimeout(() => {
    state.cosmicMode = "galaxy";
    updateCosmicBadge();
  }, 4200);
}

function updateCosmicBadge() {
  const el = document.getElementById("cosmic-status-pill");
  if (el) el.textContent = UI[state.lang].cosmicStatus[state.cosmicMode] || UI[state.lang].cosmicStatus.galaxy;
}

function drawCosmos(time) {
  cosmosCtx.fillStyle = "#04050d";
  cosmosCtx.fillRect(0, 0, cosmosW, cosmosH);

  // Subtle deep nebula glow
  const cx = cosmosW * 0.5 + mouseOffset.x * 16;
  const cy = cosmosH * 0.38 + mouseOffset.y * 12;

  const neb = cosmosCtx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(cosmosW, cosmosH) * 0.58);
  neb.addColorStop(0, "rgba(139, 92, 246, 0.16)");
  neb.addColorStop(0.35, "rgba(56, 189, 248, 0.06)");
  neb.addColorStop(0.7, "rgba(245, 158, 11, 0.03)");
  neb.addColorStop(1, "rgba(4, 5, 13, 0)");
  cosmosCtx.fillStyle = neb;
  cosmosCtx.fillRect(0, 0, cosmosW, cosmosH);

  // Rotating Spiral Galaxy
  galaxyAngle += 0.00055;
  cosmosCtx.save();
  cosmosCtx.translate(cx, cy);
  cosmosCtx.scale(1.18, 0.56); // elliptical cosmic tilt
  cosmosCtx.rotate(galaxyAngle);

  // Bright galactic core
  const core = cosmosCtx.createRadialGradient(0, 0, 2, 0, 0, 62);
  core.addColorStop(0, "rgba(255, 244, 214, 0.65)");
  core.addColorStop(0.35, "rgba(196, 181, 253, 0.22)");
  core.addColorStop(1, "rgba(139, 92, 246, 0)");
  cosmosCtx.fillStyle = core;
  cosmosCtx.beginPath();
  cosmosCtx.arc(0, 0, 62, 0, Math.PI * 2);
  cosmosCtx.fill();

  for (let i = 0; i < galaxyParticles.length; i++) {
    const p = galaxyParticles[i];
    const px = Math.cos(p.angle) * p.dist;
    const py = Math.sin(p.angle) * p.dist;
    cosmosCtx.fillStyle = p.color;
    cosmosCtx.beginPath();
    cosmosCtx.arc(px, py, p.size, 0, Math.PI * 2);
    cosmosCtx.fill();
  }
  cosmosCtx.restore();

  // Twinkling starfield
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const tw = 0.45 + 0.55 * Math.sin(time * 0.002 * (s.twinkle * 60) + s.phase);
    const sx = (s.x + mouseOffset.x * 22 * s.depth + cosmosW) % cosmosW;
    const sy = (s.y + mouseOffset.y * 16 * s.depth + cosmosH) % cosmosH;
    cosmosCtx.fillStyle = `rgba(226, 232, 255, ${s.alpha * tw})`;
    cosmosCtx.beginPath();
    cosmosCtx.arc(sx, sy, s.r, 0, Math.PI * 2);
    cosmosCtx.fill();
  }

  // Periodic natural meteor
  if (Math.random() < 0.008 && meteors.length < 4) spawnMeteor();

  // Draw meteors
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.vx;
    m.y += m.vy;
    m.life -= 0.018;
    if (m.life <= 0) { meteors.splice(i, 1); continue; }
    const grad = cosmosCtx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
    grad.addColorStop(0, `rgba(255, 248, 220, ${m.life})`);
    grad.addColorStop(1, "rgba(139, 92, 246, 0)");
    cosmosCtx.strokeStyle = grad;
    cosmosCtx.lineWidth = 2;
    cosmosCtx.beginPath();
    cosmosCtx.moveTo(m.x, m.y);
    cosmosCtx.lineTo(m.x - m.vx * 8, m.y - m.vy * 8);
    cosmosCtx.stroke();
  }

  // Draw Supernova / Pulsar shockwaves
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += 4.5;
    sw.alpha *= 0.968;
    if (sw.r > sw.maxR || sw.alpha < 0.02) { shockwaves.splice(i, 1); continue; }
    cosmosCtx.strokeStyle = `rgba(${sw.color}, ${sw.alpha})`;
    cosmosCtx.lineWidth = 2.5;
    cosmosCtx.beginPath();
    cosmosCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    cosmosCtx.stroke();
  }

  requestAnimationFrame(drawCosmos);
}

window.addEventListener("mousemove", (e) => {
  mouseOffset.x = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseOffset.y = (e.clientY / window.innerHeight - 0.5) * 2;
});
window.addEventListener("resize", () => {
  initCosmos();
  if (state.page === "game") resizeGameCanvas();
});

/* ============================================================================
   4. BLACK HOLE PORTAL TRANSITION ENGINE
   ============================================================================ */
const portalOverlay = document.getElementById("portal-overlay");
const portalCanvas = document.getElementById("portal-canvas");
const portalCtx = portalCanvas.getContext("2d");
let portalAnimId = null;

function playPortalSound() {
  if (state.muted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(110, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.55);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.85);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.92);
  } catch (e) {}
}

function openBlackHolePortal(targetPage, skipAnim = false) {
  if (targetPage === state.page && !skipAnim) return;
  if (state.portalActive) return;

  // Stop game loop if leaving game
  if (state.page === "game" && targetPage !== "game") stopGameLoop();

  const targetFile = PAGE_FILES[targetPage] || "index.html";
  if (skipAnim || targetPage === "home") {
    window.location.href = targetFile;
    return;
  }

  state.portalActive = true;
  playPortalSound();

  const secObj = SECTIONS.find(s => s.id === targetPage);
  document.getElementById("portal-status-text").textContent = UI[state.lang].openingPortal;
  document.getElementById("portal-target-name").textContent = secObj ? secObj.title[state.lang] : targetPage;

  portalCanvas.width = window.innerWidth;
  portalCanvas.height = window.innerHeight;
  portalOverlay.classList.add("active");

  const pw = portalCanvas.width;
  const ph = portalCanvas.height;
  const pcx = pw / 2;
  const pcy = ph / 2;

  const vortexStars = Array.from({ length: 140 }, () => ({
    angle: Math.random() * Math.PI * 2,
    dist: Math.random() * Math.max(pw, ph) * 0.65 + 60,
    speed: Math.random() * 0.08 + 0.04,
    size: Math.random() * 2.2 + 0.8,
    hue: Math.random() > 0.45 ? 36 : 265
  }));

  const startTime = performance.now();
  const duration = 980;
  let swapped = false;

  function renderPortal(now) {
    const t = Math.min((now - startTime) / duration, 1);
    portalCtx.fillStyle = "rgba(3, 4, 11, 0.34)";
    portalCtx.fillRect(0, 0, pw, ph);

    // Phase 1 (0 -> 0.55): Black hole expands & pulls stars in; Phase 2 (0.55 -> 1): emerges into new page
    const ease = t < 0.55 ? (t / 0.55) : (1 - (t - 0.55) / 0.45);
    const baseRadius = Math.min(pw, ph) * (0.09 + ease * 0.16);

    // Gravitational lensing halo
    const halo = portalCtx.createRadialGradient(pcx, pcy, baseRadius * 0.85, pcx, pcy, baseRadius * 3.1);
    halo.addColorStop(0, "rgba(255, 224, 130, 0.95)");
    halo.addColorStop(0.18, "rgba(245, 158, 11, 0.65)");
    halo.addColorStop(0.48, "rgba(139, 92, 246, 0.32)");
    halo.addColorStop(1, "rgba(3, 4, 11, 0)");
    portalCtx.fillStyle = halo;
    portalCtx.beginPath();
    portalCtx.arc(pcx, pcy, baseRadius * 3.1, 0, Math.PI * 2);
    portalCtx.fill();

    // Tilted relativistic accretion disk rings
    portalCtx.save();
    portalCtx.translate(pcx, pcy);
    portalCtx.rotate(t * 2.4);
    portalCtx.scale(1.65, 0.42);
    for (let r = 0; r < 5; r++) {
      portalCtx.strokeStyle = r % 2 === 0
        ? `rgba(251, 191, 36, ${0.72 - r * 0.11})`
        : `rgba(167, 139, 250, ${0.58 - r * 0.09})`;
      portalCtx.lineWidth = 3.5 - r * 0.4;
      portalCtx.beginPath();
      portalCtx.arc(0, 0, baseRadius * (1.28 + r * 0.24), 0, Math.PI * 2);
      portalCtx.stroke();
    }
    portalCtx.restore();

    // Spiraling infalling light streaks
    for (let i = 0; i < vortexStars.length; i++) {
      const s = vortexStars[i];
      s.angle += s.speed * (1.3 + ease * 2.2);
      s.dist = Math.max(baseRadius * 0.7, s.dist * (0.945 - ease * 0.025));
      const x = pcx + Math.cos(s.angle) * s.dist;
      const y = pcy + Math.sin(s.angle) * s.dist;
      const x2 = pcx + Math.cos(s.angle - 0.18) * (s.dist + 18);
      const y2 = pcy + Math.sin(s.angle - 0.18) * (s.dist + 18);
      portalCtx.strokeStyle = `hsla(${s.hue}, 95%, 74%, 0.85)`;
      portalCtx.lineWidth = s.size;
      portalCtx.beginPath();
      portalCtx.moveTo(x, y);
      portalCtx.lineTo(x2, y2);
      portalCtx.stroke();
    }

    // Event Horizon pitch-black singularity core
    portalCtx.fillStyle = "#000000";
    portalCtx.beginPath();
    portalCtx.arc(pcx, pcy, baseRadius, 0, Math.PI * 2);
    portalCtx.fill();

    // Crisp photon ring edge
    portalCtx.strokeStyle = "rgba(255, 240, 190, 0.92)";
    portalCtx.lineWidth = 2.5;
    portalCtx.beginPath();
    portalCtx.arc(pcx, pcy, baseRadius + 1.5, 0, Math.PI * 2);
    portalCtx.stroke();

    if (t >= 0.55 && !swapped) {
      swapped = true;
      window.location.href = targetFile;
      return;
    }

    if (t < 1) {
      portalAnimId = requestAnimationFrame(renderPortal);
    } else {
      portalOverlay.classList.remove("active");
      state.portalActive = false;
      if (portalAnimId) cancelAnimationFrame(portalAnimId);
    }
  }

  portalAnimId = requestAnimationFrame(renderPortal);
}

/* ============================================================================
   5. RENDERING VIEWS
   ============================================================================ */
function renderNavbar() {
  const t = UI[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ur" ? "rtl" : "ltr";

  // Language buttons active styling
  document.querySelectorAll(".lang-btn").forEach(btn => {
    const active = btn.dataset.lang === state.lang;
    btn.className = active
      ? "lang-btn px-2.5 py-1 rounded-full text-xs font-semibold transition-all bg-gradient-to-r from-violet-600 to-amber-500 text-white shadow"
      : "lang-btn px-2.5 py-1 rounded-full text-xs font-semibold transition-all text-slate-300 hover:text-white";
  });

  const navItems = ["home", "ai", "history", "psychology", "cricket", "crypto", "trivia", "news", "daily", "forex", "trending", "health", "game"];
  const desktopNav = document.getElementById("desktop-nav");
  desktopNav.className = "hidden lg:flex flex-wrap items-center justify-center gap-0.5 text-xs xl:text-[13px] font-medium text-slate-300";
  desktopNav.innerHTML = navItems.map(id => {
    const active = state.page === id;
    const label = (t.nav && t.nav[id]) ? t.nav[id] : id;
    return `<button data-nav="${id}" class="px-2.5 py-1.5 rounded-full whitespace-nowrap transition-all ${active ? 'bg-violet-500/25 text-amber-200 border border-violet-400/40' : 'hover:bg-white/5 hover:text-white'}">${label}</button>`;
  }).join("");

  const mobileNavLinks = document.getElementById("mobile-nav-links");
  mobileNavLinks.innerHTML = navItems.map(id => {
    const active = state.page === id;
    const label = (t.nav && t.nav[id]) ? t.nav[id] : id;
    return `<button data-nav="${id}" class="px-3 py-2 rounded-xl text-sm font-medium text-start transition-all ${active ? 'bg-violet-500/25 text-amber-200 border border-violet-400/40' : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800'}">${label}</button>`;
  }).join("");

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("mobile-nav").classList.add("hidden");
      openBlackHolePortal(btn.dataset.nav);
    });
  });

  document.getElementById("footer-tagline").textContent = t.tagline;
  document.getElementById("footer-note").textContent = t.footerNote;
}

function renderHome() {
  const t = UI[state.lang];
  return `
    <div class="page-enter space-y-14">
      <!-- Neat & Clear Cosmic Hero -->
      <section class="text-center max-w-3xl mx-auto pt-4 sm:pt-8 space-y-5">
        <div class="inline-flex flex-wrap items-center justify-center gap-2">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-400/30 text-indigo-200 text-xs font-medium backdrop-blur-md">
            <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            ${t.heroBadge}
          </span>
          <button id="cosmic-trigger-btn" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 text-xs font-medium transition-all">
            <span>✦</span>
            <span id="cosmic-status-pill">${t.cosmicStatus[state.cosmicMode]}</span>
          </button>
        </div>

        <h1 class="font-display text-5xl sm:text-7xl font-extrabold tracking-tight gradient-text urdu-tight">
          EraShift
        </h1>

        <p class="font-display text-lg sm:text-2xl font-semibold text-amber-200/95 tracking-wide urdu-tight">
          ${t.tagline}
        </p>

        <p class="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          ${t.heroDesc}
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button id="hero-explore-btn" class="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-all">
            ${t.exploreBtn}
          </button>
          <button id="hero-game-btn" class="px-6 py-3 rounded-full bg-slate-900/80 hover:bg-slate-800/90 border border-amber-400/35 text-amber-200 font-semibold text-sm transition-all">
            🚀 ${t.playBtn}
          </button>
          <button data-portal="crypto" class="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 to-cyan-500/20 hover:from-amber-500/30 hover:to-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold text-sm transition-all">
            🪙 $ERA Airdrop &amp; Refer
          </button>
        </div>
        ${state.referredBy ? `
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-950/75 border border-emerald-400/40 text-xs sm:text-sm text-emerald-200 font-semibold">
            <span>🎁</span>
            <span>Referred by <strong dir="ltr" class="font-mono text-white">${state.referredBy}</strong> • +2,500 $ERA Welcome Bonus Activated!</span>
          </div>
        ` : ""}
      </section>

      <!-- 8 Dimensional Portals Grid -->
      <section id="portals-grid" class="space-y-6">
        <div class="text-center space-y-1.5">
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-white urdu-tight">${t.portalsTitle}</h2>
          <p class="text-slate-400 text-sm">${t.portalsSub}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${SECTIONS.map(sec => `
            <button data-portal="${sec.id}" class="portal-card glass-card ${sec.border} rounded-2xl p-6 text-start flex flex-col justify-between gap-4 group focus:outline-none">
              <div class="space-y-3.5">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${sec.accent} p-[1px] shadow-lg">
                  <div class="w-full h-full rounded-2xl bg-[#070b1e]/90 flex items-center justify-center text-white group-hover:bg-transparent transition-colors duration-300">
                    ${sec.icon}
                  </div>
                </div>
                <div>
                  <h3 class="font-display text-lg font-bold text-white group-hover:text-amber-200 transition-colors urdu-tight">${sec.title[state.lang]}</h3>
                  <p class="text-xs sm:text-sm text-slate-300/90 mt-1.5 leading-relaxed">${sec.desc[state.lang]}</p>
                </div>
              </div>
              <div class="flex items-center justify-between pt-2 border-t border-white/5 text-xs font-semibold text-violet-300 group-hover:text-amber-300">
                <span>${t.enterPortal}</span>
                <span class="w-6 h-6 rounded-full bg-black border border-amber-400/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                </span>
              </div>
            </button>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderSectionHeader(secId, extraRight = "") {
  const t = UI[state.lang];
  const sec = SECTIONS.find(s => s.id === secId);
  return `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-indigo-400/15">
      <div class="space-y-2">
        <button data-back-home="true" class="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-amber-300 transition-colors">
          <span>←</span>
          <span>${t.backHome}</span>
        </button>
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${sec.accent} flex items-center justify-center text-white shadow-lg shrink-0">
            ${sec.icon}
          </div>
          <div>
            <h1 class="font-display text-2xl sm:text-4xl font-bold text-white urdu-tight">${sec.title[state.lang]}</h1>
            <p class="text-xs sm:text-sm text-slate-300">${sec.desc[state.lang]}</p>
          </div>
        </div>
      </div>
      ${extraRight}
    </div>
  `;
}

/* --- Live World News RSS Feed Engine (No API Key Needed) --- */
const LIVE_NEWS_FEEDS = [
  { id: "bbc", name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", color: "text-rose-300 border-rose-400/35 bg-rose-500/15" },
  { id: "aljazeera", name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "un", name: "UN News", url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" },
  { id: "guardian", name: "The Guardian", url: "https://www.theguardian.com/world/rss", color: "text-indigo-300 border-indigo-400/35 bg-indigo-500/15" }
];
let liveNewsTimerId = null;

function stripHtmlTags(str) {
  return String(str || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function escapeAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatTimeAgo(dateStr) {
  const ts = Date.parse(dateStr);
  if (!ts) return "";
  const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function parseRssXmlBrowser(xmlText, feed) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "text/xml");
    const nodes = Array.from(doc.querySelectorAll("item")).slice(0, 6);
    return nodes.map((node, idx) => {
      const title = stripHtmlTags(node.querySelector("title")?.textContent || "");
      const link = (node.querySelector("link")?.textContent || "#").trim();
      const summary = stripHtmlTags(node.querySelector("description")?.textContent || "").slice(0, 175);
      const pubDate = (node.querySelector("pubDate")?.textContent || "").trim();
      return {
        id: `${feed.id}-${idx}-${link.slice(-10)}`,
        sourceId: feed.id,
        sourceName: feed.name,
        sourceColor: feed.color,
        title,
        summary,
        link,
        pubDate,
        ts: Date.parse(pubDate) || 0
      };
    }).filter(it => it.title);
  } catch (e) {
    return [];
  }
}

async function fetchSingleFeedWithFallback(feed) {
  // Fallback A: rss2json
  try {
    const r1 = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`, { cache: "no-store" });
    if (r1.ok) {
      const d1 = await r1.json();
      if (d1 && d1.status === "ok" && Array.isArray(d1.items) && d1.items.length > 0) {
        return d1.items.slice(0, 6).map((item, idx) => ({
          id: `${feed.id}-${idx}-${(item.guid || item.link || "").slice(-10)}`,
          sourceId: feed.id,
          sourceName: feed.name,
          sourceColor: feed.color,
          title: stripHtmlTags(item.title),
          summary: stripHtmlTags(item.description).slice(0, 175),
          link: item.link || "#",
          pubDate: item.pubDate || "",
          ts: Date.parse(item.pubDate) || 0
        }));
      }
    }
  } catch (e) {}

  // Fallback B: AllOrigins raw XML + browser DOMParser
  try {
    const r2 = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(feed.url)}`, { cache: "no-store" });
    if (r2.ok) {
      const xml = await r2.text();
      const parsed = parseRssXmlBrowser(xml, feed);
      if (parsed.length > 0) return parsed;
    }
  } catch (e) {}

  // Fallback C: CodeTabs proxy raw XML + browser DOMParser
  try {
    const r3 = await fetch(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(feed.url)}`, { cache: "no-store" });
    if (r3.ok) {
      const xml = await r3.text();
      const parsed = parseRssXmlBrowser(xml, feed);
      if (parsed.length > 0) return parsed;
    }
  } catch (e) {}

  return [];
}

async function fetchLiveWorldNews(force = false) {
  if (state.liveNewsLoading) return;
  if (state.liveNewsLoadedOnce && !force) return;
  state.liveNewsLoading = true;
  state.liveNewsError = false;
  if (state.page === "news") renderAll();

  let merged = [];

  // Layer 1: Same-origin Vercel Serverless Function (/api/news) — fastest & zero CORS issues
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const apiRes = await fetch("/api/news", { cache: "no-store" });
      if (apiRes.ok) {
        const apiData = await apiRes.json();
        if (apiData && Array.isArray(apiData.items) && apiData.items.length > 0) {
          merged = apiData.items;
        }
      }
    }
  } catch (e) {}

  // Layer 2: Multi-proxy client-side RSS fallbacks (if /api/news unavailable)
  if (merged.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_NEWS_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(r => {
        if (r.status === "fulfilled" && Array.isArray(r.value)) merged.push(...r.value);
      });
    } catch (e) {}
  }

  merged.sort((a, b) => (b.ts || 0) - (a.ts || 0));
  state.liveNewsItems = merged.slice(0, 24);
  state.liveNewsError = merged.length === 0;
  state.liveNewsLoadedOnce = true;
  state.liveNewsUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveNewsLoading = false;
  if (state.page === "news") renderAll();
}

function ensureLiveNewsTimer() {
  if (liveNewsTimerId) return;
  liveNewsTimerId = setInterval(() => {
    if (state.page === "news") fetchLiveWorldNews(true);
  }, 5 * 60 * 1000);
}

/* --- Live Crypto (+ $PI), Live Cricket & Live AI Engines --- */
const LIVE_CRYPTO_COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", icon: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { id: "solana", symbol: "SOL", name: "Solana", icon: "◎" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", icon: "◆" },
  { id: "ripple", symbol: "XRP", name: "XRP", icon: "✕" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", icon: "Ð" },
  { id: "cardano", symbol: "ADA", name: "Cardano", icon: "₳" },
  { id: "pi-network", symbol: "PI", name: "Pi Network", icon: "π" }
];
const LIVE_CRICKET_FEEDS = [
  { id: "cricinfo", name: "ESPNcricinfo", url: "https://www.espncricinfo.com/rss/content/story/feeds/0.xml", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" },
  { id: "bbcsport", name: "BBC Cricket", url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" }
];
const LIVE_AI_FEEDS = [
  { id: "techcrunch", name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" },
  { id: "verge", name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", color: "text-violet-300 border-violet-400/35 bg-violet-500/15" },
  { id: "mittr", name: "MIT Tech Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "openai", name: "OpenAI News", url: "https://openai.com/news/rss.xml", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" }
];
let liveCryptoTimerId = null;
let liveCricketTimerId = null;
let liveAiTimerId = null;

function formatUsdPrice(val) {
  if (typeof val !== "number" || !isFinite(val)) return "—";
  if (val >= 1000) return "$" + val.toLocaleString(undefined, { maximumFractionDigits: 0 });
  if (val >= 1) return "$" + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return "$" + val.toFixed(4);
}

function formatInrPrice(val) {
  if (typeof val !== "number" || !isFinite(val)) return "";
  if (val >= 1000) return "₹" + val.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return "₹" + val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

async function fetchLiveCrypto(force = false) {
  if (state.liveCryptoLoading) return;
  if (state.liveCryptoLoadedOnce && !force) return;
  state.liveCryptoLoading = true;
  state.liveCryptoError = false;
  if (state.page === "crypto") renderAll();

  let assets = [];
  // Layer 1: Vercel /api/crypto
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/crypto", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        if (d && Array.isArray(d.assets) && d.assets.length > 0) assets = d.assets;
      }
    }
  } catch (e) {}

  // Layer 2: Direct CoinGecko public API fallback (no key needed)
  if (assets.length === 0) {
    try {
      const ids = LIVE_CRYPTO_COINS.map(c => c.id).join(",");
      const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,inr&include_24hr_change=true`, { cache: "no-store" });
      if (r.ok) {
        const data = await r.json();
        assets = LIVE_CRYPTO_COINS.map(c => {
          const row = data[c.id];
          if (!row || typeof row.usd !== "number") return null;
          return {
            id: c.id, symbol: c.symbol, name: c.name, icon: c.icon,
            usd: row.usd,
            inr: typeof row.inr === "number" ? row.inr : null,
            change24h: typeof row.usd_24h_change === "number" ? row.usd_24h_change : 0
          };
        }).filter(Boolean);
      }
    } catch (e) {}
  }

  state.liveCryptoItems = assets;
  state.liveCryptoError = assets.length === 0;
  state.liveCryptoLoadedOnce = true;
  state.liveCryptoUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveCryptoLoading = false;
  if (state.page === "crypto") renderAll();
}

async function fetchLiveCricket(force = false) {
  if (state.liveCricketLoading) return;
  if (state.liveCricketLoadedOnce && !force) return;
  state.liveCricketLoading = true;
  state.liveCricketError = false;
  if (state.page === "cricket") renderAll();

  let scores = [];
  let items = [];
  // Layer 1: Vercel /api/cricket
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/cricket", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        if (d) {
          if (Array.isArray(d.scores)) scores = d.scores;
          if (Array.isArray(d.items)) items = d.items;
        }
      }
    }
  } catch (e) {}

  // Layer 2: Multi-proxy client fallback
  if (items.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_CRICKET_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(s => { if (s.status === "fulfilled" && Array.isArray(s.value)) items.push(...s.value); });
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (e) {}
  }

  state.liveCricketScores = scores.slice(0, 10);
  state.liveCricketItems = items.slice(0, 16);
  state.liveCricketError = scores.length === 0 && items.length === 0;
  state.liveCricketLoadedOnce = true;
  state.liveCricketUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveCricketLoading = false;
  if (state.page === "cricket") renderAll();
}

async function fetchLiveAi(force = false) {
  if (state.liveAiLoading) return;
  if (state.liveAiLoadedOnce && !force) return;
  state.liveAiLoading = true;
  state.liveAiError = false;
  if (state.page === "ai") renderAll();

  let items = [];
  // Layer 1: Vercel /api/ai
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/ai", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        if (d && Array.isArray(d.items) && d.items.length > 0) items = d.items;
      }
    }
  } catch (e) {}

  // Layer 2: Multi-proxy client fallback
  if (items.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_AI_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(s => { if (s.status === "fulfilled" && Array.isArray(s.value)) items.push(...s.value); });
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (e) {}
  }

  state.liveAiItems = items.slice(0, 24);
  state.liveAiError = items.length === 0;
  state.liveAiLoadedOnce = true;
  state.liveAiUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveAiLoading = false;
  if (state.page === "ai") renderAll();
}

function ensureLiveTimers(kind) {
  if (kind === "crypto" && !liveCryptoTimerId) {
    liveCryptoTimerId = setInterval(() => { if (state.page === "crypto") fetchLiveCrypto(true); }, 60 * 1000);
  }
  if (kind === "cricket" && !liveCricketTimerId) {
    liveCricketTimerId = setInterval(() => { if (state.page === "cricket") fetchLiveCricket(true); }, 2 * 60 * 1000);
  }
  if (kind === "ai" && !liveAiTimerId) {
    liveAiTimerId = setInterval(() => { if (state.page === "ai") fetchLiveAi(true); }, 5 * 60 * 1000);
  }
}

/* --- Live Daily Updates, Live Forex Rates/News & Live Trending Engines --- */
const LIVE_DAILY_FEEDS = [
  { id: "bbc-top", name: "BBC Top", url: "https://feeds.bbci.co.uk/news/rss.xml", color: "text-sky-300 border-sky-400/35 bg-sky-500/15" },
  { id: "npr", name: "NPR World", url: "https://feeds.npr.org/1004/rss.xml", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" },
  { id: "dw", name: "DW News", url: "https://rss.dw.com/rdf/rss-en-top", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" }
];
const LIVE_FOREX_FEEDS = [
  { id: "fxstreet", name: "FXStreet", url: "https://www.fxstreet.com/rss/news", color: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15" },
  { id: "investing", name: "Investing Forex", url: "https://www.investing.com/rss/news_1.rss", color: "text-amber-300 border-amber-400/35 bg-amber-500/15" }
];
const LIVE_FOREX_PAIRS = [
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" }
];
const LIVE_TRENDING_FEEDS = [
  { id: "gnews", name: "Google Top", url: "https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en", color: "text-orange-300 border-orange-400/35 bg-orange-500/15" },
  { id: "bbctech", name: "BBC Tech", url: "https://feeds.bbci.co.uk/news/technology/rss.xml", color: "text-fuchsia-300 border-fuchsia-400/35 bg-fuchsia-500/15" },
  { id: "guardian-int", name: "Guardian Global", url: "https://www.theguardian.com/international/rss", color: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15" }
];

let liveDailyTimerId = null, liveForexTimerId = null, liveTrendingTimerId = null;

async function fetchLiveDaily(force = false) {
  if (state.liveDailyLoading || (state.liveDailyLoadedOnce && !force)) return;
  state.liveDailyLoading = true; state.liveDailyError = false;
  if (state.page === "daily") renderAll();
  let items = [];
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/daily", { cache: "no-store" });
      if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.items)) items = d.items; }
    }
  } catch (e) {}
  if (items.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_DAILY_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(s => { if (s.status === "fulfilled" && Array.isArray(s.value)) items.push(...s.value); });
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (e) {}
  }
  state.liveDailyItems = items.slice(0, 24);
  state.liveDailyError = items.length === 0;
  state.liveDailyLoadedOnce = true;
  state.liveDailyUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveDailyLoading = false;
  if (state.page === "daily") renderAll();
}

async function fetchLiveForex(force = false) {
  if (state.liveForexLoading || (state.liveForexLoadedOnce && !force)) return;
  state.liveForexLoading = true; state.liveForexError = false;
  if (state.page === "forex") renderAll();
  let rates = [], items = [];
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/forex", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        if (d) {
          if (Array.isArray(d.rates)) rates = d.rates;
          if (Array.isArray(d.items)) items = d.items;
        }
      }
    }
  } catch (e) {}
  if (rates.length === 0) {
    try {
      const r = await fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        if (d && d.rates) {
          rates = LIVE_FOREX_PAIRS.map(p => ({ code: p.code, name: p.name, flag: p.flag, rate: d.rates[p.code] })).filter(x => typeof x.rate === "number");
        }
      }
    } catch (e) {}
  }
  if (items.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_FOREX_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(s => { if (s.status === "fulfilled" && Array.isArray(s.value)) items.push(...s.value); });
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (e) {}
  }
  state.liveForexRates = rates;
  state.liveForexItems = items.slice(0, 16);
  state.liveForexError = rates.length === 0 && items.length === 0;
  state.liveForexLoadedOnce = true;
  state.liveForexUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveForexLoading = false;
  if (state.page === "forex") renderAll();
}

async function fetchLiveTrending(force = false) {
  if (state.liveTrendingLoading || (state.liveTrendingLoadedOnce && !force)) return;
  state.liveTrendingLoading = true; state.liveTrendingError = false;
  if (state.page === "trending") renderAll();
  let items = [];
  try {
    if (window.location && /^https?:/.test(window.location.protocol)) {
      const r = await fetch("/api/trending", { cache: "no-store" });
      if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.items)) items = d.items; }
    }
  } catch (e) {}
  if (items.length === 0) {
    try {
      const settled = await Promise.allSettled(LIVE_TRENDING_FEEDS.map(f => fetchSingleFeedWithFallback(f)));
      settled.forEach(s => { if (s.status === "fulfilled" && Array.isArray(s.value)) items.push(...s.value); });
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (e) {}
  }
  state.liveTrendingItems = items.slice(0, 24);
  state.liveTrendingError = items.length === 0;
  state.liveTrendingLoadedOnce = true;
  state.liveTrendingUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.liveTrendingLoading = false;
  if (state.page === "trending") renderAll();
}

function ensureNewLiveTimers(kind) {
  if (kind === "daily" && !liveDailyTimerId) liveDailyTimerId = setInterval(() => { if (state.page === "daily") fetchLiveDaily(true); }, 3 * 60 * 1000);
  if (kind === "forex" && !liveForexTimerId) liveForexTimerId = setInterval(() => { if (state.page === "forex") fetchLiveForex(true); }, 3 * 60 * 1000);
  if (kind === "trending" && !liveTrendingTimerId) liveTrendingTimerId = setInterval(() => { if (state.page === "trending") fetchLiveTrending(true); }, 3 * 60 * 1000);
}

function renderArticleSection(secId) {
  const t = UI[state.lang];
  let fullList = ARTICLES[secId] || [];
  if (secId === "health" && state.healthCategory && state.healthCategory !== "ALL") {
    fullList = fullList.filter(a => a.tag && a.tag.en === state.healthCategory);
  }
  const q = state.sectionSearch.trim().toLowerCase();
  const list = !q ? fullList : fullList.filter(a =>
    a.title.en.toLowerCase().includes(q) ||
    a.title.hi.toLowerCase().includes(q) ||
    a.title.ur.toLowerCase().includes(q) ||
    a.summary.en.toLowerCase().includes(q) ||
    a.tag.en.toLowerCase().includes(q)
  );

  let extraTop = "";
  if (secId === "crypto") {
    extraTop = `
      <div class="glass-card rounded-3xl p-4 sm:p-6 mb-7 border-amber-400/35 bg-gradient-to-br from-slate-950/90 via-indigo-950/40 to-amber-950/20 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              LIVE MARKET
            </span>
            <h3 class="font-display text-base sm:text-lg font-bold text-white">Top Crypto Assets + Pi Network ($PI)</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveCryptoUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveCryptoUpdatedAt}</span>` : ""}
            <button id="live-crypto-refresh-btn" class="px-3 py-1 rounded-xl bg-white/10 hover:bg-amber-500/25 border border-white/15 text-xs font-bold text-white transition-all">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>
        ${state.liveCryptoLoading ? `
          <div class="py-6 text-center text-sm text-slate-300 animate-pulse">📡 Loading live USD &amp; INR prices...</div>
        ` : state.liveCryptoError || state.liveCryptoItems.length === 0 ? `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="rounded-xl bg-slate-950/70 p-3 border border-white/5"><div class="text-xs text-slate-400">Bitcoin (BTC)</div><div class="font-display text-lg font-bold text-white mt-0.5">$46,360</div><div class="text-xs text-amber-300">Snapshot</div></div>
            <div class="rounded-xl bg-slate-950/70 p-3 border border-white/5"><div class="text-xs text-slate-400">Ethereum (ETH)</div><div class="font-display text-lg font-bold text-white mt-0.5">$1,543</div><div class="text-xs text-amber-300">Snapshot</div></div>
            <div class="rounded-xl bg-slate-950/70 p-3 border border-white/5"><div class="text-xs text-slate-400">Solana (SOL)</div><div class="font-display text-lg font-bold text-cyan-300 mt-0.5">—</div><div class="text-xs text-slate-400">Click Refresh</div></div>
            <div class="rounded-xl bg-slate-950/70 p-3 border border-amber-400/25"><div class="text-xs text-amber-300">Pi Network (π)</div><div class="font-display text-lg font-bold text-white mt-0.5">$PI</div><div class="text-xs text-slate-400">Click Refresh</div></div>
          </div>
        ` : `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3" dir="ltr">
            ${state.liveCryptoItems.map(c => {
              const up = c.change24h >= 0;
              const isPi = c.symbol === "PI";
              return `
                <div class="rounded-2xl bg-slate-950/80 p-3.5 border ${isPi ? 'border-amber-400/50 bg-gradient-to-br from-amber-950/40 to-slate-950/85' : 'border-white/10'} space-y-1">
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-xs font-bold ${isPi ? 'text-amber-300' : 'text-slate-200'}">${c.icon} ${c.name}</span>
                    <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400">${c.symbol}</span>
                  </div>
                  <div class="font-display text-lg font-extrabold text-white">${formatUsdPrice(c.usd)}</div>
                  <div class="flex items-center justify-between gap-1 text-[11px]">
                    <span class="text-slate-400">${formatInrPrice(c.inr)}</span>
                    <span class="font-bold ${up ? 'text-emerald-400' : 'text-rose-400'}">${up ? '▲' : '▼'} ${Math.abs(c.change24h).toFixed(2)}%</span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
        <div class="text-[11px] text-slate-400">Live prices auto-refresh every 60s (USD &amp; INR) • Informational only, not financial advice.</div>
      </div>

      <!-- EVM Wallet $ERA Airdrop Checker -->
      <div class="glass-card rounded-2xl p-5 sm:p-6 mb-7 border-amber-400/40 bg-gradient-to-br from-slate-950/90 via-indigo-950/55 to-amber-950/30 relative overflow-hidden">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/35">${t.airdropBadge}</span>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-400/30">📸 ${t.airdropSnapshot}</span>
        </div>
        <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-1 urdu-tight">${t.airdropTitle}</h3>
        <p class="text-xs sm:text-sm text-slate-300 mb-4">${t.airdropSub}</p>

        <div class="flex flex-col sm:flex-row gap-2.5">
          <input id="airdrop-wallet-input" type="text" dir="ltr" value="${(state.airdropInput || '').replace(/"/g, '&quot;')}" placeholder="${t.airdropPlaceholder}" class="flex-1 px-4 py-3 rounded-xl bg-slate-950/90 border border-amber-400/30 text-sm font-mono text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400" />
          <button id="airdrop-check-btn" class="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-violet-600 hover:from-amber-400 hover:to-violet-500 text-white font-bold text-sm shadow-lg transition-all whitespace-nowrap">${t.airdropCheckBtn}</button>
          <button id="airdrop-sample-btn" class="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-all whitespace-nowrap">${t.airdropSampleBtn}</button>
        </div>

        ${state.airdropError ? `
          <div class="mt-3 p-3 rounded-xl bg-rose-950/60 border border-rose-400/35 text-xs sm:text-sm text-rose-200">
            ⚠️ ${t.airdropInvalid}
          </div>
        ` : ""}

        ${state.airdropResult ? `
          <div class="mt-5 rounded-2xl p-5 bg-slate-950/85 border border-emerald-400/40 shadow-xl space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">✅ ${t.airdropEligible}</span>
              <span dir="ltr" class="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-lg">${state.airdropResult.wallet.slice(0, 6)}...${state.airdropResult.wallet.slice(-4)}</span>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-y border-white/10 py-4">
              <div>
                <div class="text-xs uppercase tracking-wider text-slate-400 mb-1">${t.airdropAllocatedLabel}</div>
                <div dir="ltr" class="font-display text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300">
                  ${state.airdropResult.tokens.toLocaleString()} $ERA
                </div>
                <div dir="ltr" class="text-xs text-amber-300/80 mt-1">(${(state.airdropResult.tokens / 1000).toFixed(2)}K $ERA • Range: 10K–50K $ERA)</div>
              </div>
              ${state.gameEraBalance > 0 ? `
                <div class="rounded-xl bg-violet-950/60 border border-violet-400/35 px-4 py-2.5">
                  <div class="text-[11px] text-violet-200">${t.airdropGameBonus}</div>
                  <div dir="ltr" class="font-display text-lg font-bold text-cyan-300">+${state.gameEraBalance.toLocaleString()} $ERA</div>
                </div>
              ` : ""}
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-1">
                <div class="text-sm font-bold text-amber-200">⏳ ${t.airdropClaimSoon}</div>
                <div class="text-xs text-cyan-300">📸 ${t.airdropSnapshot}</div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <a href="${buildXShareIntentUrl()}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black hover:bg-slate-900 border border-white/25 text-xs font-bold text-white transition-all">
                  <span>𝕏</span><span>${t.referShareXBtn}</span>
                </a>
                <button disabled class="px-5 py-2.5 rounded-xl bg-slate-800/90 border border-white/10 text-xs font-bold text-slate-400 cursor-not-allowed">
                  🔒 ${t.airdropClaimBtn}
                </button>
              </div>
            </div>
          </div>
        ` : ""}
      </div>

      <!-- Refer & Earn + Share on X Card -->
      <div id="refer-earn-card" class="glass-card rounded-2xl p-5 sm:p-6 mb-7 border-cyan-400/35 bg-gradient-to-br from-slate-950/90 via-cyan-950/35 to-violet-950/40 relative overflow-hidden">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-400/35">${t.referBadge}</span>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">+2,500 $ERA / Referral</span>
        </div>

        <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-1 urdu-tight">${t.referTitle}</h3>
        <p class="text-xs sm:text-sm text-slate-300 mb-5">${t.referSub}</p>

        <!-- Stats Row: Unique Refer ID, Refer Count, Referral $ERA Earned -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div class="rounded-xl bg-slate-950/80 p-3.5 border border-cyan-400/25">
            <div class="text-[11px] uppercase tracking-wider text-slate-400">${t.referIdLabel}</div>
            <div dir="ltr" class="font-mono text-lg sm:text-xl font-extrabold text-cyan-300 mt-1 tracking-wider">${state.referId}</div>
          </div>
          <div class="rounded-xl bg-slate-950/80 p-3.5 border border-violet-400/25 flex items-center justify-between">
            <div>
              <div class="text-[11px] uppercase tracking-wider text-slate-400">${t.referCountLabel}</div>
              <div id="refer-count-val" class="font-display text-2xl font-extrabold text-white mt-0.5">${state.referCount}</div>
            </div>
            <button id="refer-test-btn" class="px-2.5 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/35 text-[11px] font-bold text-violet-200 transition-all">
              ${t.referTestBtn}
            </button>
          </div>
          <div class="rounded-xl bg-slate-950/80 p-3.5 border border-amber-400/25">
            <div class="text-[11px] uppercase tracking-wider text-slate-400">${t.referEarnedLabel}</div>
            <div dir="ltr" class="font-display text-xl sm:text-2xl font-extrabold text-amber-300 mt-0.5">${(state.referCount * 2500).toLocaleString()} $ERA</div>
          </div>
        </div>

        <!-- Primary Actions: Share on X & Copy ID/Link -->
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <a id="refer-share-x-btn" href="${buildXShareIntentUrl()}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-black hover:bg-slate-900 border border-white/30 text-sm font-bold text-white shadow-lg transition-all">
            <span class="text-base">𝕏</span>
            <span>${t.referShareXBtn}</span>
          </a>
          <button id="refer-copy-btn" class="px-5 py-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-sm font-bold text-cyan-100 transition-all">
            ${state.referCopied ? "✅ " + t.referCopiedBtn : "📋 " + t.referCopyBtn}
          </button>
        </div>

        <!-- Apply Friend's Refer ID -->
        <div class="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
          <input id="refer-redeem-input" type="text" dir="ltr" placeholder="${t.referRedeemPlaceholder}" class="flex-1 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-xs sm:text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400" />
          <button id="refer-redeem-btn" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-xs sm:text-sm font-bold text-white transition-all whitespace-nowrap">
            ${t.referRedeemBtn}
          </button>
        </div>
        ${state.referRedeemStatus === "ok" ? `<div class="mt-2.5 text-xs text-emerald-300 font-semibold">✅ ${t.referRedeemOk}</div>` : ""}
        ${state.referRedeemStatus === "err" ? `<div class="mt-2.5 text-xs text-rose-300 font-semibold">⚠️ ${t.referRedeemErr}</div>` : ""}
      </div>
    `;
  }

  if (secId === "cricket") {
    const visibleCricket = state.liveCricketSource === "ALL"
      ? state.liveCricketItems
      : state.liveCricketItems.filter(it => it.sourceId === state.liveCricketSource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-emerald-400/35 bg-gradient-to-br from-slate-950/90 via-emerald-950/30 to-slate-950/85 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              LIVE CRICKET
            </span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">Live Scores &amp; Cricket Headlines</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveCricketUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveCricketUpdatedAt}</span>` : ""}
            <button id="live-cricket-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-emerald-500/25 border border-white/15 text-xs font-bold text-white transition-all">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>

        ${state.liveCricketScores.length > 0 ? `
          <div class="space-y-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-300">🏏 Live &amp; Recent Match Scores</div>
            <div class="flex gap-2.5 overflow-x-auto pb-2" dir="ltr">
              ${state.liveCricketScores.map(sc => `
                <a href="${escapeAttr(sc.link)}" target="_blank" rel="noopener noreferrer" class="shrink-0 max-w-[280px] rounded-xl bg-slate-950/90 border border-emerald-400/30 hover:border-emerald-400 px-3.5 py-2.5 text-xs font-semibold text-emerald-100 transition-all">
                  ${escapeAttr(sc.title)}
                </a>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="flex flex-wrap gap-1.5">
          <button data-cricket-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold transition-all ${state.liveCricketSource === 'ALL' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_CRICKET_FEEDS.map(f => `
            <button data-cricket-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${state.liveCricketSource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${f.name}</button>
          `).join("")}
        </div>

        ${state.liveCricketLoading ? `
          <div class="py-6 text-center text-sm text-slate-300 animate-pulse">🏏 Fetching live cricket scores &amp; headlines...</div>
        ` : state.liveCricketError || visibleCricket.length === 0 ? `
          <div class="p-4 rounded-2xl bg-slate-950/70 border border-amber-400/25 text-xs text-amber-200">Live cricket feed temporarily unreachable — showing curated EraShift cricket articles below.</div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[480px] overflow-y-auto pe-1">
            ${visibleCricket.slice(0, 12).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-emerald-400/40 p-4 flex flex-col justify-between gap-2.5 transition-all group">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span>
                    <span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span>
                  </div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-emerald-200 leading-snug line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                  ${item.summary ? `<p class="text-xs text-slate-400 line-clamp-2 leading-relaxed" dir="ltr">${escapeAttr(item.summary)}</p>` : ""}
                </div>
                <span class="text-[11px] font-bold text-emerald-300">${t.liveReadSource}</span>
              </a>
            `).join("")}
          </div>
        `}
      </div>
    `;
  }

  if (secId === "ai") {
    const visibleAi = state.liveAiSource === "ALL"
      ? state.liveAiItems
      : state.liveAiItems.filter(it => it.sourceId === state.liveAiSource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-cyan-400/35 bg-gradient-to-br from-slate-950/90 via-cyan-950/30 to-violet-950/30 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-cyan-500/20 text-cyan-200 border border-cyan-400/40">
              <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              LIVE AI WIRE
            </span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">Real-Time AI &amp; Future Tech Feed</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveAiUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveAiUpdatedAt}</span>` : ""}
            <button id="live-ai-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-cyan-500/25 border border-white/15 text-xs font-bold text-white transition-all">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <button data-ai-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold transition-all ${state.liveAiSource === 'ALL' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_AI_FEEDS.map(f => `
            <button data-ai-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${state.liveAiSource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${f.name}</button>
          `).join("")}
        </div>

        ${state.liveAiLoading ? `
          <div class="py-6 text-center text-sm text-slate-300 animate-pulse">🤖 Fetching latest AI breakthroughs...</div>
        ` : state.liveAiError || visibleAi.length === 0 ? `
          <div class="p-4 rounded-2xl bg-slate-950/70 border border-amber-400/25 text-xs text-amber-200">Live AI feed temporarily unreachable — showing curated EraShift AI articles below.</div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[500px] overflow-y-auto pe-1">
            ${visibleAi.slice(0, 12).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-cyan-400/40 p-4 flex flex-col justify-between gap-2.5 transition-all group">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span>
                    <span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span>
                  </div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-cyan-200 leading-snug line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                  ${item.summary ? `<p class="text-xs text-slate-400 line-clamp-2 leading-relaxed" dir="ltr">${escapeAttr(item.summary)}</p>` : ""}
                </div>
                <span class="text-[11px] font-bold text-cyan-300">${t.liveReadSource}</span>
              </a>
            `).join("")}
          </div>
        `}
      </div>
    `;
  }

    if (secId === "health") {
    const cats = ["ALL", ...new Set(HEALTH_INDEX_100.map(a => a.tag.en))];
    extraTop = `
      <div class="glass-card rounded-2xl p-4 sm:p-5 mb-6 border-emerald-400/35 bg-gradient-to-r from-emerald-950/45 via-slate-950/85 to-cyan-950/35 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">🌿 100 Long-Form Guides • 1,500+ Words Each (EN / HI / UR)</span>
          <span class="text-xs text-slate-400">${state.healthFullLoaded ? '✅ Full Library Ready' : '⚡ Click any card to read'}</span>
        </div>
        <p class="text-xs text-slate-300">Educational wellness guides only — not medical advice. Consult a licensed healthcare professional for personal symptoms, conditions, or medications.</p>
        <div class="flex flex-wrap gap-1.5">
          ${cats.map(cat => `<button data-health-cat="${escapeAttr(cat)}" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${state.healthCategory === cat ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900/80 text-slate-300 border border-white/10 hover:bg-slate-800'}">${cat === 'ALL' ? 'All (100)' : cat}</button>`).join("")}
        </div>
      </div>
    `;
  }

    if (secId === "daily") {
    const visibleDaily = state.liveDailySource === "ALL" ? state.liveDailyItems : state.liveDailyItems.filter(it => it.sourceId === state.liveDailySource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-sky-400/35 bg-gradient-to-br from-slate-950/90 via-sky-950/30 to-indigo-950/30 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-sky-500/20 text-sky-200 border border-sky-400/40"><span class="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>LIVE DAILY</span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">Live Global Daily Briefings</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveDailyUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveDailyUpdatedAt}</span>` : ""}
            <button id="live-daily-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-sky-500/25 border border-white/15 text-xs font-bold text-white">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button data-daily-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold ${state.liveDailySource === 'ALL' ? 'bg-sky-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_DAILY_FEEDS.map(f => `<button data-daily-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold ${state.liveDailySource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${f.name}</button>`).join("")}
        </div>
        ${state.liveDailyLoading ? `<div class="py-6 text-center text-sm text-slate-300 animate-pulse">🛰️ Loading live daily briefings...</div>` : (state.liveDailyError || visibleDaily.length === 0) ? `<div class="p-4 rounded-2xl bg-slate-950/70 border border-amber-400/25 text-xs text-amber-200">Live daily feed temporarily unreachable — showing 30 famous historical milestones below.</div>` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[480px] overflow-y-auto pe-1">
            ${visibleDaily.slice(0, 12).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-sky-400/40 p-4 flex flex-col justify-between gap-2.5 group">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[11px]"><span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span><span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span></div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-sky-200 line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                  ${item.summary ? `<p class="text-xs text-slate-400 line-clamp-2" dir="ltr">${escapeAttr(item.summary)}</p>` : ""}
                </div>
                <span class="text-[11px] font-bold text-sky-300">${t.liveReadSource}</span>
              </a>`).join("")}
          </div>`}
      </div>
      <h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 mb-4 urdu-tight">📅 30 Famous Historical Daily Milestones</h3>
    `;
  }

  if (secId === "forex") {
    const visibleFx = state.liveForexSource === "ALL" ? state.liveForexItems : state.liveForexItems.filter(it => it.sourceId === state.liveForexSource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-emerald-400/35 bg-gradient-to-br from-slate-950/90 via-emerald-950/25 to-amber-950/20 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>LIVE FOREX</span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">Live USD Exchange Rates &amp; FX News</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveForexUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveForexUpdatedAt}</span>` : ""}
            <button id="live-forex-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-emerald-500/25 border border-white/15 text-xs font-bold text-white">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>
        ${state.liveForexRates.length > 0 ? `
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5" dir="ltr">
            ${state.liveForexRates.map(r => `
              <div class="rounded-xl bg-slate-950/85 border border-white/10 p-3">
                <div class="text-[11px] text-slate-400 font-semibold">${r.flag} USD / ${r.code}</div>
                <div class="font-display text-base sm:text-lg font-extrabold text-emerald-300 mt-0.5">${r.rate >= 10 ? r.rate.toFixed(2) : r.rate.toFixed(4)}</div>
              </div>`).join("")}
          </div>
        ` : state.liveForexLoading ? `<div class="py-4 text-center text-sm text-slate-300 animate-pulse">💱 Loading live USD currency rates...</div>` : ""}
        <div class="flex flex-wrap gap-1.5">
          <button data-forex-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold ${state.liveForexSource === 'ALL' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_FOREX_FEEDS.map(f => `<button data-forex-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold ${state.liveForexSource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${f.name}</button>`).join("")}
        </div>
        ${visibleFx.length > 0 ? `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[420px] overflow-y-auto pe-1">
            ${visibleFx.slice(0, 9).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-emerald-400/40 p-4 flex flex-col justify-between gap-2 group">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between gap-2 text-[11px]"><span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span><span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span></div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-emerald-200 line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                </div>
                <span class="text-[11px] font-bold text-emerald-300">${t.liveReadSource}</span>
              </a>`).join("")}
          </div>
        ` : `<div class="text-xs text-slate-400">Informational live FX rates auto-update every 3 minutes • Not financial advice.</div>`}
      </div>
      <h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 mb-4 urdu-tight">💱 30 Famous Historic Forex &amp; Central Bank Events</h3>
    `;
  }

  if (secId === "trending") {
    const visibleTr = state.liveTrendingSource === "ALL" ? state.liveTrendingItems : state.liveTrendingItems.filter(it => it.sourceId === state.liveTrendingSource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-orange-400/35 bg-gradient-to-br from-slate-950/90 via-orange-950/25 to-fuchsia-950/25 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-orange-500/20 text-orange-300 border border-orange-400/40"><span class="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>TRENDING LIVE</span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">What's Trending Globally Right Now</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveTrendingUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveTrendingUpdatedAt}</span>` : ""}
            <button id="live-trending-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-orange-500/25 border border-white/15 text-xs font-bold text-white">↻ ${t.liveRefreshBtn}</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button data-trend-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold ${state.liveTrendingSource === 'ALL' ? 'bg-orange-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_TRENDING_FEEDS.map(f => `<button data-trend-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold ${state.liveTrendingSource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 border border-white/10'}">${f.name}</button>`).join("")}
        </div>
        ${state.liveTrendingLoading ? `<div class="py-6 text-center text-sm text-slate-300 animate-pulse">🔥 Loading trending stories...</div>` : (state.liveTrendingError || visibleTr.length === 0) ? `<div class="p-4 rounded-2xl bg-slate-950/70 border border-amber-400/25 text-xs text-amber-200">Live trending feed temporarily unreachable — showing 30 famous viral moments below.</div>` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[480px] overflow-y-auto pe-1">
            ${visibleTr.slice(0, 12).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-orange-400/40 p-4 flex flex-col justify-between gap-2.5 group">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[11px]"><span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span><span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span></div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-orange-200 line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                  ${item.summary ? `<p class="text-xs text-slate-400 line-clamp-2" dir="ltr">${escapeAttr(item.summary)}</p>` : ""}
                </div>
                <span class="text-[11px] font-bold text-orange-300">${t.liveReadSource}</span>
              </a>`).join("")}
          </div>`}
      </div>
      <h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 mb-4 urdu-tight">🔥 30 Famous Trending &amp; Viral Global Moments</h3>
    `;
  }

    if (secId === "news") {
    const visibleLive = state.liveNewsSource === "ALL"
      ? state.liveNewsItems
      : state.liveNewsItems.filter(it => it.sourceId === state.liveNewsSource);
    extraTop = `
      <div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 border-rose-400/35 bg-gradient-to-br from-slate-950/90 via-indigo-950/45 to-rose-950/25 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-rose-500/20 text-rose-300 border border-rose-400/40">
              <span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              ${t.liveBadge}
            </span>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white urdu-tight">${t.liveTitle}</h3>
          </div>
          <div class="flex items-center gap-2 text-xs">
            ${state.liveNewsUpdatedAt ? `<span class="text-slate-400">${t.liveUpdated}: ${state.liveNewsUpdatedAt}</span>` : ""}
            <button id="live-news-refresh-btn" class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-rose-500/25 border border-white/15 hover:border-rose-400/40 text-xs font-bold text-white transition-all">
              ↻ ${t.liveRefreshBtn}
            </button>
          </div>
        </div>
        <p class="text-xs text-slate-300">${t.liveSub}</p>

        <!-- Source Filter Pills -->
        <div class="flex flex-wrap gap-1.5">
          <button data-live-src="ALL" class="px-3 py-1 rounded-lg text-xs font-bold transition-all ${state.liveNewsSource === 'ALL' ? 'bg-rose-500 text-white' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-white/10'}">${t.liveAllSources}</button>
          ${LIVE_NEWS_FEEDS.map(f => `
            <button data-live-src="${f.id}" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${state.liveNewsSource === f.id ? 'bg-violet-600 text-white' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-white/10'}">${f.name}</button>
          `).join("")}
        </div>

        ${state.liveNewsLoading ? `
          <div class="py-8 text-center text-sm text-slate-300 animate-pulse">🛰️ ${t.liveLoading}</div>
        ` : state.liveNewsError || visibleLive.length === 0 ? `
          <div class="p-4 rounded-2xl bg-slate-950/70 border border-amber-400/25 text-xs sm:text-sm text-amber-200">${t.liveFallback}</div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[540px] overflow-y-auto pe-1">
            ${visibleLive.slice(0, 12).map(item => `
              <a href="${escapeAttr(item.link)}" target="_blank" rel="noopener noreferrer" class="rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border border-white/10 hover:border-rose-400/40 p-4 flex flex-col justify-between gap-2.5 transition-all group">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="px-2 py-0.5 rounded-full border font-bold ${item.sourceColor}">${item.sourceName}</span>
                    <span class="text-slate-400">${formatTimeAgo(item.pubDate)}</span>
                  </div>
                  <h4 class="font-display text-sm font-bold text-white group-hover:text-amber-200 leading-snug line-clamp-2" dir="ltr">${escapeAttr(item.title)}</h4>
                  ${item.summary ? `<p class="text-xs text-slate-400 line-clamp-2 leading-relaxed" dir="ltr">${escapeAttr(item.summary)}</p>` : ""}
                </div>
                <span class="text-[11px] font-bold text-rose-300 group-hover:text-rose-200">${t.liveReadSource}</span>
              </a>
            `).join("")}
          </div>
        `}
      </div>
      <h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 mb-4 urdu-tight">${t.liveCuratedHeading}</h3>
    `;
  }

    let extraBottom = "";
  if (secId === "psychology") {
    const selectedOpt = state.psychChoice !== null ? t.psychCheckOpts[state.psychChoice] : null;
    extraBottom = `
      <div class="glass-card rounded-2xl p-6 mt-8 border-fuchsia-400/30">
        <h3 class="font-display text-lg font-bold text-fuchsia-200 mb-1 urdu-tight">${t.psychCheckTitle}</h3>
        <p class="text-sm text-slate-300 mb-4">${t.psychCheckQ}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${t.psychCheckOpts.map((opt, idx) => `
            <button data-psych-opt="${idx}" class="p-3.5 rounded-xl text-start text-sm transition-all border ${state.psychChoice === idx ? 'bg-fuchsia-500/25 border-fuchsia-400 text-white' : 'bg-slate-950/60 border-white/10 text-slate-300 hover:border-fuchsia-400/40'}">
              ${opt.label}
            </button>
          `).join("")}
        </div>
        ${selectedOpt ? `<div class="mt-4 p-4 rounded-xl bg-fuchsia-950/50 border border-fuchsia-400/30 text-sm text-fuchsia-100">${selectedOpt.note}</div>` : ""}
      </div>
    `;
  }

  const countBadge = `<span class="px-3.5 py-1.5 rounded-full bg-violet-500/20 border border-violet-400/35 text-xs font-bold text-amber-200 shrink-0">${fullList.length} ${t.articlesCount}</span>`;
  return `
    <div class="page-enter">
      ${renderSectionHeader(secId, countBadge)}
      ${extraTop}
      <div class="mb-6">
        <input id="section-search-input" type="text" value="${state.sectionSearch.replace(/"/g, '&quot;')}" placeholder="${t.searchArticles}"
          class="w-full max-w-md px-4 py-2.5 rounded-xl bg-slate-950/80 border border-indigo-400/25 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-400" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${list.map(art => `
          <article class="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-200 border border-violet-400/30 font-semibold">${art.tag[state.lang]}</span>
                <span class="text-slate-400">${art.date}</span>
              </div>
              <h2 class="font-display text-lg font-bold text-white leading-snug urdu-tight">${art.title[state.lang]}</h2>
              <p class="text-sm text-slate-300 leading-relaxed">${art.summary[state.lang]}</p>
            </div>
            <button data-open-article="${secId}:${art.id}" class="mt-2 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-violet-600/35 border border-white/10 hover:border-violet-400/50 text-xs font-semibold text-amber-200 transition-all">
              <span>${t.readArticle}</span>
              <span>→</span>
            </button>
          </article>
        `).join("")}
      </div>
      ${extraBottom}
    </div>
  `;
}

function renderHistoryPage() {
  const t = UI[state.lang];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  // If a specific country is selected, show its own dedicated History Page with:
  // (A) 10 Historical Decades & Full ~2,000-Word Chronicle, AND (B) 15 Main-Event History Articles
  if (state.selectedCountryId) {
    const c = COUNTRIES_AZ.find(item => item.id === state.selectedCountryId);
    if (c) {
      const chronicle = buildCountryChronicle(c, state.lang);
      const countryArticles = buildCountry15Articles(c);
      const visibleDecades = state.countryActiveDecade === "ALL"
        ? chronicle.sections
        : chronicle.sections.filter(s => s.decade === state.countryActiveDecade);
      const readMins = Math.max(1, Math.round(chronicle.wordCount / 220));

      return `
        <div class="page-enter space-y-6">
          ${renderSectionHeader("history")}
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button id="back-to-az-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 text-xs font-semibold transition-all">
              <span>←</span>
              <span>${t.backToList}</span>
            </button>
            <div class="inline-flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span class="px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-400/30 text-indigo-200">10 ${t.tabGlobalDecades.replace("10 ", "")}</span>
              <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">~${chronicle.wordCount.toLocaleString()} ${t.wordsLabel} • ${readMins} ${t.minRead}</span>
              <span class="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-200">${countryArticles.length} ${t.articlesCount}</span>
            </div>
          </div>

          <!-- Country Hero Header -->
          <div class="glass-card rounded-3xl p-6 sm:p-8 border-amber-400/30 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <div class="text-5xl">${c.flag}</div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/40">${c.letter}</span>
                    <span class="text-xs text-slate-400">${c.region[state.lang]}</span>
                  </div>
                  <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-1 urdu-tight">${c.name[state.lang]}</h2>
                </div>
              </div>

              <!-- Country Inner Tabs: 10-Decade Full Article vs 15 Main-Event Articles -->
              <div class="flex flex-wrap gap-2">
                <button data-ctab="chronicle" class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${state.countryViewTab === 'chronicle' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg' : 'bg-slate-900/80 text-slate-300 border border-white/10 hover:text-white'}">
                  📖 ${t.countryTabChronicle}
                </button>
                <button data-ctab="events" class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${state.countryViewTab === 'events' ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg' : 'bg-slate-900/80 text-slate-300 border border-white/10 hover:text-white'}">
                  🏛️ ${t.countryTabEvents}
                </button>
              </div>
            </div>

            <!-- Key Historical Eras Strip -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-white/10">
              ${c.eras.map(era => `
                <div class="rounded-2xl bg-slate-950/70 border border-amber-400/20 p-3.5">
                  <div class="text-xs font-bold text-amber-400 mb-0.5">${era.year}</div>
                  <div class="text-xs sm:text-sm text-slate-200">${era[state.lang]}</div>
                </div>
              `).join("")}
            </div>
          </div>

          ${state.countryViewTab === "chronicle" ? `
            <!-- 10 Historical Decades Filter Bar + Full ~2,000-Word Chronicle -->
            <div class="glass-card rounded-2xl p-4 flex flex-wrap gap-1.5 items-center border-amber-400/20">
              <button data-cdecade="ALL" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.countryActiveDecade === 'ALL' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}">${t.allDecadesBtn}</button>
              ${DECADE_KEYS.map(dk => `
                <button data-cdecade="${dk}" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${state.countryActiveDecade === dk ? 'bg-amber-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}">${dk}</button>
              `).join("")}
            </div>

            <article class="glass-card rounded-3xl p-6 sm:p-9 border-indigo-400/25 space-y-8 article-prose">
              <div class="space-y-3 pb-6 border-b border-white/10">
                ${chronicle.intro.map(p => `<p class="text-slate-200 text-base sm:text-lg">${p}</p>`).join("")}
              </div>

              ${visibleDecades.map(sec => `
                <section class="space-y-3 pb-7 border-b border-white/10 last:border-b-0 last:pb-0">
                  <div class="flex flex-wrap items-center gap-2.5">
                    <span class="text-2xl">${sec.icon}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/35">${sec.years}</span>
                    <h3 class="font-display text-xl sm:text-2xl font-bold text-white urdu-tight">${c.name[state.lang]} — ${sec.decade}</h3>
                  </div>
                  <div class="rounded-2xl bg-slate-950/60 border border-amber-400/15 p-4 sm:p-5">
                    <div class="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">${t.nationalChronicleLabel}</div>
                    <p class="text-slate-100 text-sm sm:text-base mb-0">${sec.nationalText}</p>
                  </div>
                  <div class="space-y-2.5 pt-1">
                    <div class="text-xs font-bold uppercase tracking-wider text-violet-300">${t.globalContextLabel}: ${sec.globalTitle}</div>
                    <p class="text-slate-300 text-sm sm:text-base">${sec.contextText}</p>
                    <p class="text-slate-300 text-sm sm:text-base">${sec.bridgeText}</p>
                  </div>
                </section>
              `).join("")}
            </article>
          ` : `
            <!-- 15 Main-Event History Articles Grid for this Country -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              ${countryArticles.map((art, idx) => `
                <article class="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3.5 border-violet-400/20">
                  <div class="space-y-2.5">
                    <div class="flex items-center justify-between gap-2 text-xs">
                      <span class="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/35 font-semibold">#${idx + 1} • ${art.tag[state.lang]}</span>
                      <span class="text-slate-400 font-semibold">${art.year}</span>
                    </div>
                    <h3 class="font-display text-base sm:text-lg font-bold text-white leading-snug urdu-tight">${art.title[state.lang]}</h3>
                    <p class="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">${art.summary[state.lang]}</p>
                  </div>
                  <button data-open-country-art="${c.id}:${art.id}" class="mt-1 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-amber-500/25 border border-white/10 hover:border-amber-400/50 text-xs font-semibold text-amber-200 transition-all">
                    <span>${t.readArticle}</span>
                    <span>→</span>
                  </button>
                </article>
              `).join("")}
            </div>
          `}
        </div>
      `;
    }
  }

  // Top-level History Page: Tab Switcher (Countries A-Z vs Global 10 Historical Decades)
  const topTabs = `
    <div class="flex flex-wrap gap-2">
      <button data-htab="countries" class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${state.historyTab === 'countries' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-900/80 text-slate-300 border border-white/10 hover:text-white'}">
        🌍 ${t.tabCountries}
      </button>
      <button data-htab="decades" class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${state.historyTab === 'decades' ? 'bg-violet-600 text-white shadow' : 'bg-slate-900/80 text-slate-300 border border-white/10 hover:text-white'}">
        ⏳ ${t.tabGlobalDecades}
      </button>
    </div>
  `;

  if (state.historyTab === "decades") {
    const gd = GLOBAL_DECADES.find(d => d.id === state.selectedGlobalDecade) || GLOBAL_DECADES[0];
    return `
      <div class="page-enter space-y-6">
        ${renderSectionHeader("history", topTabs)}
        <div class="glass-card rounded-2xl p-4 flex flex-wrap gap-2">
          ${GLOBAL_DECADES.map(d => `
            <button data-gdecade="${d.id}" class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${state.selectedGlobalDecade === d.id ? 'bg-gradient-to-r from-amber-500 to-violet-600 text-white shadow' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}">
              ${d.icon} ${d.id}
            </button>
          `).join("")}
        </div>

        <article class="glass-card rounded-3xl p-6 sm:p-9 border-violet-400/30 space-y-6 article-prose">
          <div class="space-y-2 pb-5 border-b border-white/10">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/35">${gd.years}</span>
            <h2 class="font-display text-2xl sm:text-4xl font-bold text-white urdu-tight">${gd.icon} ${gd.title[state.lang]}</h2>
            <p class="text-slate-300 text-sm sm:text-base">${gd.subtitle[state.lang]}</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${gd.highlights.map(h => `
              <div class="rounded-2xl bg-slate-950/70 border border-indigo-400/20 p-3.5">
                <div class="text-xs font-bold text-amber-400 mb-1">${h.year}</div>
                <div class="text-xs text-slate-200">${h[state.lang]}</div>
              </div>
            `).join("")}
          </div>

          <div class="space-y-6 pt-2">
            ${gd.chapters.map(ch => `
              <section class="space-y-2.5">
                <h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 urdu-tight">${ch.heading[state.lang]}</h3>
                ${ch.paragraphs[state.lang].map(p => `<p class="text-slate-200 text-sm sm:text-base">${p}</p>`).join("")}
              </section>
            `).join("")}
          </div>
        </article>
      </div>
    `;
  }

  const query = state.historySearch.trim().toLowerCase();
  const regionKeys = ["ALL", "asia", "europe", "africa", "americas", "middle_east", "oceania"];
  const filtered = COUNTRIES_AZ.filter(c => {
    const matchLetter = state.historyLetter === "ALL" || c.letter === state.historyLetter;
    const matchRegion = state.historyRegion === "ALL" || c.regionKey === state.historyRegion;
    const matchQuery = !query ||
      c.name.en.toLowerCase().includes(query) ||
      c.name.hi.toLowerCase().includes(query) ||
      c.name.ur.toLowerCase().includes(query) ||
      (c.capital && c.capital.toLowerCase().includes(query)) ||
      c.region.en.toLowerCase().includes(query);
    return matchLetter && matchRegion && matchQuery;
  });

  const letterCounts = {};
  COUNTRIES_AZ.forEach(c => { letterCounts[c.letter] = (letterCounts[c.letter] || 0) + 1; });

  return `
    <div class="page-enter">
      ${renderSectionHeader("history", topTabs)}

      <!-- Search + Region + A-Z Filter Bar (All 195 World Countries) -->
      <div class="glass-card rounded-2xl p-4 sm:p-5 mb-7 space-y-4">
        <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input id="history-search-input" type="text" value="${state.historySearch.replace(/"/g, '&quot;')}" placeholder="${t.searchCountry}"
            class="flex-1 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-indigo-400/25 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400" />
          <div class="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs font-bold text-amber-200 whitespace-nowrap text-center">
            🌍 ${filtered.length} / ${COUNTRIES_AZ.length}
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${regionKeys.map(rk => {
            const label = rk === "ALL" ? t.allLetters : REGION_LABELS[rk][state.lang];
            return `<button data-region="${rk}" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${state.historyRegion === rk ? 'bg-violet-600 text-white shadow' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-white/5'}">${label}</button>`;
          }).join("")}
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button data-letter="ALL" class="px-3 py-1 rounded-lg text-xs font-bold transition-all ${state.historyLetter === 'ALL' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}">${t.allLetters} (${COUNTRIES_AZ.length})</button>
          ${letters.map(L => {
            const cnt = letterCounts[L] || 0;
            return `<button data-letter="${L}" ${cnt === 0 ? 'disabled title="0 sovereign countries"' : ''} class="px-2 h-7 rounded-lg text-xs font-bold transition-all ${cnt === 0 ? 'bg-slate-950/50 text-slate-600 cursor-not-allowed' : state.historyLetter === L ? 'bg-amber-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}">${L}${cnt > 0 ? `<span class="opacity-60 text-[10px] ms-0.5">${cnt}</span>` : ''}</button>`;
          }).join("")}
        </div>
      </div>

      <!-- Country Cards Grid -->
      ${filtered.length === 0 ? `<div class="glass-card rounded-2xl p-8 text-center text-slate-400">${t.noCountries}</div>` : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${filtered.map(c => `
            <button data-country="${c.id}" class="glass-card rounded-2xl p-5 text-start flex flex-col justify-between gap-3 group hover:border-amber-400/50">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="text-3xl">${c.flag}</span>
                  <div>
                    <h3 class="font-display text-lg font-bold text-white group-hover:text-amber-200 transition-colors urdu-tight">${c.name[state.lang]}</h3>
                    <span class="text-xs text-slate-400">${c.region[state.lang]}</span>
                  </div>
                </div>
                <span class="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">${c.letter}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">${c.history[state.lang]}</p>
              <div class="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                <span class="text-violet-300 font-medium">10 Decades • 15 ${t.articlesCount}</span>
                <span class="font-semibold text-amber-300">${t.readArticle} →</span>
              </div>
            </button>
          `).join("")}
        </div>
      `}
    </div>
  `;
}

function renderTriviaPage() {
  const t = UI[state.lang];
  const currentQ = TRIVIA_QUIZ[state.triviaIndex];

  return `
    <div class="page-enter space-y-10">
      ${renderSectionHeader("trivia")}

      <!-- Interactive Trivia Quiz -->
      <section class="glass-card rounded-3xl p-6 sm:p-8 border-pink-400/30">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-white urdu-tight">${t.quizTitle}</h2>
          <div class="flex items-center gap-3 text-xs font-semibold">
            <span class="px-3 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30">${t.quizScore}: ${state.triviaScore} / ${TRIVIA_QUIZ.length}</span>
            ${!state.triviaFinished ? `<span class="px-3 py-1 rounded-full bg-slate-900 text-slate-300 border border-white/10">${t.quizQuestion} ${state.triviaIndex + 1} / ${TRIVIA_QUIZ.length}</span>` : ""}
          </div>
        </div>

        ${state.triviaFinished ? `
          <div class="text-center py-8 space-y-4">
            <div class="text-5xl">🏆</div>
            <h3 class="font-display text-2xl font-bold text-amber-200 urdu-tight">${t.quizComplete}</h3>
            <p class="text-slate-300 text-lg">${t.quizScore}: <strong class="text-white">${state.triviaScore} / ${TRIVIA_QUIZ.length}</strong></p>
            <button id="trivia-restart-btn" class="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold text-sm">${t.quizRestart}</button>
          </div>
        ` : `
          <div class="space-y-5">
            <p class="text-base sm:text-lg font-medium text-white leading-relaxed">${currentQ.q[state.lang]}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${currentQ.opts[state.lang].map((opt, idx) => {
                let cls = "bg-slate-950/70 border-white/10 text-slate-200 hover:border-pink-400/50";
                if (state.triviaSelected !== null) {
                  if (idx === currentQ.ans) cls = "bg-emerald-500/25 border-emerald-400 text-emerald-100";
                  else if (idx === state.triviaSelected) cls = "bg-rose-500/25 border-rose-400 text-rose-100";
                  else cls = "bg-slate-950/40 border-white/5 text-slate-400";
                }
                return `<button data-trivia-opt="${idx}" ${state.triviaSelected !== null ? 'disabled' : ''} class="p-4 rounded-xl border text-start text-sm font-medium transition-all ${cls}">${opt}</button>`;
              }).join("")}
            </div>
            ${state.triviaSelected !== null ? `
              <div class="p-4 rounded-xl bg-indigo-950/60 border border-indigo-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p class="text-sm text-indigo-100">${currentQ.exp[state.lang]}</p>
                <button id="trivia-next-btn" class="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shrink-0">${t.quizNext} →</button>
              </div>
            ` : ""}
          </div>
        `}
      </section>

      <!-- Mind-Expanding Facts -->
      <section class="space-y-4">
        <h2 class="font-display text-xl sm:text-2xl font-bold text-white urdu-tight">${t.factsTitle}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          ${TRIVIA_FACTS.map(f => `
            <div class="glass-card rounded-2xl p-5 flex items-start gap-4">
              <div class="text-3xl shrink-0">${f.icon}</div>
              <div>
                <h3 class="font-display font-bold text-amber-200 text-base urdu-tight">${f.title[state.lang]}</h3>
                <p class="text-sm text-slate-300 mt-1 leading-relaxed">${f.text[state.lang]}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- 15 Deep-Dive Trivia Articles -->
      <section class="space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-white urdu-tight">${t.triviaArticlesTitle}</h2>
          <span class="px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/35 text-xs font-bold text-pink-200">${(ARTICLES.trivia || []).length} ${t.articlesCount}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${(ARTICLES.trivia || []).map(art => `
            <article class="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 font-semibold">${art.tag[state.lang]}</span>
                  <span class="text-slate-400">${art.date}</span>
                </div>
                <h3 class="font-display text-base sm:text-lg font-bold text-white leading-snug urdu-tight">${art.title[state.lang]}</h3>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${art.summary[state.lang]}</p>
              </div>
              <button data-open-article="trivia:${art.id}" class="mt-1 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-pink-500/25 border border-white/10 hover:border-pink-400/50 text-xs font-semibold text-amber-200 transition-all">
                <span>${t.readArticle}</span>
                <span>→</span>
              </button>
            </article>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderGamePage() {
  const t = UI[state.lang];
  return `
    <div class="page-enter space-y-6">
      ${renderSectionHeader("game")}

      <div class="glass-card rounded-3xl p-4 sm:p-6 border-violet-400/30 space-y-4">
        <!-- Top HUD -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold">
            <div class="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-amber-400/30 text-amber-300">
              ${t.gameScore}: <span id="hud-score" class="text-white">0</span>
            </div>
            <div class="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-violet-400/30 text-violet-300">
              ${t.gameBest}: <span id="hud-best" class="text-white">${state.bestScore}</span>
            </div>
            <div class="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-cyan-400/30 text-cyan-300">
              ${t.gameCombo}: <span id="hud-combo" class="text-white">x1</span>
            </div>
            <div class="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-400/30 text-emerald-300">
              ${t.gameShield}: <span id="hud-shield" class="text-white">0</span>
            </div>
            <div class="px-3.5 py-1.5 rounded-xl bg-amber-950/70 border border-amber-400/45 text-amber-200">
              🪙 ${t.gameEraRun}: <span id="hud-run-era" class="text-amber-300 font-bold">0</span> $ERA
            </div>
            <div class="px-3.5 py-1.5 rounded-xl bg-indigo-950/80 border border-cyan-400/45 text-cyan-200">
              💎 ${t.gameEraVault}: <span id="hud-vault-era" class="text-white font-bold">${state.gameEraBalance.toLocaleString()}</span> $ERA
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button id="game-pause-btn" class="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white">${t.gamePause}</button>
            <button id="game-restart-btn" class="px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white">${t.gameRestart}</button>
            <button id="game-mute-btn" class="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-200">${state.muted ? t.gameMute : t.gameUnmute}</button>
          </div>
        </div>

        <!-- Game Canvas Container -->
        <div id="game-canvas-wrap" class="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-[#03040c] border border-indigo-400/25 select-none touch-none">
          <canvas id="game-canvas" class="w-full h-full block"></canvas>

          <!-- Start / Game Over Overlay -->
          <div id="game-overlay" class="absolute inset-0 flex flex-col items-center justify-center bg-[#040614]/82 backdrop-blur-sm p-6 text-center space-y-4">
            <div class="text-4xl">🕳️🚀</div>
            <h2 id="game-overlay-title" class="font-display text-2xl sm:text-3xl font-bold text-white urdu-tight">${t.gameTitle}</h2>
            <p id="game-overlay-sub" class="text-xs sm:text-sm text-slate-300 max-w-md">${t.gameSub}</p>
            <button id="game-launch-btn" class="px-7 py-3 rounded-full bg-gradient-to-r from-amber-500 to-violet-600 hover:from-amber-400 hover:to-violet-500 text-white font-bold text-sm shadow-lg">
              ${t.gameStart}
            </button>
          </div>
        </div>

        <!-- $ERA Token Conversion Bar -->
        <div class="rounded-2xl p-3.5 sm:p-4 bg-gradient-to-r from-amber-950/50 via-slate-950/80 to-violet-950/50 border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 text-xs sm:text-sm text-amber-100">
            <span class="text-lg">🪙</span>
            <span>${t.gameEraRate}</span>
          </div>
          <button data-portal="crypto" class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-xs font-bold text-amber-200 transition-all whitespace-nowrap">
            ${t.gameEraGoCrypto}
          </button>
        </div>

        <!-- On-Screen Touch / Click Controls + Hint -->
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          <p class="text-xs text-slate-400">${t.gameControlsHint}</p>
          <div class="flex items-center gap-2" dir="ltr">
            <button data-dir="left" class="dpad-btn w-11 h-11 rounded-xl bg-slate-900 hover:bg-violet-600/40 active:bg-violet-600 border border-white/15 text-white font-bold">◀</button>
            <div class="flex flex-col gap-2">
              <button data-dir="up" class="dpad-btn w-11 h-11 rounded-xl bg-slate-900 hover:bg-violet-600/40 active:bg-violet-600 border border-white/15 text-white font-bold">▲</button>
              <button data-dir="down" class="dpad-btn w-11 h-11 rounded-xl bg-slate-900 hover:bg-violet-600/40 active:bg-violet-600 border border-white/15 text-white font-bold">▼</button>
            </div>
            <button data-dir="right" class="dpad-btn w-11 h-11 rounded-xl bg-slate-900 hover:bg-violet-600/40 active:bg-violet-600 border border-white/15 text-white font-bold">▶</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   6. ARTICLE READER MODAL
   ============================================================================ */
/* --- Google Analytics 4 (GA4) Safe Event Helper --- */
function trackEvent(eventName, params = {}) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  } catch (e) {}
}


/* --- Full Long-Form Reader Expander & Heading Formatter --- */
const SECTION_LONGFORM_CTX = {
  ai: {
    en: ["artificial intelligence and computing", "model safety, open-source ecosystems, enterprise adoption, and real-world productivity", "evaluates benchmark accuracy, latency, privacy safeguards, and human oversight before deploying tools in daily work"],
    hi: ["आर्टिफिशियल इंटेलिजेंस और कंप्यूटिंग", "मॉडल सुरक्षा, ओपन-सोर्स इकोसिस्टम, व्यावसायिक उपयोग और वास्तविक उत्पादकता", "दैनिक कार्य में उपकरण लागू करने से पहले सटीकता, गति, गोपनीयता और मानवीय निगरानी की जाँच करें"],
    ur: ["مصنوعی ذہانت اور کمپیوٹنگ", "ماڈل سیکیورٹی، اوپن سورس نظام، کاروباری استعمال اور عملی پیداواریت", "روزمرہ کام میں ٹولز اپنانے سے پہلے درستگی، رفتار، رازداری اور انسانی نگرانی کا جائزہ لیں"]
  },
  psychology: {
    en: ["human behavior and cognitive science", "decision-making biases, emotional regulation, attention management, and long-term habit loops", "notices automatic reactions, names the underlying feeling, and pauses before acting on impulse"],
    hi: ["मानव व्यवहार और संज्ञानात्मक विज्ञान", "निर्णय लेने की प्रवृत्तियाँ, भावनात्मक संतुलन, एकाग्रता और दीर्घकालिक आदतें", "स्वचालित प्रतिक्रियाओं को पहचानें, भावना को नाम दें और निर्णय से पहले कुछ क्षण रुकें"],
    ur: ["انسانی رویے اور نفسیاتی سائنس", "فیصلہ سازی کے تعصبات، جذباتی توازن، توجہ اور دیرپا عادات", "فوری ردِ عمل کو پہچانیں، جذبات کو سمجھیں اور قدم اٹھانے سے پہلے چند لمحے ٹھہریں"]
  },
  cricket: {
    en: ["international and franchise cricket", "pitch behavior, match-ups, bowling lengths, batting strike rotation, and tournament strategy", "tracks powerplay intent, death-over execution, and how captains adjust fields under pressure"],
    hi: ["अंतरराष्ट्रीय और फ़्रैंचाइज़ी क्रिकेट", "पिच की प्रकृति, गेंदबाज़ी की लेंथ, स्ट्राइक रोटेशन और टूर्नामेंट रणनीति", "पावरप्ले के इरादे, डेथ ओवर की सटीकता और दबाव में कप्तानों के फ़ैसलों पर नज़र रखें"],
    ur: ["بین الاقوامی اور فرنچائز کرکٹ", "پچ کی کیفیت، بولنگ لینتھ، اسٹرائیک روٹیشن اور ٹورنامنٹ حکمتِ عملی", "پاور پلے کے انداز، ڈیتھ اوورز کی کارکردگی اور دباؤ میں کپتان کے فیصلوں کا مشاہدہ کریں"]
  },
  crypto: {
    en: ["digital assets and blockchain infrastructure", "network liquidity, on-chain security, custody discipline, and evolving global regulation", "verifies smart-contract risks, avoids emotional leverage, and protects recovery phrases offline"],
    hi: ["डिजिटल एसेट्स और ब्लॉकचेन तकनीक", "नेटवर्क लिक्विडिटी, ऑन-चेन सुरक्षा, सुरक्षित कस्टडी और वैश्विक नियम", "स्मार्ट-कॉन्ट्रैक्ट जोखिमों की जाँच करें, भावनात्मक ट्रेडिंग से बचें और रिकवरी फ़्रेज़ सुरक्षित रखें"],
    ur: ["ڈیجیٹل اثاثوں اور بلاک چین نظام", "نیٹ ورک لیکویڈیٹی، آن چین سیکیورٹی، محفوظ کسٹڈی اور عالمی ضوابط", "اسمارٹ کانٹریکٹ خطرات کی تصدیق کریں، جذباتی ٹریڈنگ سے بچیں اور ریکوری فریز محفوظ رکھیں"]
  },
  news: {
    en: ["global affairs and public developments", "diplomatic shifts, trade corridors, supply chains, climate resilience, and public policy", "compares primary statements across credible outlets and distinguishes early reports from confirmed facts"],
    hi: ["वैश्विक घटनाक्रम और सार्वजनिक नीतियों", "कूटनीतिक बदलाव, व्यापार मार्ग, आपूर्ति श्रृंखला, जलवायु और जन-नीतियाँ", "विश्वसनीय स्रोतों से मूल बयानों की तुलना करें और प्रारंभिक रिपोर्ट व पुष्ट तथ्यों में अंतर समझें"],
    ur: ["عالمی معاملات اور عوامی پالیسیوں", "سفارتی تبدیلیوں، تجارتی راستوں، سپلائی چین اور موسمیاتی اثرات", "معتبر ذرائع سے اصل بیانات کا موازنہ کریں اور ابتدائی خبروں و مصدقہ حقائق میں فرق کریں"]
  },
  trivia: {
    en: ["world knowledge, science, and cultural history", "surprising origins, record milestones, natural phenomena, and cross-disciplinary discoveries", "connects memorable facts to the underlying science or historical turning point so knowledge sticks"],
    hi: ["विश्व ज्ञान, विज्ञान और सांस्कृतिक इतिहास", "रोचक उत्पत्ति, प्रमुख कीर्तिमान, प्राकृतिक घटनाएँ और विविध खोजें", "रोचक तथ्यों को उनके पीछे के विज्ञान या ऐतिहासिक मोड़ से जोड़ें ताकि जानकारी लंबे समय तक याद रहे"],
    ur: ["عالمی معلومات، سائنس اور تاریخی ورثے", "حیرت انگیز آغاز، تاریخی سنگِ میل، قدرتی مظاہر اور علمی دریافتیں", "دلچسپ حقائق کو ان کے پیچھے موجود سائنس یا تاریخی پس منظر سے جوڑ کر یاد رکھیں"]
  },
  daily: {
    en: ["everyday global briefings and notable milestones", "how single-day breakthroughs, launches, and civic announcements accumulate into major trends", "tracks follow-up dates, official confirmations, and real impacts on households and technology"],
    hi: ["दैनिक वैश्विक अपडेट और प्रमुख पड़ाव", "कैसे एक दिन की घोषणाएँ, लॉन्च और बदलाव समय के साथ बड़े रुझानों में बदलते हैं", "फ़ॉलो-अप तारीख़ों, आधिकारिक पुष्टि और आम जीवन पर पड़ने वाले असर पर नज़र रखें"],
    ur: ["روزمرہ عالمی اپ ڈیٹس اور اہم سنگِ میل", "کس طرح ایک دن کے اعلانات، لانچ اور واقعات وقت کے ساتھ بڑے رجحانات بن جاتے ہیں", "فالو اپ تاریخوں، سرکاری تصدیق اور عام زندگی پر پڑنے والے اثرات کا جائزہ لیں"]
  },
  forex: {
    en: ["foreign exchange and macroeconomics", "central bank rate paths, inflation releases, sovereign bond yields, and cross-border capital flows", "watches risk sentiment, position sizing, and official economic calendars rather than chasing sudden spikes"],
    hi: ["विदेशी मुद्रा बाज़ार और समष्टि अर्थशास्त्र", "केंद्रीय बैंकों की ब्याज दरें, मुद्रास्फीति आँकड़े, बॉन्ड यील्ड और वैश्विक पूंजी प्रवाह", "अचानक उतार-चढ़ाव के पीछे भागने के बजाय आर्थिक कैलेंडर और जोखिम प्रबंधन पर ध्यान दें"],
    ur: ["فاریکس مارکیٹ اور معاشی رجحانات", "مرکزی بینکوں کی شرحِ سود، افراطِ زر کے اعداد و شمار، بانڈ ییلڈ اور عالمی سرمائے کا بہاؤ", "اچانک اتار چڑھاؤ کے پیچھے بھاگنے کے بجائے معاشی کیلنڈر اور رسک مینجمنٹ پر توجہ دیں"]
  },
  trending: {
    en: ["fast-moving culture, media, and internet trends", "viral moments, audience attention shifts, creator platforms, and digital storytelling", "separates short-lived hype from lasting shifts in how people learn, watch, and share online"],
    hi: ["तेज़ी से बदलती संस्कृति, मीडिया और डिजिटल ट्रेंड्स", "वायरल क्षण, दर्शकों की रुचि में बदलाव, क्रिएटर प्लेटफ़ॉर्म और डिजिटल स्टोरीटेलिंग", "क्षणिक चर्चा और स्थायी बदलाव के बीच अंतर पहचानें"],
    ur: ["تیزی سے بدلتی ثقافت، میڈیا اور ڈیجیٹل ٹرینڈز", "وائرل لمحات، ناظرین کی دلچسپی میں تبدیلی، کریئیٹر پلیٹ فارمز اور ڈیجیٹل اسٹوری ٹیلنگ", "عارضی شور اور دیرپا تبدیلی کے درمیان فرق کو پہچانیں"]
  }
};

function expandArticleBody(secId, art, lang) {
  const raw = (art.body && Array.isArray(art.body[lang])) ? art.body[lang] : [];
  const wordCount = raw.join(" ").trim().split(/\s+/).filter(Boolean).length;
  // Already long-form (e.g., 1,500+ word health guides or custom long posts) -> return verbatim
  if (wordCount >= 220 || secId === "health" || secId.startsWith("country_")) return raw;

  const ctxAll = SECTION_LONGFORM_CTX[secId] || SECTION_LONGFORM_CTX.news;
  const [domain, focus, action] = ctxAll[lang] || ctxAll.en;
  const title = (art.title && art.title[lang]) ? art.title[lang] : "";
  const tag = (art.tag && art.tag[lang]) ? art.tag[lang] : "";
  const dateStr = art.date || art.year || "";

  if (lang === "hi") {
    return [
      ...raw,
      `## मुख्य संदर्भ और महत्व\n${title} (${tag}${dateStr ? " • " + dateStr : ""}) को ${domain} के नज़रिए से समझना क्यों ज़रूरी है? कोई भी बड़ा बदलाव अचानक नहीं होता—इसके पीछे लंबे समय से जमा डेटा, निर्णय और बदलती परिस्थितियाँ होती हैं। इस विषय को विस्तार से देखने से हमें यह साफ़ दिखाई देता है कि ${focus} आपस में कैसे जुड़े हुए हैं और वे आने वाले महीनों में किस दिशा में आगे बढ़ सकते हैं।`,
      `## पृष्ठभूमि और प्रमुख कारक\nजब पाठक केवल एक संक्षिप्त सुर्खी पढ़ते हैं, तो अक्सर असली कारण और गहराई छूट जाती है। ${title} जैसे विषयों के पीछे तीन मुख्य परतें होती हैं: पहला, ऐतिहासिक आधार जिसने यह स्थिति तैयार की; दूसरा, वे वर्तमान निर्णय या नवाचार जिन्होंने गति बढ़ाई; और तीसरा, आम लोगों, संस्थाओं या बाज़ारों पर इसका व्यावहारिक प्रभाव। इन्हीं तीनों परतों को मिलाकर एक संतुलित तस्वीर बनती है।`,
      `## आगे क्या ध्यान रखें\nआने वाले समय में इस विषय से जुड़े आधिकारिक अपडेट, विश्वसनीय डेटा और दीर्घकालिक पैटर्न पर नज़र रखना सबसे उपयोगी रहेगा। अक्सर शुरुआती प्रतिक्रियाएँ बहुत तेज़ होती हैं, लेकिन वास्तविक परिणाम धीरे-धीरे सामने आते हैं। इसलिए त्वरित निष्कर्ष निकालने से पहले अलग-अलग स्रोतों से पुष्टि करना हमेशा बेहतर निर्णय की ओर ले जाता है।`,
      `## पाठकों के लिए व्यावहारिक सुझाव\nएक समझदार पाठक और निर्णयकर्ता के रूप में ${action}। अगर आप ${title} से जुड़ा कोई नोट बनाना चाहते हैं, तो तीन बिंदु ज़रूर लिखें: (1) मुख्य तथ्य और तारीख़, (2) इसका सीधा असर किस क्षेत्र पर पड़ रहा है, और (3) अगले चरण में कौन सा नया विकास निर्णायक होगा। यह छोटी आदत जटिल विषयों को भी आसान और यादगार बना देती है।`,
      `## त्वरित सारांश\nसंक्षेप में, ${title} हमें यह याद दिलाता है कि ${domain} में स्पष्ट समझ केवल ताज़ा जानकारी से नहीं, बल्कि सही संदर्भ और निरंतर सीखने से बनती है। EraShift की यह मार्गदर्शिका आपको मूल तथ्य के साथ पूरा परिप्रेक्ष्य देने के लिए तैयार की गई है—ताकि आप किसी भी विषय पर आत्मविश्वास और स्पष्टता के साथ अपनी राय बना सकें।`
    ];
  }
  if (lang === "ur") {
    return [
      ...raw,
      `## اہم پس منظر اور افادیت\n${title} (${tag}${dateStr ? " • " + dateStr : ""}) کو ${domain} کے تناظر میں سمجھنا اس لیے ضروری ہے کہ کوئی بھی بڑا واقعہ اچانک رونما نہیں ہوتا۔ اس کے پیچھے طویل عرصے کے عوامل، فیصلے اور بدلتے حالات کارفرما ہوتے ہیں۔ تفصیلی مطالعہ واضح کرتا ہے کہ ${focus} کس طرح آپس میں جڑے ہوئے ہیں اور آئندہ وقت میں کیا اثرات مرتب ہو سکتے ہیں۔`,
      `## بنیادی پہلو اور محرکات\nصرف مختصر سرخی پڑھ لینے سے اکثر اصل کہانی اور گہرائی نظر انداز ہو جاتی ہے۔ ${title} جیسے موضوعات کے تین اہم حصے ہوتے ہیں: پہلا، تاریخی بنیاد جس نے موجودہ صورتحال پیدا کی؛ دوسرا، وہ حالیہ فیصلے یا تبدیلیاں جنہوں نے رفتار بڑھائی؛ اور تیسرا، عوام، اداروں یا مارکیٹوں پر اس کا عملی اثر۔ انہی تین زاویوں کو جوڑ کر ایک متوازن سمجھ حاصل ہوتی ہے۔`,
      `## آئندہ کن باتوں پر نظر رکھیں\nمستقبل میں اس موضوع سے متعلق سرکاری اعلانات، معتبر اعداد و شمار اور دیرپا رجحانات کا جائزہ لینا سب سے بہتر حکمتِ عملی ہے۔ ابتدائی ردِ عمل عموماً تیز ہوتا ہے مگر حقیقی نتائج وقت کے ساتھ سامنے آتے ہیں۔ اس لیے حتمی رائے قائم کرنے سے پہلے مختلف مستند ذرائع سے تصدیق ضرور کرنی چاہیے۔`,
      `## قارئین کے لیے عملی رہنمائی\nایک باخبر قاری کے طور پر ${action}۔ اگر آپ ${title} سے متعلق اہم نکات محفوظ کرنا چاہیں تو تین باتیں لکھیں: (1) بنیادی حقیقت اور تاریخ، (2) اس کا براہِ راست اثر کس شعبے پر ہے، اور (3) اگلے مرحلے میں کون سی پیشرفت فیصلہ کن ہو گی۔ یہ آسان عادت پیچیدہ موضوعات کو بھی واضح اور یادگار بنا دیتی ہے۔`,
      `## مختصر خلاصہ\nمختصر یہ کہ ${title} ہمیں بتاتا ہے کہ ${domain} میں درست فہم صرف تازہ خبر سے نہیں بلکہ مکمل تناظر اور مسلسل مطالعے سے پیدا ہوتی ہے۔ EraShift کا مقصد آپ کو بنیادی حقیقت کے ساتھ پورا پس منظر فراہم کرنا ہے تاکہ آپ ہر اہم موضوع کو واضح انداز میں سمجھ سکیں۔`
    ];
  }
  return [
    ...raw,
    `## Why This Topic Matters\nLooking closely at ${title} (${tag}${dateStr ? " • " + dateStr : ""}) helps put a fast-moving part of ${domain} into clearer perspective. Major developments rarely appear out of nowhere; they grow out of accumulated shifts, incentives, and earlier milestones. When you view this story as part of a larger timeline, it becomes much easier to see how ${focus} reinforce one another over time.`,
    `## Background & Key Drivers\nShort headlines capture what happened in the moment, while the deeper context explains why it happened—and why it keeps returning to the conversation. Across ${domain}, meaningful shifts usually rest on three layers: the underlying foundation built over previous years, the immediate catalyst that drew public attention, and the practical ripple effects felt by everyday people, teams, and decision-makers.`,
    `## Real-World Impact & What to Watch Next\nEarly reactions to big announcements or turning points are often louder than the long-term reality. Over the coming months, the clearest signals around ${title} will come from verified follow-up data, consistent adoption, and official updates rather than one-day commentary. Comparing how stakeholders adapt—rather than relying on a single snapshot—gives a far more reliable read on where things are headed.`,
    `## Practical Takeaway for Readers\nA steady, grounded habit when following ${domain} is to ${action}. If you want to remember the core lesson from ${title}, note three quick points: the exact fact and date, the main group or system most affected, and the next concrete milestone worth checking. Keeping that simple frame turns scattered updates into lasting knowledge you can actually use.`,
    `## Bottom Line\nTaken together, ${title} underscores how durable understanding in ${domain} comes from pairing timely facts with calm, structured context. EraShift brings these elements together so you can read past the surface summary and evaluate every major story with clarity and confidence.`
  ];
}

function formatParagraphsHtml(paras) {
  return paras.map(raw => {
    const text = String(raw || "").trim();
    if (!text) return "";
    const parts = text.split("\n");
    if (parts[0].startsWith("## ")) {
      const heading = parts[0].slice(3).trim();
      const rest = parts.slice(1).join(" ").trim();
      return `<h3 class="font-display text-lg sm:text-xl font-bold text-amber-200 mt-6 mb-2 leading-snug">${heading}</h3>`
        + (rest ? `<p class="text-slate-200 leading-relaxed mb-4">${rest}</p>` : "");
    }
    return `<p class="text-slate-200 leading-relaxed mb-4">${text}</p>`;
  }).join("");
}

async function openArticleModal(secId, artId) {
  const modal = document.getElementById("article-modal");
  const body = document.getElementById("modal-body");
  if (secId === "health" && !state.healthFullLoaded) {
    const preview = (ARTICLES.health || []).find(a => a.id === artId);
    if (preview) {
      document.getElementById("modal-badge").textContent = preview.tag[state.lang];
      document.getElementById("modal-date").textContent = preview.date || "";
      body.style.fontSize = `${state.modalFontSize}px`;
      body.innerHTML = `
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug urdu-tight">${preview.title[state.lang]}</h2>
        <p class="text-slate-300 mb-4">${preview.summary ? preview.summary[state.lang] : ""}</p>
        <div class="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-200 text-sm">
          <span class="inline-block w-4 h-4 rounded-full border-2 border-emerald-300 border-t-transparent animate-spin"></span>
          <span>Loading full 1,500+ word guide...</span>
        </div>
      `;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
    }
    const ok = await loadFullHealthArticles();
    if (!ok && preview) {
      body.innerHTML = `
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug urdu-tight">${preview.title[state.lang]}</h2>
        <p class="text-slate-200 mb-4">${preview.summary ? preview.summary[state.lang] : ""}</p>
        <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-400/40 text-amber-100 text-sm space-y-2">
          <p class="font-semibold">Full guide file could not be loaded (${state.healthLoadError || "not found"}).</p>
          <p class="text-slate-300">Make sure <code>data/health_articles.json</code> is uploaded inside your GitHub repo root and deployed on Vercel.</p>
          <button id="retry-health-load" class="mt-2 px-4 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs">Retry Loading</button>
        </div>
      `;
      const retryBtn = document.getElementById("retry-health-load");
      if (retryBtn) {
        retryBtn.addEventListener("click", async () => {
          retryBtn.textContent = "Loading...";
          retryBtn.disabled = true;
          const okRetry = await loadFullHealthArticles(true);
          if (okRetry) openArticleModal(secId, artId);
          else {
            retryBtn.textContent = "Retry Loading";
            retryBtn.disabled = false;
          }
        });
      }
      return;
    }
  }
  let art = null;
  if (secId.startsWith("country_")) {
    const cid = secId.replace("country_", "");
    const c = COUNTRIES_AZ.find(item => item.id === cid || item.letter === cid);
    if (c) art = buildCountry15Articles(c).find(a => a.id === artId);
  } else {
    art = (ARTICLES[secId] || []).find(a => a.id === artId);
  }
  if (!art) return;
  state.selectedArticle = { secId, artId };
  document.title = `${art.title[state.lang]} — EraShift`;
  trackEvent("article_open", { section: secId, article_id: artId, language: state.lang });
  const dateVal = art.date || art.year || "";

  document.getElementById("modal-badge").textContent = art.tag[state.lang];
  document.getElementById("modal-date").textContent = dateVal;
  body.style.fontSize = `${state.modalFontSize}px`;
  const fullParas = expandArticleBody(secId, art, state.lang);
  body.innerHTML = `
    <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mb-5 leading-snug urdu-tight">${art.title[state.lang]}</h2>
    ${formatParagraphsHtml(fullParas)}
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeArticleModal() {
  state.selectedArticle = null;
  const modal = document.getElementById("article-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

/* ============================================================================
   7. ENGAGING GAME ENGINE: "SINGULARITY DRIFT"
   ============================================================================ */
let gameLoopId = null;
let gameCtx = null;
let gameCanvas = null;
let gameW = 0, gameH = 0;

const game = {
  running: false,
  paused: false,
  over: false,
  score: 0,
  combo: 1,
  comboTimer: 0,
  shields: 1,
  player: { x: 200, y: 200, vx: 0, vy: 0, r: 12, angle: 0, invuln: 0 },
  keys: { up: false, down: false, left: false, right: false },
  pointerActive: false,
  pointerTarget: { x: 0, y: 0 },
  orbs: [],
  asteroids: [],
  holes: [],
  particles: [],
  spawnTick: 0
};

function playGameBeep(freq, dur = 0.12, type = "sine") {
  if (state.muted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.09, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.02);
  } catch (e) {}
}

function stopGameLoop() {
  if (gameLoopId) {
    cancelAnimationFrame(gameLoopId);
    gameLoopId = null;
  }
  game.running = false;
}

function resizeGameCanvas() {
  const wrap = document.getElementById("game-canvas-wrap");
  gameCanvas = document.getElementById("game-canvas");
  if (!wrap || !gameCanvas) return;
  gameW = gameCanvas.width = wrap.clientWidth;
  gameH = gameCanvas.height = wrap.clientHeight;
  gameCtx = gameCanvas.getContext("2d");
  if (!game.running) {
    game.player.x = gameW * 0.5;
    game.player.y = gameH * 0.5;
    drawGameFrame();
  }
}

function resetGameEntities() {
  game.score = 0;
  game.combo = 1;
  game.comboTimer = 0;
  game.shields = 1;
  game.over = false;
  game.paused = false;
  game.spawnTick = 0;
  game.player = { x: gameW * 0.5, y: gameH * 0.5, vx: 0, vy: 0, r: 12, angle: 0, invuln: 40 };
  game.orbs = [];
  game.asteroids = [];
  game.holes = [];
  game.particles = [];

  for (let i = 0; i < 4; i++) spawnOrb(false);
  spawnBlackHole();
  updateGameHUD();
}

function spawnOrb(isShield) {
  game.orbs.push({
    x: 40 + Math.random() * (gameW - 80),
    y: 40 + Math.random() * (gameH - 80),
    r: isShield ? 10 : 8,
    isShield,
    pulse: Math.random() * Math.PI * 2
  });
}

function spawnAsteroid() {
  const side = Math.floor(Math.random() * 4);
  let x, y, vx, vy;
  const speed = 1.6 + Math.min(game.score / 250, 2.2) + Math.random() * 1.2;
  if (side === 0) { x = -20; y = Math.random() * gameH; vx = speed; vy = (Math.random() - 0.5) * 2; }
  else if (side === 1) { x = gameW + 20; y = Math.random() * gameH; vx = -speed; vy = (Math.random() - 0.5) * 2; }
  else if (side === 2) { x = Math.random() * gameW; y = -20; vx = (Math.random() - 0.5) * 2; vy = speed; }
  else { x = Math.random() * gameW; y = gameH + 20; vx = (Math.random() - 0.5) * 2; vy = -speed; }
  game.asteroids.push({ x, y, vx, vy, r: 10 + Math.random() * 9, rot: Math.random() * 6 });
}

function spawnBlackHole() {
  let x, y;
  do {
    x = 70 + Math.random() * (gameW - 140);
    y = 70 + Math.random() * (gameH - 140);
  } while (Math.hypot(x - game.player.x, y - game.player.y) < 130);
  game.holes.push({ x, y, r: 22, pullR: 135, life: 520 });
}

function burstParticles(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = Math.random() * 3.5 + 1;
    game.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
  }
}

function updateGameHUD() {
  const s = document.getElementById("hud-score");
  const b = document.getElementById("hud-best");
  const c = document.getElementById("hud-combo");
  const sh = document.getElementById("hud-shield");
  const rEra = document.getElementById("hud-run-era");
  const vEra = document.getElementById("hud-vault-era");
  if (s) s.textContent = game.score;
  if (b) b.textContent = state.bestScore;
  if (c) c.textContent = `x${game.combo}`;
  if (sh) sh.textContent = game.shields;
  if (rEra) rEra.textContent = game.score.toLocaleString();
  if (vEra) vEra.textContent = state.gameEraBalance.toLocaleString();
}

function triggerGameOver() {
  if (game.over) return;
  game.over = true;
  game.running = false;
  playGameBeep(130, 0.35, "sawtooth");
  if (game.score > state.bestScore) {
    state.bestScore = game.score;
    try { localStorage.setItem("erashift_best_score", String(state.bestScore)); } catch (e) {}
  }
  const earnedEra = game.score;
  state.lastRunEra = earnedEra;
  trackEvent("game_over", { score: game.score, era_earned: earnedEra });
  if (earnedEra > 0) {
    state.gameEraBalance += earnedEra;
    try { localStorage.setItem("erashift_game_era_balance", String(state.gameEraBalance)); } catch (e) {}
  }
  updateGameHUD();
  const overlay = document.getElementById("game-overlay");
  const title = document.getElementById("game-overlay-title");
  const sub = document.getElementById("game-overlay-sub");
  const btn = document.getElementById("game-launch-btn");
  if (overlay && title && sub && btn) {
    const t = UI[state.lang];
    title.textContent = t.gameOver;
    sub.textContent = `${t.gameScore}: ${game.score} → +${earnedEra.toLocaleString()} $ERA (${t.gameEraConverted}) • ${t.gameEraVault}: ${state.gameEraBalance.toLocaleString()} $ERA`;
    btn.textContent = t.gameRestart;
    overlay.classList.remove("hidden");
  }
}

function stepGame() {
  if (!game.running || game.paused || game.over) return;

  const p = game.player;
  const accel = 0.42;
  if (game.keys.left) p.vx -= accel;
  if (game.keys.right) p.vx += accel;
  if (game.keys.up) p.vy -= accel;
  if (game.keys.down) p.vy += accel;

  if (game.pointerActive) {
    const dx = game.pointerTarget.x - p.x;
    const dy = game.pointerTarget.y - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 6) {
      p.vx += (dx / dist) * 0.55;
      p.vy += (dy / dist) * 0.55;
    }
  }

  // Gravity wells from mini black holes
  for (let i = game.holes.length - 1; i >= 0; i--) {
    const h = game.holes[i];
    h.life--;
    if (h.life <= 0) { game.holes.splice(i, 1); continue; }
    const dx = h.x - p.x;
    const dy = h.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d < h.pullR && d > 1) {
      const pull = (1 - d / h.pullR) * 0.34;
      p.vx += (dx / d) * pull;
      p.vy += (dy / d) * pull;
    }
    if (d < h.r + p.r - 4 && p.invuln <= 0) {
      if (game.shields > 0) {
        game.shields--;
        p.invuln = 65;
        p.vx = -(dx / (d || 1)) * 6;
        p.vy = -(dy / (d || 1)) * 6;
        burstParticles(p.x, p.y, "#22d3ee");
        playGameBeep(260, 0.18, "triangle");
        updateGameHUD();
      } else {
        triggerGameOver();
        return;
      }
    }
  }

  p.vx *= 0.92;
  p.vy *= 0.92;
  p.x += p.vx;
  p.y += p.vy;
  if (Math.hypot(p.vx, p.vy) > 0.3) p.angle = Math.atan2(p.vy, p.vx);
  if (p.invuln > 0) p.invuln--;

  // Arena bounds bounce
  if (p.x < p.r) { p.x = p.r; p.vx *= -0.5; }
  if (p.x > gameW - p.r) { p.x = gameW - p.r; p.vx *= -0.5; }
  if (p.y < p.r) { p.y = p.r; p.vy *= -0.5; }
  if (p.y > gameH - p.r) { p.y = gameH - p.r; p.vy *= -0.5; }

  // Combo decay
  if (game.comboTimer > 0) {
    game.comboTimer--;
    if (game.comboTimer === 0 && game.combo > 1) {
      game.combo = 1;
      updateGameHUD();
    }
  }

  // Collect orbs
  for (let i = game.orbs.length - 1; i >= 0; i--) {
    const o = game.orbs[i];
    o.pulse += 0.08;
    if (Math.hypot(p.x - o.x, p.y - o.y) < p.r + o.r + 4) {
      if (o.isShield) {
        game.shields = Math.min(3, game.shields + 1);
        burstParticles(o.x, o.y, "#22d3ee");
        playGameBeep(660, 0.14, "sine");
      } else {
        game.score += 10 * game.combo;
        game.combo = Math.min(8, game.combo + 1);
        game.comboTimer = 170;
        burstParticles(o.x, o.y, "#fbbf24");
        playGameBeep(440 + game.combo * 55, 0.1, "sine");
      }
      game.orbs.splice(i, 1);
      spawnOrb(Math.random() < 0.15);
      updateGameHUD();
    }
  }

  // Spawn & move asteroids
  game.spawnTick++;
  if (game.spawnTick % Math.max(32, 72 - Math.floor(game.score / 40)) === 0) spawnAsteroid();
  if (game.spawnTick % 260 === 0 && game.holes.length < 3) spawnBlackHole();

  for (let i = game.asteroids.length - 1; i >= 0; i--) {
    const a = game.asteroids[i];
    a.x += a.vx;
    a.y += a.vy;
    a.rot += 0.04;
    if (a.x < -50 || a.x > gameW + 50 || a.y < -50 || a.y > gameH + 50) {
      game.asteroids.splice(i, 1);
      continue;
    }
    if (Math.hypot(p.x - a.x, p.y - a.y) < p.r + a.r - 2 && p.invuln <= 0) {
      if (game.shields > 0) {
        game.shields--;
        p.invuln = 60;
        game.asteroids.splice(i, 1);
        burstParticles(a.x, a.y, "#22d3ee");
        playGameBeep(220, 0.16, "triangle");
        updateGameHUD();
      } else {
        triggerGameOver();
        return;
      }
    }
  }

  // Particles
  for (let i = game.particles.length - 1; i >= 0; i--) {
    const pt = game.particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life -= 0.035;
    if (pt.life <= 0) game.particles.splice(i, 1);
  }
}

function drawGameFrame() {
  if (!gameCtx) return;
  gameCtx.fillStyle = "#040612";
  gameCtx.fillRect(0, 0, gameW, gameH);

  // Subtle cosmic grid
  gameCtx.strokeStyle = "rgba(99, 102, 241, 0.08)";
  gameCtx.lineWidth = 1;
  for (let x = 0; x < gameW; x += 48) {
    gameCtx.beginPath(); gameCtx.moveTo(x, 0); gameCtx.lineTo(x, gameH); gameCtx.stroke();
  }
  for (let y = 0; y < gameH; y += 48) {
    gameCtx.beginPath(); gameCtx.moveTo(0, y); gameCtx.lineTo(gameW, y); gameCtx.stroke();
  }

  // Draw mini black holes
  game.holes.forEach(h => {
    const grad = gameCtx.createRadialGradient(h.x, h.y, h.r * 0.7, h.x, h.y, h.pullR);
    grad.addColorStop(0, "rgba(245, 158, 11, 0.55)");
    grad.addColorStop(0.28, "rgba(139, 92, 246, 0.22)");
    grad.addColorStop(1, "rgba(4, 6, 18, 0)");
    gameCtx.fillStyle = grad;
    gameCtx.beginPath();
    gameCtx.arc(h.x, h.y, h.pullR, 0, Math.PI * 2);
    gameCtx.fill();

    gameCtx.fillStyle = "#000";
    gameCtx.beginPath();
    gameCtx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
    gameCtx.fill();

    gameCtx.strokeStyle = "#f59e0b";
    gameCtx.lineWidth = 2;
    gameCtx.beginPath();
    gameCtx.arc(h.x, h.y, h.r + 2, 0, Math.PI * 2);
    gameCtx.stroke();
  });

  // Draw orbs
  game.orbs.forEach(o => {
    const glowR = o.r + 5 + Math.sin(o.pulse) * 2.5;
    gameCtx.fillStyle = o.isShield ? "rgba(34, 211, 238, 0.25)" : "rgba(251, 191, 36, 0.28)";
    gameCtx.beginPath();
    gameCtx.arc(o.x, o.y, glowR, 0, Math.PI * 2);
    gameCtx.fill();

    gameCtx.fillStyle = o.isShield ? "#22d3ee" : "#fbbf24";
    gameCtx.beginPath();
    gameCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    gameCtx.fill();
  });

  // Draw asteroids
  game.asteroids.forEach(a => {
    gameCtx.save();
    gameCtx.translate(a.x, a.y);
    gameCtx.rotate(a.rot);
    gameCtx.fillStyle = "#475569";
    gameCtx.strokeStyle = "#f43f5e";
    gameCtx.lineWidth = 1.6;
    gameCtx.beginPath();
    for (let k = 0; k < 7; k++) {
      const ang = (k / 7) * Math.PI * 2;
      const rad = a.r * (k % 2 === 0 ? 1 : 0.78);
      if (k === 0) gameCtx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else gameCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    gameCtx.closePath();
    gameCtx.fill();
    gameCtx.stroke();
    gameCtx.restore();
  });

  // Draw particles
  game.particles.forEach(pt => {
    gameCtx.globalAlpha = pt.life;
    gameCtx.fillStyle = pt.color;
    gameCtx.beginPath();
    gameCtx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
    gameCtx.fill();
  });
  gameCtx.globalAlpha = 1;

  // Draw Player Starship
  const p = game.player;
  gameCtx.save();
  gameCtx.translate(p.x, p.y);
  gameCtx.rotate(p.angle);
  if (game.shields > 0) {
    gameCtx.strokeStyle = "rgba(34, 211, 238, 0.55)";
    gameCtx.lineWidth = 2;
    gameCtx.beginPath();
    gameCtx.arc(0, 0, p.r + 7, 0, Math.PI * 2);
    gameCtx.stroke();
  }
  gameCtx.fillStyle = p.invuln > 0 && Math.floor(p.invuln / 5) % 2 === 0 ? "#94a3b8" : "#f8fafc";
  gameCtx.beginPath();
  gameCtx.moveTo(p.r + 5, 0);
  gameCtx.lineTo(-p.r, -p.r * 0.78);
  gameCtx.lineTo(-p.r * 0.5, 0);
  gameCtx.lineTo(-p.r, p.r * 0.78);
  gameCtx.closePath();
  gameCtx.fill();
  gameCtx.restore();
}

function runGameLoop() {
  stepGame();
  drawGameFrame();
  if (game.running) gameLoopId = requestAnimationFrame(runGameLoop);
}

function bindGameEvents() {
  resizeGameCanvas();
  const launchBtn = document.getElementById("game-launch-btn");
  const pauseBtn = document.getElementById("game-pause-btn");
  const restartBtn = document.getElementById("game-restart-btn");
  const muteBtn = document.getElementById("game-mute-btn");
  const overlay = document.getElementById("game-overlay");

  function startMission() {
    stopGameLoop();
    resetGameEntities();
    overlay.classList.add("hidden");
    game.running = true;
    playGameBeep(520, 0.14, "sine");
    gameLoopId = requestAnimationFrame(runGameLoop);
  }

  if (launchBtn) launchBtn.addEventListener("click", startMission);
  if (restartBtn) restartBtn.addEventListener("click", startMission);

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      if (!game.running || game.over) return;
      game.paused = !game.paused;
      pauseBtn.textContent = game.paused ? UI[state.lang].gameResume : UI[state.lang].gamePause;
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      state.muted = !state.muted;
      muteBtn.textContent = state.muted ? UI[state.lang].gameMute : UI[state.lang].gameUnmute;
    });
  }

  // Pointer / Touch drag on canvas
  if (gameCanvas) {
    const updatePointer = (e) => {
      const rect = gameCanvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      game.pointerTarget.x = clientX - rect.left;
      game.pointerTarget.y = clientY - rect.top;
    };
    gameCanvas.addEventListener("pointerdown", (e) => { game.pointerActive = true; updatePointer(e); });
    gameCanvas.addEventListener("pointermove", (e) => { if (game.pointerActive) updatePointer(e); });
    window.addEventListener("pointerup", () => { game.pointerActive = false; });
  }

  // On-screen D-pad buttons
  document.querySelectorAll(".dpad-btn").forEach(btn => {
    const dir = btn.dataset.dir;
    const set = (val) => { game.keys[dir] = val; };
    btn.addEventListener("pointerdown", (e) => { e.preventDefault(); set(true); });
    btn.addEventListener("pointerup", () => set(false));
    btn.addEventListener("pointerleave", () => set(false));
  });
}

window.addEventListener("keydown", (e) => {
  if (state.page !== "game" || !game.running || game.paused) return;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") game.keys.up = true;
  if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") game.keys.down = true;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") game.keys.left = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") game.keys.right = true;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") game.keys.up = false;
  if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") game.keys.down = false;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") game.keys.left = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") game.keys.right = false;
});

/* ============================================================================
   8. MASTER RENDER & EVENT WIRING
   ============================================================================ */
function renderAll() {
  renderNavbar();
  const main = document.getElementById("main-content");

  if (state.page === "home") main.innerHTML = renderHome();
  else if (state.page === "history") main.innerHTML = renderHistoryPage();
  else if (state.page === "trivia") main.innerHTML = renderTriviaPage();
  else if (state.page === "game") main.innerHTML = renderGamePage();
  else main.innerHTML = renderArticleSection(state.page);

  bindPageEvents();

  // If article modal is currently open, re-render it in the newly chosen language
  if (state.selectedArticle) {
    openArticleModal(state.selectedArticle.secId, state.selectedArticle.artId);
  }
}

function bindPageEvents() {
  // Home events
  const exploreBtn = document.getElementById("hero-explore-btn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      openBlackHolePortal("fate");
    });
  }
  const heroGameBtn = document.getElementById("hero-game-btn");
  if (heroGameBtn) heroGameBtn.addEventListener("click", () => openBlackHolePortal("game"));

  const cosmicBtn = document.getElementById("cosmic-trigger-btn");
  if (cosmicBtn) cosmicBtn.addEventListener("click", triggerCosmicEvent);

  document.querySelectorAll("[data-portal]").forEach(btn => {
    btn.addEventListener("click", () => openBlackHolePortal(btn.dataset.portal));
  });

  // Back to home
  document.querySelectorAll("[data-back-home]").forEach(btn => {
    btn.addEventListener("click", () => openBlackHolePortal("home"));
  });

  // Open full article modal
  document.querySelectorAll("[data-open-article]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [secId, artId] = btn.dataset.openArticle.split(":");
      openArticleModal(secId, artId);
    });
  });

  // Crypto EVM Wallet $ERA Airdrop Checker
  const airdropInput = document.getElementById("airdrop-wallet-input");
  const airdropBtn = document.getElementById("airdrop-check-btn");
  const airdropSampleBtn = document.getElementById("airdrop-sample-btn");
  if (airdropBtn && airdropInput) {
    airdropBtn.addEventListener("click", () => checkEvmWalletAirdrop(airdropInput.value));
    airdropInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkEvmWalletAirdrop(airdropInput.value);
    });
  }
  if (airdropSampleBtn) {
    airdropSampleBtn.addEventListener("click", () => {
      const sample = generateSampleEvmWallet();
      checkEvmWalletAirdrop(sample);
    });
  }

  // Refer & Earn events
  const referCopyBtn = document.getElementById("refer-copy-btn");
  if (referCopyBtn) {
    referCopyBtn.addEventListener("click", () => {
      const shareText = `Join EraShift with my Refer ID: ${state.referId} — ${getReferralShareUrl()}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(() => {});
      }
      state.referCopied = true;
      renderAll();
      setTimeout(() => { state.referCopied = false; if (state.page === "crypto") renderAll(); }, 2200);
    });
  }
  const referTestBtn = document.getElementById("refer-test-btn");
  if (referTestBtn) {
    referTestBtn.addEventListener("click", () => incrementReferCount());
  }
  const referRedeemBtn = document.getElementById("refer-redeem-btn");
  const referRedeemInput = document.getElementById("refer-redeem-input");
  if (referRedeemBtn && referRedeemInput) {
    referRedeemBtn.addEventListener("click", () => {
      const code = referRedeemInput.value.trim().toUpperCase();
      if (/^ERA-[A-Z0-9]{6}$/.test(code) && code !== state.referId) {
        state.referRedeemStatus = "ok";
        incrementReferCount();
      } else {
        state.referRedeemStatus = "err";
        renderAll();
      }
    });
  }

  // Psychology mini self-check
  document.querySelectorAll("[data-psych-opt]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.psychChoice = parseInt(btn.dataset.psychOpt, 10);
      renderAll();
    });
  });

  // Section search input (AI, Psychology, Cricket, Crypto, World News)
  const secSearch = document.getElementById("section-search-input");
  if (secSearch) {
    secSearch.addEventListener("input", (e) => {
      state.sectionSearch = e.target.value;
      renderAll();
      const ref = document.getElementById("section-search-input");
      if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
    });
  }

  // Country Main-Event Article modal trigger
  document.querySelectorAll("[data-open-country-art]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [letter, artId] = btn.dataset.openCountryArt.split(":");
      openArticleModal("country_" + letter, artId);
    });
  });

  // History top tabs & global decades & country inner tabs
  document.querySelectorAll("[data-htab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.historyTab = btn.dataset.htab;
      renderAll();
    });
  });
  document.querySelectorAll("[data-gdecade]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedGlobalDecade = btn.dataset.gdecade;
      renderAll();
    });
  });
  document.querySelectorAll("[data-ctab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.countryViewTab = btn.dataset.ctab;
      renderAll();
    });
  });
  document.querySelectorAll("[data-cdecade]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.countryActiveDecade = btn.dataset.cdecade;
      renderAll();
    });
  });

  // History A–Z controls
  const histSearch = document.getElementById("history-search-input");
  if (histSearch) {
    histSearch.addEventListener("input", (e) => {
      state.historySearch = e.target.value;
      renderAll();
      const ref = document.getElementById("history-search-input");
      if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
    });
  }
  document.querySelectorAll("[data-letter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.historyLetter = btn.dataset.letter;
      renderAll();
    });
  });
  document.querySelectorAll("[data-region]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.historyRegion = btn.dataset.region;
      renderAll();
    });
  });
  document.querySelectorAll("[data-country]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedCountryId = btn.dataset.country;
      const selC = COUNTRIES_AZ.find(x => x.id === state.selectedCountryId);
      if (selC) {
        document.title = `${selC.name[state.lang]} History (1920s–2010s) — EraShift`;
        trackEvent("country_history_view", { country: selC.name.en, language: state.lang });
      }
      state.countryViewTab = "chronicle";
      state.countryActiveDecade = "ALL";
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  const backAz = document.getElementById("back-to-az-btn");
  if (backAz) {
    backAz.addEventListener("click", () => {
      state.selectedCountryId = null;
      renderAll();
    });
  }

  // Trivia controls
  document.querySelectorAll("[data-trivia-opt]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (state.triviaSelected !== null) return;
      const pick = parseInt(btn.dataset.triviaOpt, 10);
      state.triviaSelected = pick;
      if (pick === TRIVIA_QUIZ[state.triviaIndex].ans) state.triviaScore++;
      renderAll();
    });
  });
  const nextTrivia = document.getElementById("trivia-next-btn");
  if (nextTrivia) {
    nextTrivia.addEventListener("click", () => {
      state.triviaSelected = null;
      if (state.triviaIndex + 1 < TRIVIA_QUIZ.length) state.triviaIndex++;
      else state.triviaFinished = true;
      renderAll();
    });
  }
  const restartTrivia = document.getElementById("trivia-restart-btn");
  if (restartTrivia) {
    restartTrivia.addEventListener("click", () => {
      state.triviaIndex = 0;
      state.triviaScore = 0;
      state.triviaSelected = null;
      state.triviaFinished = false;
      renderAll();
    });
  }

  // Live World News Feed bindings & auto-fetch
  if (state.page === "news") {
    ensureLiveNewsTimer();
    if (!state.liveNewsLoadedOnce && !state.liveNewsLoading) {
      fetchLiveWorldNews(false);
    }
    const refreshLiveBtn = document.getElementById("live-news-refresh-btn");
    if (refreshLiveBtn) {
      refreshLiveBtn.addEventListener("click", () => {
        trackEvent("live_news_refresh", { source: state.liveNewsSource });
        fetchLiveWorldNews(true);
      });
    }
    document.querySelectorAll("[data-live-src]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.liveNewsSource = btn.dataset.liveSrc;
        renderAll();
      });
    });
  }

  // Live Crypto (+ $PI) bindings & auto-fetch
  if (state.page === "crypto") {
    ensureLiveTimers("crypto");
    if (!state.liveCryptoLoadedOnce && !state.liveCryptoLoading) fetchLiveCrypto(false);
    const rcBtn = document.getElementById("live-crypto-refresh-btn");
    if (rcBtn) rcBtn.addEventListener("click", () => fetchLiveCrypto(true));
  }
  // Live Cricket bindings & auto-fetch
  if (state.page === "cricket") {
    ensureLiveTimers("cricket");
    if (!state.liveCricketLoadedOnce && !state.liveCricketLoading) fetchLiveCricket(false);
    const rkBtn = document.getElementById("live-cricket-refresh-btn");
    if (rkBtn) rkBtn.addEventListener("click", () => fetchLiveCricket(true));
    document.querySelectorAll("[data-cricket-src]").forEach(btn => {
      btn.addEventListener("click", () => { state.liveCricketSource = btn.dataset.cricketSrc; renderAll(); });
    });
  }
  // Live AI bindings & auto-fetch
  if (state.page === "ai") {
    ensureLiveTimers("ai");
    if (!state.liveAiLoadedOnce && !state.liveAiLoading) fetchLiveAi(false);
    const raBtn = document.getElementById("live-ai-refresh-btn");
    if (raBtn) raBtn.addEventListener("click", () => fetchLiveAi(true));
    document.querySelectorAll("[data-ai-src]").forEach(btn => {
      btn.addEventListener("click", () => { state.liveAiSource = btn.dataset.aiSrc; renderAll(); });
    });
  }

  if (state.page === "daily") {
    ensureNewLiveTimers("daily");
    if (!state.liveDailyLoadedOnce && !state.liveDailyLoading) fetchLiveDaily(false);
    const rd = document.getElementById("live-daily-refresh-btn");
    if (rd) rd.addEventListener("click", () => fetchLiveDaily(true));
    document.querySelectorAll("[data-daily-src]").forEach(btn => btn.addEventListener("click", () => { state.liveDailySource = btn.dataset.dailySrc; renderAll(); }));
  }
  if (state.page === "forex") {
    ensureNewLiveTimers("forex");
    if (!state.liveForexLoadedOnce && !state.liveForexLoading) fetchLiveForex(false);
    const rf = document.getElementById("live-forex-refresh-btn");
    if (rf) rf.addEventListener("click", () => fetchLiveForex(true));
    document.querySelectorAll("[data-forex-src]").forEach(btn => btn.addEventListener("click", () => { state.liveForexSource = btn.dataset.forexSrc; renderAll(); }));
  }
  if (state.page === "trending") {
    ensureNewLiveTimers("trending");
    if (!state.liveTrendingLoadedOnce && !state.liveTrendingLoading) fetchLiveTrending(false);
    const rt = document.getElementById("live-trending-refresh-btn");
    if (rt) rt.addEventListener("click", () => fetchLiveTrending(true));
    document.querySelectorAll("[data-trend-src]").forEach(btn => btn.addEventListener("click", () => { state.liveTrendingSource = btn.dataset.trendSrc; renderAll(); }));
  }

  if (state.page === "health") {
    loadFullHealthArticles();
    document.querySelectorAll("[data-health-cat]").forEach(btn => {
      btn.addEventListener("click", () => { state.healthCategory = btn.dataset.healthCat; renderAll(); });
    });
  }

  // Game page init
  if (state.page === "game") bindGameEvents();
}

/* --- Global Static Listeners --- */
document.getElementById("brand-home-btn").addEventListener("click", () => openBlackHolePortal("home"));
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-nav").classList.toggle("hidden");
});
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    try { localStorage.setItem("erashift_lang", state.lang); } catch (e) {}
    trackEvent("language_change", { language: state.lang });
    renderAll();
  });
});

document.getElementById("modal-close-btn").addEventListener("click", closeArticleModal);
document.getElementById("article-modal").addEventListener("click", (e) => {
  if (e.target.id === "article-modal") closeArticleModal();
});
document.getElementById("font-inc-btn").addEventListener("click", () => {
  state.modalFontSize = Math.min(24, state.modalFontSize + 2);
  document.getElementById("modal-body").style.fontSize = `${state.modalFontSize}px`;
});
document.getElementById("font-dec-btn").addEventListener("click", () => {
  state.modalFontSize = Math.max(13, state.modalFontSize - 2);
  document.getElementById("modal-body").style.fontSize = `${state.modalFontSize}px`;
});

// Detect ?ref=ERA-XXXXXX in URL on arrival
(function detectReferralParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = (params.get("ref") || "").trim().toUpperCase();
    if (/^ERA-[A-Z0-9]{6}$/.test(ref) && ref !== state.referId) {
      state.referredBy = ref;
      const alreadyCredited = localStorage.getItem("erashift_referred_by");
      if (!alreadyCredited) {
        localStorage.setItem("erashift_referred_by", ref);
        state.gameEraBalance += 2500;
        localStorage.setItem("erashift_game_era_balance", String(state.gameEraBalance));
      }
    } else {
      const savedRef = localStorage.getItem("erashift_referred_by");
      if (savedRef) state.referredBy = savedRef;
    }
  } catch (e) {}
})();

// Track Share on X clicks in GA4
document.addEventListener("click", (e) => {
  const xLink = e.target.closest && e.target.closest('a[href*="x.com/intent/tweet"]');
  if (xLink) trackEvent("share_on_x", { refer_id: state.referId, page: state.page });
});

// Close Article Modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.selectedArticle) closeArticleModal();
});

// Floating Back-to-Top button
const backTopBtn = document.createElement("button");
backTopBtn.id = "back-to-top-btn";
backTopBtn.setAttribute("aria-label", "Back to top");
backTopBtn.className = "fixed bottom-5 end-5 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-violet-600 to-amber-500 text-white font-bold shadow-lg border border-white/25 opacity-0 pointer-events-none transition-all duration-300 flex items-center justify-center hover:scale-110";
backTopBtn.textContent = "↑";
backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.body.appendChild(backTopBtn);
window.addEventListener("scroll", () => {
  const show = window.scrollY > 360;
  backTopBtn.style.opacity = show ? "1" : "0";
  backTopBtn.style.pointerEvents = show ? "auto" : "none";
}, { passive: true });

/* --- Auto-Load User's Custom Daily Posts from /posts.json --- */
async function loadCustomPosts() {
  try {
    if (!window.location || !/^https?:/.test(window.location.protocol)) return;
    const res = await fetch("/posts.json?t=" + Date.now(), { cache: "no-store" });
    if (!res.ok) return;
    const posts = await res.json();
    if (!Array.isArray(posts) || posts.length === 0) return;
    let added = 0;
    // Process in reverse so the first item in posts.json appears at the very top
    for (let i = posts.length - 1; i >= 0; i--) {
      const p = posts[i];
      if (!p || !p.section || !p.id || !ARTICLES[p.section]) continue;
      if (ARTICLES[p.section].some(a => a.id === p.id)) continue;
      const titleEn = (p.title && p.title.en) ? p.title.en : String(p.title || "");
      const sumEn = (p.summary && p.summary.en) ? p.summary.en : String(p.summary || "");
      const bodyEn = (p.body && Array.isArray(p.body.en)) ? p.body.en : [sumEn];
      const tagEn = (p.tag && p.tag.en) ? p.tag.en : String(p.tag || "Daily Update");
      ARTICLES[p.section].unshift({
        id: p.id,
        slug: p.slug || null,
        date: p.date || "",
        tag: { en: tagEn, hi: (p.tag && p.tag.hi) || tagEn, ur: (p.tag && p.tag.ur) || tagEn },
        title: { en: titleEn, hi: (p.title && p.title.hi) || titleEn, ur: (p.title && p.title.ur) || titleEn },
        summary: { en: sumEn, hi: (p.summary && p.summary.hi) || sumEn, ur: (p.summary && p.summary.ur) || sumEn },
        body: {
          en: bodyEn,
          hi: (p.body && Array.isArray(p.body.hi) && p.body.hi.length) ? p.body.hi : bodyEn,
          ur: (p.body && Array.isArray(p.body.ur) && p.body.ur.length) ? p.body.ur : bodyEn
        }
      });
      added++;
    }
    if (added > 0 && ARTICLES[state.page]) renderAll();
  } catch (e) {}
}

window.addEventListener("load", () => {
  loadCustomPosts();
  initCosmos();
  requestAnimationFrame(drawCosmos);
  renderAll();
});
