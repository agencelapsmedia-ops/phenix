import { colors } from '@/src/constants/colors';
import { useAuth } from '@/src/context/AuthContext';
import { useClients } from '@/src/context/ClientContext';
import { useTransactions } from '@/src/context/TransactionContext';
import { TransactionDocument, TransactionType } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function QuotesScreen({ navigation }: any) {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { transactions } = useTransactions();
    const { clients } = useClients();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'ALL' | TransactionType>('ALL');

    const getClientName = (clientId: string | null) => {
        if (!clientId) return 'Unknown Client';
        const client = clients.find(c => c.id === clientId);
        return client ? `${client.firstName} ${client.lastName}` : 'Unknown Client';
    };

    const filteredData = transactions.filter(item => {
        // Role-based Access Control
        if (user && (user.role === 'ELECTRICIAN' || user.role === 'CLIENT')) {
            if (item.clientId !== user.id) return false;
        }

        if (filter !== 'ALL' && item.type !== filter) return false;
        if (search) {
            const clientName = getClientName(item.clientId).toLowerCase();
            return item.number.toLowerCase().includes(search.toLowerCase()) ||
                clientName.includes(search.toLowerCase());
        }
        return true;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const renderItem = ({ item }: { item: TransactionDocument }) => {
        const isQuote = item.type === 'QUOTE';
        const statusColor = item.status === 'PAID' ? colors.success :
            item.status === 'DRAFT' ? colors.text.tertiary :
                colors.primary;

        return (
            <TouchableOpacity
                style={styles.card}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('QuoteDetail', { id: item.id })}
            >
                <View style={styles.cardHeader}>
                    <Text style={styles.number}>{item.number}</Text>
                    <View style={[styles.badge, { backgroundColor: isQuote ? '#DBEAFE' : '#DCFCE7' }]}>
                        <Text style={[styles.badgeText, { color: isQuote ? '#1E40AF' : '#166534' }]}>
                            {t(`common.${item.type.toLowerCase()}`)}
                        </Text>
                    </View>
                </View>
                <Text style={styles.client}>{getClientName(item.clientId)}</Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                    <View style={styles.amountContainer}>
                        <Text style={[styles.status, { color: statusColor }]}>{item.status}</Text>
                        <Text style={styles.amount}>${item.total.toFixed(2)}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('Transactions')}</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color={colors.text.tertiary} style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder={t('Search by number or client')}
                            placeholderTextColor={colors.text.tertiary}
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>

                    <View style={styles.tabs}>
                        <TouchableOpacity style={[styles.tab, filter === 'ALL' && styles.tabActive]} onPress={() => setFilter('ALL')}>
                            <Text style={[styles.tabText, filter === 'ALL' && styles.tabTextActive]}>{t('All')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.tab, filter === 'QUOTE' && styles.tabActive]} onPress={() => setFilter('QUOTE')}>
                            <Text style={[styles.tabText, filter === 'QUOTE' && styles.tabTextActive]}>{t('Quotes')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.tab, filter === 'INVOICE' && styles.tabActive]} onPress={() => setFilter('INVOICE')}>
                            <Text style={[styles.tabText, filter === 'INVOICE' && styles.tabTextActive]}>{t('Invoices')}</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>

            <FlatList
                data={filteredData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>{t('No transactions found')}</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        backgroundColor: colors.primary, // VoltCore Blue
        paddingBottom: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        marginHorizontal: 16,
        marginTop: 8,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: colors.text.primary,
    },
    tabs: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 16,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 8,
    },
    tabActive: {
        backgroundColor: '#FFF',
    },
    tabText: {
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '600',
        fontSize: 13,
    },
    tabTextActive: {
        color: colors.primary,
        fontWeight: '700',
    },
    list: {
        padding: 16,
        gap: 12,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    number: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '700',
    },
    client: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
    },
    date: {
        fontSize: 14,
        color: colors.text.tertiary,
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    status: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    amount: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primary,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
        paddingHorizontal: 20,
    },
    emptyText: {
        fontSize: 16,
        color: colors.text.secondary,
    },
});
