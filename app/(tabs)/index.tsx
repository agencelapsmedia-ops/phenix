import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import LanguageSwitch from '@/components/language-switch';

type Role = 'admin' | 'distributor' | 'pro' | 'client';

// TODO: replace this with the real role from user profile
const MOCK_ROLE: Role = 'admin';

export default function HomeScreen() {
  const { t } = useTranslation();
  const role = MOCK_ROLE;

  const modules = useMemo(() => {
    const base = [
      'catalog',
      'quotes',
      'projects',
      'documents',
      'payments',
      'pricing',
      'crm',
      'admin',
    ] as const;

    if (role === 'client') return ['projects', 'documents', 'payments'] as const;
    if (role === 'pro') return ['catalog', 'quotes', 'projects', 'documents', 'payments'] as const;
    if (role === 'distributor') return ['catalog', 'quotes', 'projects', 'documents', 'payments', 'pricing'] as const;
    return base;
  }, [role]);

  const ctaLabel =
    role === 'client' ? t('home.cta.clientPrimary') : t('home.cta.primary');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LanguageSwitch />

      <View style={styles.hero}>
        <Text style={styles.title}>{t('home.hero.title')}</Text>
        <Text style={styles.subtitle}>{t('home.hero.subtitle')}</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t('home.modules.title') ?? 'Modules'}</Text>
      </View>

      <View style={styles.cards}>
        {modules.map((key) => (
          <View key={key} style={styles.card}>
            <Text style={styles.cardTitle}>{t(`home.modules.${key}.title`)}</Text>
            <Text style={styles.cardDesc}>{t(`home.modules.${key}.desc`)}</Text>
          </View>
        ))}
        {modules.length === 0 && (
          <Text style={styles.empty}>{t('home.states.emptyModules')}</Text>
        )}
      </View>

      <View style={styles.cta}>
        <Text style={styles.ctaButton}>{ctaLabel}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
    backgroundColor: '#FFFFFF',
  },
  hero: {
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#006637',
  },
  subtitle: {
    fontSize: 16,
    color: '#58595B',
  },
  sectionHeader: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#006637',
  },
  cards: {
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#006637',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#58595B',
  },
  empty: {
    color: '#58595B',
    fontSize: 14,
  },
  cta: {
    marginTop: 8,
  },
  ctaButton: {
    backgroundColor: '#009447',
    color: '#FFFFFF',
    textAlign: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    fontWeight: '700',
    fontSize: 16,
  },
});
