export interface DuaEntry {
  id: string;
  title: string;
  category: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
}

export const DUA_CATEGORIES = [
  'All',
  'Morning Adhkar',
  'Evening Adhkar',
  'Before Sleeping',
  'Upon Waking',
  'Before Eating',
  'After Eating',
  'Travel',
  'Protection',
  'Forgiveness',
  'Daily Remembrance',
  'Ramadan Duas',
] as const;

export const DUAS: DuaEntry[] = [
  {
    id: 'morning-1',
    title: 'Seeking Beneficial Knowledge & Provision',
    category: 'Morning Adhkar',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      'Allāhumma innī as’aluka ‘ilman nāfi‘an, wa rizqan ṭayyiban, wa ‘amalan mutaqabbalan.',
    translation:
      'O Allah, indeed I ask You for beneficial knowledge, good and lawful provision, and deeds that are accepted.',
    source: 'Sunan Ibn Majah 925',
  },
  {
    id: 'evening-1',
    title: 'Entering the Evening in Gratitude',
    category: 'Evening Adhkar',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration:
      'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā sharīka lah.',
    translation:
      'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner.',
    source: 'Sahih Muslim 2723',
  },
  {
    id: 'sleep-1',
    title: 'Before Going to Sleep',
    category: 'Before Sleeping',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allāhumma amūtu wa aḥyā.',
    translation: 'In Your name, O Allah, I die and I live.',
    source: 'Sahih al-Bukhari 6324',
  },
  {
    id: 'waking-1',
    title: 'Upon Waking Up',
    category: 'Upon Waking',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Al-ḥamdu lillāhil-ladhī aḥyānā ba‘da mā amātanā wa ilayhin-nushūr.',
    translation:
      'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    source: 'Sahih al-Bukhari 6312',
  },
  {
    id: 'eating-before',
    title: 'Before Eating',
    category: 'Before Eating',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillāh.',
    translation: 'In the name of Allah.',
    source: 'Sahih al-Bukhari 5376',
  },
  {
    id: 'eating-after',
    title: 'After Finishing a Meal',
    category: 'After Eating',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration:
      'Al-ḥamdu lillāhil-ladhī aṭ‘amanī hādhā wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwah.',
    translation:
      'All praise is for Allah who fed me this and provided it for me without any might nor power from myself.',
    source: 'Sunan Abi Dawud 4023',
  },
  {
    id: 'travel-1',
    title: 'Supplication for Travel',
    category: 'Travel',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration:
      'Subḥānal-ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīn, wa innā ilā Rabbinā lamunqalibūn.',
    translation:
      'Glory be to Him who has subjected this to us, and we could never have it by our efforts. And verily, to our Lord we indeed are to return.',
    source: 'Quran 43:13–14; Sahih Muslim 1342',
  },
  {
    id: 'protection-1',
    title: 'Seeking Protection from Harm',
    category: 'Protection',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillāhil-ladhī lā yaḍurru ma‘as-mihī shay’un fil-arḍi wa lā fis-samā’i wa Huwas-Samī‘ul-‘Alīm.',
    translation:
      'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.',
    source: 'Sunan Abi Dawud 5088; Jami‘ at-Tirmidhi 3388',
  },
  {
    id: 'forgiveness-1',
    title: 'Comprehensive Prayer for Good in Both Worlds',
    category: 'Forgiveness',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adhāban-nār.',
    translation:
      'Our Lord, give us in this world that which is good and in the Hereafter that which is good, and protect us from the punishment of the Fire.',
    source: 'Quran 2:201',
  },
  {
    id: 'ramadan-1',
    title: 'Upon Breaking the Fast (Iftar)',
    category: 'Ramadan Duas',
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    transliteration: 'Dhahabaẓ-ẓama’u wabtallatil-‘urūqu, wa thabatal-ajru in shā’Allāh.',
    translation:
      'The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
    source: 'Sunan Abi Dawud 2357',
  },
  {
    id: 'ramadan-2',
    title: 'Supplication for Laylatul Qadr',
    category: 'Ramadan Duas',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: 'Allāhumma innaka ‘Afuwwun tuḥibbul-‘afwa fa‘fu ‘annī.',
    translation: 'O Allah, indeed You are Pardoning and love to pardon, so pardon me.',
    source: "Jami' at-Tirmidhi 3513",
  },
  {
    id: 'remembrance-1',
    title: 'Remembrance of Allah',
    category: 'Daily Remembrance',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: 'Subḥānallāhi wa biḥamdihī, Subḥānallāhil-‘Aẓīm.',
    translation: 'Glory be to Allah and praise Him; Glory be to Allah, the Supreme.',
    source: 'Sahih al-Bukhari 6406',
  },
];
