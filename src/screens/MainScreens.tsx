import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, CheckMarks, HeaderBar } from '../components/Shared';
import { CONTACTS, CURRENT_USER, getContactById } from '../data';
import { useApp } from '../store';
import { Chat, Contact, RootStackParamList } from '../types';

function openChatByKind(navigation: any, chat: Chat) {
  if (chat.kind === 'group') navigation.navigate('GroupChat', { chatId: chat.id });
  else if (chat.kind === 'channel') navigation.navigate('ChannelFeed', { chatId: chat.id });
  else navigation.navigate('PrivateChat', { chatId: chat.id });
}

export function ChatListScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'ChatList'>) {
  const { theme, themeMode, setThemeMode, chats, userPhone, markChatRead } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const sortedChats = useMemo(
    () => [...chats].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))),
    [chats]
  );

  const renderPreview = (chat: Chat) => {
    const last = chat.messages[chat.messages.length - 1];
    if (!last) return 'No messages yet';
    if (chat.kind === 'group' && last.senderId !== 'me') {
      const sender = getContactById(last.senderId);
      return `${sender?.name.split(' ')[0] ?? 'Member'}: ${last.text}`;
    }
    if (last.image && !last.text) return 'Photo';
    return last.text;
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar
        theme={theme}
        title="Telegram"
        leftIcon="menu"
        onLeftPress={() => setDrawerOpen(true)}
        right={
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              testID="open-search-btn"
              onPress={() => navigation.navigate('GlobalSearch')}
              style={styles.iconBtn}
              accessibilityLabel="Search"
            >
              <Ionicons name="search" size={22} color={theme.headerText} />
            </TouchableOpacity>
          </View>
        }
      />

      <FlatList
        data={sortedChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const last = item.messages[item.messages.length - 1];
          const contact = item.contactId ? getContactById(item.contactId) : undefined;
          return (
            <TouchableOpacity
              onPress={() => {
                markChatRead(item.id);
                openChatByKind(navigation, item);
              }}
              style={[styles.chatRow, { backgroundColor: theme.surface }]}
            >
              <Avatar
                initials={item.initials}
                color={item.color}
                image={item.avatar ?? contact?.avatar}
                size={52}
                online={item.kind === 'private' && Boolean(contact?.online)}
                badgeColor={theme.surface}
                icon={item.kind === 'channel' ? 'megaphone' : undefined}
              />
              <View style={[styles.chatMeta, { borderBottomColor: theme.divider }]}>
                <View style={styles.rowBetween}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: 8 }}>
                    {item.kind === 'group' && (
                      <Ionicons name="people" size={14} color={theme.subText} style={{ marginRight: 4 }} />
                    )}
                    {item.kind === 'channel' && (
                      <Ionicons name="megaphone-outline" size={14} color={theme.subText} style={{ marginRight: 4 }} />
                    )}
                    <Text style={{ color: theme.text, fontSize: 16, fontWeight: '600' }} numberOfLines={1}>
                      {item.title}
                    </Text>
                    {item.muted && (
                      <Ionicons name="volume-mute" size={14} color={theme.metaText} style={{ marginLeft: 5 }} />
                    )}
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {last?.senderId === 'me' && (
                      <CheckMarks read={last.read} color={last.read ? theme.checkRead : theme.metaText} />
                    )}
                    <Text style={{ color: theme.metaText, fontSize: 12, marginLeft: 3 }}>
                      {item.lastTime}
                    </Text>
                  </View>
                </View>

                <View style={[styles.rowBetween, { marginTop: 4 }]}>
                  <Text
                    style={{ color: theme.subText, fontSize: 14, flex: 1, paddingRight: 10 }}
                    numberOfLines={1}
                  >
                    {renderPreview(item)}
                  </Text>
                  {item.unreadCount > 0 ? (
                    <View
                      style={{
                        minWidth: 22,
                        height: 22,
                        borderRadius: 11,
                        paddingHorizontal: 6,
                        backgroundColor: item.muted ? theme.mutedBadge : theme.unreadBadge,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>
                        {item.unreadCount}
                      </Text>
                    </View>
                  ) : item.pinned ? (
                    <Ionicons name="pin" size={16} color={theme.metaText} />
                  ) : null}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        testID="fab-compose"
        onPress={() => navigation.navigate('NewMessage')}
        style={[styles.fab, { backgroundColor: theme.fabBg, bottom: Math.max(20, insets.bottom + 14) }]}
        accessibilityLabel="New message"
      >
        <Ionicons name="pencil" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Telegram Android slide-over drawer */}
      <Modal visible={drawerOpen} transparent animationType="fade" onRequestClose={() => setDrawerOpen(false)}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <View style={[styles.drawer, { backgroundColor: theme.surface }]}>
            <View
              style={{
                backgroundColor: theme.headerBg,
                paddingTop: insets.top + 20,
                paddingHorizontal: 18,
                paddingBottom: 16,
              }}
            >
              <View style={styles.rowBetween}>
                <Avatar initials={CURRENT_USER.initials} color={CURRENT_USER.color} size={58} />
                <TouchableOpacity
                  onPress={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
                  style={styles.iconBtn}
                  accessibilityLabel="Toggle theme"
                >
                  <Ionicons name={themeMode === 'light' ? 'moon' : 'sunny'} size={22} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '600', marginTop: 14 }}>
                {CURRENT_USER.name}
              </Text>
              <Text style={{ color: theme.headerSub, fontSize: 13, marginTop: 2 }}>{userPhone}</Text>
            </View>

            <View style={{ paddingTop: 8 }}>
              <DrawerItem
                theme={theme}
                icon="people-outline"
                label="New Group"
                onPress={() => {
                  setDrawerOpen(false);
                  navigation.navigate('NewGroupMembers');
                }}
              />
              <DrawerItem
                theme={theme}
                icon="megaphone-outline"
                label="New Channel"
                onPress={() => {
                  setDrawerOpen(false);
                  navigation.navigate('NewChannel');
                }}
              />
              <DrawerItem
                theme={theme}
                icon="person-outline"
                label="Contacts"
                onPress={() => {
                  setDrawerOpen(false);
                  navigation.navigate('Contacts');
                }}
              />
              <View style={{ height: 1, backgroundColor: theme.divider, marginVertical: 6 }} />
              <DrawerItem
                theme={theme}
                icon="settings-outline"
                label="Settings"
                onPress={() => {
                  setDrawerOpen(false);
                  navigation.navigate('Settings');
                }}
              />
              <DrawerItem
                theme={theme}
                icon="color-palette-outline"
                label="Chat Appearance"
                onPress={() => {
                  setDrawerOpen(false);
                  navigation.navigate('ChatAppearance');
                }}
              />
            </View>
          </View>
          <TouchableOpacity
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.42)' }}
            activeOpacity={1}
            onPress={() => setDrawerOpen(false)}
          />
        </View>
      </Modal>
    </View>
  );
}

function DrawerItem({
  theme,
  icon,
  label,
  onPress,
}: {
  theme: any;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.drawerItem}>
      <Ionicons name={icon} size={23} color={theme.subText} style={{ width: 34 }} />
      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '500', marginLeft: 10 }}>{label}</Text>
    </TouchableOpacity>
  );
}

export function GlobalSearchScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'GlobalSearch'>) {
  const { theme, chats } = useApp();
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();
  const q = query.trim().toLowerCase();

  const matchingChats = useMemo(
    () => (q ? chats.filter((c) => c.title.toLowerCase().includes(q)) : chats.slice(0, 4)),
    [chats, q]
  );

  const matchingMessages = useMemo(() => {
    const res: { chat: Chat; id: string; text: string; time: string }[] = [];
    for (const c of chats) {
      for (const m of c.messages) {
        if (!q || m.text.toLowerCase().includes(q)) {
          res.push({ chat: c, id: `${c.id}_${m.id}`, text: m.text, time: m.time });
        }
      }
    }
    return q ? res : res.slice(0, 5);
  }, [chats, q]);

  const sections = useMemo(() => {
    const list: { title: string; type: 'chats' | 'messages'; data: any[] }[] = [];
    if (matchingChats.length) list.push({ title: 'Chats', type: 'chats', data: matchingChats });
    if (matchingMessages.length) list.push({ title: 'Messages', type: 'messages', data: matchingMessages });
    return list;
  }, [matchingChats, matchingMessages]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <View
        style={{
          backgroundColor: theme.headerBg,
          paddingTop: insets.top,
          height: 56 + insets.top,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 6,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={24} color={theme.headerText} />
        </TouchableOpacity>
        <TextInput
          testID="global-search-input"
          value={query}
          onChangeText={setQuery}
          placeholder="Search chats and messages..."
          placeholderTextColor={theme.headerSub}
          autoFocus
          style={{ flex: 1, color: theme.headerText, fontSize: 17, paddingHorizontal: 8 }}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.iconBtn}>
            <Ionicons name="close" size={22} color={theme.headerText} />
          </TouchableOpacity>
        )}
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 64 }}>
            <Ionicons name="search-outline" size={44} color={theme.metaText} />
            <Text style={{ color: theme.subText, fontSize: 15, marginTop: 10 }}>
              No results found for “{query}”
            </Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={{ backgroundColor: theme.sectionBg, paddingHorizontal: 16, paddingVertical: 6 }}>
            <Text style={{ color: theme.sectionTitle, fontSize: 13, fontWeight: '700' }}>
              {section.title}
            </Text>
          </View>
        )}
        renderItem={({ item, section }) => {
          if (section.type === 'chats') {
            const c = item as Chat;
            return (
              <TouchableOpacity
                onPress={() => openChatByKind(navigation, c)}
                style={[styles.chatRow, { backgroundColor: theme.surface }]}
              >
                <Avatar initials={c.initials} color={c.color} image={c.avatar} size={44} />
                <View style={[styles.chatMeta, { borderBottomColor: theme.divider }]}>
                  <Text style={{ color: theme.text, fontSize: 16, fontWeight: '600' }}>{c.title}</Text>
                  <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>
                    {c.kind === 'channel'
                      ? `${c.subscribers?.toLocaleString() ?? 0} subscribers`
                      : c.kind === 'group'
                      ? `${c.memberIds?.length ?? 0} members`
                      : 'Private chat'}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              onPress={() => openChatByKind(navigation, item.chat)}
              style={[styles.chatRow, { backgroundColor: theme.surface }]}
            >
              <Avatar initials={item.chat.initials} color={item.chat.color} image={item.chat.avatar} size={44} />
              <View style={[styles.chatMeta, { borderBottomColor: theme.divider }]}>
                <View style={styles.rowBetween}>
                  <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>
                    {item.chat.title}
                  </Text>
                  <Text style={{ color: theme.metaText, fontSize: 12 }}>{item.time}</Text>
                </View>
                <Text style={{ color: theme.subText, fontSize: 14, marginTop: 2 }} numberOfLines={2}>
                  {item.text}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

function groupContactsAlphabetically(list: Contact[]) {
  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name));
  const map: Record<string, Contact[]> = {};
  for (const c of sorted) {
    const k = c.name[0].toUpperCase();
    map[k] = map[k] ? [...map[k], c] : [c];
  }
  return Object.keys(map)
    .sort()
    .map((letter) => ({ title: letter, data: map[letter] }));
}

export function ContactsScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Contacts'>) {
  const { theme, getOrCreatePrivateChat } = useApp();
  const sections = useMemo(() => groupContactsAlphabetically(CONTACTS), []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar theme={theme} title="Contacts" subtitle={`${CONTACTS.length} contacts`} onBack={() => navigation.goBack()} />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={{ backgroundColor: theme.sectionBg, paddingHorizontal: 18, paddingVertical: 5 }}>
            <Text style={{ color: theme.sectionTitle, fontSize: 13, fontWeight: '700' }}>
              {section.title}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              const chatId = getOrCreatePrivateChat(item.id, item.name, item.initials, item.color, item.avatar);
              navigation.navigate('PrivateChat', { chatId });
            }}
            style={styles.contactRow}
          >
            <Avatar initials={item.initials} color={item.color} image={item.avatar} size={46} online={item.online} badgeColor={theme.surface} />
            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>{item.name}</Text>
              <Text style={{ color: item.online ? theme.online : theme.subText, fontSize: 13, marginTop: 2 }}>
                {item.status}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

export function NewMessageScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'NewMessage'>) {
  const { theme, getOrCreatePrivateChat } = useApp();
  const sorted = useMemo(() => [...CONTACTS].sort((a, b) => a.name.localeCompare(b.name)), []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar theme={theme} title="New Message" onBack={() => navigation.goBack()} />
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <TouchableOpacity
              testID="new-group-action"
              onPress={() => navigation.navigate('NewGroupMembers')}
              style={styles.actionRow}
            >
              <Ionicons name="people-outline" size={24} color={theme.subText} style={{ width: 34 }} />
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500', marginLeft: 10 }}>
                New Group
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              testID="new-channel-action"
              onPress={() => navigation.navigate('NewChannel')}
              style={styles.actionRow}
            >
              <Ionicons name="megaphone-outline" size={24} color={theme.subText} style={{ width: 34 }} />
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500', marginLeft: 10 }}>
                New Channel
              </Text>
            </TouchableOpacity>
            <View style={{ backgroundColor: theme.sectionBg, paddingHorizontal: 16, paddingVertical: 6 }}>
              <Text style={{ color: theme.sectionTitle, fontSize: 13, fontWeight: '700' }}>Contacts</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              const chatId = getOrCreatePrivateChat(item.id, item.name, item.initials, item.color, item.avatar);
              navigation.navigate('PrivateChat', { chatId });
            }}
            style={styles.contactRow}
          >
            <Avatar initials={item.initials} color={item.color} image={item.avatar} size={46} online={item.online} badgeColor={theme.surface} />
            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>{item.name}</Text>
              <Text style={{ color: item.online ? theme.online : theme.subText, fontSize: 13, marginTop: 2 }}>
                {item.status}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  iconBtn: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  chatRow: { flexDirection: 'row', alignItems: 'center', paddingLeft: 12 },
  chatMeta: {
    flex: 1,
    paddingVertical: 11,
    paddingRight: 14,
    marginLeft: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  fab: {
    position: 'absolute',
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.28,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  drawer: { width: 288, height: '100%' },
  drawerItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 13 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 9 },
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 13 },
});
