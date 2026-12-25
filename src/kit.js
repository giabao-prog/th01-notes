import React from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export const ink = '#181C22',
  paper = '#F7F6EF',
  accent = '#FDD55F';
export function Page({ children, title, action }) {
  const compact = useWindowDimensions().height < 490;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: ink }}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: compact ? 6 : 16,
            gap: 14,
          }}
        >
          {!compact && (
            <View style={s.row}>
              <Text
                style={{ fontWeight: '900', color: accent, letterSpacing: 1 }}
              >
                GB / TH01
              </Text>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    textAlign: 'right',
                    fontWeight: '700',
                    color: paper,
                  }}
                >
                  {process.env.EXPO_PUBLIC_NAME || 'Gia Bảo'}
                </Text>
                <Text
                  style={{ textAlign: 'right', color: '#BBC1CC', fontSize: 12 }}
                >
                  {process.env.EXPO_PUBLIC_ID || 'Góc học tập'}
                </Text>
              </View>
            </View>
          )}
          <View style={s.row}>
            <Text
              style={{
                flex: 1,
                color: paper,
                fontSize: compact ? 21 : 29,
                fontWeight: '900',
              }}
            >
              {title}
            </Text>
            {action}
          </View>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: paper,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              flex: 1,
              width: '100%',
              maxWidth: 780,
              alignSelf: 'center',
              paddingHorizontal: 16,
              paddingTop: 16,
              gap: 12,
            }}
          >
            {children}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Btn({
  label,
  onPress,
  disabled = false,
  bg = accent,
  fg = ink,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44,
        paddingHorizontal: 14,
        paddingVertical: 11,
        borderRadius: 22,
        justifyContent: 'center',
        backgroundColor: bg,
        opacity: pressed || disabled ? 0.55 : 1,
      })}
    >
      <Text
        style={{
          fontWeight: '800',
          fontSize: 15,
          color: fg,
          textAlign: 'center',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function Field({ placeholder, style, ...rest }) {
  return (
    <TextInput
      accessibilityLabel={placeholder}
      placeholder={placeholder}
      placeholderTextColor="#626873"
      clearButtonMode="while-editing"
      style={[s.input, style]}
      {...rest}
    />
  );
}
export function Empty({ title, body }) {
  return (
    <View
      style={{
        paddingVertical: 32,
        paddingHorizontal: 16,
        gap: 8,
        alignItems: 'center',
      }}
    >
      <Text style={s.head}>{title}</Text>
      <Text style={[s.text, { textAlign: 'center' }]}>{body}</Text>
    </View>
  );
}
export const fold = (t) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
export const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  head: { fontSize: 19, fontWeight: '800', color: ink },
  text: { fontSize: 16, lineHeight: 23, color: '#464D58' },
  small: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#535B63',
  },
  input: {
    backgroundColor: 'white',
    borderColor: '#D1D3CF',
    borderWidth: 1,
    color: ink,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
    borderRadius: 14,
    fontSize: 16,
  },
  block: { padding: 16, gap: 10, borderRadius: 18, backgroundColor: 'white' },
  line: {
    borderBottomWidth: 1,
    borderBottomColor: '#D5D7D1',
    paddingVertical: 15,
    gap: 8,
  },
});
