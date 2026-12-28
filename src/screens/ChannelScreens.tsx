import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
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
import { Avatar, ChatWallpaper, ComposerBar, DatePill, HeaderBar } from '../components/Shared';
import { AVATAR_COLORS } from '../data';
import { useApp } from '../store';
import { Message, RootStackParamList } from '../types';

export function ChannelFeedScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'ChannelFeed'>) {
  const { theme, chats, toggleReaction, toggleMute, postToChannel } = useApp();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<Message>>(null);
  const chat = chats.find((c) => c.id === route.params.chatId);
  if (!chat) return null;

  const handlePost = () => {
    if (!draft.trim()) return;
    postToChannel(chat.id, draft);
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
        subtitle={`${(chat.subscribers ?? 1).toLocaleString()} subscribers`}
        onBack={() => navigation.goBack()}
        avatar={<Avatar initials={chat.initials} color={chat.color} size={38} icon="megaphone" />}
        onTitlePress={() => navigation.navigate('ChannelInfo', { chatId: chat.id })}
        right={
          <TouchableOpacity
            onPress={() => navigation.navigate('ChannelInfo', { chatId: chat.id })}
            style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}
          >
            <Ionicons name="information-circle-outline" size={23} color={theme.headerText} />
          </TouchableOpacity>
        }
      />

      <ChatWallpaper theme={theme}>
        <FlatList
          ref={listRef}
          data={chat.messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 10, paddingHorizontal: 10 }}
          renderItem={({ item }) => (
            <View>
              {item.dateLabel && <DatePill theme={theme} label={item.dateLabel} />}
              <View style={[styles.postCard, { backgroundColor: theme.incomingBubble }]}>
                <Text style={{ color: theme.accent.primary, fontSize: 13, fontWeight: '700', marginBottom: 6 }}>
                  {chat.title}
                </Text>
                {item.image && (
                  <Image
                    source={item.image}
                    style={{ width: '100%', height: 210, borderRadius: 10, marginBottom: 8 }}
                    resizeMode="cover"
                  />
                )}
                <Text
                  style={{
                    color: theme.text,
                    fontSize: theme.fontSize,
                    lineHeight: Math.round(theme.fontSize * 1.4),
                  }}
                >
                  {item.text}
                </Text>

                <View style={styles.postFooter}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, flex: 1 }}>
                    {(item.reactions ?? []).map((r) => (
                      <TouchableOpacity
                        key={r.emoji}
                        onPress={() => toggleReaction(chat.id, item.id, r.emoji)}
                        style={[
                          styles.reactionPill,
                          {
                            backgroundColor: r.active ? theme.reactionActiveBg : theme.reactionBg,
                          },
                        ]}
                      >
                        <Text style={{ fontSize: 13 }}>{r.emoji}</Text>
                        <Text
                          style={{
                            color: r.active ? '#FFFFFF' : theme.text,
                            fontSize: 12,
                            fontWeight: '600',
                            marginLeft: 4,
                          }}
                        >
                          {r.count}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 8 }}>
                    <Ionicons name="eye-outline" size={14} color={theme.bubbleTimeIn} />
                    <Text style={{ color: theme.bubbleTimeIn, fontSize: 11, marginLeft: 3, marginRight: 8 }}>
                      {(item.views ?? 1).toLocaleString()}
                    </Text>
                    <Text style={{ color: theme.bubbleTimeIn, fontSize: 11 }}>{item.time}</Text>
                  </View>
                </View>
              </View>
            </View>
          )}
        />
      </ChatWallpaper>

      {chat.isOwner ? (
        <ComposerBar
          theme={theme}
          value={draft}
          onChangeText={setDraft}
          onSend={handlePost}
          placeholder="Broadcast message..."
        />
      ) : (
        <TouchableOpacity
          onPress={() => toggleMute(chat.id)}
          style={[
            styles.muteBar,
            { backgroundColor: theme.surface, borderTopColor: theme.divider },
          ]}
        >
          <Text style={{ color: theme.accent.primary, fontSize: 15, fontWeight: '700', letterSpacing: 0.4 }}>
            {chat.muted ? 'UNMUTE' : 'MUTE'}
          </Text>
        </TouchableOpacity>
      )}
    </KeyboardAvoidingView>
  );
}

export function ChannelInfoScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'ChannelInfo'>) {
  const { theme, chats, toggleMute } = useApp();
  const chat = chats.find((c) => c.id === route.params.chatId);
  if (!chat) return null;

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="Channel Info" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.hero, { backgroundColor: theme.headerBg }]}>
          <Avatar initials={chat.initials} color={chat.color} size={74} icon="megaphone" />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '600' }}>{chat.title}</Text>
            <Text style={{ color: theme.headerSub, fontSize: 14, marginTop: 3 }}>
              {(chat.subscribers ?? 1).toLocaleString()} subscribers
            </Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Info</Text>
          <View style={[styles.infoRow, { borderBottomColor: theme.divider }]}>
            <Text testID="channel-info-desc" style={{ color: theme.text, fontSize: 15, lineHeight: 21 }}>
              {chat.description || 'Broadcast channel.'}
            </Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 3 }}>Description</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={{ color: theme.link, fontSize: 16 }}>{chat.publicLink ?? 't.me/telegramium'}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 3 }}>Public link</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <View style={styles.switchRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="notifications-outline" size={22} color={theme.subText} />
              <View style={{ marginLeft: 14 }}>
                <Text style={{ color: theme.text, fontSize: 16 }}>Notifications</Text>
                <Text style={{ color: theme.subText, fontSize: 13 }}>
                  {chat.muted ? 'Muted' : 'On'}
                </Text>
              </View>
            </View>
            <Switch
              value={!chat.muted}
              onValueChange={() => toggleMute(chat.id)}
              trackColor={{ true: theme.accent.primary, false: theme.divider }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={{ paddingHorizontal: 18, paddingTop: 22 }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              height: 46,
              borderRadius: 8,
              backgroundColor: theme.accent.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Return to Channel Feed</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

export function NewChannelScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'NewChannel'>) {
  const { theme, createChannel } = useApp();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [colorIdx, setColorIdx] = useState(3);

  const handleCreate = () => {
    if (!name.trim()) return;
    const chatId = createChannel(name, desc, AVATAR_COLORS[colorIdx]);
    navigation.replace('ChannelFeed', { chatId });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="New Channel" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.card, { backgroundColor: theme.surface, paddingHorizontal: 18, paddingVertical: 18 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => setColorIdx((i) => (i + 1) % AVATAR_COLORS.length)}
              style={[styles.photoPlaceholder, { backgroundColor: AVATAR_COLORS[colorIdx] }]}
              accessibilityLabel="Pick channel image color"
            >
              <Ionicons name="camera-outline" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <TextInput
              testID="channel-name-input"
              value={name}
              onChangeText={setName}
              placeholder="Channel name"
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

          <Text style={[styles.label, { color: theme.accent.primary, marginTop: 22 }]}>Description</Text>
          <TextInput
            testID="channel-desc-input"
            value={desc}
            onChangeText={setDesc}
            placeholder="Describe what your channel broadcasts..."
            placeholderTextColor={theme.metaText}
            multiline
            style={{
              minHeight: 72,
              borderBottomWidth: 1.2,
              borderBottomColor: theme.divider,
              color: theme.text,
              fontSize: 15,
              paddingVertical: 8,
              textAlignVertical: 'top',
            }}
          />
          <Text style={{ color: theme.metaText, fontSize: 12, marginTop: 10 }}>
            Channels are a tool for broadcasting messages to unlimited subscribers.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 18, paddingTop: 22, paddingBottom: 30 }}>
          <TouchableOpacity
            testID="create-channel-btn"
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
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>Create Channel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  postCard: {
    borderRadius: 14,
    borderBottomLeftRadius: 4,
    padding: 12,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOpacity: 0.09,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  reactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 14,
  },
  muteBar: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  hero: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 20 },
  card: { paddingVertical: 4 },
  sectionTitle: { fontSize: 13, fontWeight: '700', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 4 },
  infoRow: { paddingHorizontal: 18, paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  photoPlaceholder: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 13, fontWeight: '600' },
});
