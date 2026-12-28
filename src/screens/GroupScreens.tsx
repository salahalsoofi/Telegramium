import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, ChatWallpaper, ComposerBar, DatePill, HeaderBar, MessageBubble } from '../components/Shared';
import { AVATAR_COLORS, CONTACTS, CURRENT_USER, getContactById } from '../data';
import { useApp } from '../store';
import { RootStackParamList } from '../types';

export function GroupChatScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'GroupChat'>) {
  const { theme, chats, sendMessage } = useApp();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList>(null);
  const chat = chats.find((c) => c.id === route.params.chatId);
  if (!chat) return null;

  const memberCount = chat.memberIds?.length ?? 1;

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
        subtitle={`${memberCount} members`}
        onBack={() => navigation.goBack()}
        avatar={<Avatar initials={chat.initials} color={chat.color} size={38} />}
        onTitlePress={() => navigation.navigate('GroupInfo', { chatId: chat.id })}
        right={
          <TouchableOpacity
            onPress={() => navigation.navigate('GroupInfo', { chatId: chat.id })}
            style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}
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
          renderItem={({ item }) => {
            const isOut = item.senderId === 'me';
            const sender = !isOut ? getContactById(item.senderId) : undefined;
            return (
              <View>
                {item.dateLabel && <DatePill theme={theme} label={item.dateLabel} />}
                <MessageBubble
                  theme={theme}
                  message={item}
                  isOutgoing={isOut}
                  showAvatar={!isOut}
                  senderName={sender?.name}
                  senderColor={sender?.color}
                  senderInitials={sender?.initials}
                  senderAvatar={sender?.avatar}
                />
              </View>
            );
          }}
        />
        <ComposerBar theme={theme} value={draft} onChangeText={setDraft} onSend={handleSend} />
      </ChatWallpaper>
    </KeyboardAvoidingView>
  );
}

export function GroupInfoScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'GroupInfo'>) {
  const { theme, chats, toggleMute, updateGroupName, updateGroupMembers } = useApp();
  const chat = chats.find((c) => c.id === route.params.chatId);
  const [renameOpen, setRenameOpen] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [membersOpen, setMembersOpen] = useState(false);
  const [memberQuery, setMemberQuery] = useState('');
  const [draftMembers, setDraftMembers] = useState<string[]>([]);

  const filteredContacts = useMemo(() => {
    const q = memberQuery.trim().toLowerCase();
    return CONTACTS.filter((c) => !q || c.name.toLowerCase().includes(q));
  }, [memberQuery]);

  if (!chat) return null;

  const members = (chat.memberIds ?? ['me']).map((id) =>
    id === 'me'
      ? { ...CURRENT_USER, status: 'online', online: true }
      : getContactById(id)
  ).filter(Boolean) as { id: string; name: string; initials: string; color: string; avatar?: any; status: string; online: boolean }[];

  const openRename = () => {
    setDraftName(chat.title);
    setRenameOpen(true);
  };

  const saveRename = () => {
    if (!draftName.trim()) return;
    updateGroupName(chat.id, draftName);
    setRenameOpen(false);
  };

  const openMembers = () => {
    setDraftMembers((chat.memberIds ?? []).filter((id) => id !== 'me'));
    setMemberQuery('');
    setMembersOpen(true);
  };

  const toggleDraftMember = (id: string) => {
    setDraftMembers((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const saveMembers = () => {
    updateGroupMembers(chat.id, draftMembers);
    setMembersOpen(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="Group Info" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.hero, { backgroundColor: theme.headerBg }]}>
          <Avatar initials={chat.initials} color={chat.color} size={72} />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '600' }}>{chat.title}</Text>
            <Text style={{ color: theme.headerSub, fontSize: 14, marginTop: 3 }}>
              {members.length} members
            </Text>
          </View>
          <TouchableOpacity
            testID="rename-group-btn"
            onPress={openRename}
            style={{ padding: 10 }}
            accessibilityLabel="Edit group name"
          >
            <Ionicons name="pencil" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Description</Text>
          <Text style={{ color: theme.text, fontSize: 15, lineHeight: 21, paddingHorizontal: 18, paddingBottom: 14 }}>
            {chat.description || 'Group conversation created in Telegramium.'}
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <TouchableOpacity
            testID="open-group-chat-btn"
            onPress={() => navigation.goBack()}
            style={[styles.menuRow, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}
          >
            <Ionicons name="chatbubble-outline" size={22} color={theme.accent.primary} />
            <Text style={{ color: theme.accent.primary, fontSize: 16, fontWeight: '500', marginLeft: 14 }}>
              Open Group Chat
            </Text>
          </TouchableOpacity>
          <View style={styles.switchRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="notifications-outline" size={22} color={theme.subText} />
              <Text style={{ color: theme.text, fontSize: 16, marginLeft: 14 }}>Notifications</Text>
            </View>
            <Switch
              value={!chat.muted}
              onValueChange={() => toggleMute(chat.id)}
              trackColor={{ true: theme.accent.primary, false: theme.divider }}
              thumbColor="#FFFFFF"
            />
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id, title: chat.title })}
            style={[styles.menuRow, { borderTopColor: theme.divider, borderTopWidth: StyleSheet.hairlineWidth }]}
          >
            <Ionicons name="images-outline" size={22} color={theme.subText} />
            <Text style={{ color: theme.text, fontSize: 16, marginLeft: 14, flex: 1 }}>Shared Media</Text>
            <Text style={{ color: theme.subText, fontSize: 14, marginRight: 6 }}>
              {chat.media.length + chat.files.length + chat.links.length}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.metaText} />
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 18 }}>
            <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>
              {members.length} Members
            </Text>
            <TouchableOpacity testID="edit-group-members-btn" onPress={openMembers} style={{ paddingTop: 6 }}>
              <Text style={{ color: theme.accent.primary, fontSize: 13, fontWeight: '700' }}>Edit Members</Text>
            </TouchableOpacity>
          </View>
          {members.map((m) => (
            <View key={m.id} style={[styles.memberRow, { borderBottomColor: theme.divider }]}>
              <Avatar initials={m.initials} color={m.color} image={m.avatar} size={44} online={m.online} badgeColor={theme.surface} />
              <View style={{ marginLeft: 14, flex: 1 }}>
                <Text style={{ color: theme.text, fontSize: 15, fontWeight: '500' }}>{m.name}</Text>
                <Text style={{ color: m.online ? theme.online : theme.subText, fontSize: 13 }}>
                  {m.status}
                </Text>
              </View>
              {m.id === chat.adminId && (
                <View style={[styles.adminBadge, { backgroundColor: theme.accent.primary + '1F' }]}>
                  <Text style={{ color: theme.accent.primary, fontSize: 12, fontWeight: '700' }}>Admin</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Rename Group Modal */}
      <Modal visible={renameOpen} transparent animationType="fade" onRequestClose={() => setRenameOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: theme.surface }]}>
            <Text style={{ color: theme.text, fontSize: 17, fontWeight: '600', marginBottom: 12 }}>
              Change group name
            </Text>
            <TextInput
              testID="group-rename-input"
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Group name"
              placeholderTextColor={theme.metaText}
              autoFocus
              style={{
                borderBottomWidth: 1.8,
                borderBottomColor: theme.accent.primary,
                color: theme.text,
                fontSize: 16,
                paddingVertical: 8,
              }}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 18, gap: 12 }}>
              <TouchableOpacity onPress={() => setRenameOpen(false)} style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
                <Text style={{ color: theme.subText, fontSize: 15, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                testID="save-group-name-btn"
                disabled={!draftName.trim()}
                onPress={saveRename}
                style={{ paddingHorizontal: 12, paddingVertical: 8, opacity: draftName.trim() ? 1 : 0.45 }}
              >
                <Text style={{ color: theme.accent.primary, fontSize: 15, fontWeight: '700' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Members Modal */}
      <Modal visible={membersOpen} transparent animationType="slide" onRequestClose={() => setMembersOpen(false)}>
        <View style={styles.sheetBackdrop}>
          <View style={[styles.modalSheet, { backgroundColor: theme.surface }]}>
            <View style={[styles.modalHead, { borderBottomColor: theme.divider }]}>
              <View>
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>Select Members</Text>
                <Text style={{ color: theme.subText, fontSize: 12 }}>
                  {draftMembers.length} selected (+ you)
                </Text>
              </View>
              <TouchableOpacity onPress={() => setMembersOpen(false)}>
                <Ionicons name="close" size={24} color={theme.subText} />
              </TouchableOpacity>
            </View>
            <View style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.divider }}>
              <TextInput
                value={memberQuery}
                onChangeText={setMemberQuery}
                placeholder="Search contacts..."
                placeholderTextColor={theme.metaText}
                style={{ color: theme.text, fontSize: 15, paddingVertical: 6 }}
              />
            </View>
            <FlatList
              data={filteredContacts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSel = draftMembers.includes(item.id);
                return (
                  <TouchableOpacity
                    testID={`toggle-group-member-${item.id}`}
                    onPress={() => toggleDraftMember(item.id)}
                    style={[styles.memberRow, { borderBottomColor: theme.divider }]}
                  >
                    <Avatar initials={item.initials} color={item.color} image={item.avatar} size={42} />
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '500' }}>{item.name}</Text>
                      <Text style={{ color: item.online ? theme.online : theme.subText, fontSize: 12 }}>{item.status}</Text>
                    </View>
                    <Ionicons
                      name={isSel ? 'checkbox' : 'square-outline'}
                      size={22}
                      color={isSel ? theme.accent.primary : theme.metaText}
                    />
                  </TouchableOpacity>
                );
              }}
            />
            <View style={{ paddingHorizontal: 18, paddingTop: 10 }}>
              <TouchableOpacity
                testID="save-group-members-btn"
                onPress={saveMembers}
                style={{
                  height: 46,
                  borderRadius: 8,
                  backgroundColor: theme.accent.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Save Members</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function NewGroupMembersScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'NewGroupMembers'>) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONTACTS.filter((c) => !q || c.name.toLowerCase().includes(q));
  }, [query]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar
        theme={theme}
        title="New Group"
        subtitle={
          selected.length > 0
            ? `${selected.length} of ${CONTACTS.length} selected`
            : 'Add members'
        }
        onBack={() => navigation.goBack()}
      />

      <View style={[styles.searchBox, { borderBottomColor: theme.divider }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center' }}>
          {selected.map((id) => {
            const c = getContactById(id);
            if (!c) return null;
            return (
              <TouchableOpacity
                key={id}
                onPress={() => toggle(id)}
                style={[styles.chip, { backgroundColor: theme.chipBg }]}
              >
                <Avatar initials={c.initials} color={c.color} image={c.avatar} size={24} />
                <Text style={{ color: theme.text, fontSize: 13, marginLeft: 6, marginRight: 4 }}>
                  {c.name.split(' ')[0]}
                </Text>
                <Ionicons name="close" size={14} color={theme.subText} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <TextInput
          testID="group-member-search"
          value={query}
          onChangeText={setQuery}
          placeholder="Search contacts..."
          placeholderTextColor={theme.metaText}
          style={{ color: theme.text, fontSize: 15, paddingVertical: 8 }}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSel = selected.includes(item.id);
          return (
            <TouchableOpacity
              testID={`select-contact-${item.id}`}
              onPress={() => toggle(item.id)}
              style={[styles.memberRow, { borderBottomColor: theme.divider }]}
            >
              <View>
                <Avatar initials={item.initials} color={item.color} image={item.avatar} size={46} />
                {isSel && (
                  <View style={[styles.checkDot, { backgroundColor: theme.accent.primary, borderColor: theme.surface }]}>
                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                  </View>
                )}
              </View>
              <View style={{ marginLeft: 14, flex: 1 }}>
                <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>{item.name}</Text>
                <Text style={{ color: item.online ? theme.online : theme.subText, fontSize: 13 }}>
                  {item.status}
                </Text>
              </View>
              <Ionicons
                name={isSel ? 'checkbox' : 'square-outline'}
                size={23}
                color={isSel ? theme.accent.primary : theme.metaText}
              />
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        testID="group-next-fab"
        disabled={selected.length === 0}
        onPress={() => navigation.navigate('NewGroupDetails', { memberIds: selected })}
        style={[
          styles.fab,
          {
            backgroundColor: selected.length > 0 ? theme.accent.primary : theme.mutedBadge,
            bottom: Math.max(20, insets.bottom + 14),
          },
        ]}
        accessibilityLabel="Next"
      >
        <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

export function NewGroupDetailsScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'NewGroupDetails'>) {
  const { theme, createGroup } = useApp();
  const { memberIds } = route.params;
  const [name, setName] = useState('');
  const [colorIdx, setColorIdx] = useState(3);

  const members = memberIds.map((id) => getContactById(id)).filter(Boolean) as typeof CONTACTS;

  const handleCreate = () => {
    const clean = name.trim();
    if (!clean) return;
    const chatId = createGroup(clean, memberIds, AVATAR_COLORS[colorIdx]);
    navigation.replace('GroupChat', { chatId });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="New Group" subtitle="Group details" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.card, { backgroundColor: theme.surface, paddingHorizontal: 18, paddingVertical: 18 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => setColorIdx((i) => (i + 1) % AVATAR_COLORS.length)}
              style={[styles.photoPlaceholder, { backgroundColor: AVATAR_COLORS[colorIdx] }]}
              accessibilityLabel="Pick group photo color"
            >
              <Ionicons name="camera-outline" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <TextInput
              testID="group-name-input"
              value={name}
              onChangeText={setName}
              placeholder="Enter group name"
              placeholderTextColor={theme.metaText}
              style={{
                flex: 1,
                marginLeft: 16,
                borderBottomWidth: 1.8,
                borderBottomColor: theme.accent.primary,
                color: theme.text,
                fontSize: 17,
                paddingVertical: 8,
              }}
            />
          </View>
          <Text style={{ color: theme.metaText, fontSize: 12, marginTop: 10 }}>
            Tap the photo icon to cycle sample group avatar colors.
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>
            {members.length} Selected {members.length === 1 ? 'Member' : 'Members'}
          </Text>
          {members.map((m) => (
            <View key={m.id} style={[styles.memberRow, { borderBottomColor: theme.divider }]}>
              <Avatar initials={m.initials} color={m.color} image={m.avatar} size={42} />
              <View style={{ marginLeft: 14 }}>
                <Text style={{ color: theme.text, fontSize: 15, fontWeight: '500' }}>{m.name}</Text>
                <Text style={{ color: theme.subText, fontSize: 13 }}>{m.status}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ paddingHorizontal: 18, paddingTop: 22, paddingBottom: 32 }}>
          <TouchableOpacity
            testID="create-group-btn"
            disabled={!name.trim()}
            onPress={handleCreate}
            style={{
              height: 48,
              borderRadius: 8,
              backgroundColor: name.trim() ? theme.accent.primary : theme.mutedBadge,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>Create</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 20 },
  card: { paddingVertical: 4 },
  sectionTitle: { fontSize: 13, fontWeight: '700', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 6 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  adminBadge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 6 },
  searchBox: { paddingHorizontal: 14, paddingTop: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingRight: 8,
    paddingLeft: 3,
    paddingVertical: 3,
    marginRight: 8,
    marginBottom: 4,
  },
  checkDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  photoPlaceholder: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', paddingHorizontal: 26 },
  modalCard: { borderRadius: 12, padding: 20 },
  sheetBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalSheet: { maxHeight: '78%', borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 18 },
  modalHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
