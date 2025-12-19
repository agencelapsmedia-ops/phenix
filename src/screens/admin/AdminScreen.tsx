import { useAuth } from '@/src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminScreen({ navigation }: any) {
    const { t } = useTranslation();
    const { user } = useAuth();

    // Strict Access Control
    if (user?.role !== 'ADMIN') {
        return (
            <View style={styles.center}>
                <Ionicons name="lock-closed-outline" size={64} color="#EF4444" />
                <Text style={styles.accessDeniedText}>{t('Access Denied')}</Text>
                <Text style={styles.accessDeniedSubtext}>{t('You do not have permission to view this area.')}</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>{t('Go Back')}</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const renderMenuOption = (title: string, subtitle: string, icon: keyof typeof Ionicons.glyphMap, color: string, onPress: () => void) => (
        <TouchableOpacity style={styles.optionCard} onPress={onPress}>
            <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
                <Ionicons name={icon} size={24} color={color} />
            </View>
            <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{title}</Text>
                <Text style={styles.optionSubtitle}>{subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor="#4B5563" />

            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBackButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('home.modules.admin.title')}</Text>
                        <View style={{ width: 40 }} />
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>User Management</Text>
                    {renderMenuOption('Users', 'Manage accounts and roles', 'people', '#2563EB', () => navigation.navigate('AdminUsers'))}
                    {renderMenuOption('Permissions', 'Configure role access', 'key', '#7C3AED', () => Alert.alert('Coming Soon'))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>System</Text>
                    {renderMenuOption('App Settings', 'General configuration', 'settings', '#4B5563', () => navigation.navigate('AdminSettings'))}
                    {renderMenuOption('Logs', 'View system activity', 'list', '#059669', () => Alert.alert('Coming Soon'))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Data & Maintenance</Text>
                    {renderMenuOption('Database', 'Backup and restore', 'server', '#EA580C', () => Alert.alert('Coming Soon'))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#FFF',
    },
    accessDeniedText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        marginTop: 16,
    },
    accessDeniedSubtext: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 24,
    },
    backButton: {
        backgroundColor: '#111827',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    backButtonText: {
        color: '#FFF',
        fontWeight: '600',
    },
    header: {
        backgroundColor: '#4B5563',
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    headerBackButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
    },
    content: {
        padding: 20,
        gap: 24,
    },
    section: {
        gap: 12,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 2,
    },
    optionSubtitle: {
        fontSize: 14,
        color: '#6B7280',
    },
});
