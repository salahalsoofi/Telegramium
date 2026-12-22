import { Chat, Contact, Country, SharedFileItem, SharedLinkItem, SharedMediaItem } from './types';

export const DEMO_CODE = '12345';

export const CURRENT_USER = {
  id: 'me',
  name: 'Tariq Al-Mansoor',
  initials: 'TM',
  color: '#3F88C5',
  username: '@tariq_dev',
  phone: '+20 10 4429 8810',
  bio: 'Mobile UI designer & coffee enthusiast.',
};

export const COUNTRIES: Country[] = [
  { code: 'EG', name: 'Egypt', dial: '+20', flag: 'EG' },
  { code: 'US', name: 'United States', dial: '+1', flag: 'US' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', flag: 'GB' },
  { code: 'DE', name: 'Germany', dial: '+49', flag: 'DE' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: 'AE' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966', flag: 'SA' },
  { code: 'FR', name: 'France', dial: '+33', flag: 'FR' },
  { code: 'JP', name: 'Japan', dial: '+81', flag: 'JP' },
  { code: 'TR', name: 'Turkey', dial: '+90', flag: 'TR' },
  { code: 'CA', name: 'Canada', dial: '+1', flag: 'CA' },
];

export const AVATAR_COLORS = ['#E17076', '#7BC862', '#E5A93C', '#65AADD', '#A695E7', '#EE7AAE', '#6EC9CB', '#FAA774'];

export const SAMPLE_IMAGES = {
  coastalCafe: require('../assets/media/coastal_cafe.jpg'),
  workspaceDesk: require('../assets/media/workspace_desk.jpg'),
  alpineSunset: require('../assets/media/alpine_sunset.jpg'),
  eveningBookshop: require('../assets/media/evening_bookshop.jpg'),
  desertDunes: require('../assets/media/desert_dunes.png'),
  harborNight: require('../assets/media/harbor_night.png'),
};

export const CONTACTS: Contact[] = [
  {
    id: 'amina',
    name: 'Amina Hassan',
    initials: 'AH',
    color: '#E17076',
    status: 'online',
    online: true,
    username: '@amina_h',
    phone: '+20 10 2180 4412',
    bio: 'Product designer crafting clean mobile flows.',
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    initials: 'DB',
    color: '#65AADD',
    status: 'last seen 4 minutes ago',
    online: false,
    username: '@dbrooks',
    phone: '+44 7700 900421',
    bio: 'Frontend engineer. Bikes, espresso, TypeScript.',
  },
  {
    id: 'elena',
    name: 'Elena Ivanova',
    initials: 'EI',
    color: '#A695E7',
    status: 'online',
    online: true,
    username: '@elena_iv',
    phone: '+49 151 2345 6789',
    bio: 'Photography & weekend mountain hikes.',
  },
  {
    id: 'karim',
    name: 'Karim Nassar',
    initials: 'KN',
    color: '#7BC862',
    status: 'last seen 28 minutes ago',
    online: false,
    username: '@karimn',
    phone: '+20 12 8830 1190',
    bio: 'Building fast Android apps.',
  },
  {
    id: 'layla',
    name: 'Layla Farouk',
    initials: 'LF',
    color: '#EE7AAE',
    status: 'last seen recently',
    online: false,
    username: '@layla_f',
    phone: '+971 50 321 7740',
    bio: 'Travel writer & architecture nerd.',
  },
  {
    id: 'marco',
    name: 'Marco Rossi',
    initials: 'MR',
    color: '#FAA774',
    status: 'last seen 2 hours ago',
    online: false,
    username: '@marcorossi',
    phone: '+33 6 12 45 98 30',
    bio: 'Sound design and late-night synths.',
  },
  {
    id: 'nadia',
    name: 'Nadia Saleh',
    initials: 'NS',
    color: '#6EC9CB',
    status: 'online',
    online: true,
    username: '@nadiasaleh',
    phone: '+966 55 410 2298',
    bio: 'Design systems & typography enthusiast.',
  },
  {
    id: 'omar',
    name: 'Omar Khaled',
    initials: 'OK',
    color: '#E5A93C',
    status: 'last seen yesterday at 22:14',
    online: false,
    username: '@omarkhaled',
    phone: '+20 11 5520 7781',
    bio: 'Backend architect & amateur chef.',
  },
];

export const DEFAULT_MEDIA: SharedMediaItem[] = [
  {
    id: 'm1',
    source: SAMPLE_IMAGES.coastalCafe,
    sender: 'Amina Hassan',
    date: 'Dec 21, 2026',
    caption: 'Morning coffee terrace before the design workshop.',
  },
  {
    id: 'm2',
    source: SAMPLE_IMAGES.workspaceDesk,
    sender: 'Tariq Al-Mansoor',
    date: 'Dec 20, 2026',
    caption: 'Clean desk setup for the Telegramium sprint.',
  },
  {
    id: 'm3',
    source: SAMPLE_IMAGES.alpineSunset,
    sender: 'Elena Ivanova',
    date: 'Dec 19, 2026',
    caption: 'Golden hour reflection at the lake trail.',
  },
  {
    id: 'm4',
    source: SAMPLE_IMAGES.eveningBookshop,
    sender: 'Layla Farouk',
    date: 'Dec 17, 2026',
    caption: 'Rainy evening corner shop with warm lights.',
  },
  {
    id: 'm5',
    source: SAMPLE_IMAGES.desertDunes,
    sender: 'Omar Khaled',
    date: 'Dec 14, 2026',
    caption: 'Sunset palette study for the dark/amber accents.',
  },
  {
    id: 'm6',
    source: SAMPLE_IMAGES.harborNight,
    sender: 'Daniel Brooks',
    date: 'Dec 11, 2026',
    caption: 'Harbor skyline shot after the meetup.',
  },
];

export const DEFAULT_FILES: SharedFileItem[] = [
  { id: 'f1', name: 'Telegramium_UI_Spec_v2.pdf', size: '2.4 MB', date: 'Dec 21, 2026', ext: 'PDF', color: '#E15241' },
  { id: 'f2', name: 'Android_Spacing_Tokens.fig', size: '8.7 MB', date: 'Dec 19, 2026', ext: 'FIG', color: '#8E44AD' },
  { id: 'f3', name: 'Color_Contrast_Matrix.xlsx', size: '412 KB', date: 'Dec 16, 2026', ext: 'XLS', color: '#2E9D5B' },
  { id: 'f4', name: 'Sprint_Notes_Week4.docx', size: '185 KB', date: 'Dec 12, 2026', ext: 'DOC', color: '#2B7DE9' },
  { id: 'f5', name: 'Sample_Icons_Bundle.zip', size: '5.1 MB', date: 'Dec 08, 2026', ext: 'ZIP', color: '#E08E2A' },
];

export const DEFAULT_LINKS: SharedLinkItem[] = [
  {
    id: 'l1',
    title: 'Telegram for Android — Source Reference',
    url: 'https://github.com/TelegramMessenger/Telegram-Android',
    domain: 'github.com',
    snippet: 'Official Android client repository used as visual layout reference.',
    color: '#2AABEE',
  },
  {
    id: 'l2',
    title: 'Material Design 3 Color Roles',
    url: 'https://m3.material.io/styles/color/roles',
    domain: 'm3.material.io',
    snippet: 'Guidelines for surface hierarchy, dividers, and readable contrast.',
    color: '#5E4B8B',
  },
  {
    id: 'l3',
    title: 'React Navigation Stack Guide',
    url: 'https://reactnavigation.org/docs/native-stack-navigator',
    domain: 'reactnavigation.org',
    snippet: 'Native stack screen transitions and route parameter typing.',
    color: '#3D7E4A',
  },
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat_amina',
    kind: 'private',
    title: 'Amina Hassan',
    initials: 'AH',
    color: '#E17076',
    contactId: 'amina',
    pinned: true,
    unreadCount: 0,
    lastTime: '21:14',
    messages: [
      { id: 'a1', senderId: 'amina', text: 'Hey Tariq! Did you get a chance to check the new chat bubble spacing?', time: '21:08', dateLabel: 'Today' },
      { id: 'a2', senderId: 'me', text: 'Yes! Tightened the padding and matched Telegram Android tails and timestamps.', time: '21:10', read: true },
      { id: 'a3', senderId: 'amina', text: 'Love the pale green outgoing bubble with double green checks.', time: '21:11' },
      { id: 'a4', senderId: 'me', text: 'Just uploaded the café terrace photo to Shared Media too.', time: '21:12', read: true },
      { id: 'a5', senderId: 'amina', text: 'Looks crisp! Ready to review all 20 screens tomorrow morning.', time: '21:14' },
    ],
    media: DEFAULT_MEDIA,
    files: DEFAULT_FILES,
    links: DEFAULT_LINKS,
  },
  {
    id: 'chat_group_design',
    kind: 'group',
    title: 'Design Studio',
    initials: 'DS',
    color: '#4E8FD4',
    description: 'Daily UI reviews, Android spacing checks, icon feedback, and mobile prototypes for Telegramium.',
    memberIds: ['me', 'amina', 'daniel', 'elena', 'karim', 'nadia'],
    adminId: 'amina',
    pinned: false,
    unreadCount: 3,
    lastTime: '20:42',
    messages: [
      { id: 'g1', senderId: 'elena', text: 'Uploaded the lake sunset photo for the channel feed test.', time: '19:55', dateLabel: 'December 22' },
      { id: 'g2', senderId: 'daniel', text: 'The new accent switcher in Chat Appearance updates every bubble immediately.', time: '20:10' },
      { id: 'g3', senderId: 'me', text: 'Awesome! Keep checking dark mode contrast on secondary timestamps.', time: '20:18', read: true },
      { id: 'g4', senderId: 'karim', text: 'Checked on Android — the hairline dividers and green unread badges look spot on.', time: '20:31' },
      { id: 'g5', senderId: 'nadia', text: 'Sending the updated typography scale before standup!', time: '20:42' },
    ],
    media: DEFAULT_MEDIA.slice(0, 6),
    files: DEFAULT_FILES.slice(0, 4),
    links: DEFAULT_LINKS,
  },
  {
    id: 'chat_channel_tg',
    kind: 'channel',
    title: 'Telegramium News',
    initials: 'TN',
    color: '#2AABEE',
    description: 'Official updates, UI walkthroughs, release notes, and visual design snapshots from the Telegramium prototype.',
    publicLink: 't.me/telegramium_news',
    subscribers: 14820,
    muted: false,
    unreadCount: 1,
    lastTime: '18:30',
    messages: [
      {
        id: 'c1',
        senderId: 'chat_channel_tg',
        text: 'Welcome to Telegramium News! This prototype recreates the classic Telegram for Android experience across 20 connected screens with full light & dark theming, accent colors, and instant text scaling.',
        time: '14:10',
        dateLabel: 'December 22',
        views: 4210,
        reactions: [
          { emoji: '🔥', count: 148 },
          { emoji: '👍', count: 312, active: true },
          { emoji: '❤️', count: 94 },
        ],
      },
      {
        id: 'c2',
        senderId: 'chat_channel_tg',
        text: 'Golden hour sample broadcast — alpine lake sunset rendered locally for offline preview. Tap the header above to view channel info, public link, and notification controls.',
        time: '18:30',
        image: SAMPLE_IMAGES.alpineSunset,
        views: 6840,
        reactions: [
          { emoji: '😍', count: 274 },
          { emoji: '👏', count: 109 },
          { emoji: '⭐', count: 63 },
        ],
      },
    ],
    media: [DEFAULT_MEDIA[2], DEFAULT_MEDIA[0], DEFAULT_MEDIA[3]],
    files: DEFAULT_FILES.slice(0, 2),
    links: DEFAULT_LINKS.slice(0, 2),
  },
  {
    id: 'chat_elena',
    kind: 'private',
    title: 'Elena Ivanova',
    initials: 'EI',
    color: '#A695E7',
    contactId: 'elena',
    muted: true,
    unreadCount: 2,
    lastTime: '17:05',
    messages: [
      { id: 'e1', senderId: 'elena', text: 'Shared three golden-hour frames from the mountain hike.', time: '16:58', dateLabel: 'Today' },
      { id: 'e2', senderId: 'elena', text: 'Let me know which one works best for the channel banner!', time: '17:05' },
    ],
    media: DEFAULT_MEDIA.slice(1, 5),
    files: DEFAULT_FILES.slice(1, 4),
    links: DEFAULT_LINKS.slice(0, 2),
  },
  {
    id: 'chat_daniel',
    kind: 'private',
    title: 'Daniel Brooks',
    initials: 'DB',
    color: '#65AADD',
    contactId: 'daniel',
    unreadCount: 0,
    lastTime: 'Yesterday',
    messages: [
      { id: 'd1', senderId: 'me', text: 'Hey Daniel, did you test the phone number country selector?', time: '15:10', dateLabel: 'Yesterday', read: true },
      { id: 'd2', senderId: 'daniel', text: 'Yes, dialing code updates right away when switching countries.', time: '15:19' },
      { id: 'd3', senderId: 'me', text: 'Perfect, shipping the demo code 12345.', time: '15:21', read: true },
    ],
    media: DEFAULT_MEDIA.slice(2, 6),
    files: DEFAULT_FILES.slice(0, 3),
    links: DEFAULT_LINKS.slice(1),
  },
  {
    id: 'chat_layla',
    kind: 'private',
    title: 'Layla Farouk',
    initials: 'LF',
    color: '#EE7AAE',
    contactId: 'layla',
    muted: true,
    unreadCount: 0,
    lastTime: 'Dec 20',
    messages: [
      { id: 'l1', senderId: 'layla', text: 'Found the quietest bookshop in the old quarter during the rain.', time: '20:03', dateLabel: 'December 20' },
      { id: 'l2', senderId: 'me', text: 'Save the photo — adding it to our Shared Media gallery!', time: '20:14', read: true },
    ],
    media: DEFAULT_MEDIA,
    files: DEFAULT_FILES.slice(2),
    links: DEFAULT_LINKS,
  },
  {
    id: 'chat_omar',
    kind: 'private',
    title: 'Omar Khaled',
    initials: 'OK',
    color: '#E5A93C',
    contactId: 'omar',
    unreadCount: 0,
    lastTime: 'Dec 18',
    messages: [
      { id: 'o1', senderId: 'omar', text: 'Are we keeping everything on local state for the prototype?', time: '11:20', dateLabel: 'December 18' },
      { id: 'o2', senderId: 'me', text: 'Yep, zero backend — instant offline demo with fictional data.', time: '11:24', read: true },
    ],
    media: DEFAULT_MEDIA.slice(0, 4),
    files: DEFAULT_FILES.slice(0, 2),
    links: DEFAULT_LINKS.slice(0, 1),
  },
  {
    id: 'chat_karim',
    kind: 'private',
    title: 'Karim Nassar',
    initials: 'KN',
    color: '#7BC862',
    contactId: 'karim',
    unreadCount: 0,
    lastTime: 'Dec 16',
    messages: [
      { id: 'k1', senderId: 'karim', text: 'Let’s double-check the alphabetical Contacts headers later.', time: '09:45', dateLabel: 'December 16' },
    ],
    media: DEFAULT_MEDIA.slice(0, 3),
    files: DEFAULT_FILES.slice(0, 2),
    links: DEFAULT_LINKS.slice(0, 2),
  },
];

export function formatTimeNow(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function getContactById(id: string): Contact | undefined {
  return CONTACTS.find((c) => c.id === id);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
