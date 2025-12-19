import { AppTextInput } from '@/src/components/AppTextInput';
import { colors } from '@/src/constants/colors';
import { useAdmin } from '@/src/context/AdminContext';
import { Role } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UsersScreen({ navigation }: any) {
    const { users } = useAdmin();
    const [search, setSearch] = useState('');
    const [filterRole, setFilterRole] = useState<Role | 'ALL'>('ALL');

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = filterRole === 'ALL' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const getRoleBadgeColor = (role: Role) => {
        switch (role) {
            case 'ADMIN': return '#EF4444';
            case 'ELECTRICIAN': return '#F59E0B';
            case 'DISTRIBUTOR': return '#10B981';
            case 'CLIENT': return '#3B82F6';
            default: return '#6B7280';
        }
    };

    const renderItem = ({ item }: { item: typeof users[0] }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('UserEdit', { userId: item.id })}
        >
            <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{item.name.substring(0, 1).toUpperCase()}</Text>
                </View>
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{item.name}</Text>
                    <Text style={styles.userEmail}>{item.email}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: `${getRoleBadgeColor(item.role)}20` }]}>
                    <Text style={[styles.badgeText, { color: getRoleBadgeColor(item.role) }]}>
                        {item.role}
                    </Text>
                </View>
            </View>
            <View style={styles.cardFooter}>
                <View style={[styles.statusIndicator, { backgroundColor: item.status === 'ACTIVE' ? '#10B981' : '#EF4444' }]} />
                <Text style={styles.statusText}>{item.status}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.text.tertiary} style={{ marginLeft: 'auto' }} />
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
            <SafeAreaView edges={['top']} style={styles.headerSafe}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>User Management</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Filter Bar */}
                <View style={styles.filterBar}>
                    <FlatList
                        horizontal
                        data={['ALL', 'ADMIN', 'CLIENT', 'ELECTRICIAN', 'DISTRIBUTOR']}
                        keyExtractor={(item) => item}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.filterChip, filterRole === item && styles.filterChipActive]}
                                onPress={() => setFilterRole(item as Role | 'ALL')}
                            >
                                <Text style={[styles.filterText, filterRole === item && styles.filterTextActive]}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </SafeAreaView>

            <View style={styles.searchContainer}>
                <AppTextInput
                    placeholder="Search users..."
                    value={search}
                    onChangeText={setSearch}
                    leftIcon={<Ionicons name="search" size={20} color={colors.text.tertiary} />}
                    containerStyle={{ marginBottom: 0 }}
                />
            </View>

            <FlatList
                data={filteredUsers}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No users found.</Text>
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
    headerSafe: {
        backgroundColor: colors.primary,
        paddingBottom: 12,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
    },
    filterBar: {
        marginBottom: 8,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    filterChipActive: {
        backgroundColor: '#FFF',
    },
    filterText: {
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '600',
        fontSize: 12,
    },
    filterTextActive: {
        color: colors.primary,
    },
    searchContainer: {
        padding: 16,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    listContent: {
        padding: 16,
        gap: 12,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.02,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    userEmail: {
        fontSize: 12,
        color: colors.text.tertiary,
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
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    statusIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    statusText: {
        fontSize: 12,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    empty: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: colors.text.tertiary,
    },
});
