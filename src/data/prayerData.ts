export interface CityPrayerSchedule {
  id: string;
  name: string;
  country: string;
  qiblaDegrees: number;
  qiblaDirectionLabel: string;
  timezoneOffset: number; // hours from UTC for demo display
  times: {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
  };
}

export const CITIES: CityPrayerSchedule[] = [
  {
    id: 'jeddah',
    name: 'Jeddah',
    country: 'Saudi Arabia',
    qiblaDegrees: 98,
    qiblaDirectionLabel: 'East-Southeast',
    timezoneOffset: 3,
    times: {
      Fajr: '05:28',
      Sunrise: '06:48',
      Dhuhr: '12:24',
      Asr: '15:39',
      Maghrib: '18:01',
      Isha: '19:31',
    },
  },
  {
    id: 'makkah',
    name: 'Makkah',
    country: 'Saudi Arabia',
    qiblaDegrees: 0,
    qiblaDirectionLabel: 'Al-Masjid al-Haram',
    timezoneOffset: 3,
    times: {
      Fajr: '05:25',
      Sunrise: '06:45',
      Dhuhr: '12:21',
      Asr: '15:36',
      Maghrib: '17:58',
      Isha: '19:28',
    },
  },
  {
    id: 'madinah',
    name: 'Madinah',
    country: 'Saudi Arabia',
    qiblaDegrees: 177,
    qiblaDirectionLabel: 'South',
    timezoneOffset: 3,
    times: {
      Fajr: '05:31',
      Sunrise: '06:53',
      Dhuhr: '12:23',
      Asr: '15:34',
      Maghrib: '17:53',
      Isha: '19:23',
    },
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    country: 'Saudi Arabia',
    qiblaDegrees: 245,
    qiblaDirectionLabel: 'West-Southwest',
    timezoneOffset: 3,
    times: {
      Fajr: '05:06',
      Sunrise: '06:29',
      Dhuhr: '11:55',
      Asr: '15:04',
      Maghrib: '17:21',
      Isha: '18:51',
    },
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    qiblaDegrees: 119,
    qiblaDirectionLabel: 'East-Southeast',
    timezoneOffset: 0,
    times: {
      Fajr: '06:04',
      Sunrise: '07:59',
      Dhuhr: '12:02',
      Asr: '13:48',
      Maghrib: '16:04',
      Isha: '17:49',
    },
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    qiblaDegrees: 258,
    qiblaDirectionLabel: 'West-Southwest',
    timezoneOffset: 4,
    times: {
      Fajr: '05:31',
      Sunrise: '06:54',
      Dhuhr: '12:21',
      Asr: '15:29',
      Maghrib: '17:48',
      Isha: '19:18',
    },
  },
  {
    id: 'karachi',
    name: 'Karachi',
    country: 'Pakistan',
    qiblaDegrees: 267,
    qiblaDirectionLabel: 'West',
    timezoneOffset: 5,
    times: {
      Fajr: '05:45',
      Sunrise: '07:08',
      Dhuhr: '12:31',
      Asr: '15:40',
      Maghrib: '17:55',
      Isha: '19:18',
    },
  },
  {
    id: 'lahore',
    name: 'Lahore',
    country: 'Pakistan',
    qiblaDegrees: 260,
    qiblaDirectionLabel: 'West',
    timezoneOffset: 5,
    times: {
      Fajr: '05:27',
      Sunrise: '06:55',
      Dhuhr: '12:05',
      Asr: '15:01',
      Maghrib: '17:14',
      Isha: '18:42',
    },
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Turkey',
    qiblaDegrees: 152,
    qiblaDirectionLabel: 'South-Southeast',
    timezoneOffset: 3,
    times: {
      Fajr: '06:40',
      Sunrise: '08:16',
      Dhuhr: '13:04',
      Asr: '15:28',
      Maghrib: '17:51',
      Isha: '19:21',
    },
  },
];

export function formatTimeDisplay(time24: string, format: '12h' | '24h'): string {
  if (format === '24h') return time24;
  const [hStr, mStr] = time24.split(':');
  const h = parseInt(hStr, 10);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period}`;
}

export function getCityById(id: string): CityPrayerSchedule {
  return CITIES.find((c) => c.id === id) || CITIES[0];
}

export function getNextPrayerInfo(city: CityPrayerSchedule, now: Date) {
  const prayers: Array<{ name: 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha'; time: string }> = [
    { name: 'Fajr', time: city.times.Fajr },
    { name: 'Dhuhr', time: city.times.Dhuhr },
    { name: 'Asr', time: city.times.Asr },
    { name: 'Maghrib', time: city.times.Maghrib },
    { name: 'Isha', time: city.times.Isha },
  ];

  // Deterministic city local minutes from UTC
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const cityTotalMins = ((utcMinutes + city.timezoneOffset * 60) % 1440 + 1440) % 1440;
  const citySeconds = now.getUTCSeconds();

  let nextIdx = 0;
  for (let i = 0; i < prayers.length; i++) {
    const [h, m] = prayers[i].time.split(':').map(Number);
    const pMins = h * 60 + m;
    if (pMins > cityTotalMins) {
      nextIdx = i;
      break;
    }
    if (i === prayers.length - 1) {
      nextIdx = 0;
    }
  }

  const nextPrayer = prayers[nextIdx];
  const [nh, nm] = nextPrayer.time.split(':').map(Number);
  let diffMins = nh * 60 + nm - cityTotalMins;
  if (diffMins <= 0) diffMins += 1440;
  const totalDiffSecs = diffMins * 60 - citySeconds;
  const hrs = Math.floor(totalDiffSecs / 3600);
  const mins = Math.floor((totalDiffSecs % 3600) / 60);
  const secs = Math.max(0, totalDiffSecs % 60);

  const countdown = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const localH = Math.floor(cityTotalMins / 60);
  const localM = cityTotalMins % 60;
  const localTime24 = `${String(localH).padStart(2, '0')}:${String(localM).padStart(2, '0')}`;

  const completedCount = nextIdx === 0 && cityTotalMins > 1100 ? 5 : nextIdx;

  return {
    nextPrayer,
    nextIdx,
    countdown,
    localTime24,
    completedCount,
    prayers,
  };
}
