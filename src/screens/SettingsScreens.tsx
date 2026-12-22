import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar, ChatWallpaper, DatePill, HeaderBar, MessageBubble } from '../components/Shared';
import { CURRENT_USER } from '../data';
import { useApp } from '../store';
import { ACCENT_OPTIONS } from '../theme';
import { RootStackParamList } from '../types';

export function SettingsScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Settings'>) {
  const { theme, themeMode, userPhone } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.profileHero, { backgroundColor: theme.headerBg }]}>
          <Avatar initials={CURRENT_USER.initials} color={CURRENT_USER.color} size={68} />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 21, fontWeight: '600' }}>{CURRENT_USER.name}</Text>
            <Text style={{ color: theme.headerSub, fontSize: 14, marginTop: 2 }}>{userPhone}</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Account</Text>
          <View style={[styles.infoRow, { borderBottomColor: theme.divider }]}>
            <Text style={{ color: theme.text, fontSize: 16 }}>{userPhone}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Tap to change phone number</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomColor: theme.divider }]}>
            <Text style={{ color: theme.link, fontSize: 16 }}>{CURRENT_USER.username}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Username</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={{ color: theme.text, fontSize: 15 }}>{CURRENT_USER.bio}</Text>
            <Text style={{ color: theme.subText, fontSize: 13, marginTop: 2 }}>Bio</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Settings</Text>
          <SettingsRow
            theme={theme}
            testID="open-appearance-btn"
            icon="color-palette-outline"
            label="Chat Appearance"
            value={themeMode === 'dark' ? 'Dark' : 'Light'}
            onPress={() => navigation.navigate('ChatAppearance')}
            showChevron
          />
          <SettingsRow theme={theme} icon="notifications-outline" label="Notifications and Sounds" />
          <SettingsRow theme={theme} icon="lock-closed-outline" label="Privacy and Security" />
          <SettingsRow theme={theme} icon="pie-chart-outline" label="Data and Storage" />
          <SettingsRow theme={theme} icon="language-outline" label="Language" value="English" last />
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10, marginBottom: 24 }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Help</Text>
          <SettingsRow theme={theme} icon="help-circle-outline" label="Telegramium FAQ" />
          <SettingsRow
            theme={theme}
            icon="log-out-outline"
            label="Log Out (Demo)"
            labelColor={theme.danger}
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] })}
            last
          />
        </View>
      </ScrollView>
    </View>
  );
}

function SettingsRow({
  theme,
  icon,
  label,
  value,
  onPress,
  showChevron,
  labelColor,
  last,
  testID,
}: {
  theme: any;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
  labelColor?: string;
  last?: boolean;
  testID?: string;
}) {
  return (
    <TouchableOpacity
      testID={testID}
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.menuRow,
        !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.divider },
      ]}
    >
      <Ionicons name={icon} size={22} color={labelColor ?? theme.subText} style={{ width: 32 }} />
      <Text style={{ color: labelColor ?? theme.text, fontSize: 16, flex: 1, marginLeft: 8 }}>{label}</Text>
      {value && <Text style={{ color: theme.accent.primary, fontSize: 14, marginRight: 6 }}>{value}</Text>}
      {showChevron && <Ionicons name="chevron-forward" size={18} color={theme.metaText} />}
    </TouchableOpacity>
  );
}

export function ChatAppearanceScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'ChatAppearance'>) {
  const { theme, themeMode, setThemeMode, accentId, setAccentId, fontSize, setFontSize } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: theme.sectionBg }}>
      <HeaderBar theme={theme} title="Chat Appearance" onBack={() => navigation.goBack()} />
      <ScrollView>
        {/* Live Conversation Preview */}
        <View style={{ minHeight: 248, overflow: 'hidden' }}>
          <ChatWallpaper theme={theme}>
            <View style={{ paddingVertical: 12 }}>
              <DatePill theme={theme} label="Today" />
              <MessageBubble
                theme={theme}
                isOutgoing={false}
                senderName="Amina Hassan"
                senderColor={theme.accent.primary}
                message={{
                  id: 'p1',
                  senderId: 'amina',
                  text: 'Do you like the updated theme and message font size?',
                  time: '21:12',
                }}
              />
              <MessageBubble
                theme={theme}
                isOutgoing
                message={{
                  id: 'p2',
                  senderId: 'me',
                  text: 'Looks super crisp! Updates live right here.',
                  time: '21:13',
                  read: true,
                }}
              />
            </View>
          </ChatWallpaper>
        </View>

        {/* Theme Mode */}
        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Color Theme</Text>
          <View style={{ flexDirection: 'row', paddingHorizontal: 18, paddingVertical: 12, gap: 12 }}>
            {(['light', 'dark'] as const).map((m) => {
              const active = themeMode === m;
              return (
                <TouchableOpacity
                  key={m}
                  testID={`theme-${m}-btn`}
                  onPress={() => setThemeMode(m)}
                  style={[
                    styles.modeCard,
                    {
                      backgroundColor: m === 'light' ? '#F4F6F8' : '#17212B',
                      borderColor: active ? theme.accent.primary : theme.divider,
                      borderWidth: active ? 2.2 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name={m === 'light' ? 'sunny' : 'moon'}
                    size={22}
                    color={active ? theme.accent.primary : m === 'light' ? '#517DA2' : '#8A96A3'}
                  />
                  <Text
                    style={{
                      color: m === 'light' ? '#222D3A' : '#FFFFFF',
                      fontSize: 15,
                      fontWeight: '600',
                      marginLeft: 8,
                    }}
                  >
                    {m === 'light' ? 'Light' : 'Dark'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Accent Color */}
        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10 }]}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Accent Color</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 18, paddingVertical: 12, gap: 12 }}>
            {ACCENT_OPTIONS.map((opt) => {
              const active = opt.id === accentId;
              return (
                <TouchableOpacity
                  key={opt.id}
                  testID={`accent-${opt.id}`}
                  onPress={() => setAccentId(opt.id)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    backgroundColor: opt.primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: active ? 3 : 0,
                    borderColor: theme.text,
                  }}
                  accessibilityLabel={opt.name}
                >
                  {active && <Ionicons name="checkmark" size={22} color="#FFFFFF" />}
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={{ color: theme.subText, fontSize: 13, paddingHorizontal: 18, paddingBottom: 12 }}>
            Selected: {theme.accent.name}
          </Text>
        </View>

        {/* Text Size Control */}
        <View style={[styles.card, { backgroundColor: theme.surface, marginTop: 10, marginBottom: 26 }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 18 }}>
            <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>Message Text Size</Text>
            <Text style={{ color: theme.accent.primary, fontSize: 15, fontWeight: '700', paddingTop: 10 }}>
              {fontSize} px
            </Text>
          </View>
          <View style={styles.sizeRow}>
            <TouchableOpacity
              testID="font-dec-btn"
              onPress={() => setFontSize(Math.max(12, fontSize - 1))}
              style={[styles.sizeBtn, { backgroundColor: theme.inputBg }]}
            >
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>A−</Text>
            </TouchableOpacity>
            <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 14 }}>
              {[13, 15, 17, 19, 21].map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setFontSize(s)}
                  style={{
                    paddingVertical: 6,
                    paddingHorizontal: 9,
                    borderRadius: 12,
                    backgroundColor: fontSize === s ? theme.accent.primary : theme.inputBg,
                  }}
                >
                  <Text style={{ color: fontSize === s ? '#FFFFFF' : theme.subText, fontSize: 12, fontWeight: '700' }}>
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              testID="font-inc-btn"
              onPress={() => setFontSize(Math.min(22, fontSize + 1))}
              style={[styles.sizeBtn, { backgroundColor: theme.inputBg }]}
            >
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>A+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  profileHero: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 20 },
  card: { paddingVertical: 4 },
  sectionTitle: { fontSize: 13, fontWeight: '700', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 4 },
  infoRow: { paddingHorizontal: 18, paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  modeCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  sizeRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  sizeBtn: { width: 42, height: 38, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});
