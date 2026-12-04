import type { HelplineCategory, HelplineStatus } from '@prisma/client';
import type { LocalizedText } from '@sahayasetu/shared';

export interface SeedHelpline {
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  phonePrimary: string;
  phoneAlt: string[];
  website: string;
  category: HelplineCategory;
  is24x7: boolean;
  hoursText: string;
  languages: string[];
  states: string[];
  operatedBy: string;
  sourceUrl: string;
  lastVerifiedAt: Date;
  verifiedBy: string;
  status: HelplineStatus;
  priority: number;
}

/**
 * Seed helplines derived strictly from docs/CONTENT_GUIDE.md.
 * Items marked "(verify)" in CONTENT_GUIDE.md are seeded as NEEDS_REVIEW
 * until the site owner confirms each number against its official source.
 */
export const SEED_HELPLINES: readonly SeedHelpline[] = [
  {
    slug: 'emergency-112',
    name: {
      en: 'Emergency Response Support System (ERSS)',
      hi: 'आपातकालीन प्रतिक्रिया सहायता प्रणाली (ERSS)',
      kn: 'ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ (ERSS)',
    },
    description: {
      en: 'National emergency number across India for immediate police, medical, or crisis assistance.',
      hi: 'तत्काल पुलिस, चिकित्सा या संकट सहायता के लिए भारत की राष्ट्रीय आपातकालीन सेवा।',
      kn: 'ತಕ್ಷಣದ ಪೊಲೀಸ್, ವೈದ್ಯಕೀಯ ಅಥವಾ ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸಂಖ್ಯೆ.',
    },
    phonePrimary: '112',
    phoneAlt: [],
    website: 'https://112.gov.in/',
    category: 'EMERGENCY',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Home Affairs, Govt. of India',
    sourceUrl: 'https://www.india.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed-official-erss',
    status: 'ACTIVE',
    priority: 1,
  },
  {
    slug: 'tele-manas',
    name: {
      en: 'Tele-MANAS (Govt. of India)',
      hi: 'टेली-मानस (भारत सरकार)',
      kn: 'ಟೆಲಿ-ಮನಸ್ (ಭಾರತ ಸರ್ಕಾರ)',
    },
    description: {
      en: 'Free, confidential 24/7 national tele-mental health support service run by the Ministry of Health & Family Welfare.',
      hi: 'स्वास्थ्य और परिवार कल्याण मंत्रालय द्वारा संचालित निःशुल्क, गोपनीय 24/7 राष्ट्रीय मानसिक स्वास्थ्य सहायता सेवा।',
      kn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ ನಡೆಸುವ ಉಚಿತ, ಗೌಪ್ಯ 24/7 ರಾಷ್ಟ್ರೀಯ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಹಾಯವಾಣಿ.',
    },
    phonePrimary: '14416',
    phoneAlt: ['1800-891-4416'],
    website: 'https://telemanas.mohfw.gov.in/',
    category: 'GENERAL',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Health & Family Welfare (MoHFW), Govt. of India',
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed-pending-user-verification',
    status: 'NEEDS_REVIEW',
    priority: 2,
  },
  {
    slug: 'kiran',
    name: {
      en: 'KIRAN Mental Health Rehabilitation Helpline',
      hi: 'किरण मानसिक स्वास्थ्य पुनर्वास हेल्पलाइन',
      kn: 'ಕಿರಣ್ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಪುನರ್ವಸತಿ ಸಹಾಯವಾಣಿ',
    },
    description: {
      en: '24/7 toll-free mental health support and counselling helpline by the Ministry of Social Justice & Empowerment.',
      hi: 'सामाजिक न्याय और अधिकारिता मंत्रालय द्वारा 24/7 टोल-फ्री मानसिक स्वास्थ्य सहायता और परामर्श हेल्पलाइन।',
      kn: 'ಸಾಮಾಜಿಕ ನ್ಯಾಯ ಮತ್ತು ಸಬಲೀಕರಣ ಸಚಿವಾಲಯದ 24/7 ಉಚಿತ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಬೆಂಬಲ ಮತ್ತು ಸಮಾಲೋಚನೆ ಸಹಾಯವಾಣಿ.',
    },
    phonePrimary: '1800-599-0019',
    phoneAlt: [],
    website: 'https://depwd.gov.in/',
    category: 'GENERAL',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Social Justice & Empowerment (MoSJE), Govt. of India',
    sourceUrl: 'https://depwd.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed-pending-user-verification',
    status: 'NEEDS_REVIEW',
    priority: 3,
  },
  {
    slug: 'childline-1098',
    name: {
      en: 'CHILDLINE 1098',
      hi: 'चाइल्डलाइन 1098',
      kn: 'ಚೈಲ್ಡ್‌ಲೈನ್ 1098',
    },
    description: {
      en: '24/7 emergency outreach and support helpline for children and young people under 18 in distress.',
      hi: 'संकट में बच्चों और 18 वर्ष से कम आयु के युवाओं के लिए 24/7 आपातकालीन सहायता हेल्पलाइन।',
      kn: 'ಸಂಕಷ್ಟದಲ್ಲಿರುವ ಮಕ್ಕಳು ಮತ್ತು 18 ವರ್ಷದೊಳಗಿನ ಯುವಜನರಿಗಾಗಿ 24/7 ತುರ್ತು ಸಹಾಯವಾಣಿ.',
    },
    phonePrimary: '1098',
    phoneAlt: [],
    website: 'https://www.childlineindia.org/',
    category: 'CHILD',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Women & Child Development / CHILDLINE India',
    sourceUrl: 'https://www.childlineindia.org/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed-pending-user-verification',
    status: 'NEEDS_REVIEW',
    priority: 4,
  },
  {
    slug: 'women-181',
    name: {
      en: 'Women Helpline 181',
      hi: 'महिला हेल्पलाइन 181',
      kn: 'ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181',
    },
    description: {
      en: '24/7 helpline supporting women facing distress, safety concerns, or needing crisis guidance.',
      hi: 'संकट, सुरक्षा चिंताओं या मार्गदर्शन की आवश्यकता वाली महिलाओं के लिए 24/7 हेल्पलाइन।',
      kn: 'ಸಂಕಷ್ಟ, ಸುರಕ್ಷತೆ ಅಥವಾ ಮಾರ್ಗದರ್ಶನ ಅಗತ್ಯವಿರುವ ಮಹಿಳೆಯರಿಗಾಗಿ 24/7 ಸಹಾಯವಾಣಿ.',
    },
    phonePrimary: '181',
    phoneAlt: [],
    website: 'https://wcd.gov.in/',
    category: 'WOMEN',
    is24x7: true,
    hoursText: '24/7 (state-wise availability)',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Women & Child Development (MWCD), Govt. of India',
    sourceUrl: 'https://wcd.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed-pending-user-verification',
    status: 'NEEDS_REVIEW',
    priority: 5,
  },
];
