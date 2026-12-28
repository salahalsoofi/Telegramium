import React, { createContext, useContext, useMemo, useState } from 'react';
import { AVATAR_COLORS, CURRENT_USER, DEFAULT_FILES, DEFAULT_LINKS, DEFAULT_MEDIA, INITIAL_CHATS, formatTimeNow, getInitials } from './data';
import { AppTheme, ThemeMode, buildTheme } from './theme';
import { Chat, Message } from './types';

interface AppContextValue {
  theme: AppTheme;
  themeMode: ThemeMode;
  accentId: string;
  fontSize: number;
  setThemeMode: (mode: ThemeMode) => void;
  setAccentId: (id: string) => void;
  setFontSize: (size: number) => void;
  userPhone: string;
  setUserPhone: (phone: string) => void;
  chats: Chat[];
  sendMessage: (chatId: string, text: string) => void;
  toggleMute: (chatId: string) => void;
  markChatRead: (chatId: string) => void;
  toggleReaction: (chatId: string, messageId: string, emoji: string) => void;
  getOrCreatePrivateChat: (contactId: string, name: string, initials: string, color: string, avatar?: any) => string;
  createGroup: (name: string, memberIds: string[], color: string) => string;
  updateGroupName: (chatId: string, name: string) => void;
  updateGroupMembers: (chatId: string, memberIds: string[]) => void;
  createChannel: (name: string, description: string, color: string) => string;
  postToChannel: (chatId: string, text: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [accentId, setAccentId] = useState<string>('blue');
  const [fontSize, setFontSize] = useState<number>(15);
  const [userPhone, setUserPhone] = useState<string>(CURRENT_USER.phone);
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);

  const theme = useMemo(() => buildTheme(themeMode, accentId, fontSize), [themeMode, accentId, fontSize]);

  const sendMessage = (chatId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = formatTimeNow();
    const msg: Message = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      senderId: 'me',
      text: clean,
      time: now,
      read: false,
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? { ...c, messages: [...c.messages, msg], lastTime: now, unreadCount: 0 }
          : c
      )
    );
  };

  const toggleMute = (chatId: string) => {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, muted: !c.muted } : c)));
  };

  const markChatRead = (chatId: string) => {
    setChats((prev) => prev.map((c) => (c.id === chatId && c.unreadCount > 0 ? { ...c, unreadCount: 0 } : c)));
  };

  const toggleReaction = (chatId: string, messageId: string, emoji: string) => {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== messageId || !m.reactions) return m;
            return {
              ...m,
              reactions: m.reactions.map((r) =>
                r.emoji === emoji
                  ? { ...r, active: !r.active, count: r.active ? r.count - 1 : r.count + 1 }
                  : r
              ),
            };
          }),
        };
      })
    );
  };

  const getOrCreatePrivateChat = (contactId: string, name: string, initials: string, color: string, avatar?: any) => {
    const existing = chats.find((c) => c.kind === 'private' && c.contactId === contactId);
    if (existing) return existing.id;
    const id = `chat_${contactId}`;
    const created: Chat = {
      id,
      kind: 'private',
      title: name,
      initials,
      color,
      avatar,
      contactId,
      unreadCount: 0,
      lastTime: formatTimeNow(),
      messages: [
        { id: `init_${contactId}`, senderId: contactId, text: `Hi Seven7th! Start a conversation here.`, time: formatTimeNow(), dateLabel: 'Today' },
      ],
      media: DEFAULT_MEDIA.slice(0, 4),
      files: DEFAULT_FILES.slice(0, 3),
      links: DEFAULT_LINKS.slice(0, 2),
    };
    setChats((prev) => [created, ...prev]);
    return id;
  };

  const createGroup = (name: string, memberIds: string[], color: string) => {
    const id = `group_${Date.now()}`;
    const now = formatTimeNow();
    const created: Chat = {
      id,
      kind: 'group',
      title: name.trim(),
      initials: getInitials(name),
      color: color || AVATAR_COLORS[3],
      description: 'New Telegramium group chat.',
      memberIds: ['me', ...memberIds],
      adminId: 'me',
      unreadCount: 0,
      lastTime: now,
      messages: [
        { id: `gm_${Date.now()}`, senderId: 'me', text: `Created the group "${name.trim()}"`, time: now, dateLabel: 'Today', read: true },
      ],
      media: DEFAULT_MEDIA.slice(0, 3),
      files: DEFAULT_FILES.slice(0, 2),
      links: DEFAULT_LINKS.slice(0, 2),
    };
    setChats((prev) => [created, ...prev]);
    return id;
  };

  const updateGroupName = (chatId: string, name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title: clean, initials: getInitials(clean) } : c))
    );
  };

  const updateGroupMembers = (chatId: string, memberIds: string[]) => {
    const unique = Array.from(new Set(['me', ...memberIds]));
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, memberIds: unique } : c)));
  };

  const createChannel = (name: string, description: string, color: string) => {
    const id = `channel_${Date.now()}`;
    const now = formatTimeNow();
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'new_channel';
    const created: Chat = {
      id,
      kind: 'channel',
      title: name.trim(),
      initials: getInitials(name),
      color: color || AVATAR_COLORS[3],
      description: description.trim() || 'Broadcast channel created in Telegramium.',
      publicLink: `t.me/${slug}`,
      subscribers: 1,
      isOwner: true,
      unreadCount: 0,
      lastTime: now,
      messages: [
        {
          id: `cm_${Date.now()}`,
          senderId: id,
          text: description.trim() || `Welcome to ${name.trim()}! Broadcast messages sent here reach every subscriber.`,
          time: now,
          dateLabel: 'Today',
          views: 1,
          reactions: [{ emoji: '👍', count: 1, active: true }, { emoji: '🔥', count: 0 }],
        },
      ],
      media: DEFAULT_MEDIA.slice(2, 4),
      files: DEFAULT_FILES.slice(0, 1),
      links: DEFAULT_LINKS.slice(0, 1),
    };
    setChats((prev) => [created, ...prev]);
    return id;
  };

  const postToChannel = (chatId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = formatTimeNow();
    const post: Message = {
      id: `cp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      senderId: chatId,
      text: clean,
      time: now,
      views: 1,
      reactions: [
        { emoji: '👍', count: 0 },
        { emoji: '🔥', count: 0 },
        { emoji: '❤️', count: 0 },
      ],
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, messages: [...c.messages, post], lastTime: now } : c
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        themeMode,
        accentId,
        fontSize,
        setThemeMode,
        setAccentId,
        setFontSize,
        userPhone,
        setUserPhone,
        chats,
        sendMessage,
        toggleMute,
        markChatRead,
        toggleReaction,
        getOrCreatePrivateChat,
        createGroup,
        updateGroupName,
        updateGroupMembers,
        createChannel,
        postToChannel,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
