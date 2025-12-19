import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { useProjects } from '@/src/context/ProjectContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProjectDetailScreen({ route, navigation }: any) {
    const { projectId } = route.params || {};
    const { getProjectById } = useProjects();
    const { getClientById } = useClients();
    const { t } = useTranslation();

    const project = getProjectById(projectId);
    const client = project ? getClientById(project.clientId) : undefined;

    if (!project) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Project not found</Text>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Text style={styles.backBtnText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.root}>
            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <View style={styles.headerTitleContainer}>
                            <Text style={styles.headerTitle}>{project.name}</Text>
                            <Text style={styles.headerSub}>{project.code} • {project.status}</Text>
                        </View>
                        <TouchableOpacity style={styles.iconBtn}>
                            <Ionicons name="ellipsis-vertical" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView contentContainerStyle={styles.scroll}>
                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Text style={styles.statLabel}>Progress</Text>
                        <Text style={styles.statValue}>{Math.round(project.progress * 100)}%</Text>
                        <View style={styles.progressBg}>
                            <View style={[styles.progressFill, { width: `${project.progress * 100}%` }]} />
                        </View>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statLabel}>Budget</Text>
                        <Text style={styles.statValue}>${project.budget?.toLocaleString() || '0'}</Text>
                        <Text style={styles.statSub}>Invoiced: ${project.invoiced?.toLocaleString() || '0'}</Text>
                    </View>
                </View>

                {/* Client Info */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Client</Text>
                    <TouchableOpacity style={styles.clientCard} onPress={() => {
                        if (client) navigation.navigate('ClientDetail', { clientId: client.id });
                    }}>
                        <View style={styles.clientIcon}>
                            <Ionicons name="business" size={24} color={colors.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.clientName}>
                                {client ? (client.companyName || `${client.firstName} ${client.lastName}`) : 'Unknown Client'}
                            </Text>
                            <Text style={styles.clientSub}>
                                {client?.email}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
                    </TouchableOpacity>
                </View>

                {/* Tasks Placeholder */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Tasks</Text>
                        <TouchableOpacity>
                            <Text style={styles.link}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.emptyState}>
                        <Ionicons name="checkbox-outline" size={48} color={colors.text.tertiary} />
                        <Text style={styles.emptyText}>No tasks yet</Text>
                        <TouchableOpacity style={styles.actionBtn}>
                            <Text style={styles.actionBtnText}>+ Add Task</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Documents Placeholder */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Documents</Text>
                        <TouchableOpacity>
                            <Text style={styles.link}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.emptyState}>
                        <Ionicons name="document-text-outline" size={48} color={colors.text.tertiary} />
                        <Text style={styles.emptyText}>No documents linked</Text>
                        <TouchableOpacity style={styles.actionBtn}>
                            <Text style={styles.actionBtnText}>+ Upload</Text>
                        </TouchableOpacity>
                    </View>
                </View>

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
    errorText: {
        fontSize: 18,
        color: colors.text.secondary,
        marginBottom: 20,
    },
    backBtn: {
        padding: 10,
        backgroundColor: colors.primary,
        borderRadius: 8,
    },
    backBtnText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    header: {
        backgroundColor: colors.primary,
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop: 10,
    },
    iconBtn: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
    },
    headerSub: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
    },
    scroll: {
        padding: 20,
        gap: 24,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 14,
    },
    statCard: {
        flex: 1,
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    statLabel: {
        fontSize: 12,
        color: colors.text.secondary,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.text.primary,
        marginVertical: 8,
    },
    statSub: {
        fontSize: 11,
        color: colors.text.tertiary,
    },
    progressBg: {
        height: 6,
        backgroundColor: colors.background,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.primary,
        borderRadius: 3,
    },
    section: {
        gap: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    link: {
        color: colors.primary,
        fontWeight: '600',
        fontSize: 14,
    },
    clientCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 16,
        gap: 14,
        borderWidth: 1,
        borderColor: colors.border,
    },
    clientIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
    },
    clientName: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
    },
    clientSub: {
        fontSize: 13,
        color: colors.text.secondary,
    },
    emptyState: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
    },
    emptyText: {
        color: colors.text.secondary,
        marginTop: 10,
        marginBottom: 16,
    },
    actionBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: colors.background,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    actionBtnText: {
        fontSize: 13,
        fontWeight: '700',
        color: colors.text.primary,
    },
});
