import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { Client } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, FlatList, Linking, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ClientsScreen({ navigation }: any) {
    const { t } = useTranslation();
    const { getClientsByRole, deleteClient } = useClients();
    const [search, setSearch] = useState('');

    const clients = getClientsByRole();
    const filteredClients = clients.filter(c =>
        c.firstName.toLowerCase().includes(search.toLowerCase()) ||
        c.lastName.toLowerCase().includes(search.toLowerCase()) ||
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        (c.companyName && c.companyName.toLowerCase().includes(search.toLowerCase()))
    );

    const handleCall = (phone: string) => {
        Linking.openURL(`tel:${phone.replace(/\D/g, '')}`);
    };

    const handleEmail = (email: string) => {
        Linking.openURL(`mailto:${email}`);
    };

    const handleDelete = (client: Client) => {
        // Confirmation alert logic
        // Only run alert on mobile, or use window.confirm on web
        if (Platform.OS === 'web') {
            if (window.confirm(t('Are you sure you want to delete this client?'))) {
                deleteClient(client.id);
            }
        } else {
            Alert.alert(
                t('Delete Client'),
                t('Are you sure you want to delete this client?'),
                [
                    { text: t('Cancel'), style: 'cancel' },
                    { text: t('Delete'), style: 'destructive', onPress: () => deleteClient(client.id) }
                ]
            );
        }
    };

    const renderItem = ({ item }: { item: Client }) => {
        const isCommercial = item.type === 'COMMERCIAL' || item.type === 'AGRICULTURAL';
        const displayName = isCommercial ? item.companyName : `${item.firstName} ${item.lastName}`;
        const contactPerson = isCommercial ? `${item.firstName} ${item.lastName}` : 'Residential';

        return (
            <TouchableOpacity
                style={styles.card}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ClientDetail', { clientId: item.id })}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>
                            {displayName?.substring(0, 2).toUpperCase()}
                        </Text>
                    </View>
                    <View style={styles.headerInfo}>
                        <Text style={styles.name}>{displayName}</Text>
                        <View style={styles.metaRow}>
                            {isCommercial && (
                                <View style={styles.contactBadge}>
                                    <Ionicons name="person-outline" size={10} color={colors.text.secondary} />
                                    <Text style={styles.contactBadgeText}>{contactPerson}</Text>
                                </View>
                            )}
                            <Text style={styles.code}>{item.code}</Text>
                        </View>
                    </View>
                    {/* Delete Icon on Top Right */}
                    <TouchableOpacity
                        style={styles.deleteButtonHeader}
                        onPress={() => handleDelete(item)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="trash-outline" size={20} color={colors.text.tertiary} />
                    </TouchableOpacity>

                    <View style={[styles.badge, isCommercial ? styles.badgeCommercial : styles.badgeResidential]}>
                        <Text style={[styles.badgeText, isCommercial ? styles.badgeTextCommercial : styles.badgeTextResidential]}>
                            {isCommercial ? 'B2B' : 'B2C'}
                        </Text>
                    </View>
                </View>

                <View style={styles.cardFooter}>
                    <View style={styles.footerInfo}>
                        {item.billingAddress && (
                            <View style={styles.contactItem}>
                                <Ionicons name="location-outline" size={14} color={colors.text.tertiary} />
                                <Text style={styles.contactText} numberOfLines={1}>
                                    {item.billingAddress.street}, {item.billingAddress.city}
                                </Text>
                            </View>
                        )}
                        <View style={styles.contactItem}>
                            <Ionicons name="mail-outline" size={14} color={colors.text.tertiary} />
                            <Text style={styles.contactText}>{item.email}</Text>
                        </View>
                        <View style={styles.contactItem}>
                            <Ionicons name="call-outline" size={14} color={colors.text.tertiary} />
                            <Text style={styles.contactText}>{item.phone}</Text>
                        </View>
                    </View>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.actionButton} onPress={() => handleEmail(item.email)}>
                            <Ionicons name="mail" size={18} color={colors.text.secondary} />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionButton, styles.loadingAction]} onPress={() => handleCall(item.phone)}>
                            <Ionicons name="call" size={18} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('home.modules.crm.title')}</Text>
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => navigation.navigate('AddClient')}
                        >
                            <Ionicons name="add" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color={colors.text.tertiary} style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder={t('Search clients...')}
                            placeholderTextColor={colors.text.tertiary}
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>
                </SafeAreaView>
            </View>

            <FlatList
                data={filteredClients}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No records found.</Text>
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
        backgroundColor: colors.primary,
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: colors.primary,
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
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
    addButton: {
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
    list: {
        padding: 16,
        gap: 12,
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
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#EFF6FF', // Light Blue
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },
    deleteButtonHeader: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    headerInfo: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 2,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    contactBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        gap: 4,
    },
    contactBadgeText: {
        fontSize: 10,
        color: colors.text.secondary,
    },
    code: {
        fontSize: 12,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    badgeResidential: {
        backgroundColor: '#DBEAFE',
    },
    badgeCommercial: {
        backgroundColor: '#ede9fe',
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '700',
    },
    badgeTextResidential: {
        color: '#1E40AF',
    },
    badgeTextCommercial: {
        color: '#7c3aed',
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
    },
    footerInfo: {
        gap: 4,
        flex: 1,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    contactText: {
        fontSize: 12,
        color: colors.text.tertiary,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingAction: {
        backgroundColor: colors.primary,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: colors.text.secondary,
        fontSize: 16,
    },
});
