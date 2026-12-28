import { ImageSourcePropType } from 'react-native';

export type ChatKind = 'private' | 'group' | 'channel';

export interface Country {
  code: string;
  name: string;
  dial: string;
  flag: string;
}

export interface Contact {
  id: string;
  name: string;
  initials: string;
  color: string;
  avatar?: ImageSourcePropType;
  status: string;
  online: boolean;
  username: string;
  phone: string;
  bio: string;
}

export interface Message {
  id: string;
  senderId: string; // 'me' or contact id or channel id
  text: string;
  time: string;
  dateLabel?: string;
  read?: boolean;
  image?: ImageSourcePropType;
  views?: number;
  reactions?: { emoji: string; count: number; active?: boolean }[];
}

export interface SharedMediaItem {
  id: string;
  source: ImageSourcePropType;
  sender: string;
  date: string;
  caption?: string;
}

export interface SharedFileItem {
  id: string;
  name: string;
  size: string;
  date: string;
  ext: string;
  color: string;
}

export interface SharedLinkItem {
  id: string;
  title: string;
  url: string;
  domain: string;
  snippet: string;
  color: string;
}

export interface Chat {
  id: string;
  kind: ChatKind;
  title: string;
  initials: string;
  color: string;
  avatar?: ImageSourcePropType;
  contactId?: string;
  description?: string;
  publicLink?: string;
  memberIds?: string[];
  adminId?: string;
  subscribers?: number;
  isOwner?: boolean;
  pinned?: boolean;
  muted?: boolean;
  unreadCount: number;
  lastTime: string;
  messages: Message[];
  media: SharedMediaItem[];
  files: SharedFileItem[];
  links: SharedLinkItem[];
}

export type RootStackParamList = {
  Welcome: undefined;
  PhoneNumber: undefined;
  VerificationCode: { phoneDisplay: string; rawPhone: string; dialCode: string };
  ChatList: undefined;
  GlobalSearch: undefined;
  Contacts: undefined;
  NewMessage: undefined;
  PrivateChat: { chatId: string };
  ContactProfile: { chatId: string; contactId: string };
  SharedMedia: { chatId: string; title: string };
  MediaViewer: { chatId: string; initialIndex: number };
  GroupChat: { chatId: string };
  GroupInfo: { chatId: string };
  NewGroupMembers: undefined;
  NewGroupDetails: { memberIds: string[] };
  ChannelFeed: { chatId: string };
  ChannelInfo: { chatId: string };
  NewChannel: undefined;
  Settings: undefined;
  ChatAppearance: undefined;
};
