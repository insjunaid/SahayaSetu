import type { TipCategory } from '@prisma/client';
import type { LocalizedText } from '@sahayasetu/shared';

export interface SeedMythFact {
  order: number;
  myth: LocalizedText;
  fact: LocalizedText;
  sourceUrl: string;
}

export interface SeedTip {
  order: number;
  category: TipCategory;
  title: LocalizedText;
  bodyMd: LocalizedText;
  whenToSeekHelp: LocalizedText;
}

export interface SeedStory {
  title: LocalizedText;
  bodyMd: LocalizedText;
  contentWarning: boolean;
  reviewedBy: string;
}

export interface SeedArticle {
  slug: string;
  type: string;
  title: LocalizedText;
  bodyMd: LocalizedText;
}

export interface SeedQuote {
  text: LocalizedText;
}

export const SEED_MYTHS: readonly SeedMythFact[] = [
  {
    order: 1,
    myth: {
      en: 'Depression is just sadness.',
      hi: 'अवसाद (डिप्रेशन) केवल उदासी है।',
      kn: 'ಖಿನ್ನತೆ ಎಂದರೆ ಕೇವಲ ದುಃಖ.',
    },
    fact: {
      en: 'It is a medical condition with persistent symptoms that affects daily life, and it can be treated.',
      hi: 'यह एक चिकित्सीय स्थिति है जिसके लगातार लक्षण दैनिक जीवन को प्रभावित करते हैं, और इसका उपचार संभव है।',
      kn: 'ಇದು ದೈನಂದಿನ ಜೀವನದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವ ನಿರಂತರ ಲಕ್ಷಣಗಳನ್ನು ಹೊಂದಿರುವ ವೈದ್ಯಕೀಯ ಸ್ಥಿತಿಯಾಗಿದ್ದು, ಇದಕ್ಕೆ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿದೆ.',
    },
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/depression',
  },
  {
    order: 2,
    myth: {
      en: 'Talking about it makes it worse.',
      hi: 'इस बारे में बात करने से स्थिति और बिगड़ती है।',
      kn: 'ಇದರ ಬಗ್ಗೆ ಮಾತನಾಡಿದರೆ ಪರಿಸ್ಥಿತಿ ಇನ್ನಷ್ಟು ಹದಗೆಡುತ್ತದೆ.',
    },
    fact: {
      en: 'Talking with someone you trust often reduces isolation and helps people seek support.',
      hi: 'किसी भरोसेमंद व्यक्ति से बात करने से अक्सर अकेलापन कम होता है और मदद लेने में सहायता मिलती है।',
      kn: 'ನಂಬಿಕಸ್ತ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡುವುದರಿಂದ ಒಂಟಿತನ ಕಡಿಮೆಯಾಗುತ್ತದೆ ಮತ್ತು ಸಹಾಯ ಪಡೆಯಲು ದಾರಿಯಾಗುತ್ತದೆ.',
    },
    sourceUrl: 'https://www.who.int/health-topics/mental-health',
  },
  {
    order: 3,
    myth: {
      en: 'Only weak people get anxious.',
      hi: 'केवल कमज़ोर लोगों को ही चिंता होती है।',
      kn: 'ದುರ್ಬಲರಿಗೆ ಮಾತ್ರ ಆತಂಕ ಬರುತ್ತದೆ.',
    },
    fact: {
      en: 'Anxiety conditions are common and have nothing to do with strength or character.',
      hi: 'चिंता से जुड़ी स्थितियां सामान्य हैं और इनका किसी की ताकत या चरित्र से कोई संबंध नहीं है।',
      kn: 'ಆತಂಕವು ಸಾಮಾನ್ಯ ಸ್ಥಿತಿಯಾಗಿದ್ದು, ವ್ಯಕ್ತಿಯ ಶಕ್ತಿ ಅಥವಾ ವ್ಯಕ್ತಿತ್ವಕ್ಕೂ ಇದಕ್ಕೂ ಯಾವುದೇ ಸಂಬಂಧವಿಲ್ಲ.',
    },
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders',
  },
  {
    order: 4,
    myth: {
      en: 'Mental health problems are rare.',
      hi: 'मानसिक स्वास्थ्य समस्याएं बहुत दुर्लभ हैं।',
      kn: 'ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು ಬಹಳ ಅಪರೂಪ.',
    },
    fact: {
      en: 'Many people experience them at some point, including many students.',
      hi: 'कई लोग जीवन के किसी न किसी मोड़ पर इनका अनुभव करते हैं, जिनमें अनेक छात्र भी शामिल हैं।',
      kn: 'ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳು ಸೇರಿದಂತೆ ಬಹಳಷ್ಟು ಜನರು ಜೀವನದ ಒಂದಲ್ಲ ಒಂದು ಹಂತದಲ್ಲಿ ಇವುಗಳನ್ನು ಅನುಭವಿಸುತ್ತಾರೆ.',
    },
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
  },
  {
    order: 5,
    myth: {
      en: 'Therapy is only for "serious" cases.',
      hi: 'थेरेपी केवल बहुत गंभीर मामलों के लिए होती है।',
      kn: 'ಥೆರಪಿ ಕೇವಲ "ಗಂಭೀರ" ಪ್ರಕರಣಗಳಿಗೆ ಮಾತ್ರ.',
    },
    fact: {
      en: 'Counselling can help with stress, exams, relationships and more.',
      hi: 'काउंसलिंग तनाव, परीक्षा, रिश्तों और रोज़मर्रा की चुनौतियों में भी मदद कर सकती है।',
      kn: 'ಕೌನ್ಸಿಲಿಂಗ್ ಒತ್ತಡ, ಪರೀಕ್ಷೆಗಳು, ಸಂಬಂಧಗಳು ಮತ್ತು ಇನ್ನಿತರ ವಿಷಯಗಳಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
  },
  {
    order: 6,
    myth: {
      en: 'You can just "snap out of it".',
      hi: 'व्यक्ति चाहे तो तुरंत इससे बाहर निकल सकता है।',
      kn: 'ನೀವು ಬೇಕೆಂದರೆ ತಕ್ಷಣ ಇದರಿಂದ ಹೊರಬರಬಹುದು.',
    },
    fact: {
      en: 'Recovery usually needs time, support and sometimes professional treatment.',
      hi: 'सुधार के लिए आमतौर पर समय, सहयोग और कभी-कभी पेशेवर उपचार की आवश्यकता होती है।',
      kn: 'ಚೇತರಿಕೆಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಸಮಯ, ಬೆಂಬಲ ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ವೃತ್ತಿಪರ ಚಿಕಿತ್ಸೆಯ ಅಗತ್ಯವಿರುತ್ತದೆ.',
    },
    sourceUrl: 'https://www.who.int/health-topics/mental-health',
  },
  {
    order: 7,
    myth: {
      en: 'Asking someone about suicide plants the idea.',
      hi: 'आत्महत्या के बारे में पूछने से किसी के मन में यह विचार आ जाता है।',
      kn: 'ಆತ್ಮಹತ್ಯೆಯ ಬಗ್ಗೆ ಕೇಳಿದರೆ ಆ ಆಲೋಚನೆ ಹುಟ್ಟುತ್ತದೆ.',
    },
    fact: {
      en: 'Asking caringly and directly does not cause it and can open a door to help.',
      hi: 'देखभाल और सीधेपन से पूछना इसका कारण नहीं बनता, बल्कि मदद का रास्ता खोल सकता है।',
      kn: 'ಪ್ರೀತಿಯಿಂದ ಮತ್ತು ನೇರವಾಗಿ ಕೇಳುವುದರಿಂದ ಅಂತಹ ಆಲೋಚನೆ ಹುಟ್ಟುವುದಿಲ್ಲ; ಬದಲಿಗೆ ಸಹಾಯಕ್ಕೆ ದಾರಿ ತೆರೆಯುತ್ತದೆ.',
    },
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/suicide',
  },
  {
    order: 8,
    myth: {
      en: 'Medication changes who you are.',
      hi: 'दवाइयां आपके व्यक्तित्व को बदल देती हैं।',
      kn: 'ಔಷಧಿಗಳು ನಿಮ್ಮ ವ್ಯಕ್ತಿತ್ವವನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ.',
    },
    fact: {
      en: 'Prescribed treatment is guided by a doctor and aims to help symptoms; talk to a professional about concerns.',
      hi: 'निर्धारित उपचार डॉक्टर की देखरेख में लक्षणों को संभालने के लिए होता है; किसी भी चिंता पर विशेषज्ञ से बात करें।',
      kn: 'ವೈದ್ಯರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ನೀಡುವ ಚಿಕಿತ್ಸೆ ಲಕ್ಷಣಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ; ಯಾವುದೇ ಸಂದೇಹವಿದ್ದರೆ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
    },
    sourceUrl: 'https://www.who.int/health-topics/mental-health',
  },
];

export const SEED_TIPS: readonly SeedTip[] = [
  {
    order: 1,
    category: 'EXAM_STRESS',
    title: {
      en: 'Steadying yourself during exam stress',
      hi: 'परीक्षा के तनाव में खुद को शांत रखना',
      kn: 'ಪರೀಕ್ಷಾ ಒತ್ತಡದಲ್ಲಿ ಮನಸ್ಸನ್ನು ಶಾಂತವಾಗಿರಿಸಿಕೊಳ್ಳುವುದು',
    },
    bodyMd: {
      en: 'Break large chapters into small 25-minute study chunks followed by a 5-minute rest away from screens. Protect your sleep before cramming—memory consolidates while you rest. Share how you feel with a trusted friend or teacher, and try a gentle 4-6 breath before opening the paper.',
      hi: 'बड़े अध्यायों को 25 मिनट के छोटे हिस्सों में बांटें और हर हिस्से के बाद स्क्रीन से दूर 5 मिनट विश्राम लें। रटने से पहले अपनी नींद की रक्षा करें — आराम के दौरान याददाश्त मजबूत होती है। किसी भरोसेमंद दोस्त या शिक्षक से बात करें और पेपर से पहले 4-6 श्वास लें।',
      kn: 'ದೊಡ್ಡ ಅಧ್ಯಾಯಗಳನ್ನು 25 ನಿಮಿಷಗಳ ಸಣ್ಣ ಭಾಗಗಳಾಗಿ ವಿಂಗಡಿಸಿ ಮತ್ತು ಪ್ರತಿ ಭಾಗದ ನಂತರ ಪರದೆಯಿಂದ ದೂರ 5 ನಿಮಿಷ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ. ನಿದ್ರೆಯನ್ನು ತ್ಯಾಗ ಮಾಡಬೇಡಿ — ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ನೆನಪು ಗಟ್ಟಿಯಾಗುತ್ತದೆ. ನಂಬಿಕಸ್ತ ಸ್ನೇಹಿತರು ಅಥವಾ ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
    },
    whenToSeekHelp: {
      en: 'Reach out to a counsellor or helpline if you feel frequent panic, hopelessness, or find yourself unable to get through daily tasks.',
      hi: 'यदि आपको बार-बार घबराहट, निराशा महसूस हो या दैनिक काम करना कठिन लगे, तो काउंसलर या हेल्पलाइन से संपर्क करें।',
      kn: 'ಪದೇ ಪದೇ ಆತಂಕ, ನಿರಾಶೆ ಅಥವಾ ದೈನಂದಿನ ಕೆಲಸಗಳನ್ನು ಮಾಡಲು ಕಷ್ಟವಾಗುತ್ತಿದ್ದರೆ ಕೌನ್ಸಿಲರ್ ಅಥವಾ ಸಹಾಯವಾಣಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    },
  },
  {
    order: 2,
    category: 'SLEEP',
    title: {
      en: 'Gentle habits for steadier sleep',
      hi: 'बेहतर और शांत नींद के लिए सरल आदतें',
      kn: 'ನಿಯಮಿತ ನಿದ್ರೆಗಾಗಿ ಸೌಮ್ಯ ಅಭ್ಯಾಸಗಳು',
    },
    bodyMd: {
      en: 'Keep a steady wake-up time even on weekends. Dim screens 30 to 60 minutes before bed, ease off late-day caffeine, and give yourself a simple wind-down cue like stretching, reading, or listening to quiet music.',
      hi: 'सप्ताहांत में भी जागने का समय नियमित रखें। सोने से 30 से 60 मिनट पहले स्क्रीन बंद करें, देर शाम कैफीन कम करें और हल्की स्ट्रेचिंग, किताब या शांत संगीत की आदत डालें।',
      kn: 'ವಾರಾಂತ್ಯದಲ್ಲೂ ಒಂದೇ ಸಮಯಕ್ಕೆ ಏಳುವ ಅಭ್ಯಾಸ ಇಟ್ಟುಕೊಳ್ಳಿ. ಮಲಗುವ 30 ರಿಂದ 60 ನಿಮಿಷಗಳ ಮೊದಲು ಪರದೆಗಳನ್ನು ಆಫ್ ಮಾಡಿ, ಸಂಜೆ ಕೆಫೀನ್ ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಶಾಂತ ಸಂಗೀತ ಅಥವಾ ಓದುವ ಮೂಲಕ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
    },
    whenToSeekHelp: {
      en: 'Consider speaking with a doctor or counsellor if poor sleep lasts for several weeks or affects your focus and mood.',
      hi: 'यदि खराब नींद कई हफ्तों तक बनी रहे या आपकी एकाग्रता और मूड को प्रभावित करे, तो डॉक्टर या काउंसलर से बात करें।',
      kn: 'ಕಳಪೆ ನಿದ್ರೆ ಹಲವು ವಾರಗಳವರೆಗೆ ಮುಂದುವರಿದರೆ ಅಥವಾ ನಿಮ್ಮ ಗಮನ ಮತ್ತು ಮನಸ್ಥಿತಿಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಿದರೆ ವೈದ್ಯರು ಅಥವಾ ಕೌನ್ಸಿಲರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
    },
  },
  {
    order: 3,
    category: 'ANXIETY',
    title: {
      en: 'Grounding yourself when anxiety rises',
      hi: 'जब चिंता बढ़े तो खुद को संतुलित कैसे करें',
      kn: 'ಆತಂಕ ಹೆಚ್ಚಾದಾಗ ನಿಮ್ಮನ್ನು ಸಮತೋಲನಗೊಳಿಸುವುದು',
    },
    bodyMd: {
      en: 'Start by naming what you feel ("I am feeling anxious right now"). Slow your exhale so it lasts longer than your inhale. Try the 5-4-3-2-1 grounding check around the room, step back from doomscrolling, and move your body gently with a short walk or stretch.',
      hi: 'अपनी भावना को नाम दें ("मुझे अभी चिंता हो रही है")। सांस छोड़ने की गति धीमी रखें ताकि वह सांस लेने से लंबी हो। कमरे में 5-4-3-2-1 ग्राउंडिंग अभ्यास आज़माएं और थोड़ी सैर या स्ट्रेचिंग करें।',
      kn: 'ನಿಮಗೆ ಏನು ಅನಿಸುತ್ತಿದೆ ಎಂಬುದನ್ನು ಗುರುತಿಸಿ. ಉಸಿರು ಹೊರಬಿಡುವ ಸಮಯವನ್ನು ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳುವುದಕ್ಕಿಂತ ನಿಧಾನವಾಗಿ ಇರಿಸಿ. ಸುತ್ತಮುತ್ತಲಿನ 5-4-3-2-1 ವಸ್ತುಗಳನ್ನು ಗಮನಿಸುವ ಅಭ್ಯಾಸ ಮಾಡಿ ಮತ್ತು ಸಣ್ಣ ನಡಿಗೆ ಮಾಡಿ.',
    },
    whenToSeekHelp: {
      en: 'Seek professional support or call a helpline if worry feels constant, overwhelming, or blocks your daily classes and relationships.',
      hi: 'यदि चिंता लगातार बनी रहे या आपकी कक्षाओं और रिश्तों को प्रभावित करे, तो पेशेवर सहायता लें या हेल्पलाइन पर कॉल करें।',
      kn: 'ಚಿಂತೆ ನಿರಂತರವಾಗಿದ್ದರೆ ಅಥವಾ ನಿಮ್ಮ ದೈನಂದಿನ ತರಗತಿಗಳು ಮತ್ತು ಸಂಬಂಧಗಳಿಗೆ ಅಡ್ಡಿಯಾದರೆ ವೃತ್ತಿಪರ ಸಹಾಯ ಪಡೆಯಿರಿ ಅಥವಾ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.',
    },
  },
  {
    order: 4,
    category: 'LONELINESS',
    title: {
      en: 'Small steps when you feel lonely',
      hi: 'अकेलापन महसूस होने पर छोटे कदम',
      kn: 'ಒಂಟಿತನ ಕಾಡಿದಾಗ ಸಣ್ಣ ಹೆಜ್ಜೆಗಳು',
    },
    bodyMd: {
      en: 'Loneliness is very common on campus, even in a crowded hostel. Start with low-pressure reach-outs: send one short message to someone from home, sit in a shared study space, or try one club or hobby group. Speak kindly to yourself along the way.',
      hi: 'भीड़भाड़ वाले हॉस्टल में भी अकेलापन आम है। हल्के कदमों से शुरुआत करें: घर के किसी व्यक्ति को छोटा संदेश भेजें, साझा अध्ययन कक्ष में बैठें या किसी एक क्लब से जुड़ें। खुद से दयालु भाषा में बात करें।',
      kn: 'ಜನಸಂದಣಿ ಇರುವ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲೂ ಒಂಟಿತನ ಸಾಮಾನ್ಯ. ಮನೆಯವರಿಗೆ ಒಂದು ಸಣ್ಣ ಸಂದೇಶ ಕಳುಹಿಸಿ, ಹಂಚಿದ ಅಧ್ಯಯನ ಸ್ಥಳದಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಿ ಅಥವಾ ಒಂದು ಹವ್ಯಾಸ ಗುಂಪನ್ನು ಸೇರಿ. ನಿಮ್ಮೊಂದಿಗೆ ಸೌಮ್ಯವಾಗಿ ವರ್ತಿಸಿ.',
    },
    whenToSeekHelp: {
      en: 'Talk to a trusted adult, campus counsellor, or helpline if heaviness and isolation linger for weeks.',
      hi: 'यदि भारीपन और अलगाव कई हफ्तों तक बना रहे, तो किसी भरोसेमंद वयस्क, कैंपस काउंसलर या हेल्पलाइन से बात करें।',
      kn: 'ಭಾರವಾದ ಭಾವನೆ ಮತ್ತು ಒಂಟಿತನ ವಾರಗಳವರೆಗೆ ಮುಂದುವರಿದರೆ ನಂಬಿಕಸ್ತ ಹಿರಿಯರು, ಕ್ಯಾಂಪಸ್ ಕೌನ್ಸಿಲರ್ ಅಥವಾ ಸಹಾಯವಾಣಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ.',
    },
  },
];

export const SEED_SUPPORT_ARTICLE: SeedArticle = {
  slug: 'support-a-friend',
  type: 'GUIDE',
  title: {
    en: 'How to support a friend',
    hi: 'किसी मित्र की सहायता कैसे करें',
    kn: 'ಸ್ನೇಹಿತರಿಗೆ ಹೇಗೆ ಬೆಂಬಲ ನೀಡುವುದು',
  },
  bodyMd: {
    en: [
      '1. **Notice changes** — Quietly check in if a friend pulls away, sleeps much less or more, or seems unusually overwhelmed.',
      '2. **Start gently** — Try open, calm words: "I have noticed things seem heavy lately — how are you doing?"',
      '3. **Listen without fixing** — Let them speak at their own pace without rushing to give advice.',
      '4. **Say "thank you for telling me"** — Opening up takes courage; warmth matters more than having perfect answers.',
      '5. **Encourage professional help** — Offer to look up a verified helpline or walk with them to a campus counsellor.',
      '6. **If there is immediate danger** — Stay with them if it is safe to do so, and call 112 right away.',
      '7. **Don’t promise to keep dangerous secrets** — Safety always comes before secrecy.',
      '8. **Look after yourself too** — Supporting someone can feel heavy; rest and lean on your own support system.',
    ].join('\n\n'),
  },
};

export const SEED_STORIES: readonly SeedStory[] = [
  {
    title: { en: 'Asking for help before final semester exams (Composite story, names changed)' },
    bodyMd: {
      en: 'Composite story, names changed. During her second year, Ananya stopped sleeping well before lab assessments and kept telling herself everyone else was coping fine. Talking to a senior and calling a verified helpline helped her realise she did not have to carry exam pressure in silence. With small study routines and campus counselling sessions, things gradually felt manageable again.',
    },
    contentWarning: false,
    reviewedBy: 'editorial-seed',
  },
  {
    title: { en: 'Finding footing after moving to a new hostel (Composite story, names changed)' },
    bodyMd: {
      en: 'Composite story, names changed. Moving cities for college left Rohan feeling invisible in crowded lecture halls. He started with two small habits: a 10-minute evening walk and texting one friend back home honestly. When low days stretched into weeks, booking a first conversation with a counsellor gave him a safe space to sort through homesickness.',
    },
    contentWarning: false,
    reviewedBy: 'editorial-seed',
  },
  {
    title: { en: 'When a friend checked in gently (Composite story, names changed)' },
    bodyMd: {
      en: 'Composite story, names changed. Meera spent weeks cancelling plans because every small task felt exhausting. One afternoon a classmate simply sat beside her and asked, "No rush to explain, I just wanted to check how your week has been." Feeling heard without judgement gave Meera the courage to speak with her family and connect with professional support.',
    },
    contentWarning: true,
    reviewedBy: 'editorial-seed',
  },
];

export const SEED_QUOTES: readonly SeedQuote[] = [
  {
    text: {
      en: 'Take one slow breath. You do not have to solve everything tonight.',
      hi: 'एक धीमी सांस लें। आपको आज रात ही सब कुछ हल करने की ज़रूरत नहीं है।',
      kn: 'ಒಂದು ನಿಧಾನವಾದ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ. ಇಂದು ರಾತ್ರಿಯೇ ಎಲ್ಲವನ್ನೂ ಬಗೆಹರಿಸಬೇಕಾಗಿಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Asking for support is a steady act of care, never a weakness.',
      hi: 'सहायता मांगना खुद की देखभाल का मजबूत कदम है, कमज़ोरी नहीं।',
      kn: 'ಸಹಾಯ ಕೇಳುವುದು ಕಾಳಜಿಯ ದೃಢ ಹೆಜ್ಜೆಯೇ ಹೊರತು ದೌರ್ಬಲ್ಯವಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Your pace is valid, even when everyone else seems to rush.',
      hi: 'आपकी गति बिल्कुल सही है, चाहे बाकी सब जल्दबाज़ी में दिखें।',
      kn: 'ಬೇರೆಯವರೆಲ್ಲರೂ ಅವಸರದಲ್ಲಿದ್ದಂತೆ ಕಂಡರೂ ನಿಮ್ಮ ವೇಗ ಸರಿಯಾಗಿಯೇ ಇದೆ.',
    },
  },
  {
    text: {
      en: 'Rest is part of learning, not time wasted away from your books.',
      hi: 'विश्राम सीखने का हिस्सा है, किताबों से दूर बर्बाद समय नहीं।',
      kn: 'ವಿಶ್ರಾಂತಿ ಕಲಿಕೆಯ ಭಾಗವೇ ಹೊರತು ಪುಸ್ತಕಗಳಿಂದ ದೂರ ಕಳೆದ ವ್ಯರ್ಥ ಸಮಯವಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'You are allowed to be a work in progress and still be worthy of care.',
      hi: 'आप अभी भी सीखते और बढ़ते हुए भी देखभाल और सम्मान के हकदार हैं।',
      kn: 'ನೀವು ಇನ್ನೂ ಕಲಿಯುತ್ತಾ ಬೆಳೆಯುತ್ತಿದ್ದರೂ ಕಾಳಜಿ ಮತ್ತು ಗೌರವಕ್ಕೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ.',
    },
  },
  {
    text: {
      en: 'A difficult week does not define your whole story.',
      hi: 'एक कठिन सप्ताह आपकी पूरी कहानी तय नहीं करता।',
      kn: 'ಒಂದು ಕಷ್ಟದ ವಾರ ನಿಮ್ಮ ಇಡೀ ಕಥೆಯನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Small steps still move you forward when energy feels low.',
      hi: 'जब ऊर्जा कम लगे तब भी छोटे कदम आपको आगे बढ़ाते हैं।',
      kn: 'ಶಕ್ತಿ ಕಡಿಮೆ ಅನಿಸಿದಾಗಲೂ ಸಣ್ಣ ಹೆಜ್ಜೆಗಳು ನಿಮ್ಮನ್ನು ಮುಂದೆ ಕರೆದೊಯ್ಯುತ್ತವೆ.',
    },
  },
  {
    text: {
      en: 'You do not have to carry heavy thoughts in silence.',
      hi: 'आपको भारी विचारों को अकेले और चुपचाप उठाने की ज़रूरत नहीं है।',
      kn: 'ಭಾರವಾದ ಆಲೋಚನೆಗಳನ್ನು ನೀವು ಮೌನವಾಗಿ ಒಬ್ಬರೇ ಹೊರಬೇಕಾಗಿಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Be as gentle with yourself today as you would be with a close friend.',
      hi: 'आज अपने प्रति उतने ही कोमल रहें जितना आप किसी करीबी दोस्त के प्रति होते।',
      kn: 'ಆತ್ಮೀಯ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಇರುವಂತೆ ಇಂದು ನಿಮ್ಮೊಂದಿಗೂ ಸೌಮ್ಯವಾಗಿ ವರ್ತಿಸಿ.',
    },
  },
  {
    text: {
      en: 'One honest conversation can make a heavy load feel lighter.',
      hi: 'एक सच्ची बातचीत भारी बोझ को हल्का महसूस करा सकती है।',
      kn: 'ಒಂದು ಪ್ರಾಮಾಣಿಕ ಮಾತುಕತೆ ಭಾರವಾದ ಮನಸ್ಸನ್ನು ಹಗುರವಾಗಿಸಬಹುದು.',
    },
  },
  {
    text: {
      en: 'Unclench your jaw, drop your shoulders, and give yourself a quiet minute.',
      hi: 'जबड़े को ढीला छोड़ें, कंधे नीचे करें और खुद को एक शांत मिनट दें।',
      kn: 'ದವಡೆಯನ್ನು ಸಡಿಲಿಸಿ, ಭುಜಗಳನ್ನು ಇಳಿಸಿ ಮತ್ತು ನಿಮಗಾಗಿ ಒಂದು ಶಾಂತ ನಿಮಿಷವನ್ನು ನೀಡಿ.',
    },
  },
  {
    text: {
      en: 'Marks measure one paper on one day, never your worth as a person.',
      hi: 'अंक एक दिन के एक पेपर को मापते हैं, व्यक्ति के रूप में आपकी कीमत को नहीं।',
      kn: 'ಅಂಕಗಳು ಒಂದು ದಿನದ ಒಂದು ಪರೀಕ್ಷೆಯನ್ನು ಮಾತ್ರ ಅಳೆಯುತ್ತವೆ, ನಿಮ್ಮ ವ್ಯಕ್ತಿತ್ವದ ಮೌಲ್ಯವನ್ನಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Growth is rarely linear; pauses are part of the path.',
      hi: 'विकास हमेशा सीधी रेखा में नहीं होता; ठहराव भी राह का हिस्सा हैं।',
      kn: 'ಬೆಳವಣಿಗೆ ಯಾವಾಗಲೂ ನೇರ ರೇಖೆಯಂತಿರುವುದಿಲ್ಲ; ವಿರಾಮಗಳೂ ದಾರಿಯ ಭಾಗ.',
    },
  },
  {
    text: {
      en: 'There is no shame in needing someone in your corner.',
      hi: 'अपने साथ किसी के होने की ज़रूरत महसूस करने में कोई शर्म नहीं है।',
      kn: 'ನಿಮ್ಮ ಬೆಂಬಲಕ್ಕೆ ಯಾರಾದರೂ ಬೇಕು ಎನಿಸುವುದರಲ್ಲಿ ಯಾವುದೇ ನಾಚಿಕೆಯಿಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Even five minutes of calm breathing helps your nervous system settle.',
      hi: 'केवल पांच मिनट का शांत श्वास अभ्यास भी मन और शरीर को स्थिर करने में मदद करता है।',
      kn: 'ಕೇವಲ ಐದು ನಿಮಿಷಗಳ ಶಾಂತ ಉಸಿರಾಟವೂ ನಿಮ್ಮ ಮನಸ್ಸನ್ನು ಶಾಂತಗೊಳಿಸಲು ನೆರವಾಗುತ್ತದೆ.',
    },
  },
  {
    text: {
      en: 'You deserve spaces where you can speak without fear of judgement.',
      hi: 'आप ऐसे स्थान के हकदार हैं जहां बिना किसी आलोचना के डर के बात कर सकें।',
      kn: 'ತೀರ್ಪಿನ ಭಯವಿಲ್ಲದೆ ಮಾತನಾಡಬಹುದಾದ ಸುರಕ್ಷಿತ ಸ್ಥಳಕ್ಕೆ ನೀವು ಅರ್ಹರು.',
    },
  },
  {
    text: {
      en: 'If today feels heavy, focus only on the very next kind step.',
      hi: 'यदि आज भारी लगे, तो केवल अगले एक दयालु कदम पर ध्यान दें।',
      kn: 'ಇಂದು ಮನಸ್ಸು ಭಾರ ಎನಿಸಿದರೆ, ಮುಂದಿನ ಒಂದು ಸೌಮ್ಯ ಹೆಜ್ಜೆಯ ಮೇಲೆ ಮಾತ್ರ ಗಮನಹರಿಸಿ.',
    },
  },
  {
    text: {
      en: 'Reaching out early makes it easier to find steady ground.',
      hi: 'समय रहते मदद के लिए हाथ बढ़ाने से संतुलन पाना आसान हो जाता है।',
      kn: 'ಬೇಗನೆ ಸಹಾಯ ಕೇಳುವುದರಿಂದ ಮನಸ್ಸಿಗೆ ಸ್ಥಿರತೆ ಸಿಗುವುದು ಸುಲಭವಾಗುತ್ತದೆ.',
    },
  },
  {
    text: {
      en: 'Your feelings are signals worth listening to, not flaws to hide.',
      hi: 'आपकी भावनाएं सुनने योग्य संकेत हैं, छिपाने वाली कमियां नहीं।',
      kn: 'ನಿಮ್ಮ ಭಾವನೆಗಳು ಗಮನಿಸಬೇಕಾದ ಸಂಕೇತಗಳೇ ಹೊರತು ಮುಚ್ಚಿಡುವ ದೋಷಗಳಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Quiet progress counts just as much as loud milestones.',
      hi: 'शांत प्रगति भी बड़ी उपलब्धियों जितनी ही मायने रखती है।',
      kn: 'ಮೌನವಾದ ಪ್ರಗತಿಯೂ ದೊಡ್ಡ ಮೈಲಿಗಲ್ಲುಗಳಷ್ಟೇ ಮಹತ್ವದ್ದಾಗಿದೆ.',
    },
  },
  {
    text: {
      en: 'Drink a glass of water, step near a window, and let your eyes rest.',
      hi: 'एक गिलास पानी पिएं, खिड़की के पास जाएं और आंखों को थोड़ा विश्राम दें।',
      kn: 'ಒಂದು ಲೋಟ ನೀರು ಕುಡಿಯಿರಿ, ಕಿಟಕಿಯ ಬಳಿ ನಿಂತು ಕಣ್ಣುಗಳಿಗೆ ವಿಶ್ರಾಂತಿ ನೀಡಿ.',
    },
  },
  {
    text: {
      en: 'It is okay to pause comparison and come back to your own day.',
      hi: 'तुलना रोककर अपने आज के दिन पर वापस लौटना बिल्कुल ठीक है।',
      kn: 'ಹೋಲಿಕೆಯನ್ನು ನಿಲ್ಲಿಸಿ ನಿಮ್ಮ ಇಂದಿನ ದಿನಕ್ಕೆ ಮರಳುವುದು ಸಂಪೂರ್ಣವಾಗಿ ಸರಿಯಾಗಿದೆ.',
    },
  },
  {
    text: {
      en: 'Support exists, and you are never bothering someone by reaching out.',
      hi: 'सहायता उपलब्ध है, और संपर्क करने से आप किसी को परेशान नहीं करते।',
      kn: 'ಬೆಂಬಲ ಲಭ್ಯವಿದೆ; ಸಹಾಯ ಕೇಳುವುದರಿಂದ ನೀವು ಯಾರಿಗೂ ತೊಂದರೆ ಕೊಡುವುದಿಲ್ಲ.',
    },
  },
  {
    text: {
      en: 'Hope can start as simply as letting someone listen.',
      hi: 'उम्मीद बस किसी को अपनी बात सुनने देने से भी शुरू हो सकती है।',
      kn: 'ಯಾರಾದರೂ ನಿಮ್ಮ ಮಾತನ್ನು ಕೇಳಲು ಅವಕಾಶ ನೀಡುವುದರಿಂದಲೂ ಭರವಸೆ ಶುರುವಾಗಬಹುದು.',
    },
  },
  {
    text: {
      en: 'Sleep, food, and fresh air are quiet anchors on stressful days.',
      hi: 'तनाव भरे दिनों में नींद, भोजन और ताज़ी हवा शांत सहारे हैं।',
      kn: 'ಒತ್ತಡದ ದಿನಗಳಲ್ಲಿ ನಿದ್ರೆ, ಆಹಾರ ಮತ್ತು ತಾಜಾ ಗಾಳಿ ಶಾಂತ ಆಧಾರಗಳಾಗಿವೆ.',
    },
  },
  {
    text: {
      en: 'You are not behind; you are navigating a demanding season.',
      hi: 'आप पीछे नहीं हैं; आप बस एक कठिन दौर को संभाल रहे हैं।',
      kn: 'ನೀವು ಹಿಂದೆ ಬಿದ್ದಿಲ್ಲ; ನೀವು ಕಷ್ಟಕರ ಸಮಯವನ್ನು ದಾಟುತ್ತಿದ್ದೀರಿ.',
    },
  },
  {
    text: {
      en: 'Saying "I need a break" is healthy boundary setting.',
      hi: '"मुझे थोड़े विराम की ज़रूरत है" कहना एक स्वस्थ सीमा तय करना है।',
      kn: '"ನನಗೆ ಸ್ವಲ್ಪ ವಿರಾಮ ಬೇಕು" ಎಂದು ಹೇಳುವುದು ಆರೋಗ್ಯಕರ ಗಡಿಯನ್ನು ಹಾಕಿಕೊಳ್ಳುವುದಾಗಿದೆ.',
    },
  },
  {
    text: {
      en: 'Healing happens in small, patient moments.',
      hi: 'संभलने की प्रक्रिया छोटे और धैर्यपूर्ण पलों में होती है।',
      kn: 'ಚೇತರಿಕೆ ಸಣ್ಣ, ತಾಳ್ಮೆಯ ಕ್ಷಣಗಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ನಡೆಯುತ್ತದೆ.',
    },
  },
  {
    text: {
      en: 'Whenever you feel stuck, verified support is only a call away.',
      hi: 'जब भी आप अटका हुआ महसूस करें, सत्यापित सहायता बस एक कॉल दूर है।',
      kn: 'ನೀವು ಸಿಲುಕಿಕೊಂಡಂತೆ ಅನಿಸಿದಾಗ, ಪರಿಶೀಲಿಸಿದ ಸಹಾಯ ಕೇವಲ ಒಂದು ಕರೆಯ ದೂರದಲ್ಲಿದೆ.',
    },
  },
  {
    text: {
      en: 'You belong here, and you are not alone.',
      hi: 'आपकी यहां जगह है, और आप अकेले नहीं हैं।',
      kn: 'ನೀವು ಇಲ್ಲಿಗೆ ಸೇರಿದವರು, ಮತ್ತು ನೀವು ಒಬ್ಬಂಟಿಯಲ್ಲ.',
    },
  },
];
