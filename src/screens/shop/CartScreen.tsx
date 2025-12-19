import { colors } from '@/src/constants/colors';
import { useAuth } from '@/src/context/AuthContext';
import { useCart } from '@/src/context/CartContext';
import { useClients } from '@/src/context/ClientContext';
import { TransactionLine } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, FlatList, Modal, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen({ navigation }: any) {
    const { t } = useTranslation();
    const {
        items, subtotal, taxes, total, mode, selectedClientId,
        updateQuantity, removeItem, setMode, setClient, saveTransaction
    } = useCart();
    const { user } = useAuth();
    const { clients } = useClients();

    const [isClientModalOpen, setIsClientModalOpen] = useState(false);

    const selectedClient = clients.find(c => c.id === selectedClientId);

    const isSelfPurchaser = user?.role === 'ELECTRICIAN' || user?.role === 'CLIENT';

    const handleSave = async () => {
        if (!selectedClientId && !isSelfPurchaser) {
            Alert.alert(t('common.required'), t('Please select a client first.'));
            return;
        }
        try {
            await saveTransaction(mode === 'INVOICE'); // If invoice, save as PAID (mock)
            Alert.alert(
                t('Success'),
                mode === 'QUOTE' ? 'Quote saved to drafts.' : 'Invoice processed and paid.',
                [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
        } catch (error) {
            Alert.alert('Error', 'Failed to save transaction.');
        }
    };

    const renderItem = ({ item }: { item: TransactionLine }) => (
        <View style={styles.itemRow}>
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>{item.sku} • ${item.unitPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.qtyContainer}>
                <TouchableOpacity onPress={() => updateQuantity(item.productId, item.quantity - 1)} style={styles.qtyBtn}>
                    <Ionicons name="remove" size={16} color={colors.text.primary} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.productId, item.quantity + 1)} style={styles.qtyBtn}>
                    <Ionicons name="add" size={16} color={colors.text.primary} />
                </TouchableOpacity>
            </View>
            <Text style={styles.itemTotal}>${item.total.toFixed(2)}</Text>
        </View>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="close" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('Transaction Builder')}</Text>
                        <View style={{ width: 24 }} />
                    </View>
                </SafeAreaView>
            </View>

            {/* Mode Toggle */}
            <View style={styles.modeContainer}>
                <TouchableOpacity
                    style={[styles.modeBtn, mode === 'QUOTE' && styles.modeBtnActive]}
                    onPress={() => setMode('QUOTE')}
                >
                    <Text style={[styles.modeText, mode === 'QUOTE' && styles.modeTextActive]}>{t('common.quote')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.modeBtn, mode === 'INVOICE' && styles.modeBtnActive]}
                    onPress={() => setMode('INVOICE')}
                >
                    <Text style={[styles.modeText, mode === 'INVOICE' && styles.modeTextActive]}>{t('common.invoice')}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.body}>
                <FlatList
                    data={items}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.productId}
                    contentContainerStyle={styles.list}
                    ListHeaderComponent={
                        <TouchableOpacity
                            style={[styles.clientSelector, isSelfPurchaser && { opacity: 0.8, backgroundColor: colors.background }]}
                            onPress={() => !isSelfPurchaser && setIsClientModalOpen(true)}
                            disabled={isSelfPurchaser}
                        >
                            <View style={styles.clientIcon}>
                                <Ionicons name="person" size={20} color={colors.primary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.clientLabel}>{isSelfPurchaser ? t('Account') : t('Client')}</Text>
                                <Text style={styles.clientValue}>
                                    {isSelfPurchaser
                                        ? (user?.name || user?.email)
                                        : (selectedClient ? `${selectedClient.firstName} ${selectedClient.lastName}` : t('Select a client...'))
                                    }
                                </Text>
                            </View>
                            {!isSelfPurchaser && <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />}
                        </TouchableOpacity>
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="cart-outline" size={64} color="#D1D5DB" />
                            <Text style={styles.emptyText}>{t('Cart is empty')}</Text>
                        </View>
                    }
                />

                {items.length > 0 && (
                    <View style={styles.footer}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Subtotal</Text>
                            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>TPS (5%)</Text>
                            <Text style={styles.summaryValue}>${taxes.tps.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>TVQ (9.975%)</Text>
                            <Text style={styles.summaryValue}>${taxes.tvq.toFixed(2)}</Text>
                        </View>
                        <View style={[styles.summaryRow, styles.totalRow]}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                        </View>

                        <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
                            <Text style={styles.actionButtonText}>
                                {mode === 'QUOTE' ? t('Save Quote') : t('Process Payment')}
                            </Text>
                            <Ionicons name={mode === 'QUOTE' ? "save-outline" : "card-outline"} size={20} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {/* Client Modal */}
            <Modal visible={isClientModalOpen} animationType="slide" presentationStyle="pageSheet">
                <View style={styles.modalRoot}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>{t('Select Client')}</Text>
                        <TouchableOpacity onPress={() => setIsClientModalOpen(false)}>
                            <Ionicons name="close" size={24} color={colors.text.primary} />
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={clients}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.clientItem}
                                onPress={() => {
                                    setClient(item.id);
                                    setIsClientModalOpen(false);
                                }}
                            >
                                <View style={styles.clientAvatar}>
                                    <Text style={styles.clientInitials}>{item.firstName[0]}{item.lastName[0]}</Text>
                                </View>
                                <View>
                                    <Text style={styles.clientName}>{item.firstName} {item.lastName}</Text>
                                    <Text style={styles.clientCompany}>{item.companyName || item.email}</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        backgroundColor: colors.primary,
        paddingBottom: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
    },
    backButton: {
        padding: 4,
    },
    modeContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        margin: 16,
        borderRadius: 12,
        padding: 4,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    modeBtn: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    modeBtnActive: {
        backgroundColor: colors.surface, // Or a light tint
    },
    modeText: {
        fontWeight: '600',
        color: colors.text.secondary,
    },
    modeTextActive: {
        color: colors.primary,
        fontWeight: '700',
    },
    body: {
        flex: 1,
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 20,
        gap: 16,
    },
    clientSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    clientIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    clientLabel: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    clientValue: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 12,
        borderRadius: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    itemMeta: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: 8,
        marginHorizontal: 12,
    },
    qtyBtn: {
        padding: 8,
    },
    qtyText: {
        width: 24,
        textAlign: 'center',
        fontWeight: '600',
    },
    itemTotal: {
        fontWeight: '700',
        width: 70,
        textAlign: 'right',
        color: colors.text.primary,
    },
    footer: {
        backgroundColor: '#FFF',
        padding: 24,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: -4 },
        elevation: 10,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryLabel: {
        color: colors.text.secondary,
    },
    summaryValue: {
        fontWeight: '600',
        color: colors.text.primary,
    },
    totalRow: {
        marginTop: 8,
        marginBottom: 20,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: '700',
    },
    totalValue: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.primary,
    },
    actionButton: {
        backgroundColor: colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 8,
    },
    actionButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 16,
        color: colors.text.secondary,
    },
    // Modal
    modalRoot: {
        flex: 1,
        backgroundColor: '#FFF',
        padding: 16,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingTop: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
    },
    clientItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    clientAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    clientInitials: {
        color: '#FFF',
        fontWeight: '700',
    },
    clientName: {
        fontSize: 16,
        fontWeight: '600',
    },
    clientCompany: {
        fontSize: 12,
        color: colors.text.secondary,
    },
});
