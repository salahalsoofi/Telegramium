import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, ChatWallpaper, ComposerBar, DatePill, HeaderBar, MessageBubble } from '../components/Shared';
import { getContactById } from '../data';
import { useApp } from '../store';
import { RootStackParamList } from '../types';

export function PrivateChatScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'PrivateChat'>) {
  const { theme, chats, sendMessage } = useApp();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList>(null);
  const chat = chats.find((c) => c.id === route.params.chatId);
  const contact = chat?.contactId ? getContactById(chat.contactId) : undefined;

  if (!chat) return null;

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(chat.id, draft);
    setDraft('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <HeaderBar
        theme={theme}
        title={chat.title}
        subtitle={contact?.status ?? 'online'}
        onBack={() => navigation.goBack()}
        avatar={
          <Avatar
            initials={chat.initials}
            color={chat.color}
            image={chat.avatar ?? contact?.avatar}
            size={38}
            online={contact?.online}
            badgeColor={theme.headerBg}
          />
        }
        onTitlePress={() =>
          contact && navigation.navigate('ContactProfile', { chatId: chat.id, contactId: contact.id })
        }
        right={
          <TouchableOpacity
            onPress={() =>
              contact && navigation.navigate('ContactProfile', { chatId: chat.id, contactId: contact.id })
            }
            style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}
            accessibilityLabel="Contact profile"
          >
            <Ionicons name="ellipsis-vertical" size={20} color={theme.headerText} />
          </TouchableOpacity>
        }
      />
      <ChatWallpaper theme={theme}>
        <FlatList
          ref={listRef}
          data={chat.messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item }) => (
            <View>
              {item.dateLabel && <DatePill theme={theme} label={item.dateLabel} />}
              <MessageBubble theme={theme} message={item} isOutgoing={item.senderId === 'me'} />
            </View>
          )}
        />
        <ComposerBar theme={theme} value={draft} onChangeText={setDraft} onSend={handleSend} />
      </ChatWallpaper>
    </KeyboardAvoidingView>
  );
}

export function ContactProfileScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'ContactProfile'>) {
  const { theme, chats, toggleMute } = useApp();
  const chat = chats.find((c) => c.id === route.params.chatId);
  const contact = getContactById(route.params.contactId);
  if (!chat || !contact) return null;

  const notificationsOn = !chat.muted;

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="Profile" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.profileHero, { backgroundColor: theme.headerBg }]}>
          <Avatar initials={contact.initials} color={contact.color} image={contact.avatar} size={74} />
          <View style={{ marginLeft: 18, flex: 1 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '600' }}>{contact.name}</Text>
            <Text style={{ color: theme.headerSub, fontSize: 14, marginTop: 3 }}>{contact.status}</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.cardTitle, { color: theme.sectionTitle }]}>Info</Text>
          <View style={[styles.infoRow, { borderBottomColor: theme.divider }]}>
            <Text style={{ color: theme.text, fontSize: 16 }}>{contact.phone}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Mobile</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomColor: theme.divider }]}>
            <Text style={{ color: theme.link, fontSize: 16 }}>{contact.username}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Username</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={{ color: theme.text, fontSize: 15, lineHeight: 21 }}>{contact.bio}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Bio</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <View style={styles.switchRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="notifications-outline" size={22} color={theme.subText} />
              <View style={{ marginLeft: 14 }}>
                <Text style={{ color: theme.text, fontSize: 16 }}>Notifications</Text>
                <Text style={{ color: theme.subText, fontSize: 13 }}>
                  {notificationsOn ? 'On' : 'Muted'}
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsOn}
              onValueChange={() => toggleMute(chat.id)}
              trackColor={{ true: theme.accent.primary, false: theme.divider }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <TouchableOpacity
            testID="open-shared-media-btn"
            onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id, title: contact.name })}
            style={[styles.menuRow, { borderBottomColor: theme.divider }]}
          >
            <Ionicons name="images-outline" size={22} color={theme.subText} />
            <Text style={{ color: theme.text, fontSize: 16, marginLeft: 14, flex: 1 }}>Shared Media</Text>
            <Text style={{ color: theme.subText, fontSize: 14, marginRight: 6 }}>
              {chat.media.length + chat.files.length + chat.links.length}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.metaText} />
          </TouchableOpacity>
          <TouchableOpacity
            testID="return-to-chat-btn"
            onPress={() => navigation.goBack()}
            style={styles.menuRow}
          >
            <Ionicons name="chatbubble-outline" size={22} color={theme.accent.primary} />
            <Text style={{ color: theme.accent.primary, fontSize: 16, fontWeight: '500', marginLeft: 14 }}>
              Back to Conversation
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

type MediaTab = 'Media' | 'Files' | 'Links';

export function SharedMediaScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'SharedMedia'>) {
  const { theme, chats } = useApp();
  const [tab, setTab] = useState<MediaTab>('Media');
  const chat = chats.find((c) => c.id === route.params.chatId);
  if (!chat) return null;

  const cellSize = Math.floor((Dimensions.get('window').width - 8) / 3);

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar theme={theme} title={route.params.title} subtitle="Shared media" onBack={() => navigation.goBack()} />
      <View style={[styles.tabBar, { backgroundColor: theme.headerBg }]}>
        {(['Media', 'Files', 'Links'] as MediaTab[]).map((t) => {
          const active = tab === t;
          return (
            <TouchableOpacity
              key={t}
              testID={`tab-${t.toLowerCase()}`}
              onPress={() => setTab(t)}
              style={[
                styles.tabBtn,
                active && { borderBottomWidth: 3, borderBottomColor: '#FFFFFF' },
              ]}
            >
              <Text style={{ color: active ? '#FFFFFF' : theme.headerSub, fontSize: 14, fontWeight: '600' }}>
                {t}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {tab === 'Media' && (
        <FlatList
          data={chat.media}
          numColumns={3}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 2 }}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              testID={`media-thumb-${index}`}
              onPress={() => navigation.navigate('MediaViewer', { chatId: chat.id, initialIndex: index })}
              style={{ margin: 1 }}
            >
              <Image source={item.source} style={{ width: cellSize, height: cellSize }} resizeMode="cover" />
            </TouchableOpacity>
          )}
        />
      )}

      {tab === 'Files' && (
        <FlatList
          data={chat.files}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.fileRow, { borderBottomColor: theme.divider }]}>
              <View style={[styles.fileBadge, { backgroundColor: item.color }]}>
                <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>{item.ext}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={{ color: theme.text, fontSize: 15, fontWeight: '500' }} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>
                  {item.size} · {item.date}
                </Text>
              </View>
              <Ionicons name="download-outline" size={20} color={theme.metaText} />
            </View>
          )}
        />
      )}

      {tab === 'Links' && (
        <FlatList
          data={chat.links}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.linkRow, { borderBottomColor: theme.divider }]}>
              <View style={[styles.linkIcon, { backgroundColor: item.color }]}>
                <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700' }}>
                  {item.domain[0].toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }} numberOfLines={2}>
                  {item.snippet}
                </Text>
                <Text style={{ color: theme.link, fontSize: 12, marginTop: 3 }} numberOfLines={1}>
                  {item.url}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

export function MediaViewerScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'MediaViewer'>) {
  const { chats } = useApp();
  const insets = useSafeAreaInsets();
  const chat = chats.find((c) => c.id === route.params.chatId);
  const items = chat?.media ?? [];
  const [index, setIndex] = useState(Math.min(route.params.initialIndex, Math.max(0, items.length - 1)));
  const current = items[index];
  if (!current) return null;

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 8,
          paddingBottom: 10,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.65)',
          zIndex: 10,
        }}
      >
        <TouchableOpacity
          testID="viewer-back-btn"
          onPress={() => navigation.goBack()}
          style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 4 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>{current.sender}</Text>
          <Text style={{ color: '#B8C2CC', fontSize: 12 }}>
            {current.date} · {index + 1} of {items.length}
          </Text>
        </View>
      </View>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Image source={current.source} style={{ width: '100%', height: '82%' }} resizeMode="contain" />
        {items.length > 1 && (
          <View style={styles.viewerArrows}>
            <TouchableOpacity
              testID="viewer-prev-btn"
              disabled={index === 0}
              onPress={() => setIndex((i) => Math.max(0, i - 1))}
              style={[styles.arrowPill, { opacity: index === 0 ? 0.3 : 0.85 }]}
            >
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              testID="viewer-next-btn"
              disabled={index === items.length - 1}
              onPress={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
              style={[styles.arrowPill, { opacity: index === items.length - 1 ? 0.3 : 0.85 }]}
            >
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View
        style={{
          paddingHorizontal: 18,
          paddingTop: 12,
          paddingBottom: Math.max(20, insets.bottom + 10),
          backgroundColor: 'rgba(0,0,0,0.72)',
        }}
      >
        {current.caption ? (
          <Text style={{ color: '#FFFFFF', fontSize: 15, lineHeight: 21 }}>{current.caption}</Text>
        ) : null}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginTop: 10, alignSelf: 'flex-start' }}
        >
          <Text style={{ color: '#64B5F6', fontSize: 14, fontWeight: '600' }}>← Return to gallery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profileHero: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 20 },
  card: { paddingVertical: 4 },
  cardTitle: { fontSize: 13, fontWeight: '700', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 4 },
  infoRow: { paddingHorizontal: 18, paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tabBar: { flexDirection: 'row', height: 44 },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  fileBadge: { width: 44, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  linkIcon: { width: 44, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  viewerArrows: {
    position: 'absolute',
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  arrowPill: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
