import { AppButton } from '@/src/components/AppButton';
import { AppTextInput } from '@/src/components/AppTextInput';
import { colors } from '@/src/constants/colors';
import { useAdmin } from '@/src/context/AdminContext';
import { useAuth } from '@/src/context/AuthContext';
import { Role } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserEditScreen({ route, navigation }: any) {
    const { userId } = route.params;
    const { users, updateUser, deleteUser, loading } = useAdmin();
    const { user: currentUser } = useAuth(); // Logged-in admin

    const [form, setForm] = useState({
        name: '',
        phone: '',
        role: 'CLIENT' as Role,
        status: 'ACTIVE' as 'ACTIVE' | 'SUSPENDED',
    });
    const [original, setOriginal] = useState<any>(null);

    const targetUser = users.find(u => u.id === userId);

    useEffect(() => {
        if (targetUser) {
            const data = {
                name: targetUser.name,
                phone: targetUser.phone || '',
                role: targetUser.role,
                status: targetUser.status,
            };
            setForm(data);
            setOriginal(data);
        }
    }, [targetUser]);

    if (!targetUser) {
        return (
            <View style={styles.center}>
                <Text>User not found</Text>
            </View>
        );
    }

    const hasChanges = JSON.stringify(form) !== JSON.stringify(original);

    const handleSave = async () => {
        if (!hasChanges) return;
        await updateUser(userId, form);
        navigation.goBack();
    };

    const handleDelete = () => {
        // 1. Prevent deleting self
        if (currentUser?.email === targetUser.email) {
            Alert.alert("Action Denied", "You cannot delete your own account.");
            return;
        }

        // 2. Prevent deleting last admin
        const adminCount = users.filter(u => u.role === 'ADMIN').length;
        if (targetUser.role === 'ADMIN' && adminCount <= 1) {
            Alert.alert("Action Denied", "Cannot delete the last administrator.");
            return;
        }

        // 3. Confirmation
        const confirmMsg = "Are you sure you want to delete this user? This action cannot be undone.";
        if (Platform.OS === 'web') {
            if (window.confirm(confirmMsg)) {
                deleteUser(userId).then(() => navigation.goBack());
            }
        } else {
            Alert.alert(
                "Delete User",
                confirmMsg,
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => deleteUser(userId).then(() => navigation.goBack()) }
                ]
            );
        }
    };

    const handleResetPassword = () => {
        // Mock action
        if (Platform.OS === 'web') {
            window.alert(`Mock: Password reset email sent to ${targetUser.email}`);
        } else {
            Alert.alert("Mock Action", `Password reset email sent to ${targetUser.email}`);
        }
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
            <SafeAreaView edges={['top']} style={styles.headerSafe}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Edit User</Text>
                    <TouchableOpacity
                        disabled={!hasChanges || loading}
                        onPress={handleSave}
                        style={[styles.saveButton, (!hasChanges || loading) && { opacity: 0.5 }]}
                    >
                        <Text style={styles.saveText}>Save</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <ScrollView contentContainerStyle={styles.content}>
                {/* ID Card */}
                <View style={styles.idCard}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{targetUser.name[0]?.toUpperCase()}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.idLabel}>USER ID</Text>
                        <Text style={styles.idValue}>{targetUser.id}</Text>
                        <Text style={styles.idLabel}>EMAIL</Text>
                        <Text style={styles.idValue}>{targetUser.email}</Text>
                    </View>
                </View>

                {/* Status Switch */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Status</Text>
                    <View style={styles.row}>
                        <TouchableOpacity
                            style={[styles.segment, form.status === 'ACTIVE' && styles.segmentActive]}
                            onPress={() => setForm({ ...form, status: 'ACTIVE' })}
                        >
                            <Text style={[styles.segmentText, form.status === 'ACTIVE' && styles.segmentTextActive]}>Active</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.segment, form.status === 'SUSPENDED' && styles.segmentActiveRed]}
                            onPress={() => setForm({ ...form, status: 'SUSPENDED' })}
                        >
                            <Text style={[styles.segmentText, form.status === 'SUSPENDED' && styles.segmentTextActive]}>Suspended</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Role Picker */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Role</Text>
                    <View style={styles.roleGrid}>
                        {(['CLIENT', 'ELECTRICIAN', 'DISTRIBUTOR', 'ADMIN'] as Role[]).map((r) => (
                            <TouchableOpacity
                                key={r}
                                style={[styles.roleChip, form.role === r && styles.roleChipActive]}
                                onPress={() => setForm({ ...form, role: r })}
                            >
                                <View style={[styles.radioOuter, form.role === r && styles.radioOuterActive]}>
                                    {form.role === r && <View style={styles.radioInner} />}
                                </View>
                                <Text style={styles.roleText}>{r}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Form Fields */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Details</Text>
                    <AppTextInput
                        label="Full Name"
                        value={form.name}
                        onChangeText={(t) => setForm({ ...form, name: t })}
                    />
                    <AppTextInput
                        label="Phone"
                        value={form.phone}
                        onChangeText={(t) => setForm({ ...form, phone: t })}
                    />
                </View>

                {/* Danger Zone */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Actions</Text>
                    <AppButton
                        title="Reset Password (Email)"
                        variant="ghost"
                        onPress={handleResetPassword}
                        style={{ marginBottom: 12 }}
                    />
                    <AppButton
                        title="Delete User"
                        variant="ghost"
                        style={{ borderColor: colors.error }}
                        onPress={handleDelete}
                    />
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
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
    saveButton: {
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
    },
    saveText: {
        color: colors.primary,
        fontWeight: '700',
    },
    content: {
        padding: 20,
        gap: 24,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    idCard: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.primary,
    },
    idLabel: {
        fontSize: 10,
        color: colors.text.tertiary,
        fontWeight: '700',
        marginTop: 4,
    },
    idValue: {
        fontSize: 14,
        color: colors.text.secondary,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    section: {
        gap: 12,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
        textTransform: 'uppercase',
    },
    row: {
        flexDirection: 'row',
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        padding: 4,
    },
    segment: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 6,
    },
    segmentActive: {
        backgroundColor: '#FFF',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    segmentActiveRed: {
        backgroundColor: '#FEF2F2', // Light red
        borderWidth: 1,
        borderColor: '#EF4444',
    },
    segmentText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    segmentTextActive: {
        color: '#111827',
    },
    roleGrid: {
        gap: 8,
    },
    roleChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    roleChipActive: {
        borderColor: colors.primary,
        backgroundColor: '#EFF6FF',
    },
    radioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.text.tertiary,
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioOuterActive: {
        borderColor: colors.primary,
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
    },
    roleText: {
        fontSize: 16,
        color: colors.text.primary,
        fontWeight: '500',
    },
});
