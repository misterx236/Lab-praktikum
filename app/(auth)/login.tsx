import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../src/components/ui/Screen';
import AppButton from '../../src/components/ui/AppButton';
import AppInput from '../../src/components/ui/AppInput';
import { useAuth } from '../../src/hooks/useAuth';
import { useTheme } from '../../src/hooks/useTheme';
import { AuthError } from '../../src/api/auth';
import { spacing } from '../../src/theme/spacing';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const { colors } = useTheme();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (submitting) return;
    setError(null);

    if (!login.trim() || !password) {
      setError('Введите логин и пароль');
      return;
    }

    setSubmitting(true);
    try {
      await signIn({ login: login.trim(), password });
      router.replace('/');
    } catch (e) {
      const message =
        e instanceof AuthError
          ? e.message
          : 'Не удалось войти. Проверьте сеть.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen scroll padded>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Вход</Text>
        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          Планировщик учебных задач
        </Text>
      </View>

      <AppInput
        label="Логин"
        value={login}
        onChangeText={setLogin}
        autoCapitalize="none"
        placeholder="Введите логин"
      />
      <AppInput
        label="Пароль"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        placeholder="Введите пароль"
        secureTextEntry
      />

      {error ? (
        <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
      ) : null}

      <AppButton
        title={submitting ? 'Вход…' : 'Войти'}
        onPress={handleSubmit}
        disabled={submitting}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.lg, marginBottom: spacing.lg },
  title: { fontSize: 26, fontWeight: '700', marginBottom: spacing.xs },
  subtitle: { fontSize: 15 },
  error: { fontSize: 14, marginBottom: spacing.sm },
});