import AppButton from '@/src/components/AppButton';
import AppTextInput from '@/src/components/AppTextInput';
import { colors } from '@/src/constants/colors';
import { useAuth } from '@/src/context/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Nom trop court'),
  email: z.string().email(),
  password: z.string().min(8),
});

type FormValues = z.infer<typeof schema>;

export default function SignupScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { registerEmail, loading } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerEmail(values.email, values.password, values.name);
    } catch (e) {
      Alert.alert(t('auth.errors.api'));
    }
  });

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>⚡</Text>
        </View>
        <Text style={styles.title}>VoltCore Connect</Text>
        <Text style={styles.subtitle}>{t('auth.subtitle')}</Text>
      </View>

      <View style={styles.formContainer}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value } }) => (
            <AppTextInput
              label={t('auth.nameLabel')}
              value={value}
              onChangeText={onChange}
              error={errors.name?.message}
              placeholder={t('auth.namePlaceholder')}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <AppTextInput
              label={t('auth.emailLabel')}
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
              error={errors.email?.message}
              placeholder={t('auth.emailPlaceholder')}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <AppTextInput
              label={t('auth.passwordLabel')}
              secureTextEntry
              secureToggle
              value={value}
              onChangeText={onChange}
              error={errors.password?.message}
              placeholder={t('auth.passwordPlaceholder')}
            />
          )}
        />

        <AppButton
          title={t('auth.signupCta')}
          onPress={onSubmit}
          loading={loading}
        />

        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          style={styles.bottomLink}>
          <Text style={styles.bottomLinkText}>{t('auth.haveAccount')}</Text>
          <Text style={styles.bottomLinkHighlight}>{t('Log In')}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Clean white
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 8,
  },
  logoText: {
    fontSize: 32,
    color: '#FFF',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.text.secondary,
    marginTop: 8,
    fontSize: 16,
  },
  formContainer: {
    width: '100%',
  },
  bottomLink: {
    marginTop: 24,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  bottomLinkText: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  bottomLinkHighlight: {
    color: colors.primary,
    fontWeight: '700',
  },
});

