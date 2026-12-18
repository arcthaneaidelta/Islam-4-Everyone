export interface MasjidItem {
  id: string;
  name: string;
  address: string;
  cityId: string;
  distanceKm: number;
  nextIqamah: string;
  jummahTimes: string[];
  facilities: {
    jummah: boolean;
    womensArea: boolean;
    wheelchair: boolean;
    wudu: boolean;
  };
  mapPos: { x: number; y: number }; // percentage on illustrative map
  description: string;
}

export const MASJIDS: MasjidItem[] = [
  {
    id: 'masjid-al-rahma',
    name: 'Masjid Al-Rahma',
    address: 'Corniche Road, Al Shati District, Jeddah',
    cityId: 'jeddah',
    distanceKm: 1.4,
    nextIqamah: 'Maghrib Iqamah 6:11 PM',
    jummahTimes: ['12:30 PM'],
    facilities: { jummah: true, womensArea: true, wheelchair: true, wudu: true },
    mapPos: { x: 28, y: 36 },
    description:
      'Known locally as the Floating Mosque along the Red Sea coast, featuring serene white architecture and spacious prayer halls.',
  },
  {
    id: 'masjid-king-saud',
    name: 'King Saud Mosque',
    address: 'Al Sharafiyah, Jeddah',
    cityId: 'jeddah',
    distanceKm: 3.2,
    nextIqamah: 'Maghrib Iqamah 6:12 PM',
    jummahTimes: ['12:30 PM'],
    facilities: { jummah: true, womensArea: true, wheelchair: true, wudu: true },
    mapPos: { x: 54, y: 52 },
    description:
      'Landmark brick-and-limestone mosque designed by Abdel-Wahed El-Wakil, renowned for its classical courtyard and tranquil dome.',
  },
  {
    id: 'masjid-al-taqwa',
    name: 'Masjid Al-Taqwa',
    address: 'Al Rawdah District, Jeddah',
    cityId: 'jeddah',
    distanceKm: 2.1,
    nextIqamah: 'Maghrib Iqamah 6:10 PM',
    jummahTimes: ['12:35 PM'],
    facilities: { jummah: true, womensArea: false, wheelchair: true, wudu: true },
    mapPos: { x: 68, y: 32 },
    description:
      'Neighborhood mosque offering quiet daily congregation prayers, Quran study circles after Maghrib, and accessible entrances.',
  },
  {
    id: 'masjid-al-noor',
    name: 'Masjid Al-Noor Community Centre',
    address: 'Al Hamra District, Jeddah',
    cityId: 'jeddah',
    distanceKm: 4.5,
    nextIqamah: 'Maghrib Iqamah 6:15 PM',
    jummahTimes: ['12:30 PM', '1:15 PM'],
    facilities: { jummah: true, womensArea: true, wheelchair: false, wudu: true },
    mapPos: { x: 40, y: 70 },
    description:
      'Active community masjid with dedicated sisters’ prayer gallery, library corner, and Ramadan Taraweeh program.',
  },
];
