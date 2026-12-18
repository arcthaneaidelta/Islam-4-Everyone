export interface HadithEntry {
  id: string;
  collection:
    | 'Sahih al-Bukhari'
    | 'Sahih Muslim'
    | 'Sunan Abu Dawood'
    | "Jami' at-Tirmidhi"
    | "Sunan an-Nasa'i"
    | 'Sunan Ibn Majah';
  bookNumber: string;
  reference: string;
  grade: string;
  category: string;
  arabic: string;
  english: string;
  narrator: string;
}

export const HADITH_COLLECTIONS = [
  'All',
  'Sahih al-Bukhari',
  'Sahih Muslim',
  'Sunan Abu Dawood',
  "Jami' at-Tirmidhi",
  "Sunan an-Nasa'i",
  'Sunan Ibn Majah',
] as const;

export const HADITHS: HadithEntry[] = [
  {
    id: 'bukhari-1',
    collection: 'Sahih al-Bukhari',
    bookNumber: 'Book 1, Revelation',
    reference: 'Sahih al-Bukhari 1',
    grade: 'Sahih (Authentic)',
    category: 'Intention & Sincerity',
    narrator: 'Narrated by Umar ibn al-Khattab (may Allah be pleased with him)',
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    english:
      'The reward of deeds depends upon the intentions, and every person will get the reward according to what they have intended.',
  },
  {
    id: 'muslim-55',
    collection: 'Sahih Muslim',
    bookNumber: 'Book 1, Faith',
    reference: 'Sahih Muslim 55a',
    grade: 'Sahih (Authentic)',
    category: 'Faith & Sincerity',
    narrator: 'Narrated by Tamim ad-Dari (may Allah be pleased with him)',
    arabic: 'الدِّينُ النَّصِيحَةُ',
    english:
      'The religion is sincerity (nasihah). We said: To whom? He said: To Allah, His Book, His Messenger, and to the leaders of the Muslims and their common folk.',
  },
  {
    id: 'bukhari-6464',
    collection: 'Sahih al-Bukhari',
    bookNumber: 'Book 81, To Make the Heart Tender',
    reference: 'Sahih al-Bukhari 6464',
    grade: 'Sahih (Authentic)',
    category: 'Consistency in Worship',
    narrator: 'Narrated by Aisha (may Allah be pleased with her)',
    arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ',
    english:
      'The most beloved of deeds to Allah are those that are most consistent, even if they are small.',
  },
  {
    id: 'tirmidhi-1956',
    collection: "Jami' at-Tirmidhi",
    bookNumber: 'Book 27, Righteousness & Relations',
    reference: "Jami' at-Tirmidhi 1956",
    grade: 'Sahih (Authentic)',
    category: 'Character & Kindness',
    narrator: 'Narrated by Abu Dharr (may Allah be pleased with him)',
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    english: 'Your smiling in the face of your brother is charity.',
  },
  {
    id: 'abudawood-4941',
    collection: 'Sunan Abu Dawood',
    bookNumber: 'Book 43, General Behavior',
    reference: 'Sunan Abi Dawud 4941',
    grade: 'Sahih (Authentic)',
    category: 'Mercy & Compassion',
    narrator: 'Narrated by Abdullah ibn Amr (may Allah be pleased with him)',
    arabic: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
    english:
      'The merciful will be shown mercy by the Most Merciful. Be merciful to those on the earth, and the One above the heavens will have mercy upon you.',
  },
  {
    id: 'nasai-1299',
    collection: "Sunan an-Nasa'i",
    bookNumber: 'Book 13, Forgetfulness in Prayer',
    reference: "Sunan an-Nasa'i 1305",
    grade: 'Sahih (Authentic)',
    category: 'Remembrance',
    narrator: 'Narrated by Mu‘adh ibn Jabal (may Allah be pleased with him)',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    english:
      'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
  },
  {
    id: 'ibnmajah-224',
    collection: 'Sunan Ibn Majah',
    bookNumber: 'Introduction, Book of Sunnah',
    reference: 'Sunan Ibn Majah 224',
    grade: 'Hasan (Sound)',
    category: 'Seeking Knowledge',
    narrator: 'Narrated by Anas ibn Malik (may Allah be pleased with him)',
    arabic: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
    english: 'Seeking knowledge is a duty upon every Muslim.',
  },
];
