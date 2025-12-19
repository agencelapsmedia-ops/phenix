import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_PAYMENTS = [
    { id: '1', invoice: 'INV-2024-001', client: 'Acme Corp', amount: 1500.00, date: '2024-03-15', status: 'PAID' },
    { id: '2', invoice: 'INV-2024-002', client: 'Stark Ind', amount: 3200.50, date: '2024-03-18', status: 'PENDING' },
    { id: '3', invoice: 'INV-2024-003', client: 'Wayne Ent', amount: 450.00, date: '2024-03-20', status: 'OVERDUE' },
    { id: '4', invoice: 'INV-2024-004', client: 'Cyberdyne', amount: 12000.00, date: '2024-03-21', status: 'PAID' },
];

export default function PaymentsScreen({ navigation }: any) {
    const { t } = useTranslation();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PAID': return '#059669';
            case 'PENDING': return '#D97706';
            case 'OVERDUE': return '#DC2626';
            default: return '#6B7280';
        }
    };

    const renderItem = ({ item }: { item: typeof MOCK_PAYMENTS[0] }) => (
        <View style={styles.card}>
            <View style={styles.cardRow}>
                <View>
                    <Text style={styles.invoiceNumber}>{item.invoice}</Text>
                    <Text style={styles.clientName}>{item.client}</Text>
                </View>
                <View style={styles.amountContainer}>
                    <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}15` }]}>
                        <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.date}>{item.date}</Text>
                <TouchableOpacity>
                    <Ionicons name="download-outline" size={20} color="#6B7280" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor="#059669" />
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('home.modules.payments.title')}</Text>
                        <TouchableOpacity style={styles.filterButton}>
                            <Ionicons name="filter" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>

            <FlatList
                data={MOCK_PAYMENTS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    header: {
        backgroundColor: '#059669',
        paddingBottom: 24,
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
        paddingHorizontal: 20,
        marginTop: 10, // approximate status bar
    },
    backButton: {
        padding: 8,
    },
    filterButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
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
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    invoiceNumber: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    clientName: {
        fontSize: 14,
        color: '#6B7280',
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    date: {
        fontSize: 12,
        color: '#9CA3AF',
    },
});
