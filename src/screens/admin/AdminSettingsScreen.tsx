import { AppTextInput } from '@/src/components/AppTextInput';
import { colors } from '@/src/constants/colors';
import { useAdmin } from '@/src/context/AdminContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminSettingsScreen({ navigation }: any) {
    const { settings, updateSetting, loading } = useAdmin();

    // Local state for inputs to allow editing before blurred/saved
    const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
    const [policyUrl, setPolicyUrl] = useState(settings.privacyPolicyUrl);

    useEffect(() => {
        setSupportEmail(settings.supportEmail);
        setPolicyUrl(settings.privacyPolicyUrl);
    }, [settings]);

    const handleEmailBlur = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(supportEmail)) {
            Alert.alert("Invalid Email", "Please enter a valid email address.");
            setSupportEmail(settings.supportEmail); // Revert
            return;
        }
        if (supportEmail !== settings.supportEmail) {
            updateSetting('supportEmail', supportEmail);
        }
    };

    const handleUrlBlur = () => {
        if (!policyUrl.startsWith('http')) {
            Alert.alert("Invalid URL", "URL must start with http:// or https://");
            setPolicyUrl(settings.privacyPolicyUrl); // Revert
            return;
        }
        if (policyUrl !== settings.privacyPolicyUrl) {
            updateSetting('privacyPolicyUrl', policyUrl);
        }
    };

    const toggleMaintenance = () => {
        // Confirmation for turning ON maintenance
        if (!settings.maintenanceMode) {
            Alert.alert(
                "Enable Maintenance Mode?",
                "This will prevent non-admin users from accessing the application.",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Enable", style: "destructive", onPress: () => updateSetting('maintenanceMode', true) }
                ]
            );
        } else {
            updateSetting('maintenanceMode', false);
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
                    <Text style={styles.headerTitle}>System Settings</Text>
                    <View style={{ width: 40 }} />
                </View>
            </SafeAreaView>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.infoBox}>
                        <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
                        <Text style={styles.infoText}>
                            Changes to these settings take effect immediately for all users.
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Global Access</Text>

                        <View style={styles.settingRow}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.settingLabel}>Maintenance Mode</Text>
                                <Text style={styles.settingDesc}>Restrict access to admins only.</Text>
                            </View>
                            <Switch
                                value={settings.maintenanceMode}
                                onValueChange={toggleMaintenance}
                                trackColor={{ false: "#767577", true: "#EF4444" }} // Red for danger
                                thumbColor={"#f4f3f4"}
                            />
                        </View>

                        <View style={styles.separator} />

                        <View style={styles.settingRow}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.settingLabel}>Allow Registrations</Text>
                                <Text style={styles.settingDesc}>New users can create accounts.</Text>
                            </View>
                            <Switch
                                value={settings.allowRegistrations}
                                onValueChange={(val) => updateSetting('allowRegistrations', val)}
                                trackColor={{ false: "#767577", true: colors.primary }}
                                thumbColor={"#f4f3f4"}
                            />
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Support & Legal</Text>
                        <AppTextInput
                            label="Support Email"
                            value={supportEmail}
                            onChangeText={setSupportEmail}
                            onBlur={handleEmailBlur}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        <AppTextInput
                            label="Privacy Policy URL"
                            value={policyUrl}
                            onChangeText={setPolicyUrl}
                            onBlur={handleUrlBlur}
                            autoCapitalize="none"
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
    content: {
        padding: 20,
        gap: 24,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#EFF6FF',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        gap: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        color: colors.primary,
        lineHeight: 20,
    },
    section: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.tertiary,
        marginBottom: 16,
        textTransform: 'uppercase',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 4,
    },
    settingDesc: {
        fontSize: 13,
        color: colors.text.secondary,
        marginRight: 16,
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 12,
    },
});
