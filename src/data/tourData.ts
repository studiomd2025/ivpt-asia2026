/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EventScheduleItem {
  item: string;
  time: string;
  timezone: string;
  timeType: 'DOORS' | 'SOUNDCHECK' | 'RED_CARPET' | 'SHOW_START' | 'FESTIVAL_BROADCAST' | 'SPECIAL_EVENT';
  sourceName: string;
  sourceUrl?: string;
  verificationStatus: 'OFFICIAL' | 'SECONDARY' | 'UNVERIFIED' | 'NOT_PUBLISHED';
  lastVerifiedDate?: string;
}

export interface EditorialPhoto {
  id: string;
  title: string;
  caption: string;
  imagePath?: string | null;
  placeholderText: string;
}

export interface MemberInstagram {
  handle: string;
  name: string;
  url: string;
  isVerified: boolean;
  postsCount: string;
  followersCount: string;
  followingCount: string;
}

export interface TourMember {
  id: string;
  name: string;
  koreanName: string;
  officialPositions: string;
  generation: string;
  group: string;
  company: string;
  agency: string;
  stayRole: string;
  birthDate: string; // yyyy.m.d
  birthplace: string;
  memberColorName: string;
  memberColorHex: string;
  memberColorBg: string;
  biography: string;
  proxyWins: number;
  firstWin: string;
  primaryPhoto?: string | null;
  editorialGallery: EditorialPhoto[];
  passportPageNumbers: string[];
  initials: string;
  avatarPlaceholderText: string;
  instagram?: MemberInstagram | null;
}

export interface TourPage {
  id: string;
  pageNumber: string; // '01' - '23'
  pageNumberInt: number;
  dateStr: string; // 'yyyy.m.d' (e.g. '2026.12.1')
  year: number;
  month: number;
  day: number;
  legId: 'leg1' | 'leg2' | 'leg3' | 'encore';
  legLabel: string;
  memberId: string;
  memberName: string;
  eventName: string;
  city: string;
  country: string;
  venue: string;
  venueQuery: string; // for Google Maps Embed API
  localUnlockTime: string; // e.g. '12:00 PM JST'
  localTimezoneCode: string; // 'JST', 'ICT', 'CST', 'MYT', 'KST', 'WIB', 'MDT'
  ianaTimezone: string; // 'Asia/Tokyo', etc.
  utcUnlockTimestamp: number; // millisecond timestamp of exact unlock in UTC
  mdtUnlockTime: string; // e.g. '11:00 AM MDT'
  eventSchedule: EventScheduleItem[];
  notes?: string;
}

export interface TourLeg {
  id: 'leg1' | 'leg2' | 'leg3' | 'encore';
  name: string;
  dates: string;
  pageRange: string;
  description: string;
}

export const TOUR_LEGS: TourLeg[] = [
  {
    id: 'leg1',
    name: 'LEG 1 · OPENING',
    dates: '2026.12.1–2026.12.6',
    pageRange: '01–07',
    description: 'The global launch across Tokyo Dome, Rajamangala Stadium, and Asia Artist Awards 2026 in Kaohsiung.',
  },
  {
    id: 'leg2',
    name: 'LEG 2 · DALIATIME 3RD ANNIVERSARY',
    dates: '2026.12.12–2026.12.13',
    pageRange: '08–11',
    description: 'Celebrating Daliatime with Music Bank Global Festival at Japan National Stadium and ARIRANG World Tour in Kuala Lumpur.',
  },
  {
    id: 'leg3',
    name: 'LEG 3 · CLOSING',
    dates: '2026.12.24–2026.12.27',
    pageRange: '12–22',
    description: 'Year-end holiday takeover spanning SBS Gayo in Goyang, ZENERATION III in Seoul, BLOOD SAGA Nagoya, and ARIRANG World Tour Jakarta.',
  },
  {
    id: 'encore',
    name: 'ENCORE',
    dates: '2026.12.28',
    pageRange: '23',
    description: 'The decentralized master convergence: OT5 role-reversal backstage logs, single QR drop, and WE_ICONIC teaser.',
  },
];

export const TOUR_MEMBERS: TourMember[] = [
  {
    id: 'kim-taehyung',
    name: 'Kim Taehyung',
    koreanName: '김태형',
    officialPositions: 'Leader, Main Vocalist',
    generation: '3 (debut 2013.6.13)',
    group: 'BTS',
    company: 'Big Hit Music / HYBE',
    agency: 'Big Hit Music / HYBE',
    stayRole: 'Leader, Main Vocalist',
    birthDate: '1995.12.30',
    birthplace: 'Daegu, South Korea',
    memberColorName: 'Pink 🩷',
    memberColorHex: '#ec4899',
    memberColorBg: 'bg-pink-500',
    biography: 'Debuted in BTS with the stage name V (뷔). Oldest member. 13 years in the industry as of the Proxy Tour. Former Caratime era leader (2019–2023). Hwagwan Order of Cultural Merit recipient. Visual and vocalist. Four-octave range spanning deep jazz croons to high-register belts. Ambassador of multiple brands from Celine to Compose Coffee to Nothing (the brand). And yes, despite his color being pink, he coined "I purple you".',
    proxyWins: 38,
    firstWin: '"Yet to Come" (2022.6.15, Win #3)',
    primaryPhoto: null,
    editorialGallery: [
      {
        id: 'th-ed-1',
        title: 'Rajamangala Stadium Night 1',
        caption: 'Bangkok soundcheck acoustics and golden hour stage line check',
        placeholderText: 'PORTRAIT // BANGKOK NIGHT 1',
      },
      {
        id: 'th-ed-2',
        title: 'Bukit Jalil Acoustic Atmosphere',
        caption: 'Kuala Lumpur stadium rehearsal & vocal warmup notes',
        placeholderText: 'PORTRAIT // KL NIGHT 2',
      },
      {
        id: 'th-ed-3',
        title: 'Gelora Bung Karno Stadium Finale',
        caption: 'Jakarta tour closing night visuals and deep jazz cadence',
        placeholderText: 'PORTRAIT // JAKARTA FINALE',
      },
    ],
    passportPageNumbers: ['03', '06', '07', '10', '11', '19', '22'],
    initials: 'KT',
    avatarPlaceholderText: 'TAEHYUNG // LEADER',
    instagram: {
      handle: 'thv',
      name: 'V',
      url: 'https://www.instagram.com/thv/',
      isVerified: true,
      postsCount: '201 posts',
      followersCount: '77.8M followers',
      followingCount: '7 following',
    },
  },
  {
    id: 'lee-juyeon',
    name: 'Lee Juyeon',
    koreanName: '이주연',
    officialPositions: 'Main Dancer, Lead Rapper, Sub Vocalist',
    generation: '3.5 (debut 2017.12.6)',
    group: 'THE BOYZ',
    company: '78 Records (Group) / Ace Factory (Solo)',
    agency: '78 Records (group) / Ace Factory (solo)',
    stayRole: 'Main Dancer, Lead Rapper, Sub Vocalist',
    birthDate: '1998.1.15',
    birthplace: 'Gwangju-si, Gyeonggi-do, South Korea',
    memberColorName: 'Blue 💙',
    memberColorHex: '#2563eb',
    memberColorBg: 'bg-blue-600',
    biography: 'Studio Choom "Artist of the Month" (September 2021). Led THE BOYZ to victory on Road to Kingdom (2020) and made his acting debut in the 2025 film YOUNGYOUNG. Balenciaga muse.',
    proxyWins: 16,
    firstWin: '"Whisper" (2022.8.26, Win #21)',
    primaryPhoto: null,
    editorialGallery: [
      {
        id: 'jy-ed-1',
        title: 'KSPO Dome Night 1 Stage',
        caption: 'Solo concert movement lines and opening sequence blocking',
        placeholderText: 'PORTRAIT // KSPO NIGHT 1',
      },
      {
        id: 'jy-ed-2',
        title: 'Christmas Night Performance',
        caption: 'December 25 ZENERATION III arena choreography capture',
        placeholderText: 'PORTRAIT // KSPO CHRISTMAS',
      },
      {
        id: 'jy-ed-3',
        title: 'ZENERATION III Finale Walk',
        caption: 'KSPO Dome 4-night tour finale curtain call backstage',
        placeholderText: 'PORTRAIT // SEOUL FINALE',
      },
    ],
    passportPageNumbers: ['14', '16', '17', '20'],
    initials: 'LJ',
    avatarPlaceholderText: 'JUYEON // MAIN DANCER',
    instagram: {
      handle: 'tbzuyeon',
      name: 'JUYEON',
      url: 'https://www.instagram.com/tbzuyeon/',
      isVerified: true,
      postsCount: '132 posts',
      followersCount: '5.3M followers',
      followingCount: '0 following',
    },
  },
  {
    id: 'jeong-yunho',
    name: 'Jeong Yunho',
    koreanName: '정윤호',
    officialPositions: 'Lead Vocalist, Lead Dancer, All-Rounder',
    generation: '4 (debut 2018.10.24)',
    group: 'ATEEZ',
    company: 'KQ Entertainment',
    agency: 'KQ Entertainment',
    stayRole: 'Lead Vocalist, Lead Dancer, All-Rounder',
    birthDate: '1999.3.23',
    birthplace: 'Gwangju, South Korea',
    memberColorName: 'Yellow / Gold 💛',
    memberColorHex: '#eab308',
    memberColorBg: 'bg-yellow-500',
    biography: 'First STAY member introduced (2021.12.21). Professional actor (Imitation), first STAY member to feature on Lee Mujin Service, and headline soloist for the 2024 SBS Gayo Daejeon Wizard of Oz dance performance.',
    proxyWins: 30,
    firstWin: '"Guerrilla" (2022.8.2, Win #15)',
    primaryPhoto: null,
    editorialGallery: [
      {
        id: 'yh-ed-1',
        title: 'AAA 2026 Kaohsiung Arrival',
        caption: 'National Stadium red carpet arrival and gala ceremony styling',
        placeholderText: 'PORTRAIT // KAOHSIUNG AAA',
      },
      {
        id: 'yh-ed-2',
        title: 'Japan National Stadium Day 1',
        caption: 'Music Bank Global Festival Tokyo stadium stage lighting',
        placeholderText: 'PORTRAIT // TOKYO STADIUM',
      },
      {
        id: 'yh-ed-3',
        title: 'SBS Gayo Daejeon Day 2',
        caption: 'Christmas Day festival performance and live broadcast capture',
        placeholderText: 'PORTRAIT // GOYANG KINTEX',
      },
    ],
    passportPageNumbers: ['04', '08', '15'],
    initials: 'JY',
    avatarPlaceholderText: 'YUNHO // ALL-ROUNDER',
    instagram: {
      handle: 'yunou._.u',
      name: '윤호 (YUNHO)',
      url: 'https://www.instagram.com/yunou._.u/',
      isVerified: true,
      postsCount: '168 posts',
      followersCount: '7.2M followers',
      followingCount: '8 following',
    },
  },
  {
    id: 'jung-sungchan',
    name: 'Jung Sungchan',
    koreanName: '정성찬',
    officialPositions: 'Main Rapper, Lead Dancer, Sub Vocalist',
    generation: '5 (debut 2020.10.12 / re-debut 2023.9.4)',
    group: 'RIIZE',
    company: 'SM Entertainment (formerly from NCT)',
    agency: 'SM Entertainment',
    stayRole: 'Main Rapper, Lead Dancer, Sub Vocalist',
    birthDate: '2001.9.13',
    birthplace: 'Seoul, South Korea',
    memberColorName: 'Green / Teal 💚',
    memberColorHex: '#0d9488',
    memberColorBg: 'bg-teal-600',
    biography: 'Originally from NCT (2020–2023). SM trainee since 2016. Former Inkigayo MC (2021–2022). Re-debuted in RIIZE on September 2023 and received his first proxy win in 2024.',
    proxyWins: 14,
    firstWin: '"Love 119" (2024.1.18, Win #56)',
    primaryPhoto: null,
    editorialGallery: [
      {
        id: 'sc-ed-1',
        title: 'Kaohsiung Stadium Node',
        caption: 'Asia Artist Awards 2026 performance notes & green room prep',
        placeholderText: 'PORTRAIT // AAA KAOHSIUNG',
      },
      {
        id: 'sc-ed-2',
        title: 'Tokyo National Stadium Stage',
        caption: 'Music Bank Global Festival winter arena energy',
        placeholderText: 'PORTRAIT // TOKYO FESTIVAL',
      },
      {
        id: 'sc-ed-3',
        title: 'SBS Gayo Main MC Stage',
        caption: 'KINTEX Exhibition Day 1 hosting cue card portrait',
        placeholderText: 'PORTRAIT // SBS MAIN MC',
      },
    ],
    passportPageNumbers: ['05', '09', '12'],
    initials: 'JS',
    avatarPlaceholderText: 'SUNGCHAN // MAIN RAPPER',
    instagram: null,
  },
  {
    id: 'park-sunghoon',
    name: 'Park Sunghoon',
    koreanName: '박성훈',
    officialPositions: 'Sub Vocalist, Maknae',
    generation: '4 (debut 2020.11.30)',
    group: 'ENHYPEN',
    company: 'Belift Lab / HYBE',
    agency: 'Belift Lab / HYBE',
    stayRole: 'Sub Vocalist, Maknae',
    birthDate: '2002.12.8',
    birthplace: 'Cheonan, Chungcheongnam-do, South Korea',
    memberColorName: 'Silver / Grey 🩶',
    memberColorHex: '#64748b',
    memberColorBg: 'bg-slate-500',
    biography: '10-year competitive figure skater (Asian Figure Skating Trophy & Lombardia Trophy gold/silver medalist). Survival show veteran (I-LAND, 2020) and former Music Bank MC (2021–2022). Role model: His iconic five bandmate, Taehyung.',
    proxyWins: 20,
    firstWin: '"Blessed-Cursed" (2022.1.19, Win #1)',
    primaryPhoto: null,
    editorialGallery: [
      {
        id: 'sh-ed-1',
        title: 'Tokyo Dome Night 1 Opening',
        caption: 'BLOOD SAGA World Tour launch at Tokyo Dome under the arena lights',
        placeholderText: 'PORTRAIT // TOKYO DOME NIGHT 1',
      },
      {
        id: 'sh-ed-2',
        title: 'KINTEX Festival Stage',
        caption: 'Christmas Eve SBS Gayo stage presentation and sharp ice posture',
        placeholderText: 'PORTRAIT // SBS GAYO DAY 1',
      },
      {
        id: 'sh-ed-3',
        title: 'Vantelin Dome Nagoya Night 2',
        caption: 'Nagoya Dome finale concert run-through & winter tour memory',
        placeholderText: 'PORTRAIT // NAGOYA DOME FINALE',
      },
    ],
    passportPageNumbers: ['01', '02', '13', '18', '21'],
    initials: 'PS',
    avatarPlaceholderText: 'SUNGHOON // MAKNAE',
    instagram: {
      handle: 'sunghoon_pxrk',
      name: 'SUNGHOON OF ENHYPEN',
      url: 'https://www.instagram.com/sunghoon_pxrk/',
      isVerified: false,
      postsCount: '1 post',
      followersCount: '378K followers',
      followingCount: '6 following',
    },
  },
];

/**
 * Calculates UTC millisecond timestamp for 12:00 PM in any target IANA timezone.
 * Uses exact UTC offsets for the target dates in Dec 2026 (standard time across all listed Asian zones):
 * Asia/Tokyo (JST): UTC+9 -> 12:00 local = 03:00 UTC
 * Asia/Bangkok (ICT): UTC+7 -> 12:00 local = 05:00 UTC
 * Asia/Taipei (CST): UTC+8 -> 12:00 local = 04:00 UTC
 * Asia/Kuala_Lumpur (MYT): UTC+8 -> 12:00 local = 04:00 UTC
 * Asia/Seoul (KST): UTC+9 -> 12:00 local = 03:00 UTC
 * Asia/Jakarta (WIB): UTC+7 -> 12:00 local = 05:00 UTC
 * Asia/Manila (MDT): UTC+8 -> 12:00 local = 04:00 UTC
 */
export function computeUnlockUtc(year: number, month: number, day: number, ianaTimezone: string): number {
  let utcHour = 4; // default UTC+8 -> 04:00 UTC is 12:00 PM local
  if (ianaTimezone === 'Asia/Tokyo' || ianaTimezone === 'Asia/Seoul') {
    utcHour = 3; // UTC+9 -> 12:00 PM local is 03:00 UTC
  } else if (ianaTimezone === 'Asia/Bangkok' || ianaTimezone === 'Asia/Jakarta') {
    utcHour = 5; // UTC+7 -> 12:00 PM local is 05:00 UTC
  } else if (ianaTimezone === 'Asia/Taipei' || ianaTimezone === 'Asia/Kuala_Lumpur' || ianaTimezone === 'Asia/Manila') {
    utcHour = 4; // UTC+8 -> 12:00 PM local is 04:00 UTC
  }
  return Date.UTC(year, month - 1, day, utcHour, 0, 0, 0);
}

export const TOUR_PAGES: TourPage[] = [
  // --- LEG 1 · OPENING (2026.12.1 - 2026.12.6) ---
  {
    id: 'page-01',
    pageNumber: '01',
    pageNumberInt: 1,
    dateStr: '2026.12.1',
    year: 2026,
    month: 12,
    day: 1,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'park-sunghoon',
    memberName: 'Park Sunghoon',
    eventName: 'BLOOD SAGA World Tour Night 1',
    city: 'Tokyo',
    country: 'Japan',
    venue: 'Tokyo Dome',
    venueQuery: 'Tokyo Dome, Tokyo, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 1, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '4:00 PM JST / 3:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'Tour Promoter Notice', verificationStatus: 'OFFICIAL' },
      { item: 'VIP Soundcheck', time: '4:45 PM JST / 3:45 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SOUNDCHECK', sourceName: 'VIP Experience Guide', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Performance', time: '6:30 PM JST / 5:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Official Ticketing', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-02',
    pageNumber: '02',
    pageNumberInt: 2,
    dateStr: '2026.12.2',
    year: 2026,
    month: 12,
    day: 2,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'park-sunghoon',
    memberName: 'Park Sunghoon',
    eventName: 'BLOOD SAGA World Tour Night 2',
    city: 'Tokyo',
    country: 'Japan',
    venue: 'Tokyo Dome',
    venueQuery: 'Tokyo Dome, Tokyo, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 2, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '4:00 PM JST / 3:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'Tour Promoter Notice', verificationStatus: 'OFFICIAL' },
      { item: 'VIP Soundcheck', time: '4:45 PM JST / 3:45 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SOUNDCHECK', sourceName: 'VIP Experience Guide', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Performance', time: '6:30 PM JST / 5:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Official Ticketing', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-03',
    pageNumber: '03',
    pageNumberInt: 3,
    dateStr: '2026.12.3',
    year: 2026,
    month: 12,
    day: 3,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour Night 1',
    city: 'Bangkok',
    country: 'Thailand',
    venue: 'Rajamangala Stadium',
    venueQuery: 'Rajamangala Stadium, Bangkok, Thailand',
    localUnlockTime: '12:00 PM ICT',
    localTimezoneCode: 'ICT',
    ianaTimezone: 'Asia/Bangkok',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 3, 'Asia/Bangkok'),
    mdtUnlockTime: '1:00 PM MDT',
    eventSchedule: [
      { item: 'Gates Open', time: '4:30 PM ICT / 5:30 PM MDT', timezone: 'Asia/Bangkok', timeType: 'DOORS', sourceName: 'Rajamangala Arena Bulletin', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Session', time: '5:15 PM ICT / 6:15 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SOUNDCHECK', sourceName: 'Official Fanclub Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '7:00 PM ICT / 8:00 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SHOW_START', sourceName: 'Tour Schedule Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-04',
    pageNumber: '04',
    pageNumberInt: 4,
    dateStr: '2026.12.5',
    year: 2026,
    month: 12,
    day: 5,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'jeong-yunho',
    memberName: 'Jeong Yunho',
    eventName: 'Asia Artist Awards 2026 Node',
    city: 'Kaohsiung',
    country: 'Taiwan',
    venue: 'Kaohsiung National Stadium',
    venueQuery: 'National Stadium Kaohsiung, Taiwan',
    localUnlockTime: '12:00 PM CST',
    localTimezoneCode: 'CST',
    ianaTimezone: 'Asia/Taipei',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 5, 'Asia/Taipei'),
    mdtUnlockTime: '12:00 PM MDT',
    eventSchedule: [
      { item: 'Red Carpet Arrivals', time: '3:30 PM CST / 3:30 PM MDT', timezone: 'Asia/Taipei', timeType: 'RED_CARPET', sourceName: 'AAA Organizing Committee', verificationStatus: 'OFFICIAL' },
      { item: 'Awards Gala Ceremony', time: '6:00 PM CST / 6:00 PM MDT', timezone: 'Asia/Taipei', timeType: 'SHOW_START', sourceName: 'Broadcaster Schedule', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-05',
    pageNumber: '05',
    pageNumberInt: 5,
    dateStr: '2026.12.5',
    year: 2026,
    month: 12,
    day: 5,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'jung-sungchan',
    memberName: 'Jung Sungchan',
    eventName: 'Asia Artist Awards 2026 Node',
    city: 'Kaohsiung',
    country: 'Taiwan',
    venue: 'Kaohsiung National Stadium',
    venueQuery: 'National Stadium Kaohsiung, Taiwan',
    localUnlockTime: '12:00 PM CST',
    localTimezoneCode: 'CST',
    ianaTimezone: 'Asia/Taipei',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 5, 'Asia/Taipei'),
    mdtUnlockTime: '12:00 PM MDT',
    eventSchedule: [
      { item: 'Red Carpet Arrivals', time: '3:30 PM CST / 3:30 PM MDT', timezone: 'Asia/Taipei', timeType: 'RED_CARPET', sourceName: 'AAA Organizing Committee', verificationStatus: 'OFFICIAL' },
      { item: 'Awards Gala Ceremony', time: '6:00 PM CST / 6:00 PM MDT', timezone: 'Asia/Taipei', timeType: 'SHOW_START', sourceName: 'Broadcaster Schedule', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-06',
    pageNumber: '06',
    pageNumberInt: 6,
    dateStr: '2026.12.5',
    year: 2026,
    month: 12,
    day: 5,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour Night 2',
    city: 'Bangkok',
    country: 'Thailand',
    venue: 'Rajamangala Stadium',
    venueQuery: 'Rajamangala Stadium, Bangkok, Thailand',
    localUnlockTime: '12:00 PM ICT',
    localTimezoneCode: 'ICT',
    ianaTimezone: 'Asia/Bangkok',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 5, 'Asia/Bangkok'),
    mdtUnlockTime: '1:00 PM MDT',
    eventSchedule: [
      { item: 'Gates Open', time: '4:30 PM ICT / 5:30 PM MDT', timezone: 'Asia/Bangkok', timeType: 'DOORS', sourceName: 'Rajamangala Arena Bulletin', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Session', time: '5:15 PM ICT / 6:15 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SOUNDCHECK', sourceName: 'Official Fanclub Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '7:00 PM ICT / 8:00 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SHOW_START', sourceName: 'Tour Schedule Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-07',
    pageNumber: '07',
    pageNumberInt: 7,
    dateStr: '2026.12.6',
    year: 2026,
    month: 12,
    day: 6,
    legId: 'leg1',
    legLabel: 'LEG 1 · OPENING',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour Night 3',
    city: 'Bangkok',
    country: 'Thailand',
    venue: 'Rajamangala Stadium',
    venueQuery: 'Rajamangala Stadium, Bangkok, Thailand',
    localUnlockTime: '12:00 PM ICT',
    localTimezoneCode: 'ICT',
    ianaTimezone: 'Asia/Bangkok',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 6, 'Asia/Bangkok'),
    mdtUnlockTime: '1:00 PM MDT',
    eventSchedule: [
      { item: 'Gates Open', time: '4:30 PM ICT / 5:30 PM MDT', timezone: 'Asia/Bangkok', timeType: 'DOORS', sourceName: 'Rajamangala Arena Bulletin', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Session', time: '5:15 PM ICT / 6:15 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SOUNDCHECK', sourceName: 'Official Fanclub Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '7:00 PM ICT / 8:00 PM MDT', timezone: 'Asia/Bangkok', timeType: 'SHOW_START', sourceName: 'Tour Schedule Release', verificationStatus: 'OFFICIAL' },
    ],
  },

  // --- LEG 2 · DALIATIME 3RD ANNIVERSARY (2026.12.12 - 2026.12.13) ---
  {
    id: 'page-08',
    pageNumber: '08',
    pageNumberInt: 8,
    dateStr: '2026.12.12',
    year: 2026,
    month: 12,
    day: 12,
    legId: 'leg2',
    legLabel: 'LEG 2 · DALIATIME 3RD ANNIVERSARY',
    memberId: 'jeong-yunho',
    memberName: 'Jeong Yunho',
    eventName: 'Music Bank Global Festival Day 1',
    city: 'Tokyo',
    country: 'Japan',
    venue: 'Japan National Stadium',
    venueQuery: 'Japan National Stadium, Tokyo, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 12, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '3:00 PM JST / 2:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'KBS Music Bank Committee', verificationStatus: 'OFFICIAL' },
      { item: 'Main Festival Stage', time: '5:30 PM JST / 4:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Broadcast Lineup Schedule', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-09',
    pageNumber: '09',
    pageNumberInt: 9,
    dateStr: '2026.12.12',
    year: 2026,
    month: 12,
    day: 12,
    legId: 'leg2',
    legLabel: 'LEG 2 · DALIATIME 3RD ANNIVERSARY',
    memberId: 'jung-sungchan',
    memberName: 'Jung Sungchan',
    eventName: 'Music Bank Global Festival Day 1',
    city: 'Tokyo',
    country: 'Japan',
    venue: 'Japan National Stadium',
    venueQuery: 'Japan National Stadium, Tokyo, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 12, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '3:00 PM JST / 2:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'KBS Music Bank Committee', verificationStatus: 'OFFICIAL' },
      { item: 'Main Festival Stage', time: '5:30 PM JST / 4:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Broadcast Lineup Schedule', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-10',
    pageNumber: '10',
    pageNumberInt: 10,
    dateStr: '2026.12.12',
    year: 2026,
    month: 12,
    day: 12,
    legId: 'leg2',
    legLabel: 'LEG 2 · DALIATIME 3RD ANNIVERSARY',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour KL Night 1',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    venue: 'Bukit Jalil National Stadium',
    venueQuery: 'Bukit Jalil National Stadium, Kuala Lumpur, Malaysia',
    localUnlockTime: '12:00 PM MYT',
    localTimezoneCode: 'MYT',
    ianaTimezone: 'Asia/Kuala_Lumpur',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 12, 'Asia/Kuala_Lumpur'),
    mdtUnlockTime: '12:00 PM MDT',
    eventSchedule: [
      { item: 'Stadium Gates', time: '5:00 PM MYT / 5:00 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'DOORS', sourceName: 'KL Live Promoter', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Entry', time: '5:45 PM MYT / 5:45 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'SOUNDCHECK', sourceName: 'Fanclub Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '7:30 PM MYT / 7:30 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'SHOW_START', sourceName: 'Official Ticket Entry', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-11',
    pageNumber: '11',
    pageNumberInt: 11,
    dateStr: '2026.12.13',
    year: 2026,
    month: 12,
    day: 13,
    legId: 'leg2',
    legLabel: 'LEG 2 · DALIATIME 3RD ANNIVERSARY',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour KL Night 2',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    venue: 'Bukit Jalil National Stadium',
    venueQuery: 'Bukit Jalil National Stadium, Kuala Lumpur, Malaysia',
    localUnlockTime: '12:00 PM MYT',
    localTimezoneCode: 'MYT',
    ianaTimezone: 'Asia/Kuala_Lumpur',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 13, 'Asia/Kuala_Lumpur'),
    mdtUnlockTime: '12:00 PM MDT',
    eventSchedule: [
      { item: 'Stadium Gates', time: '5:00 PM MYT / 5:00 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'DOORS', sourceName: 'KL Live Promoter', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Entry', time: '5:45 PM MYT / 5:45 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'SOUNDCHECK', sourceName: 'Fanclub Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '7:30 PM MYT / 7:30 PM MDT', timezone: 'Asia/Kuala_Lumpur', timeType: 'SHOW_START', sourceName: 'Official Ticket Entry', verificationStatus: 'OFFICIAL' },
    ],
  },

  // --- LEG 3 · CLOSING (2026.12.24 - 2026.12.27) ---
  {
    id: 'page-12',
    pageNumber: '12',
    pageNumberInt: 12,
    dateStr: '2026.12.24',
    year: 2026,
    month: 12,
    day: 24,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'jung-sungchan',
    memberName: 'Jung Sungchan',
    eventName: 'SBS Gayo Day 1 Main MC & Stage',
    city: 'Goyang',
    country: 'South Korea',
    venue: 'KINTEX Exhibition Center 1',
    venueQuery: 'KINTEX Exhibition Center 1, Goyang, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 24, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Red Carpet Ceremony', time: '3:00 PM KST / 2:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'RED_CARPET', sourceName: 'SBS Gayo Broadcast Schedule', verificationStatus: 'OFFICIAL' },
      { item: 'Live Broadcast Show', time: '5:45 PM KST / 4:45 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'SBS Network Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-13',
    pageNumber: '13',
    pageNumberInt: 13,
    dateStr: '2026.12.24',
    year: 2026,
    month: 12,
    day: 24,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'park-sunghoon',
    memberName: 'Park Sunghoon',
    eventName: 'SBS Gayo Day 1 Festival Node & Stage',
    city: 'Goyang',
    country: 'South Korea',
    venue: 'KINTEX Exhibition Center 1',
    venueQuery: 'KINTEX Exhibition Center 1, Goyang, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 24, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Red Carpet Ceremony', time: '3:00 PM KST / 2:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'RED_CARPET', sourceName: 'SBS Gayo Broadcast Schedule', verificationStatus: 'OFFICIAL' },
      { item: 'Live Broadcast Show', time: '5:45 PM KST / 4:45 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'SBS Network Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-14',
    pageNumber: '14',
    pageNumberInt: 14,
    dateStr: '2026.12.24',
    year: 2026,
    month: 12,
    day: 24,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'lee-juyeon',
    memberName: 'Lee Juyeon',
    eventName: 'ZENERATION III Solo Concert Night 1',
    city: 'Seoul',
    country: 'South Korea',
    venue: 'KSPO Dome',
    venueQuery: 'KSPO Dome, Seoul, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 24, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '4:30 PM KST / 3:30 PM MDT', timezone: 'Asia/Seoul', timeType: 'DOORS', sourceName: 'IST Official Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Kickoff', time: '6:30 PM KST / 5:30 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'Yes24 Ticket Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-15',
    pageNumber: '15',
    pageNumberInt: 15,
    dateStr: '2026.12.25',
    year: 2026,
    month: 12,
    day: 25,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'jeong-yunho',
    memberName: 'Jeong Yunho',
    eventName: 'SBS Gayo Day 2 Stage',
    city: 'Goyang',
    country: 'South Korea',
    venue: 'KINTEX Exhibition Center 1',
    venueQuery: 'KINTEX Exhibition Center 1, Goyang, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 25, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Red Carpet Ceremony', time: '3:00 PM KST / 2:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'RED_CARPET', sourceName: 'SBS Gayo Broadcast Schedule', verificationStatus: 'OFFICIAL' },
      { item: 'Christmas Special Stage', time: '6:00 PM KST / 5:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'SBS Network Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-16',
    pageNumber: '16',
    pageNumberInt: 16,
    dateStr: '2026.12.25',
    year: 2026,
    month: 12,
    day: 25,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'lee-juyeon',
    memberName: 'Lee Juyeon',
    eventName: 'ZENERATION III Solo Concert Night 2',
    city: 'Seoul',
    country: 'South Korea',
    venue: 'KSPO Dome',
    venueQuery: 'KSPO Dome, Seoul, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 25, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '4:30 PM KST / 3:30 PM MDT', timezone: 'Asia/Seoul', timeType: 'DOORS', sourceName: 'IST Official Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Kickoff', time: '6:30 PM KST / 5:30 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'Yes24 Ticket Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-17',
    pageNumber: '17',
    pageNumberInt: 17,
    dateStr: '2026.12.26',
    year: 2026,
    month: 12,
    day: 26,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'lee-juyeon',
    memberName: 'Lee Juyeon',
    eventName: 'ZENERATION III Solo Concert Night 3',
    city: 'Seoul',
    country: 'South Korea',
    venue: 'KSPO Dome',
    venueQuery: 'KSPO Dome, Seoul, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 26, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '4:00 PM KST / 3:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'DOORS', sourceName: 'IST Official Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Kickoff', time: '6:00 PM KST / 5:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'Yes24 Ticket Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-18',
    pageNumber: '18',
    pageNumberInt: 18,
    dateStr: '2026.12.26',
    year: 2026,
    month: 12,
    day: 26,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'park-sunghoon',
    memberName: 'Park Sunghoon',
    eventName: 'BLOOD SAGA World Tour Night 1',
    city: 'Nagoya',
    country: 'Japan',
    venue: 'Vantelin Dome Nagoya',
    venueQuery: 'Vantelin Dome Nagoya, Nagoya, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 26, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '3:30 PM JST / 2:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'Nagoya Dome Operations', verificationStatus: 'OFFICIAL' },
      { item: 'Show Start', time: '5:30 PM JST / 4:30 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Tour Promoter', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-19',
    pageNumber: '19',
    pageNumberInt: 19,
    dateStr: '2026.12.26',
    year: 2026,
    month: 12,
    day: 26,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour Jakarta Night 1',
    city: 'Jakarta',
    country: 'Indonesia',
    venue: 'Gelora Bung Karno Stadium',
    venueQuery: 'Gelora Bung Karno Main Stadium, Jakarta, Indonesia',
    localUnlockTime: '12:00 PM WIB',
    localTimezoneCode: 'WIB',
    ianaTimezone: 'Asia/Jakarta',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 26, 'Asia/Jakarta'),
    mdtUnlockTime: '1:00 PM MDT',
    eventSchedule: [
      { item: 'Gate Opening', time: '4:00 PM WIB / 5:00 PM MDT', timezone: 'Asia/Jakarta', timeType: 'DOORS', sourceName: 'GBK Stadium Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Access', time: '5:00 PM WIB / 6:00 PM MDT', timezone: 'Asia/Jakarta', timeType: 'SOUNDCHECK', sourceName: 'Promoter Fan Bulletin', verificationStatus: 'OFFICIAL' },
      { item: 'Showtime', time: '7:30 PM WIB / 8:30 PM MDT', timezone: 'Asia/Jakarta', timeType: 'SHOW_START', sourceName: 'Tiket.com Announcement', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-20',
    pageNumber: '20',
    pageNumberInt: 20,
    dateStr: '2026.12.27',
    year: 2026,
    month: 12,
    day: 27,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'lee-juyeon',
    memberName: 'Lee Juyeon',
    eventName: 'ZENERATION III Solo Concert Night 4 Finale',
    city: 'Seoul',
    country: 'South Korea',
    venue: 'KSPO Dome',
    venueQuery: 'KSPO Dome, Seoul, South Korea',
    localUnlockTime: '12:00 PM KST',
    localTimezoneCode: 'KST',
    ianaTimezone: 'Asia/Seoul',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 27, 'Asia/Seoul'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '3:30 PM KST / 2:30 PM MDT', timezone: 'Asia/Seoul', timeType: 'DOORS', sourceName: 'IST Official Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Concert Finale', time: '5:00 PM KST / 4:00 PM MDT', timezone: 'Asia/Seoul', timeType: 'SHOW_START', sourceName: 'Yes24 Ticket Release', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-21',
    pageNumber: '21',
    pageNumberInt: 21,
    dateStr: '2026.12.27',
    year: 2026,
    month: 12,
    day: 27,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'park-sunghoon',
    memberName: 'Park Sunghoon',
    eventName: 'BLOOD SAGA World Tour Night 2',
    city: 'Nagoya',
    country: 'Japan',
    venue: 'Vantelin Dome Nagoya',
    venueQuery: 'Vantelin Dome Nagoya, Nagoya, Japan',
    localUnlockTime: '12:00 PM JST',
    localTimezoneCode: 'JST',
    ianaTimezone: 'Asia/Tokyo',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 27, 'Asia/Tokyo'),
    mdtUnlockTime: '11:00 AM MDT',
    eventSchedule: [
      { item: 'Doors Open', time: '3:00 PM JST / 2:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'DOORS', sourceName: 'Nagoya Dome Operations', verificationStatus: 'OFFICIAL' },
      { item: 'Tour Finale Show', time: '5:00 PM JST / 4:00 PM MDT', timezone: 'Asia/Tokyo', timeType: 'SHOW_START', sourceName: 'Tour Promoter', verificationStatus: 'OFFICIAL' },
    ],
  },
  {
    id: 'page-22',
    pageNumber: '22',
    pageNumberInt: 22,
    dateStr: '2026.12.27',
    year: 2026,
    month: 12,
    day: 27,
    legId: 'leg3',
    legLabel: 'LEG 3 · CLOSING',
    memberId: 'kim-taehyung',
    memberName: 'Kim Taehyung',
    eventName: 'ARIRANG World Tour Jakarta Night 2 Finale',
    city: 'Jakarta',
    country: 'Indonesia',
    venue: 'Gelora Bung Karno Stadium',
    venueQuery: 'Gelora Bung Karno Main Stadium, Jakarta, Indonesia',
    localUnlockTime: '12:00 PM WIB',
    localTimezoneCode: 'WIB',
    ianaTimezone: 'Asia/Jakarta',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 27, 'Asia/Jakarta'),
    mdtUnlockTime: '1:00 PM MDT',
    eventSchedule: [
      { item: 'Gate Opening', time: '4:00 PM WIB / 5:00 PM MDT', timezone: 'Asia/Jakarta', timeType: 'DOORS', sourceName: 'GBK Stadium Notice', verificationStatus: 'OFFICIAL' },
      { item: 'Soundcheck Access', time: '5:00 PM WIB / 6:00 PM MDT', timezone: 'Asia/Jakarta', timeType: 'SOUNDCHECK', sourceName: 'Promoter Fan Bulletin', verificationStatus: 'OFFICIAL' },
      { item: 'Grand Finale Showtime', time: '7:30 PM WIB / 8:30 PM MDT', timezone: 'Asia/Jakarta', timeType: 'SHOW_START', sourceName: 'Tiket.com Announcement', verificationStatus: 'OFFICIAL' },
    ],
  },

  // --- ENCORE (2026.12.28) ---
  {
    id: 'page-23',
    pageNumber: '23',
    pageNumberInt: 23,
    dateStr: '2026.12.28',
    year: 2026,
    month: 12,
    day: 28,
    legId: 'encore',
    legLabel: 'ENCORE',
    memberId: 'ot5',
    memberName: 'OT5',
    eventName: 'Global Master Node',
    city: 'Global',
    country: 'Worldwide',
    venue: 'Global Master Node',
    venueQuery: 'Tokyo Dome, Tokyo, Japan', // fallback venue query
    localUnlockTime: '12:00 PM MDT',
    localTimezoneCode: 'MDT',
    ianaTimezone: 'Asia/Manila',
    utcUnlockTimestamp: computeUnlockUtc(2026, 12, 28, 'Asia/Manila'),
    mdtUnlockTime: '12:00 PM MDT',
    eventSchedule: [
      { item: 'Decentralized Broadcast Drop', time: '12:00 PM MDT', timezone: 'Asia/Manila', timeType: 'SPECIAL_EVENT', sourceName: 'STAY Master Command Node', verificationStatus: 'OFFICIAL' },
      { item: 'Single QR Code Activation', time: '1:00 PM MDT', timezone: 'Asia/Manila', timeType: 'SPECIAL_EVENT', sourceName: 'Project MD Broadcast', verificationStatus: 'OFFICIAL' },
      { item: 'WE_ICONIC 2027 Teaser', time: '6:00 PM MDT', timezone: 'Asia/Manila', timeType: 'SPECIAL_EVENT', sourceName: 'Global STAY Server', verificationStatus: 'OFFICIAL' },
    ],
    notes: 'ENCORE: Role-reversal backstage logs, 5th anniversary single QR drop, WE_ICONIC teaser.',
  },
];

/**
 * Returns all passport pages whose unlock timestamp has passed.
 */
export function getUnlockedPages(nowMs: number = Date.now()): TourPage[] {
  return TOUR_PAGES.filter((p) => p.utcUnlockTimestamp <= nowMs);
}

/**
 * START TOUR Authoritative Selection Logic:
 * 1. Determine all passport pages whose unlock timestamp has passed.
 * 2. Select the most recently unlocked page.
 * 3. If multiple pages unlock at exactly the same timestamp, use ascending page number as a deterministic tie-breaker.
 * 4. Pages with identical timestamps must all remain independently available.
 * 5. Do not collapse multiple pages occurring at the same event into one page.
 * 6. If no pages have unlocked yet, default to Page 1 and show its locked/countdown state.
 */
export function getStartTourPage(nowMs: number = Date.now()): {
  page: TourPage;
  isUnlocked: boolean;
  tieBreakerApplied: boolean;
  unlockedCount: number;
} {
  const unlocked = getUnlockedPages(nowMs);
  if (unlocked.length === 0) {
    return {
      page: TOUR_PAGES[0],
      isUnlocked: false,
      tieBreakerApplied: false,
      unlockedCount: 0,
    };
  }

  // Find the highest utcUnlockTimestamp among unlocked pages
  const maxTimestamp = Math.max(...unlocked.map((p) => p.utcUnlockTimestamp));
  const candidates = unlocked.filter((p) => p.utcUnlockTimestamp === maxTimestamp);

  // Ascending page number tie-breaker (e.g. Page 04 before Page 05)
  candidates.sort((a, b) => a.pageNumberInt - b.pageNumberInt);

  return {
    page: candidates[0],
    isUnlocked: true,
    tieBreakerApplied: candidates.length > 1,
    unlockedCount: unlocked.length,
  };
}

/**
 * Returns the next upcoming unlock page and millisecond difference.
 * If all pages have unlocked, returns null.
 */
export function getNextUpcomingUnlock(nowMs: number = Date.now()): {
  page: TourPage;
  msRemaining: number;
} | null {
  const futurePages = TOUR_PAGES.filter((p) => p.utcUnlockTimestamp > nowMs);
  if (futurePages.length === 0) return null;

  futurePages.sort((a, b) => {
    if (a.utcUnlockTimestamp !== b.utcUnlockTimestamp) {
      return a.utcUnlockTimestamp - b.utcUnlockTimestamp;
    }
    return a.pageNumberInt - b.pageNumberInt;
  });

  const next = futurePages[0];
  return {
    page: next,
    msRemaining: Math.max(0, next.utcUnlockTimestamp - nowMs),
  };
}

/**
 * Tour Campaign status and progress metrics.
 */
export function getCampaignMetrics(nowMs: number = Date.now()) {
  const totalPages = 23;
  const unlocked = getUnlockedPages(nowMs);
  const unlockedCount = unlocked.length;
  const progressPercent = Math.round((unlockedCount / totalPages) * 100);

  // Start is 2026.12.1 00:00 MDT (2026.11.30 16:00 UTC)
  // End is 2026.12.28 23:59:59 MDT
  const tourStartMs = Date.UTC(2026, 11, 1, 0, 0, 0); // 2026.12.1 00:00 UTC
  const tourEndMs = Date.UTC(2026, 11, 28, 23, 59, 59);

  let statusText = 'PRE-TOUR STAGING';
  if (nowMs >= tourStartMs && nowMs <= tourEndMs) {
    const dayNumber = Math.min(28, Math.floor((nowMs - tourStartMs) / (24 * 60 * 60 * 1000)) + 1);
    statusText = `ACTIVE // DAY ${dayNumber} OF 28`;
  } else if (nowMs > tourEndMs) {
    statusText = 'TOUR COMPLETED // ENCORE ARCHIVED';
  }

  return {
    totalPages,
    unlockedCount,
    progressPercent,
    statusText,
    isComplete: unlockedCount === totalPages,
  };
}

/**
 * Returns a member by their ID string.
 */
export function getMemberById(memberId: string): TourMember | undefined {
  return TOUR_MEMBERS.find((m) => m.id === memberId);
}

/**
 * Returns all assigned tour pages for a given member in chronological order.
 */
export function getMemberTourPages(memberId: string): TourPage[] {
  return TOUR_PAGES.filter((p) => p.memberId === memberId).sort(
    (a, b) => a.pageNumberInt - b.pageNumberInt
  );
}

/**
 * Returns a tour page by its 2-digit page number (e.g. '01') or integer.
 */
export function getTourPageByNumber(pageNumber: string | number): TourPage | undefined {
  const num = typeof pageNumber === 'number' ? pageNumber : parseInt(pageNumber, 10);
  return TOUR_PAGES.find((p) => p.pageNumberInt === num || p.pageNumber === String(pageNumber));
}

