import React, { useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar, TelegramLogo } from '../components/Shared';
import { COUNTRIES, DEMO_CODE } from '../data';
import { useApp } from '../store';
import { Country, RootStackParamList } from '../types';

export function WelcomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Welcome'>) {
  const { theme } = useApp();
  return (
    <SafeAreaView style={[styles.centerScreen, { backgroundColor: theme.surface }]}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
        <TelegramLogo size={120} color={theme.accent.primary} />
        <Text style={[styles.welcomeTitle, { color: theme.text }]}>Telegramium</Text>
        <Text style={[styles.welcomeSub, { color: theme.subText }]}>
          The world’s fastest messaging interface prototype.{'\n'}
          Styled after Telegram for Android with local sample data.
        </Text>
      </View>
      <View style={{ width: '100%', paddingHorizontal: 28, paddingBottom: 32, alignItems: 'center' }}>
        <TouchableOpacity
          testID="start-messaging-btn"
          style={[styles.primaryBtn, { backgroundColor: theme.accent.primary }]}
          onPress={() => navigation.navigate('PhoneNumber')}
        >
          <Text style={styles.primaryBtnText}>Start Messaging</Text>
        </TouchableOpacity>
        <Text style={{ color: theme.metaText, fontSize: 12, marginTop: 14 }}>
          Demo prototype · No real SMS or backend required
        </Text>
      </View>
    </SafeAreaView>
  );
}

export function PhoneNumberScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'PhoneNumber'>) {
  const { theme, setUserPhone } = useApp();
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [phone, setPhone] = useState('10 4429 8810');
  const [error, setError] = useState('');

  const handleContinue = () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 6) {
      setError('Please enter a valid sample phone number.');
      return;
    }
    setError('');
    const phoneDisplay = `${country.dial} ${phone.trim()}`;
    setUserPhone(phoneDisplay);
    navigation.navigate('VerificationCode', {
      phoneDisplay,
      rawPhone: phone.trim(),
      dialCode: country.dial,
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar theme={theme} title="Your phone number" onBack={() => navigation.goBack()} />
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 28 }}>
        <Text style={[styles.sectionDesc, { color: theme.subText }]}>
          Please confirm your country code and enter your sample phone number.
        </Text>

        <Text style={[styles.fieldLabel, { color: theme.accent.primary }]}>Country</Text>
        <TouchableOpacity
          testID="country-selector"
          onPress={() => setPickerOpen(true)}
          style={[styles.underlineRow, { borderBottomColor: theme.divider }]}
        >
          <Text style={{ color: theme.text, fontSize: 16, flex: 1 }}>
            [{country.flag}]  {country.name}
          </Text>
          <Ionicons name="chevron-forward" size={18} color={theme.metaText} />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', marginTop: 22, gap: 14 }}>
          <View style={{ width: 78 }}>
            <Text style={[styles.fieldLabel, { color: theme.accent.primary }]}>Code</Text>
            <View style={[styles.underlineRow, { borderBottomColor: theme.accent.primary }]}>
              <Text testID="dial-code-text" style={{ color: theme.text, fontSize: 17, fontWeight: '500' }}>
                {country.dial}
              </Text>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.fieldLabel, { color: theme.accent.primary }]}>Phone number</Text>
            <TextInput
              testID="phone-input"
              value={phone}
              onChangeText={(t) => {
                setPhone(t);
                if (error) setError('');
              }}
              keyboardType="phone-pad"
              placeholder="10 0000 0000"
              placeholderTextColor={theme.metaText}
              style={[
                styles.underlineRow,
                { color: theme.text, fontSize: 17, borderBottomColor: theme.accent.primary },
              ]}
            />
          </View>
        </View>

        {error ? (
          <Text style={{ color: theme.danger, fontSize: 13, marginTop: 10 }}>{error}</Text>
        ) : (
          <Text style={{ color: theme.metaText, fontSize: 13, marginTop: 12 }}>
            Sample number prefilled for quick testing. Verification code is {DEMO_CODE}.
          </Text>
        )}

        <TouchableOpacity
          testID="continue-phone-btn"
          style={[styles.primaryBtn, { backgroundColor: theme.accent.primary, marginTop: 32 }]}
          onPress={handleContinue}
        >
          <Text style={styles.primaryBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={pickerOpen} animationType="slide" transparent onRequestClose={() => setPickerOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { backgroundColor: theme.surface }]}>
            <View style={[styles.modalHead, { borderBottomColor: theme.divider }]}>
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>Choose a country</Text>
              <TouchableOpacity onPress={() => setPickerOpen(false)}>
                <Ionicons name="close" size={24} color={theme.subText} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setCountry(item);
                    setPickerOpen(false);
                  }}
                  style={[styles.countryRow, { borderBottomColor: theme.divider }]}
                >
                  <Text style={{ color: theme.subText, width: 32, fontWeight: '700', fontSize: 12 }}>
                    {item.flag}
                  </Text>
                  <Text style={{ color: theme.text, fontSize: 16, flex: 1 }}>{item.name}</Text>
                  <Text style={{ color: theme.accent.primary, fontSize: 15, fontWeight: '600' }}>
                    {item.dial}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function VerificationCodeScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'VerificationCode'>) {
  const { theme } = useApp();
  const { phoneDisplay } = route.params;
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '']);
  const [error, setError] = useState('');
  const refs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  const verify = (next: string[]) => {
    const code = next.join('');
    if (code.length < 5) return;
    if (code === DEMO_CODE) {
      setError('');
      navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
    } else {
      setError(`Invalid code. Use demo verification code ${DEMO_CODE}.`);
    }
  };

  const handleChange = (text: string, idx: number) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length > 1) {
      const spread = cleaned.slice(0, 5).split('');
      const next = ['', '', '', '', ''].map((_, i) => spread[i] ?? '');
      setDigits(next);
      setError('');
      verify(next);
      return;
    }
    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    setError('');
    if (cleaned && idx < 4) refs.current[idx + 1]?.focus();
    verify(next);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      <HeaderBar theme={theme} title="Enter code" onBack={() => navigation.goBack()} />
      <View style={{ flex: 1, alignItems: 'center', paddingHorizontal: 28, paddingTop: 42 }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: theme.accent.primary + '1F',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <Ionicons name="chatbox-ellipses-outline" size={34} color={theme.accent.primary} />
        </View>
        <Text style={{ color: theme.text, fontSize: 21, fontWeight: '600', marginBottom: 8 }}>
          {phoneDisplay}
        </Text>
        <Text style={{ color: theme.subText, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
          We simulated sending a 5-digit code to this number.{'\n'}
          Enter demo code <Text style={{ fontWeight: '700', color: theme.accent.primary }}>{DEMO_CODE}</Text> to continue.
        </Text>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 28 }}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              testID={`code-box-${i}`}
              value={d}
              onChangeText={(t) => handleChange(t, i)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace' && !d && i > 0) {
                  refs.current[i - 1]?.focus();
                }
              }}
              keyboardType="number-pad"
              maxLength={5}
              style={{
                width: 48,
                height: 56,
                borderRadius: 10,
                borderWidth: 1.8,
                borderColor: error ? theme.danger : d ? theme.accent.primary : theme.divider,
                backgroundColor: theme.inputBg,
                color: theme.text,
                fontSize: 24,
                fontWeight: '600',
                textAlign: 'center',
              }}
            />
          ))}
        </View>

        {error ? (
          <Text style={{ color: theme.danger, fontSize: 13, marginTop: 14 }}>{error}</Text>
        ) : (
          <TouchableOpacity
            onPress={() => {
              const filled = DEMO_CODE.split('');
              setDigits(filled);
              setError('');
            }}
            style={{ marginTop: 16 }}
          >
            <Text style={{ color: theme.accent.primary, fontSize: 13, fontWeight: '600' }}>
              Tap to fill demo code ({DEMO_CODE})
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          testID="verify-continue-btn"
          style={[styles.primaryBtn, { backgroundColor: theme.accent.primary, marginTop: 28 }]}
          onPress={() => verify(digits)}
        >
          <Text style={styles.primaryBtnText}>Verify & Open Chats</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginTop: 18, paddingVertical: 8 }}
        >
          <Text style={{ color: theme.accent.primary, fontSize: 15, fontWeight: '500' }}>
            Edit phone number
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerScreen: { flex: 1 },
  welcomeTitle: { fontSize: 28, fontWeight: '700', marginTop: 24 },
  welcomeSub: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginTop: 10 },
  primaryBtn: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  sectionDesc: { fontSize: 14, lineHeight: 20, marginBottom: 24 },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 4 },
  underlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1.5,
    paddingVertical: 10,
  },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalSheet: { maxHeight: '72%', borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 20 },
  modalHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
