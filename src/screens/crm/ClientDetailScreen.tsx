import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { useTransactions } from '@/src/context/TransactionContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ClientDetailScreen({ route, navigation }: any) {
    const { clientId } = route.params;
    const { clients } = useClients();
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'TRANSACTIONS' | 'DOCUMENTS'>('OVERVIEW');

    const client = clients.find(c => c.id === clientId);

    if (!client) {
        return (
            <View style={styles.center}>
                <Text>Client not found</Text>
            </View>
        );
    }

    const isCommercial = client.type === 'COMMERCIAL';
    const initials = isCommercial
        ? client.companyName?.substring(0, 2).toUpperCase()
        : client.firstName.substring(0, 1) + client.lastName.substring(0, 1);

    const { getTransactionsByClient } = useTransactions();
    const clientTransactions = getTransactionsByClient(clientId);

    const renderTransactions = () => (
        <View style={styles.section}>
            {clientTransactions.length === 0 ? (
                <View style={styles.placeholder}>
                    <Ionicons name="receipt-outline" size={48} color={colors.text.tertiary} />
                    <Text style={styles.placeholderText}>No transactions found</Text>
                </View>
            ) : (
                clientTransactions.map(t => (
                    <TouchableOpacity
                        key={t.id}
                        style={styles.card}
                        onPress={() => navigation.navigate('QuoteDetail', { id: t.id })}
                    >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text style={{ fontWeight: '700', color: colors.text.primary }}>{t.number}</Text>
                            <Text style={{
                                fontWeight: '700',
                                color: t.type === 'QUOTE' ? '#1E40AF' : '#166534',
                                fontSize: 12
                            }}>{t.type}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ color: colors.text.tertiary }}>{new Date(t.createdAt).toLocaleDateString()}</Text>
                            <Text style={{ fontWeight: '700', color: colors.primary }}>${t.total.toFixed(2)}</Text>
                        </View>
                    </TouchableOpacity>
                ))
            )}
        </View>
    );

    const renderOverview = () => (
        <View style={styles.section}>
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Contact Information</Text>
                <View style={styles.row}>
                    <Ionicons name="mail-outline" size={20} color={colors.text.tertiary} />
                    <Text style={styles.rowText}>{client.email}</Text>
                </View>
                <View style={styles.row}>
                    <Ionicons name="call-outline" size={20} color={colors.text.tertiary} />
                    <Text style={styles.rowText}>{client.phone}</Text>
                </View>
                {client.billingAddress && (
                    <View style={styles.row}>
                        <Ionicons name="location-outline" size={20} color={colors.text.tertiary} />
                        <Text style={styles.rowText}>
                            {client.billingAddress.street}, {client.billingAddress.city}
                        </Text>
                    </View>
                )}
                {client.additionalAddresses?.map((addr, index) => (
                    <View key={index} style={[styles.row, { alignItems: 'flex-start' }]}>
                        <Ionicons name="map-outline" size={20} color={colors.text.tertiary} style={{ marginTop: 2 }} />
                        <View>
                            {!!addr.type && <Text style={[styles.rowText, { fontSize: 12, color: colors.text.secondary, fontWeight: '600' }]}>{addr.type}</Text>}
                            <Text style={styles.rowText}>
                                {addr.street}, {addr.city}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>System</Text>
                <View style={styles.row}>
                    <Text style={styles.label}>Code:</Text>
                    <Text style={styles.value}>{client.code}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Type:</Text>
                    <Text style={styles.value}>{client.type}</Text>
                </View>
                {client.electricianId && (
                    <View style={styles.row}>
                        <Text style={styles.label}>Electrician:</Text>
                        <Text style={styles.value}>{client.electricianId}</Text>
                    </View>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
            <SafeAreaView edges={['top']} style={styles.headerSafe}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Client Profile</Text>
                    <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('AddClient', { clientId })}>
                        <Ionicons name="create-outline" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>

                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{initials}</Text>
                    </View>
                    <Text style={styles.profileName}>
                        {isCommercial ? client.companyName : `${client.firstName} ${client.lastName}`}
                    </Text>
                    <Text style={styles.profileCode}>{client.code}</Text>
                </View>

                {/* Tabs */}
                <View style={styles.tabs}>
                    {(['OVERVIEW', 'TRANSACTIONS', 'DOCUMENTS'] as const).map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, activeTab === tab && styles.activeTab]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </SafeAreaView>

            <ScrollView contentContainerStyle={styles.content}>
                {activeTab === 'OVERVIEW' && renderOverview()}
                {activeTab === 'TRANSACTIONS' && renderTransactions()}
                {activeTab === 'DOCUMENTS' && (
                    <View style={styles.placeholder}>
                        <Ionicons name="folder-open-outline" size={48} color={colors.text.tertiary} />
                        <Text style={styles.placeholderText}>No documents linked</Text>
                    </View>
                )}
            </ScrollView>
        </View >
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerSafe: {
        backgroundColor: colors.primary,
        paddingBottom: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    backButton: {
        padding: 8,
    },
    editButton: {
        padding: 8,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#EFF6FF', // Light blue
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        borderWidth: 4,
        borderColor: '#FFF',
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.primary,
    },
    profileName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 4,
    },
    profileCode: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '500',
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 16,
    },
    tab: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    activeTab: {
        backgroundColor: '#FFF',
    },
    tabText: {
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '600',
        fontSize: 14,
    },
    activeTabText: {
        color: colors.primary,
    },
    content: {
        padding: 16,
        backgroundColor: colors.background,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    section: {
        gap: 16,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
    },
    rowText: {
        fontSize: 16,
        color: colors.text.primary,
    },
    label: {
        fontSize: 16,
        color: colors.text.secondary,
        width: 100,
    },
    value: {
        fontSize: 16,
        color: colors.text.primary,
        fontWeight: '500',
    },
    placeholder: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    placeholderText: {
        color: colors.text.tertiary,
        fontSize: 16,
    },
});
