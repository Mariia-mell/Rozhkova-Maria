import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';
import { AppInput, AppButton } from '../components/ui';

export default function AuthScreen() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('Мария Рожкова');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, register, authLoading, authError, clearAuthError } = useAuthStore();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) return;
    if (isRegisterMode) {
      await register({ name, email, password });
    } else {
      await login({ email, password });
    }
  };

  const toggleMode = () => {
    clearAuthError();
    setIsRegisterMode((prev) => !prev);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Логотип / Иконка */}
          <View style={styles.logoCircle}>
            <Ionicons name="paw" size={36} color="#D47FA6" />
          </View>

          <Text style={styles.title}>
            {isRegisterMode ? 'Регистрация' : 'Добро пожаловать!'}
          </Text>
          <Text style={styles.subtitle}>
            {isRegisterMode
              ? 'Создайте аккаунт для ухода за вашим питомцем'
              : 'Войдите, чтобы управлять расписанием Газявы'}
          </Text>

          <View style={styles.card}>
            {isRegisterMode && (
              <AppInput
                label="Ваше имя"
                placeholder="Мария Рожкова"
                value={name}
                onChangeText={setName}
              />
            )}

            <AppInput
              label="Email"
              placeholder="maria@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <AppInput
              label="Пароль (минимум 6 символов)"
              placeholder="••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {authError ? (
              <Text style={styles.errorText}>{authError}</Text>
            ) : null}

            <AppButton
              title={isRegisterMode ? 'Зарегистрироваться' : 'Войти'}
              onPress={handleSubmit}
              disabled={authLoading || !email.trim() || password.length < 6}
              style={{ marginTop: 8 }}
            />
          </View>

          <TouchableOpacity style={styles.switchBtn} onPress={toggleMode}>
            <Text style={styles.switchText}>
              {isRegisterMode
                ? 'Уже есть аккаунт? Войти'
                : 'Нет аккаунта? Зарегистрироваться'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F7' },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F3D8EB',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C1C1E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 13,
    marginBottom: 10,
    textAlign: 'center',
  },
  switchBtn: {
    marginTop: 20,
    alignItems: 'center',
  },
  switchText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D47FA6',
  },
});
