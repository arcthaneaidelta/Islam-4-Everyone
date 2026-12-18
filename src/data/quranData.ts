export interface QuranVerse {
  number: number;
  arabic: string;
  transliteration: string;
  translations: {
    english: string;
    simple: string;
    urdu: string;
  };
  tafsir?: {
    title: string;
    source: string;
    explanation: string;
  };
}

export interface SurahData {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  meaning: string;
  versesCount: number;
  revelationType: 'Meccan' | 'Medinan';
  juz: number;
  hasBismillah: boolean;
  verses: QuranVerse[];
}

export const SURAHS: SurahData[] = [
  {
    number: 1,
    nameArabic: 'الفاتحة',
    nameEnglish: 'Al-Fatihah',
    meaning: 'The Opening',
    versesCount: 7,
    revelationType: 'Meccan',
    juz: 1,
    hasBismillah: false,
    verses: [
      {
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        transliteration: 'Bismillāhir-Raḥmānir-Raḥīm',
        translations: {
          english: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
          simple: 'In the name of God, the Most Gracious, the Most Merciful.',
          urdu: 'اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
        },
        tafsir: {
          title: 'The Opening with the Name of Allah',
          source: 'Summary based on Tafsir Ibn Kathir',
          explanation:
            'Beginning with "Bismillah" teaches the believer to commence every noble act by seeking the blessing and aid of Allah. Ar-Rahman signifies His vast, all-encompassing mercy for all creation, while Ar-Rahim signifies His special, enduring mercy for the believers.',
        },
      },
      {
        number: 2,
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        transliteration: 'Al-ḥamdu lillāhi Rabbil-‘ālamīn',
        translations: {
          english: '[All] praise is [due] to Allah, Lord of the worlds —',
          simple: 'All praise belongs to God, Lord of all the worlds.',
          urdu: 'سب تعریف اللہ ہی کے لیے ہے جو تمام جہانوں کا پروردگار ہے۔',
        },
        tafsir: {
          title: 'Praise and Lordship',
          source: 'Summary based on Tafsir Ibn Kathir',
          explanation:
            'Al-Hamd combines both praise and gratitude. Allah is Rabb — the Creator, Sustainer, and Nurturer of everything that exists across all realms.',
        },
      },
      {
        number: 3,
        arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
        transliteration: 'Ar-Raḥmānir-Raḥīm',
        translations: {
          english: 'The Entirely Merciful, the Especially Merciful,',
          simple: 'The Most Gracious, the Most Merciful.',
          urdu: 'بڑا مہربان، نہایت رحم والا۔',
        },
      },
      {
        number: 4,
        arabic: 'مَالِكِ يَوْمِ الدِّينِ',
        transliteration: 'Māliki yawmid-dīn',
        translations: {
          english: 'Sovereign of the Day of Recompense.',
          simple: 'Master of the Day of Judgment.',
          urdu: 'روزِ جزا کا مالک۔',
        },
      },
      {
        number: 5,
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        transliteration: 'Iyyāka na‘budu wa iyyāka nasta‘īn',
        translations: {
          english: 'It is You we worship and You we ask for help.',
          simple: 'You alone we worship, and You alone we ask for help.',
          urdu: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔',
        },
        tafsir: {
          title: 'The Heart of Servitude',
          source: 'Summary based on Tafsir Ibn Kathir',
          explanation:
            'Placing "You alone" (Iyyaka) first expresses exclusivity. Worship is directed solely to Allah, and reliance for strength to perform that worship is also sought solely from Him.',
        },
      },
      {
        number: 6,
        arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        transliteration: 'Ihdinaṣ-ṣirāṭal-mustaqīm',
        translations: {
          english: 'Guide us to the straight path —',
          simple: 'Guide us along the straight path.',
          urdu: 'ہمیں سیدھا راستہ دکھا۔',
        },
      },
      {
        number: 7,
        arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration: 'Ṣirāṭal-ladhīna an‘amta ‘alayhim ghayril-maghḍūbi ‘alayhim wa laḍ-ḍāllīn',
        translations: {
          english:
            'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.',
          simple:
            'The path of those You have blessed — not those who incurred anger, nor those who went astray.',
          urdu: 'ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔',
        },
      },
    ],
  },
  {
    number: 2,
    nameArabic: 'البقرة',
    nameEnglish: 'Al-Baqarah',
    meaning: 'The Cow (Selected Verses)',
    versesCount: 286,
    revelationType: 'Medinan',
    juz: 1,
    hasBismillah: true,
    verses: [
      {
        number: 255,
        arabic:
          'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        transliteration:
          'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā ta’khudhuhū sinatun wa lā nawm, lahū mā fis-samāwāti wa mā fil-arḍ...',
        translations: {
          english:
            'Allah — there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
          simple:
            'God: there is no god but Him, the Ever-Living, the Ever-Watchful. Neither slumber nor sleep overtakes Him. All that is in the heavens and earth belongs to Him. His dominion encompasses the heavens and the earth, and guarding them never tires Him. He is the Most High, the Tremendous.',
          urdu: 'اللہ وہ ہے جس کے سوا کوئی معبود نہیں، زندہ ہے اور سب کا تھامنے والا ہے۔ نہ اسے اونگھ آتی ہے نہ نیند۔ اسی کا ہے جو کچھ آسمانوں میں ہے اور جو کچھ زمین میں ہے۔',
        },
        tafsir: {
          title: 'Ayat al-Kursi — The Greatest Verse',
          source: 'Summary based on Tafsir Ibn Kathir & Sahih Muslim (810)',
          explanation:
            'Narrated in Sahih Muslim, the Prophet (peace be upon him) identified Ayat al-Kursi as the greatest verse in the Book of Allah because it encapsulates pure monotheism (Tawhid) and the supreme attributes of Allah: His eternal life, self-subsistence, absolute knowledge, and effortless sovereignty over creation.',
        },
      },
      {
        number: 286,
        arabic:
          'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
        transliteration: 'Lā yukallifullāhu nafsan illā wus‘ahā, lahā mā kasabat wa ‘alayhā maktasabat',
        translations: {
          english:
            'Allah does not charge a soul except [with that within] its capacity. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned.',
          simple:
            'God does not burden any soul with more than it can bear. Each soul receives the good it earns and bears the harm it commits.',
          urdu: 'اللہ کسی جان پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا۔',
        },
      },
    ],
  },
  {
    number: 94,
    nameArabic: 'الشرح',
    nameEnglish: 'Ash-Sharh',
    meaning: 'The Relief',
    versesCount: 8,
    revelationType: 'Meccan',
    juz: 30,
    hasBismillah: true,
    verses: [
      {
        number: 1,
        arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ',
        transliteration: 'Alam nashraḥ laka ṣadrak',
        translations: {
          english: 'Did We not expand for you, [O Muhammad], your breast?',
          simple: 'Did We not open and comfort your heart?',
          urdu: 'کیا ہم نے آپ کا سینہ نہیں کھول دیا؟',
        },
      },
      {
        number: 2,
        arabic: 'وَوَضَعْنَا عَنْكَ وِزْرَكَ',
        transliteration: 'Wa waḍa‘nā ‘anka wizrak',
        translations: {
          english: 'And We removed from you your burden',
          simple: 'And lift from you your heavy burden',
          urdu: 'اور ہم نے آپ پر سے آپ کا بوجھ اتار دیا۔',
        },
      },
      {
        number: 5,
        arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
        transliteration: 'Fa inna ma‘al-‘usri yusrā',
        translations: {
          english: 'For indeed, with hardship [will be] ease.',
          simple: 'Truly, with every hardship comes ease.',
          urdu: 'پس بے شک مشکل کے ساتھ آسانی ہے۔',
        },
        tafsir: {
          title: 'Ease Accompanies Hardship',
          source: 'Summary based on Tafsir Ibn Kathir',
          explanation:
            'Notice that the verse says "with" hardship (ma‘a), not merely "after" it — reminding the believer that relief and divine support are woven alongside every trial. Because "al-‘usr" (hardship) is definite and "yusr" (ease) is indefinite and repeated in verses 5–6, classical scholars noted that one hardship cannot overcome two eases.',
        },
      },
      {
        number: 6,
        arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        transliteration: 'Inna ma‘al-‘usri yusrā',
        translations: {
          english: 'Indeed, with hardship [will be] ease.',
          simple: 'Indeed, with hardship comes ease.',
          urdu: 'بے شک مشکل کے ساتھ آسانی ہے۔',
        },
      },
    ],
  },
  {
    number: 103,
    nameArabic: 'العصر',
    nameEnglish: 'Al-‘Asr',
    meaning: 'The Declining Day',
    versesCount: 3,
    revelationType: 'Meccan',
    juz: 30,
    hasBismillah: true,
    verses: [
      {
        number: 1,
        arabic: 'وَالْعَصْرِ',
        transliteration: 'Wal-‘aṣr',
        translations: {
          english: 'By time,',
          simple: 'By the passage of time,',
          urdu: 'زمانے کی قسم!',
        },
      },
      {
        number: 2,
        arabic: 'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ',
        transliteration: 'Innal-insāna lafī khusr',
        translations: {
          english: 'Indeed, mankind is in loss,',
          simple: 'Surely humanity is in loss,',
          urdu: 'بے شک انسان گھاٹے میں ہے۔',
        },
      },
      {
        number: 3,
        arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
        transliteration: 'Illal-ladhīna āmanū wa ‘amiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr',
        translations: {
          english:
            'Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.',
          simple:
            'Except those who believe, do good deeds, encourage one another to truth, and encourage one another to patience.',
          urdu: 'سوائے ان لوگوں کے جو ایمان لائے، نیک عمل کیے، اور ایک دوسرے کو حق اور صبر کی وصیت کی۔',
        },
        tafsir: {
          title: 'Four Pillars of Success',
          source: 'Summary based on Tafsir Ibn Kathir',
          explanation:
            'Imam ash-Shafi‘i remarked that if people reflected upon this surah alone, it would suffice them. It outlines four inseparable qualities: sincere faith, righteous action, mutual counsel in truth, and mutual counsel in patience.',
        },
      },
    ],
  },
  {
    number: 112,
    nameArabic: 'الإخلاص',
    nameEnglish: 'Al-Ikhlas',
    meaning: 'The Sincerity',
    versesCount: 4,
    revelationType: 'Meccan',
    juz: 30,
    hasBismillah: true,
    verses: [
      {
        number: 1,
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        transliteration: 'Qul Huwallāhu Aḥad',
        translations: {
          english: 'Say, "He is Allah, [who is] One,',
          simple: 'Say: He is God, the One.',
          urdu: 'کہہ دیجئے کہ وہ اللہ ایک ہے۔',
        },
      },
      {
        number: 2,
        arabic: 'اللَّهُ الصَّمَدُ',
        transliteration: 'Allāhuṣ-Ṣamad',
        translations: {
          english: 'Allah, the Eternal Refuge.',
          simple: 'God, the Eternal, Self-Sufficient.',
          urdu: 'اللہ بے نیاز ہے۔',
        },
      },
      {
        number: 3,
        arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        transliteration: 'Lam yalid wa lam yūlad',
        translations: {
          english: 'He neither begets nor is born,',
          simple: 'He neither gives birth nor was He born,',
          urdu: 'نہ اس نے کسی کو جنا اور نہ وہ جنا گیا۔',
        },
      },
      {
        number: 4,
        arabic: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
        transliteration: 'Wa lam yakun lahū kufuwan aḥad',
        translations: {
          english: 'Nor is there to Him any equivalent."',
          simple: 'And there is nothing comparable to Him.',
          urdu: 'اور کوئی اس کا ہمسر نہیں۔',
        },
      },
    ],
  },
  {
    number: 113,
    nameArabic: 'الفلق',
    nameEnglish: 'Al-Falaq',
    meaning: 'The Daybreak',
    versesCount: 5,
    revelationType: 'Meccan',
    juz: 30,
    hasBismillah: true,
    verses: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        transliteration: 'Qul a‘ūdhu bi-Rabbil-falaq',
        translations: {
          english: 'Say, "I seek refuge in the Lord of daybreak',
          simple: 'Say: I seek protection with the Lord of dawn',
          urdu: 'کہہ دیجئے میں صبح کے رب کی پناہ مانگتا ہوں۔',
        },
      },
      {
        number: 2,
        arabic: 'مِنْ شَرِّ مَا خَلَقَ',
        transliteration: 'Min sharri mā khalaq',
        translations: {
          english: 'From the evil of that which He created',
          simple: 'From the harm of what He has created',
          urdu: 'ہر اس چیز کے شر سے جو اس نے پیدا کی۔',
        },
      },
      {
        number: 3,
        arabic: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        transliteration: 'Wa min sharri ghāsiqin idhā waqab',
        translations: {
          english: 'And from the evil of darkness when it settles',
          simple: 'From the harm of darkness as it deepens',
          urdu: 'اور اندھیری رات کے شر سے جب وہ چھا جائے۔',
        },
      },
      {
        number: 4,
        arabic: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
        transliteration: 'Wa min sharrin-naffāthāti fil-‘uqad',
        translations: {
          english: 'And from the evil of the blowers in knots',
          simple: 'From the harm of those who practice sorcery',
          urdu: 'اور گرہوں میں پھونکنے والیوں کے شر سے۔',
        },
      },
      {
        number: 5,
        arabic: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        transliteration: 'Wa min sharri ḥāsidin idhā ḥasad',
        translations: {
          english: 'And from the evil of an envier when he envies."',
          simple: 'And from the harm of the envious when they envy.',
          urdu: 'اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔',
        },
      },
    ],
  },
  {
    number: 114,
    nameArabic: 'الناس',
    nameEnglish: 'An-Nas',
    meaning: 'Mankind',
    versesCount: 6,
    revelationType: 'Meccan',
    juz: 30,
    hasBismillah: true,
    verses: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
        transliteration: 'Qul a‘ūdhu bi-Rabbin-nās',
        translations: {
          english: 'Say, "I seek refuge in the Lord of mankind,',
          simple: 'Say: I seek refuge with the Lord of humanity,',
          urdu: 'کہہ دیجئے میں لوگوں کے رب کی پناہ مانگتا ہوں۔',
        },
      },
      {
        number: 2,
        arabic: 'مَلِكِ النَّاسِ',
        transliteration: 'Malikin-nās',
        translations: {
          english: 'The Sovereign of mankind,',
          simple: 'The Sovereign of humanity,',
          urdu: 'لوگوں کے بادشاہ کی۔',
        },
      },
      {
        number: 3,
        arabic: 'إِلَٰهِ النَّاسِ',
        transliteration: 'Ilāhin-nās',
        translations: {
          english: 'The God of mankind,',
          simple: 'The God of humanity,',
          urdu: 'لوگوں کے معبود کی۔',
        },
      },
      {
        number: 4,
        arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        transliteration: 'Min sharril-waswāsil-khannās',
        translations: {
          english: 'From the evil of the retreating whisperer —',
          simple: 'From the harm of the sneaky whisperer,',
          urdu: 'وسوسہ ڈالنے والے پیچھے ہٹ جانے والے کے شر سے۔',
        },
      },
      {
        number: 5,
        arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
        transliteration: 'Alladhī yuwaswisu fī ṣudūrin-nās',
        translations: {
          english: 'Who whispers [evil] into the breasts of mankind —',
          simple: 'Who whispers into the hearts of people —',
          urdu: 'جو لوگوں کے سینوں میں وسوسہ ڈالتا ہے۔',
        },
      },
      {
        number: 6,
        arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ',
        transliteration: 'Minal-jinnati wan-nās',
        translations: {
          english: 'From among the jinn and mankind."',
          simple: 'Whether from jinn or from people.',
          urdu: 'خواہ وہ جنوں میں سے ہو یا انسانوں میں سے۔',
        },
      },
    ],
  },
];

export const RECITERS = [
  'Mishary Rashid Alafasy',
  'Mahmoud Khalil Al-Husary',
  'Abdul Basit Abdus Samad',
  'Saad Al-Ghamdi',
];
