import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { useProjects } from '@/src/context/ProjectContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddProjectScreen({ navigation }: any) {
    const { t } = useTranslation();
    const { addProject } = useProjects();
    const { clients } = useClients();

    const [form, setForm] = useState({
        name: '',
        clientId: '',
        deadline: '',
        budget: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        if (!form.name || !form.clientId) {
            Alert.alert('Error', 'Project Name and Client are required.');
            return;
        }

        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            addProject({
                name: form.name,
                clientId: form.clientId,
                deadline: form.deadline,
                budget: form.budget ? parseFloat(form.budget) : undefined,
                status: 'PLANNING',
                progress: 0,
            });

            setIsLoading(false);
            navigation.goBack();
        }, 800);
    };

    return (
        <View style={styles.root}>
            <SafeAreaView style={styles.headerContainer} edges={['top', 'left', 'right']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
                        <Ionicons name="close" size={24} color={colors.text.primary} />
                    </TouchableOpacity>
                    <Text style={styles.title}>New Project</Text>
                    <View style={{ width: 40 }} />
                </View>
            </SafeAreaView>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    {/* Project Name */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Project Name *</Text>
                        <TextInput
                            style={styles.input}
                            value={form.name}
                            onChangeText={(text) => setForm({ ...form, name: text })}
                            placeholder="e.g. Downtown renovation"
                            autoFocus
                        />
                    </View>

                    {/* Client Selector (Simple Dropdown Mock) */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Client *</Text>
                        <View style={styles.clientSelector}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {clients.map(client => (
                                    <TouchableOpacity
                                        key={client.id}
                                        style={[
                                            styles.clientChip,
                                            form.clientId === client.id && styles.clientChipSelected
                                        ]}
                                        onPress={() => setForm({ ...form, clientId: client.id })}
                                    >
                                        <Text style={[
                                            styles.clientChipText,
                                            form.clientId === client.id && styles.clientChipTextSelected
                                        ]}>
                                            {client.companyName || `${client.firstName} ${client.lastName}`}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>

                    {/* Deadline */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Deadline (YYYY-MM-DD)</Text>
                        <TextInput
                            style={styles.input}
                            value={form.deadline}
                            onChangeText={(text) => setForm({ ...form, deadline: text })}
                            placeholder="2024-12-31"
                        />
                    </View>

                    {/* Budget */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Budget Estimate ($)</Text>
                        <TextInput
                            style={styles.input}
                            value={form.budget}
                            onChangeText={(text) => setForm({ ...form, budget: text })}
                            keyboardType="numeric"
                            placeholder="0.00"
                        />
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.saveBtn, isLoading && styles.disabledBtn]}
                    onPress={handleSave}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.saveBtnText}>Create Project</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerContainer: {
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    closeBtn: {
        padding: 8,
    },
    content: {
        padding: 20,
    },
    formGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
        marginBottom: 8,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        color: colors.text.primary,
    },
    clientSelector: {
        flexDirection: 'row',
    },
    clientChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 10,
    },
    clientChipSelected: {
        backgroundColor: colors.primary + '15', // 15% opacity
        borderColor: colors.primary,
    },
    clientChipText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text.primary,
    },
    clientChipTextSelected: {
        color: colors.primary,
        fontWeight: '700',
    },
    footer: {
        padding: 20,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    saveBtn: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    disabledBtn: {
        opacity: 0.7,
    },
    saveBtnText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
