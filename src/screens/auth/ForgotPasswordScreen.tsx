import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import AppTextInput from '@/src/components/AppTextInput';
import AppButton from '@/src/components/AppButton';

const schema = z.object({
  email: z.string().email(),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordScreen({ navigation }: any) {
  const { t } = useTranslation();
  const [sending, setSending] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSending(true);
    try {
      Alert.alert(t('auth.forgotSent'));
      navigation?.goBack?.();
    } finally {
      setSending(false);
    }
  });

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{t('auth.forgotTitle')}</Text>
      <Text style={styles.subtitle}>{t('auth.forgotSubtitle')}</Text>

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
            leftIcon={<Text>✉️</Text>}
            placeholder={t('auth.emailPlaceholder')}
          />
        )}
      />

      <AppButton title={t('auth.sendLink')} onPress={onSubmit} loading={sending} style={{ marginTop: 12 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F6F8FA',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
    color: '#111827',
  },
  subtitle: {
    color: '#4B5563',
    marginBottom: 16,
  },
});

