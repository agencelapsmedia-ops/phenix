import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

export const LanguageSwitch = () => {
  const { i18n, t } = useTranslation();
  const current = i18n.language === 'en' ? 'en' : 'fr';

  const setLang = (lang: 'fr' | 'en') => {
    i18n.changeLanguage(lang);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('home.language.switchLabel')}</Text>
      <View style={styles.row}>
        {(['fr', 'en'] as const).map((lang) => {
          const active = current === lang;
          return (
            <Pressable
              key={lang}
              onPress={() => setLang(lang)}
              style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{lang.toUpperCase()}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#006637',
    backgroundColor: '#FFFFFF',
  },
  chipActive: {
    backgroundColor: '#009447',
    borderColor: '#006637',
  },
  chipText: {
    color: '#006637',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});

export default LanguageSwitch;

