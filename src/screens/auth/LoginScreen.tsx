import AppButton from '@/src/components/AppButton';
import AppTextInput from '@/src/components/AppTextInput';
import { colors } from '@/src/constants/colors';
import { useAuth } from '@/src/context/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { z } from 'zod';

WebBrowser.maybeCompleteAuthSession();

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type FormValues = z.infer<typeof schema>;

export default function LoginScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { loginEmail, loginGoogle, loading } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const googleIds = useMemo(
    () => ({
      web: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
      ios: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
      android: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    }),
    [],
  );

  const hasGoogle = !!googleIds.web;
  const isMock = process.env.EXPO_PUBLIC_USE_MOCK_AUTH === 'true';

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: hasGoogle ? googleIds.web : 'dummy-web-client-id',
    iosClientId: hasGoogle ? googleIds.ios : undefined,
    androidClientId: hasGoogle ? googleIds.android : undefined,
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const idToken = response.params.id_token;
      if (idToken) {
        loginGoogle(idToken).catch(() => {
          Alert.alert(t('auth.errors.api'));
        });
      }
    }
  }, [response, loginGoogle, t]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await loginEmail(values.email, values.password);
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
          <Image source={require('@/src/assets/images/logo.png')} style={styles.logoImage} resizeMode="contain" />
        </View>
        <Text style={styles.title}>Phénix</Text>
        <Text style={styles.subtitle}>{t('auth.subtitle')}</Text>
      </View>

      <View style={styles.formContainer}>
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

        <TouchableOpacity
          onPress={() => navigation?.navigate?.('ForgotPassword')}
          style={styles.forgot}>
          <Text style={styles.forgotText}>{t('auth.forgotPassword')}</Text>
        </TouchableOpacity>

        <AppButton
          title={t('auth.loginCta')}
          onPress={onSubmit}
          loading={loading}
        />

        <View style={styles.separator}>
          <View style={styles.sepLine} />
          <Text style={styles.sepText}>{t('auth.or')}</Text>
          <View style={styles.sepLine} />
        </View>

        <AppButton
          title={t('auth.loginWithGoogle')}
          onPress={() => {
            if (isMock) {
              loginGoogle('mock-id-token');
            } else {
              promptAsync();
            }
          }}
          disabled={(!request || !hasGoogle) && !isMock}
          variant="ghost"
          style={{ borderColor: colors.border, backgroundColor: '#FFF' }}
        />
        {!hasGoogle && !isMock ? (
          <Text style={styles.helper}>{t('auth.googleMissing')}</Text>
        ) : null}

        <TouchableOpacity
          onPress={() => navigation?.navigate?.('Signup')}
          style={styles.bottomLink}>
          <Text style={styles.bottomLinkText}>{t('auth.noAccount')}</Text>
          <Text style={styles.bottomLinkHighlight}>{t('Sign up')}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Clean white background for auth
    paddingHorizontal: 24,
    justifyContent: 'center',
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
  logoImage: {
    width: '120%',
    height: '120%',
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
  forgot: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  sepLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  sepText: {
    marginHorizontal: 16,
    color: colors.text.tertiary,
    fontSize: 14,
    fontWeight: '500',
  },
  helper: {
    marginTop: 12,
    color: colors.text.tertiary,
    fontSize: 12,
    textAlign: 'center',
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

