import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen({ navigation }: any) {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
                        <Text style={styles.headerButtonText}>{t('Back')}</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{t('Settings')}</Text>
                    <View style={{ width: 60 }} />
                </View>

                <View style={styles.content}>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>{t('Language')}</Text>
                        <View style={styles.card}>
                            <TouchableOpacity
                                style={[styles.option, i18n.language.startsWith('fr') && styles.optionActive]}
                                onPress={() => changeLanguage('fr')}
                            >
                                <Text style={[styles.optionText, i18n.language.startsWith('fr') && styles.optionTextActive]}>Français</Text>
                                {i18n.language.startsWith('fr') && <Ionicons name="checkmark-circle" size={20} color={colors.primary} />}
                            </TouchableOpacity>
                            <View style={styles.divider} />
                            <TouchableOpacity
                                style={[styles.option, i18n.language.startsWith('en') && styles.optionActive]}
                                onPress={() => changeLanguage('en')}
                            >
                                <Text style={[styles.optionText, i18n.language.startsWith('en') && styles.optionTextActive]}>English</Text>
                                {i18n.language.startsWith('en') && <Ionicons name="checkmark-circle" size={20} color={colors.primary} />}
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.helperText}>{t('The application will instantly switch to the selected language.')}</Text>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    safeArea: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
    headerButton: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, backgroundColor: '#FFF', borderRadius: 8, borderWidth: 1, borderColor: colors.border },
    headerButtonText: { fontWeight: '600', color: colors.text.primary },
    headerTitle: { fontSize: 20, fontWeight: '700', color: colors.text.primary },
    content: { padding: 20 },
    section: { marginBottom: 24 },
    sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: colors.text.secondary },
    card: { backgroundColor: colors.surface, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
    option: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
    optionActive: { backgroundColor: '#EFF6FF' }, // Light Blue
    optionText: { fontSize: 16, color: colors.text.secondary },
    optionTextActive: { fontWeight: '600', color: colors.primary },
    divider: { height: 1, backgroundColor: colors.border },
    helperText: { marginTop: 8, fontSize: 13, color: colors.text.tertiary },
});
