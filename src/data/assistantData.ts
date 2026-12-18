import { FiqhSchool } from '../store/AppContext';

export interface AssistantResponse {
  answer: string;
  quranRefs?: string[];
  hadithRefs?: string[];
  fiqhNote?: string;
}

export const SUGGESTED_PROMPTS = [
  'What are the conditions of Salah?',
  'Explain Surah Al-Fatiha.',
  'What is Zakah and who must pay it?',
  'What are some authentic Duas for the morning?',
  'What is the difference between the major schools of Fiqh?',
];

export function getDemoAssistantResponse(query: string, fiqh: FiqhSchool): AssistantResponse {
  const q = query.toLowerCase();

  if (q.includes('salah') || q.includes('prayer') || q.includes('conditions')) {
    const fiqhNote =
      fiqh === 'Hanafi'
        ? 'Hanafi Fiqh note: In the Hanafi school, Asr begins when an object’s shadow is twice its length (plus its noon shadow), and Witr is classified as Wajib.'
        : fiqh === "Shafi'i"
        ? "Shafi'i Fiqh note: In the Shafi'i school, reciting Al-Fatiha in every rak‘ah is obligatory for both the imam and the follower, and Qunut is recommended in Fajr."
        : fiqh === 'Maliki'
        ? 'Maliki Fiqh note: In the Maliki school, placing the hands at the sides (sadl) during standing is a well-known practice alongside folding them.'
        : fiqh === 'Hanbali'
        ? 'Hanbali Fiqh note: In the Hanbali school, tranquility (tuma’ninah) in every posture is emphasized as an essential pillar of prayer.'
        : 'Schools of Fiqh agree on the core pillars and conditions of Salah while differing in certain secondary details such as hand placement and Asr timing.';

    return {
      answer:
        'Before beginning Salah, a Muslim fulfills several essential conditions (Shurut): being in a state of ritual purity (Wudu or Ghusl), ensuring the body, clothes, and place of prayer are free from impurity, covering the Awrah appropriately, entering the prescribed prayer time, facing the Qibla, and having sincere intention (Niyyah) in the heart.',
      quranRefs: ['Quran 4:103 — "Indeed, prayer has been decreed upon the believers a decree of specified times."'],
      hadithRefs: ['Sahih al-Bukhari 135 — Prayer is not accepted without purification.'],
      fiqhNote,
    };
  }

  if (q.includes('fatiha') || q.includes('fatihah') || q.includes('opening')) {
    return {
      answer:
        'Surah Al-Fatiha ("The Opening") is the first chapter of the Holy Quran and is recited in every unit of daily prayer. Its seven verses form a complete dialogue between the servant and Allah: beginning with praise and gratitude (verses 1–4), affirming exclusive worship and reliance upon Him (verse 5), and concluding with a supplication for steadfast guidance upon the straight path (verses 6–7).',
      quranRefs: ['Surah Al-Fatiha (1:1–7)'],
      hadithRefs: ['Sahih Muslim 395 — Hadith Qudsi describing Al-Fatiha as divided between Allah and His servant.'],
    };
  }

  if (q.includes('zakah') || q.includes('zakat')) {
    const fiqhNote =
      fiqh === 'Hanafi'
        ? 'Hanafi Fiqh note: In the Hanafi school, Zakah is generally due on personal gold and silver jewelry if it reaches the Nisab, and the silver Nisab is often used as the more cautious threshold for the poor.'
        : 'Scholarly note: The Shafi‘i, Maliki, and Hanbali schools generally exempt moderate personal jewelry worn regularly, while the Hanafi school includes it.';

    return {
      answer:
        'Zakah is the third pillar of Islam — an obligatory annual charity (typically 2.5% of eligible net wealth) paid by adult Muslims whose zakatable assets exceed the Nisab threshold and have been held for one lunar year (Hawl). It purifies wealth and supports eight categories of recipients mentioned in the Quran.',
      quranRefs: ['Quran 9:60 — The eight categories eligible to receive Zakah.'],
      hadithRefs: ['Sahih al-Bukhari 1395 — Taking Zakah from the wealthy and returning it to the poor.'],
      fiqhNote,
    };
  }

  if (q.includes('dua') || q.includes('morning') || q.includes('adhkar')) {
    return {
      answer:
        'Authentic morning Adhkar include reciting Ayat al-Kursi (2:255), Surahs Al-Ikhlas, Al-Falaq, and An-Nas three times each, and the prophetic supplication: "Allāhumma innī as’aluka ‘ilman nāfi‘an, wa rizqan ṭayyiban, wa ‘amalan mutaqabbalan" (O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds).',
      quranRefs: ['Quran 2:255 (Ayat al-Kursi)', 'Surahs 112, 113, 114'],
      hadithRefs: ['Sunan Ibn Majah 925', 'Sunan Abi Dawud 5082'],
    };
  }

  if (q.includes('fiqh') || q.includes('school') || q.includes('madhhab')) {
    return {
      answer:
        'The four major Sunni schools of Islamic jurisprudence — Hanafi, Maliki, Shafi‘i, and Hanbali — all share the same core beliefs (Aqidah) and rely on the Quran and authentic Sunnah. Their differences lie in legal methodology (Usul al-Fiqh) for deriving secondary rulings, such as how they weigh consensus, analogy, and the practice of the people of Madinah. All four are respected paths of scholarship.',
      fiqhNote: `Your current preference is set to ${fiqh}. You can adjust this anytime in Settings or the top bar.`,
    };
  }

  if (q.includes('ramadan') || q.includes('fast') || q.includes('suhoor') || q.includes('iftar')) {
    return {
      answer:
        'Fasting in Ramadan is the fourth pillar of Islam, observed from true dawn (Fajr) until sunset (Maghrib). Beyond abstaining from food and drink, Ramadan is a month for deepening one’s connection with the Quran, night prayers (Taraweeh), charity, and guarding one’s speech and character.',
      quranRefs: ['Quran 2:183 — "O you who have believed, decreed upon you is fasting..."'],
      hadithRefs: ['Sahih al-Bukhari 1901 — Fasting with faith and seeking reward.'],
    };
  }

  if (q.includes('wudu') || q.includes('ablution')) {
    return {
      answer:
        'The essential (fard) acts of Wudu mentioned in the Quran are washing the face, washing the arms up to and including the elbows, wiping the head, and washing the feet up to and including the ankles.',
      quranRefs: ['Quran 5:6 — The verse of Wudu.'],
      fiqhNote:
        fiqh === 'Hanafi'
          ? 'Hanafi Fiqh note: Wiping one-quarter of the head fulfills the obligation, and maintaining sequence (tartib) is a confirmed Sunnah.'
          : 'In the Shafi‘i and Hanbali schools, intention (Niyyah) and maintaining the exact sequence (tartib) are obligatory pillars of Wudu.',
    };
  }

  if (q.includes('qibla') || q.includes('kaaba')) {
    return {
      answer:
        'The Qibla is the direction of the Kaaba in Al-Masjid al-Haram in Makkah, toward which Muslims face during daily prayers. You can explore the simulated Qibla compass in the Qibla module of NOOR.',
      quranRefs: ['Quran 2:144 — "So turn your face toward al-Masjid al-Haram."'],
    };
  }

  return {
    answer:
      "I don't have a verified answer for this question in this demonstration. For a reliable answer, please consult a qualified scholar.",
  };
}
