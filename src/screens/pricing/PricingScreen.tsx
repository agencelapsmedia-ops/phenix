import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PricingScreen({ navigation }: any) {
    const { t } = useTranslation();

    const [globalMargin, setGlobalMargin] = useState('20');
    const [wireMargin, setWireMargin] = useState('15');
    const [laborRate, setLaborRate] = useState('95');

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor="#d97706" />

            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('home.modules.pricing.title')}</Text>
                        <TouchableOpacity style={styles.saveButton}>
                            <Text style={styles.saveButtonText}>{t('Save')}</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Global Settings */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="globe-outline" size={24} color="#d97706" />
                        <Text style={styles.cardTitle}>{t('Global Margins')}</Text>
                    </View>
                    <Text style={styles.cardDesc}>Set the default profit margin applied to all products unless overridden.</Text>

                    <View style={styles.inputRow}>
                        <Text style={styles.label}>Default Margin (%)</Text>
                        <TextInput
                            style={styles.input}
                            value={globalMargin}
                            onChangeText={setGlobalMargin}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                {/* Category Overrides */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="layers-outline" size={24} color="#d97706" />
                        <Text style={styles.cardTitle}>{t('Category Overrides')}</Text>
                    </View>
                    <Text style={styles.cardDesc}>Specific margins for different product categories.</Text>

                    <View style={styles.inputRow}>
                        <Text style={styles.label}>Wire & Cable (%)</Text>
                        <TextInput
                            style={styles.input}
                            value={wireMargin}
                            onChangeText={setWireMargin}
                            keyboardType="numeric"
                        />
                    </View>

                    <View style={styles.inputRow}>
                        <Text style={styles.label}>Lighting (%)</Text>
                        <TextInput
                            style={styles.input}
                            value="25"
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                {/* Labor Rates */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="hammer-outline" size={24} color="#d97706" />
                        <Text style={styles.cardTitle}>{t('Labor Rates')}</Text>
                    </View>

                    <View style={styles.inputRow}>
                        <Text style={styles.label}>Hourly Rate ($/hr)</Text>
                        <TextInput
                            style={styles.input}
                            value={laborRate}
                            onChangeText={setLaborRate}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    header: {
        backgroundColor: '#d97706',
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
        marginTop: 10,
    },
    backButton: {
        padding: 8,
    },
    saveButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 12,
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: '700',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
    },
    content: {
        padding: 20,
        gap: 20,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    cardDesc: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 20,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        color: '#374151',
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        width: 100,
        textAlign: 'right',
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
});
