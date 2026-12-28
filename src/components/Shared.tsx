import React from 'react';
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppTheme } from '../theme';
import { Message } from '../types';

export function Avatar({
  initials,
  color,
  size = 48,
  online = false,
  badgeColor,
  icon,
  image,
}: {
  initials: string;
  color: string;
  size?: number;
  online?: boolean;
  badgeColor?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  image?: ImageSourcePropType;
}) {
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {image ? (
          <Image source={image} style={{ width: size, height: size }} resizeMode="cover" />
        ) : icon ? (
          <Ionicons name={icon} size={size * 0.48} color="#FFFFFF" />
        ) : (
          <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: Math.round(size * 0.36) }}>
            {initials}
          </Text>
        )}
      </View>
      {online && (
        <View
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: Math.max(12, Math.round(size * 0.28)),
            height: Math.max(12, Math.round(size * 0.28)),
            borderRadius: 10,
            backgroundColor: '#4ECC5E',
            borderWidth: 2,
            borderColor: badgeColor ?? '#FFFFFF',
          }}
        />
      )}
    </View>
  );
}

export function TelegramLogo({ size = 112, color = '#2AABEE' }: { size?: number; color?: string }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: color,
        shadowOpacity: 0.35,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 6,
      }}
    >
      <Ionicons
        name="paper-plane"
        size={size * 0.48}
        color="#FFFFFF"
        style={{ marginRight: size * 0.06, marginTop: size * 0.03 }}
      />
    </View>
  );
}

export function HeaderBar({
  theme,
  title,
  subtitle,
  onBack,
  leftIcon,
  onLeftPress,
  onTitlePress,
  avatar,
  right,
}: {
  theme: AppTheme;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  onLeftPress?: () => void;
  onTitlePress?: () => void;
  avatar?: React.ReactNode;
  right?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: theme.headerBg,
        paddingTop: insets.top,
        shadowColor: '#000',
        shadowOpacity: 0.14,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
        elevation: 3,
        zIndex: 10,
      }}
    >
      <View style={styles.headerRow}>
        {(onBack || leftIcon) && (
          <TouchableOpacity
            onPress={onLeftPress ?? onBack}
            style={styles.headerBtn}
            accessibilityLabel={leftIcon ? 'Menu' : 'Back'}
          >
            <Ionicons name={leftIcon ?? 'arrow-back'} size={24} color={theme.headerText} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          activeOpacity={onTitlePress ? 0.7 : 1}
          onPress={onTitlePress}
          disabled={!onTitlePress}
          style={[styles.headerTitleWrap, !onBack && !leftIcon && { paddingLeft: 16 }]}
        >
          {avatar && <View style={{ marginRight: 11 }}>{avatar}</View>}
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { color: theme.headerText }]} numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text style={[styles.headerSub, { color: theme.headerSub }]} numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
        </TouchableOpacity>
        {right && <View style={styles.headerRight}>{right}</View>}
      </View>
    </View>
  );
}

export function ChatWallpaper({ theme, children }: { theme: AppTheme; children: React.ReactNode }) {
  return (
    <ImageBackground
      source={theme.wallpaper}
      resizeMode="cover"
      style={{ flex: 1, width: '100%' }}
      imageStyle={{ width: '100%', height: '100%' }}
    >
      {children}
    </ImageBackground>
  );
}

export function DatePill({ theme, label }: { theme: AppTheme; label: string }) {
  return (
    <View style={{ alignItems: 'center', marginVertical: 10 }}>
      <View
        style={{
          backgroundColor: theme.datePillBg,
          paddingHorizontal: 12,
          paddingVertical: 4,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>{label}</Text>
      </View>
    </View>
  );
}

export function CheckMarks({ read, color }: { read?: boolean; color: string }) {
  return (
    <Ionicons
      name={read ? 'checkmark-done' : 'checkmark'}
      size={15}
      color={color}
      style={{ marginLeft: 3 }}
    />
  );
}

export function MessageBubble({
  theme,
  message,
  isOutgoing,
  senderName,
  senderColor,
  showAvatar,
  senderInitials,
  senderAvatar,
}: {
  theme: AppTheme;
  message: Message;
  isOutgoing: boolean;
  senderName?: string;
  senderColor?: string;
  showAvatar?: boolean;
  senderInitials?: string;
  senderAvatar?: ImageSourcePropType;
}) {
  const bg = isOutgoing ? theme.outgoingBubble : theme.incomingBubble;
  const timeColor = isOutgoing ? theme.bubbleTimeOut : theme.bubbleTimeIn;
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: isOutgoing ? 'flex-end' : 'flex-start',
        alignItems: 'flex-end',
        paddingHorizontal: 10,
        marginVertical: 3,
      }}
    >
      {!isOutgoing && showAvatar && (
        <View style={{ marginRight: 6 }}>
          <Avatar initials={senderInitials ?? 'U'} color={senderColor ?? '#65AADD'} image={senderAvatar} size={30} />
        </View>
      )}
      <View
        style={{
          maxWidth: showAvatar ? '74%' : '80%',
          backgroundColor: bg,
          paddingHorizontal: 11,
          paddingTop: 7,
          paddingBottom: 6,
          borderRadius: 14,
          borderBottomRightRadius: isOutgoing ? 4 : 14,
          borderBottomLeftRadius: isOutgoing ? 14 : 4,
          shadowColor: '#000',
          shadowOpacity: theme.mode === 'dark' ? 0.2 : 0.08,
          shadowRadius: 2,
          shadowOffset: { width: 0, height: 1 },
          elevation: 1,
        }}
      >
        {!isOutgoing && senderName ? (
          <Text
            style={{
              color: senderColor ?? theme.accent.primary,
              fontSize: Math.max(12, theme.fontSize - 2),
              fontWeight: '600',
              marginBottom: 2,
            }}
          >
            {senderName}
          </Text>
        ) : null}
        <Text
          style={{
            color: theme.text,
            fontSize: theme.fontSize,
            lineHeight: Math.round(theme.fontSize * 1.35),
          }}
        >
          {message.text}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            marginTop: 2,
          }}
        >
          <Text style={{ color: timeColor, fontSize: 11 }}>{message.time}</Text>
          {isOutgoing && (
            <CheckMarks read={message.read} color={message.read ? theme.checkRead : theme.checkSent} />
          )}
        </View>
      </View>
    </View>
  );
}

export function ComposerBar({
  theme,
  value,
  onChangeText,
  onSend,
  placeholder = 'Message',
}: {
  theme: AppTheme;
  value: string;
  onChangeText: (t: string) => void;
  onSend: () => void;
  placeholder?: string;
}) {
  const insets = useSafeAreaInsets();
  const hasText = value.trim().length > 0;
  return (
    <View
      style={{
        backgroundColor: theme.surface,
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: 8,
        paddingTop: 6,
        paddingBottom: Math.max(8, insets.bottom),
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: theme.divider,
      }}
    >
      <TouchableOpacity style={styles.composerIcon} accessibilityLabel="Emoji">
        <Ionicons name="happy-outline" size={24} color={theme.subText} />
      </TouchableOpacity>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.metaText}
        multiline
        onSubmitEditing={hasText ? onSend : undefined}
        style={{
          flex: 1,
          minHeight: 38,
          maxHeight: 110,
          color: theme.text,
          fontSize: Math.max(15, theme.fontSize),
          paddingVertical: 8,
          paddingHorizontal: 6,
        }}
      />
      {!hasText && (
        <TouchableOpacity style={styles.composerIcon} accessibilityLabel="Attach">
          <Ionicons name="attach-outline" size={24} color={theme.subText} />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        onPress={hasText ? onSend : undefined}
        style={[
          styles.sendBtn,
          hasText && { backgroundColor: theme.accent.primary },
        ]}
        accessibilityLabel={hasText ? 'Send' : 'Voice message'}
      >
        <Ionicons
          name={hasText ? 'send' : 'mic-outline'}
          size={hasText ? 18 : 24}
          color={hasText ? '#FFFFFF' : theme.subText}
          style={hasText ? { marginLeft: 2 } : undefined}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  headerBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '600',
  },
  headerSub: {
    fontSize: 13,
    marginTop: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 4,
  },
  composerIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 1,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 1,
    marginLeft: 2,
  },
});
