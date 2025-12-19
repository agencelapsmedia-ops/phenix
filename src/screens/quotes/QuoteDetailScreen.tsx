import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { useTransactions } from '@/src/context/TransactionContext';
import { TransactionDocument } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function QuoteDetailScreen({ route, navigation }: any) {
    const { id } = route.params;
    const { t } = useTranslation();
    const { transactions, addTransaction, getNextNumber, updateTransaction } = useTransactions();
    const { clients } = useClients();

    const transaction = transactions.find(t => t.id === id);

    if (!transaction) {
        return (
            <View style={styles.center}>
                <Text>Transaction not found</Text>
            </View>
        );
    }

    const client = clients.find(c => c.id === transaction.clientId);
    const isQuote = transaction.type === 'QUOTE';

    // Mock PDF generation
    const handlePrint = () => {
        Alert.alert('PDF Generated', `Document ${transaction.number}.pdf has been saved/shared.`);
    };

    const handleConvertToInvoice = async () => {
        Alert.alert(
            t('Convert to Invoice'),
            t('This will create a new Invoice from this Quote. Continue?'),
            [
                { text: t('Cancel'), style: 'cancel' },
                {
                    text: t('Convert'),
                    onPress: async () => {
                        const newDoc: TransactionDocument = {
                            ...transaction,
                            id: Math.random().toString(36).substr(2, 9),
                            number: getNextNumber('INVOICE'),
                            type: 'INVOICE',
                            status: 'PENDING',
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString(),
                        };

                        await addTransaction(newDoc);
                        await updateTransaction(transaction.id, { status: 'SENT' }); // Or 'CLOSED'

                        Alert.alert('Success', `Invoice ${newDoc.number} created.`);
                        navigation.replace('QuoteDetail', { id: newDoc.id });
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.row}>
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSku}>{item.sku}</Text>
            </View>
            <Text style={styles.qty}>x{item.quantity}</Text>
            <Text style={styles.price}>${item.total.toFixed(2)}</Text>
        </View>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{transaction.number}</Text>
                        <TouchableOpacity onPress={handlePrint}>
                            <Ionicons name="print-outline" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Status Banner */}
                <View style={[styles.banner, { backgroundColor: isQuote ? '#EFF6FF' : '#F0FDF4' }]}>
                    <Text style={[styles.bannerText, { color: isQuote ? '#1E40AF' : '#15803D' }]}>
                        {isQuote ? 'SOUMISSION (QUOTE)' : 'FACTURE (INVOICE)'} • {transaction.status}
                    </Text>
                </View>

                {/* Client Info */}
                <View style={styles.section}>
                    <Text style={styles.label}>{t('Client')}</Text>
                    <Text style={styles.clientName}>{client ? `${client.firstName} ${client.lastName}` : 'Unknown'}</Text>
                    {client?.email && <Text style={styles.clientMeta}>{client.email}</Text>}
                    <Text style={styles.clientMeta}>Date: {new Date(transaction.createdAt).toLocaleDateString()}</Text>
                </View>

                {/* Items */}
                <View style={styles.section}>
                    <Text style={styles.label}>{t('Items')}</Text>
                    {transaction.items.map((item, index) => (
                        <View key={index} style={styles.row}>
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <Text style={styles.itemSku}>{item.sku}</Text>
                            </View>
                            <Text style={styles.qty}>x{item.quantity}</Text>
                            <Text style={styles.price}>${item.total.toFixed(2)}</Text>
                        </View>
                    ))}
                </View>

                {/* Totals */}
                <View style={styles.totals}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Subtotal</Text>
                        <Text style={styles.totalValue}>${transaction.subtotal.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>TPS</Text>
                        <Text style={styles.totalValue}>${transaction.taxes.tps.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>TVQ</Text>
                        <Text style={styles.totalValue}>${transaction.taxes.tvq.toFixed(2)}</Text>
                    </View>
                    <View style={[styles.totalRow, styles.finalTotal]}>
                        <Text style={styles.finalLabel}>Total</Text>
                        <Text style={styles.finalValue}>${transaction.total.toFixed(2)} {transaction.currency}</Text>
                    </View>
                </View>

                {/* Actions */}
                {isQuote && transaction.status !== 'PAID' && (
                    <TouchableOpacity style={styles.actionButton} onPress={handleConvertToInvoice}>
                        <Text style={styles.actionText}>{t('Convert to Invoice')}</Text>
                        <Ionicons name="swap-horizontal" size={20} color="#FFF" />
                    </TouchableOpacity>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        backgroundColor: colors.primary,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
        gap: 20,
    },
    banner: {
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 8,
    },
    bannerText: {
        fontWeight: '700',
        fontSize: 14,
        letterSpacing: 1,
    },
    section: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    label: {
        fontSize: 12,
        color: colors.text.tertiary,
        marginBottom: 8,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    clientName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    clientMeta: {
        fontSize: 14,
        color: colors.text.secondary,
        marginTop: 2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
        paddingBottom: 12,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.text.primary,
    },
    itemSku: {
        fontSize: 12,
        color: colors.text.tertiary,
    },
    qty: {
        width: 40,
        textAlign: 'center',
        fontSize: 14,
        color: colors.text.secondary,
    },
    price: {
        width: 80,
        textAlign: 'right',
        fontSize: 15,
        fontWeight: '600',
        color: colors.text.primary,
    },
    totals: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 16,
        gap: 12,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    totalLabel: {
        fontSize: 14,
        color: colors.text.secondary,
    },
    totalValue: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    finalTotal: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
        marginTop: 4,
    },
    finalLabel: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    finalValue: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.primary,
    },
    actionButton: {
        backgroundColor: colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 16,
        gap: 8,
    },
    actionText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
