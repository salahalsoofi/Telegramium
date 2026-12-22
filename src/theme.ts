export type ThemeMode = 'light' | 'dark';

export interface AccentOption {
  id: string;
  name: string;
  primary: string;
  headerLight: string;
  outgoingLight: string;
  outgoingDark: string;
  checkLight: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  {
    id: 'blue',
    name: 'Telegram Blue',
    primary: '#2AABEE',
    headerLight: '#517DA2',
    outgoingLight: '#EEFFDE',
    outgoingDark: '#2B5278',
    checkLight: '#4FAE4E',
  },
  {
    id: 'teal',
    name: 'Ocean Teal',
    primary: '#1FA3A8',
    headerLight: '#2E7D82',
    outgoingLight: '#E0F7F4',
    outgoingDark: '#1F4E54',
    checkLight: '#249A8E',
  },
  {
    id: 'green',
    name: 'Emerald',
    primary: '#43A047',
    headerLight: '#3D7E4A',
    outgoingLight: '#E4F9E1',
    outgoingDark: '#254D32',
    checkLight: '#3D9C42',
  },
  {
    id: 'purple',
    name: 'Amethyst',
    primary: '#7E57C2',
    headerLight: '#5E4B8B',
    outgoingLight: '#F0E9FB',
    outgoingDark: '#3E2F63',
    checkLight: '#7E57C2',
  },
  {
    id: 'orange',
    name: 'Amber',
    primary: '#EF6C00',
    headerLight: '#B85D19',
    outgoingLight: '#FFF0DD',
    outgoingDark: '#5A361C',
    checkLight: '#D86A14',
  },
  {
    id: 'rose',
    name: 'Coral Rose',
    primary: '#E04E6D',
    headerLight: '#A8445D',
    outgoingLight: '#FCE7EC',
    outgoingDark: '#5C2637',
    checkLight: '#D44767',
  },
];

export interface AppTheme {
  mode: ThemeMode;
  accent: AccentOption;
  fontSize: number;
  headerBg: string;
  headerText: string;
  headerSub: string;
  bg: string;
  surface: string;
  sectionBg: string;
  divider: string;
  text: string;
  subText: string;
  metaText: string;
  incomingBubble: string;
  outgoingBubble: string;
  bubbleTimeIn: string;
  bubbleTimeOut: string;
  checkRead: string;
  checkSent: string;
  unreadBadge: string;
  mutedBadge: string;
  fabBg: string;
  link: string;
  inputBg: string;
  datePillBg: string;
  sectionTitle: string;
  online: string;
  danger: string;
  reactionBg: string;
  reactionActiveBg: string;
  chipBg: string;
  wallpaper: number;
}

const WALLPAPER_LIGHT = require('../assets/wallpaper-light.png');
const WALLPAPER_DARK = require('../assets/wallpaper-dark.png');

export function buildTheme(mode: ThemeMode, accentId: string, fontSize: number): AppTheme {
  const accent = ACCENT_OPTIONS.find((a) => a.id === accentId) ?? ACCENT_OPTIONS[0];
  if (mode === 'dark') {
    return {
      mode,
      accent,
      fontSize,
      headerBg: '#17212B',
      headerText: '#FFFFFF',
      headerSub: '#7F8B99',
      bg: '#0E1621',
      surface: '#17212B',
      sectionBg: '#0E1621',
      divider: '#101921',
      text: '#F5F7FA',
      subText: '#8A96A3',
      metaText: '#6C7883',
      incomingBubble: '#182533',
      outgoingBubble: accent.outgoingDark,
      bubbleTimeIn: '#768899',
      bubbleTimeOut: '#9AB8D3',
      checkRead: '#64B5F6',
      checkSent: '#8BA8C4',
      unreadBadge: accent.primary,
      mutedBadge: '#3E546A',
      fabBg: accent.primary,
      link: accent.primary,
      inputBg: '#242F3D',
      datePillBg: 'rgba(15, 25, 36, 0.72)',
      sectionTitle: accent.primary,
      online: accent.primary,
      danger: '#EF5350',
      reactionBg: 'rgba(255,255,255,0.08)',
      reactionActiveBg: accent.primary,
      chipBg: '#233040',
      wallpaper: WALLPAPER_DARK,
    };
  }
  return {
    mode,
    accent,
    fontSize,
    headerBg: accent.headerLight,
    headerText: '#FFFFFF',
    headerSub: '#D6E4F0',
    bg: '#F0F2F5',
    surface: '#FFFFFF',
    sectionBg: '#F0F0F0',
    divider: '#E6E6E6',
    text: '#222D3A',
    subText: '#6D7885',
    metaText: '#8A949E',
    incomingBubble: '#FFFFFF',
    outgoingBubble: accent.outgoingLight,
    bubbleTimeIn: '#8E99A2',
    bubbleTimeOut: '#5DA65D',
    checkRead: accent.checkLight,
    checkSent: '#6D9E6D',
    unreadBadge: '#4ECC5E',
    mutedBadge: '#C6C9CC',
    fabBg: accent.primary,
    link: accent.primary,
    inputBg: '#F4F5F7',
    datePillBg: 'rgba(20, 40, 26, 0.34)',
    sectionTitle: accent.headerLight,
    online: accent.primary,
    danger: '#D93B3B',
    reactionBg: 'rgba(0,0,0,0.06)',
    reactionActiveBg: accent.primary,
    chipBg: '#E7EEF4',
    wallpaper: WALLPAPER_LIGHT,
  };
}
