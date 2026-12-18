export interface GuideArticle {
  id: string;
  title: string;
  category: string;
  readingTime: string;
  excerpt: string;
  sections: Array<{ heading: string; body: string }>;
  related: string[];
}

export const GUIDE_CATEGORIES = [
  'All',
  'Understanding Salah',
  'Quran Learning',
  'Understanding Zakah',
  'Fasting',
  'Hajj and Umrah',
  'Islamic Manners',
  'Foundations of Islam',
] as const;

export const GUIDES: GuideArticle[] = [
  {
    id: 'understanding-salah',
    title: 'Presence of Heart in Daily Prayer',
    category: 'Understanding Salah',
    readingTime: '5 min read',
    excerpt:
      'A practical and reflective guide to cultivating khushu‘ (tranquil focus) from the moment of Wudu to the final Salam.',
    sections: [
      {
        heading: 'Preparing Before You Stand',
        body: 'Tranquility in Salah begins before the opening Takbir. Performing Wudu mindfully, stepping away from notifications, and pausing for a moment to remember who you are about to stand before transforms prayer from a hurried routine into a sanctuary.',
      },
      {
        heading: 'Understanding What You Recite',
        body: 'Learning the meaning of Surah Al-Fatiha and the short supplications in bowing (Ruku‘) and prostration (Sujud) anchors the mind. When you say "Iyyaka na‘budu" (You alone we worship), pause slightly and let the meaning settle.',
      },
      {
        heading: 'Unrushed Transitions',
        body: 'Give each posture its due stillness (tuma’ninah). Even a brief, calm pause in bowing and rising restores rhythm and presence to the entire prayer.',
      },
    ],
    related: ['quran-reflection', 'ramadan-fasting-guide'],
  },
  {
    id: 'quran-reflection',
    title: 'Building a Sustainable Daily Quran Habit',
    category: 'Quran Learning',
    readingTime: '4 min read',
    excerpt:
      'How small, consistent daily recitation paired with brief reflection builds a lifelong relationship with the Book of Allah.',
    sections: [
      {
        heading: 'Consistency Over Volume',
        body: 'The Prophet (peace be upon him) taught that the most beloved deeds to Allah are those done consistently, even if small. Starting with a single page after Fajr or Maghrib is far more sustainable than sporadic marathon sessions.',
      },
      {
        heading: 'Combining Recitation and Meaning',
        body: 'Pair your Arabic recitation with a trusted translation and occasional Tafsir notes. Even reflecting on one verse a day gradually illuminates how the Quran speaks to everyday decisions.',
      },
    ],
    related: ['understanding-salah', 'islamic-manners'],
  },
  {
    id: 'zakah-essentials',
    title: 'Understanding Zakah: Purification & Responsibility',
    category: 'Understanding Zakah',
    readingTime: '6 min read',
    excerpt:
      'An accessible overview of Nisab, Hawl, zakatable assets, and the spiritual purpose of obligatory charity.',
    sections: [
      {
        heading: 'More Than a Financial Calculation',
        body: 'The word Zakah carries the meanings of purification and growth. Giving 2.5% of eligible surplus wealth annually purifies the heart from attachment to material possessions and strengthens community solidarity.',
      },
      {
        heading: 'Nisab and Hawl',
        body: 'Zakah becomes due when net zakatable wealth remains above the Nisab threshold for one full lunar year (Hawl). Always consult a qualified scholar for complex business structures, retirement accounts, or scholarly differences.',
      },
    ],
    related: ['ramadan-fasting-guide'],
  },
  {
    id: 'ramadan-fasting-guide',
    title: 'Preparing Mind & Body for Ramadan',
    category: 'Fasting',
    readingTime: '5 min read',
    excerpt:
      'Thoughtful ways to structure Suhoor, Quran recitation, and evening worship so Ramadan feels peaceful rather than rushed.',
    sections: [
      {
        heading: 'Setting Gentle Intentions',
        body: 'Rather than overwhelming yourself with dozens of rigid targets, choose two or three anchor habits: a daily Quran portion, guarding your tongue, and quiet dua in the minutes before Iftar.',
      },
      {
        heading: 'The Blessing of Suhoor',
        body: 'Waking for a light, nourishing Suhoor carries prophetic blessing and provides a serene window for brief night prayer and istighfar before Fajr.',
      },
    ],
    related: ['quran-reflection', 'zakah-essentials'],
  },
  {
    id: 'hajj-umrah-overview',
    title: 'A Calm Introduction to Umrah',
    category: 'Hajj and Umrah',
    readingTime: '6 min read',
    excerpt:
      'Understanding Ihram, Tawaf, Sa‘i, and the spiritual etiquette of visiting the Sacred House in Makkah.',
    sections: [
      {
        heading: 'Entering Ihram',
        body: 'Ihram is both a physical state and a spiritual commitment to humility, peace, and devotion. Crossing the Miqat with Talbiyah marks the beginning of the sacred journey.',
      },
      {
        heading: 'Tawaf and Sa‘i',
        body: 'Circling the Kaaba seven times in Tawaf and walking between Safa and Marwah in Sa‘i connect the believer to the enduring legacy of Prophet Ibrahim and Hajar (peace be upon them).',
      },
    ],
    related: ['understanding-salah'],
  },
  {
    id: 'islamic-manners',
    title: 'Adab: Everyday Character in Speech & Conduct',
    category: 'Islamic Manners',
    readingTime: '4 min read',
    excerpt:
      'How gentleness, truthfulness, and gratitude shape the daily life of a believer at home and in public.',
    sections: [
      {
        heading: 'The Weight of Good Character',
        body: 'Islamic spirituality is inseparable from how we treat family, neighbors, colleagues, and strangers. A warm greeting, patience in traffic, and keeping promises are all forms of worship when done sincerely.',
      },
      {
        heading: 'Guarding Speech',
        body: 'Speaking what is good or remaining silent protects the heart from regret and fosters trust in every community.',
      },
    ],
    related: ['quran-reflection'],
  },
];
