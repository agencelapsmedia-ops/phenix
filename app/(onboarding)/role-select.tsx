import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RoleSelectScreen() {
    const router = useRouter();
    const { t } = useTranslation();

    const handleRoleSelect = (role: 'client' | 'employee') => {
        if (role === 'client') {
            router.push('/signup'); // Clients sign up
        } else {
            router.push('/login'); // Employees log in
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>{t('Welcome to PHÉNIX')}</Text>
                        <Text style={styles.subtitle}>{t('Choose how you want to continue')}</Text>
                    </View>

                    <View style={styles.cardsContainer}>
                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.7}
                            onPress={() => handleRoleSelect('client')}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: '#EFF6FF' }]}>
                                <Ionicons name="home-outline" size={32} color={colors.primary} />
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{t('I am a Client')}</Text>
                                <Text style={styles.cardDesc}>{t('I want to request quotes, view projects, and manage my profile.')}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color={colors.text.tertiary} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.7}
                            onPress={() => handleRoleSelect('employee')}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: '#F3F4F6' }]}>
                                <Ionicons name="briefcase-outline" size={32} color={colors.text.primary} />
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{t('I am an Employee')}</Text>
                                <Text style={styles.cardDesc}>{t('Access the CRM, manage tasks, and view schedules.')}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color={colors.text.tertiary} />
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    content: {
        flex: 1,
        padding: 24,
        paddingTop: 40,
    },
    titleContainer: {
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: colors.text.primary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: colors.text.secondary,
        lineHeight: 24,
    },
    cardsContainer: {
        gap: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.03,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
        marginRight: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 13,
        color: colors.text.secondary,
        lineHeight: 18,
    },
});
