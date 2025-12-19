import AddressAutocomplete from '@/src/components/AddressAutocomplete';
import { colors } from '@/src/constants/colors';
import { useClients } from '@/src/context/ClientContext';
import { Address, ClientType } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet as RNStyleSheet, ScrollView, StatusBar, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock list of Electricians for the dropdown
const MOCK_ELECTRICIANS = [
    { id: 'e1', name: 'Jonathan Laplante (LAPSMEIDA)' },
    { id: 'e2', name: 'Maxime Geneault (Alibaba)' },
    { id: 'e3', name: 'Steve Royer (RCA)' },
];

export default function AddClientScreen({ route, navigation }: any) {
    const { t } = useTranslation();
    const { clients, addClient, updateClient, generateClientCode } = useClients();

    // Check if we are in edit mode
    const clientId = route.params?.clientId;
    const isEditMode = !!clientId;
    const existingClient = clientId ? clients.find(c => c.id === clientId) : undefined;

    const [loading, setLoading] = useState(false);

    // Core Info
    const [type, setType] = useState<ClientType>(existingClient?.type || 'RESIDENTIAL');
    const [code, setCode] = useState(existingClient?.code || '');
    const [firstName, setFirstName] = useState(existingClient?.firstName || '');
    const [lastName, setLastName] = useState(existingClient?.lastName || '');
    const [companyName, setCompanyName] = useState(existingClient?.companyName || '');
    const [email, setEmail] = useState(existingClient?.email || '');
    const [phone, setPhone] = useState(existingClient?.phone || '');

    // Account Management
    const [createAccount, setCreateAccount] = useState(existingClient?.hasUserAccount || false);
    const [sendInvite, setSendInvite] = useState(existingClient?.isInvitationSent || false);

    // Billing Address
    const [billingAddress, setBillingAddress] = useState<Address>(existingClient?.billingAddress || {
        street: '',
        city: '',
        province: 'QC',
        postalCode: '',
        country: 'Canada'
    });

    // Additional Addresses
    const [additionalAddresses, setAdditionalAddresses] = useState<Address[]>(existingClient?.additionalAddresses || []);

    // Management
    const [assignedElectrician, setAssignedElectrician] = useState<string | undefined>(existingClient?.electricianId);
    const [notes, setNotes] = useState(existingClient?.internalNotes || '');
    const [tasks, setTasks] = useState(existingClient?.tasks || '');

    // Auto-generate code effect (only in create mode)
    useEffect(() => {
        if (!isEditMode && (lastName.length >= 2 || companyName.length >= 2)) {
            const suggestion = generateClientCode(type, lastName, companyName);
            setCode(suggestion);
        }
    }, [isEditMode, type, lastName, companyName]);

    const handleTextChange = (setter: (val: string) => void) => (text: string) => {
        setter(text.toUpperCase());
    };

    const handleSave = async () => {
        if (!firstName || !lastName || !email || !phone) {
            Alert.alert(t('Missing Fields'), t('Please fill in all required fields.'));
            return;
        }
        if ((type === 'COMMERCIAL' || type === 'AGRICULTURAL') && !companyName) {
            Alert.alert(t('Missing Fields'), t('Company Name is required for commercial/agricultural clients.'));
            return;
        }

        setLoading(true);
        try {
            const clientData = {
                type,
                code,
                firstName,
                lastName,
                companyName: (type === 'COMMERCIAL' || type === 'AGRICULTURAL') ? companyName : undefined,
                email,
                phone,
                hasUserAccount: createAccount,
                isInvitationSent: sendInvite,
                billingAddress,
                additionalAddresses,
                electricianId: assignedElectrician,
                internalNotes: notes,
                tasks: tasks,
            };

            if (isEditMode && clientId) {
                await updateClient(clientId, clientData);
            } else {
                await addClient({
                    ...clientData,
                    contractId: 'pending', // Placeholder
                });
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', isEditMode ? 'Failed to update client.' : 'Failed to create client.');
        } finally {
            setLoading(false);
        }
    };

    const updateBilling = (field: keyof Address, value: string) => {
        setBillingAddress(prev => ({ ...prev, [field]: value.toUpperCase() }));
    };

    const addAdditionalAddress = () => {
        setAdditionalAddresses(prev => [...prev, { street: '', city: '', province: 'QC', postalCode: '', country: 'Canada', type: '' }]);
    };

    const updateAdditionalAddress = (index: number, field: keyof Address, value: string) => {
        setAdditionalAddresses(prev => {
            const newArr = [...prev];
            newArr[index] = { ...newArr[index], [field]: value.toUpperCase() };
            return newArr;
        });
    };

    const removeAdditionalAddress = (index: number) => {
        setAdditionalAddresses(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <SafeAreaView edges={['top']} style={styles.safeArea}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
                        <Text style={styles.headerButtonText}>{t('Back')}</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{isEditMode ? t('Edit Client') : t('New Client')}</Text>
                    {/* Placeholder for spacing, or could be Publish button if isAdmin */}
                    <View style={{ width: 60 }} />
                </View>

                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
                    <ScrollView contentContainerStyle={styles.content}>

                        {/* Section 1: Client Information */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="person-outline" size={20} color={colors.text.secondary} />
                                <Text style={styles.cardTitle}>{t('Client Information')}</Text>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Client Type')} <Text style={styles.required}>*</Text></Text>
                                <View style={styles.typeSelector}>
                                    {(['RESIDENTIAL', 'COMMERCIAL', 'AGRICULTURAL'] as const).map((tVal) => (
                                        <TouchableOpacity
                                            key={tVal}
                                            style={[styles.typeOption, type === tVal && styles.typeOptionActive]}
                                            onPress={() => setType(tVal)}
                                        >
                                            <Text style={[styles.typeText, type === tVal && styles.typeTextActive]}>
                                                {tVal.charAt(0) + tVal.slice(1).toLowerCase()}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Client Number')} <Text style={styles.required}>*</Text></Text>
                                <View style={styles.codeContainer}>
                                    <TextInput
                                        style={[styles.input, styles.codeInput]}
                                        value={code}
                                        onChangeText={setCode}
                                        placeholder="Generating..."
                                    />
                                    <TouchableOpacity style={styles.refreshButton}>
                                        <Ionicons name="refresh-outline" size={20} color={colors.text.secondary} />
                                    </TouchableOpacity>
                                </View>
                                <Text style={styles.helperText}>{t('Generated automatically based on type and name.')}</Text>
                            </View>

                            <View style={styles.row}>
                                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                    <Text style={styles.label}>{t('First Name')} <Text style={styles.required}>*</Text></Text>
                                    <TextInput style={styles.input} value={firstName} onChangeText={handleTextChange(setFirstName)} />
                                </View>
                                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                    <Text style={styles.label}>{t('Last Name')} <Text style={styles.required}>*</Text></Text>
                                    <TextInput style={styles.input} value={lastName} onChangeText={handleTextChange(setLastName)} />
                                </View>
                            </View>

                            {(type === 'COMMERCIAL' || type === 'AGRICULTURAL') && (
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>{t('Company Name')} <Text style={styles.required}>*</Text></Text>
                                    <TextInput style={styles.input} value={companyName} onChangeText={handleTextChange(setCompanyName)} />
                                </View>
                            )}

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Main Email')} <Text style={styles.required}>*</Text></Text>
                                <View style={styles.inputWithIcon}>
                                    <TextInput
                                        style={styles.inputFlex}
                                        value={email}
                                        onChangeText={handleTextChange(setEmail)}
                                        keyboardType="email-address"
                                        autoCapitalize="characters"
                                    />
                                    <TouchableOpacity style={styles.iconButton}>
                                        <Ionicons name="add" size={20} color={colors.text.secondary} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Main Phone')} <Text style={styles.required}>*</Text></Text>
                                <View style={styles.inputWithIcon}>
                                    <TextInput style={styles.inputFlex} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                                    <TouchableOpacity style={styles.iconButton}>
                                        <Ionicons name="add" size={20} color={colors.text.secondary} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

                        {/* Section 2: Account Management */}
                        <View style={[styles.card, styles.accountCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="person-add-outline" size={20} color={colors.primary} />
                                <Text style={[styles.cardTitle, { color: colors.primary }]}>{t('Account Management')}</Text>
                            </View>

                            <View style={styles.checkboxRow}>
                                <Switch
                                    value={createAccount}
                                    onValueChange={setCreateAccount}
                                    trackColor={{ false: colors.border, true: '#93C5FD' }}
                                    thumbColor={createAccount ? colors.primary : '#F4F3F4'}
                                />
                                <View style={styles.checkboxInfo}>
                                    <Text style={styles.checkboxLabel}>{t('Create a user account')}</Text>
                                    <Text style={styles.checkboxDesc}>{t('Automatically create a user account for this client')}</Text>
                                </View>
                            </View>

                            {createAccount && (
                                <View style={[styles.checkboxRow, { marginTop: 16 }]}>
                                    <Switch
                                        value={sendInvite}
                                        onValueChange={setSendInvite}
                                        trackColor={{ false: colors.border, true: '#93C5FD' }}
                                        thumbColor={sendInvite ? colors.primary : '#F4F3F4'}
                                    />
                                    <View style={styles.checkboxInfo}>
                                        <Text style={styles.checkboxLabel}>{t('Send invitation email')}</Text>
                                        <Text style={styles.checkboxDesc}>{t('Send login instructions to the client')}</Text>
                                    </View>
                                </View>
                            )}
                        </View>

                        {/* Section 3: Billing Address */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="location-outline" size={20} color={colors.text.secondary} />
                                <Text style={styles.cardTitle}>{t('Billing Address')}</Text>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Address')}</Text>
                                <AddressAutocomplete
                                    value={billingAddress.street}
                                    onSelect={(fullAddress: string) => {
                                        // Simple parse demonstration
                                        const parts = fullAddress.split(',').map((p: string) => p.trim());
                                        if (parts.length >= 3) {
                                            updateBilling('street', parts[0]);
                                            updateBilling('city', parts[1]);
                                            // Handle postcode parsing if available
                                            if (parts[2].length === 2) updateBilling('province', parts[2]);
                                            if (parts[3] && parts[3].length >= 6) updateBilling('postalCode', parts[3]);
                                        } else {
                                            updateBilling('street', fullAddress); // User typed manually
                                        }
                                    }}
                                    placeholder="123 Rue Principale"
                                />
                            </View>

                            <View style={styles.row}>
                                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                    <Text style={styles.label}>{t('City')}</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={billingAddress.city}
                                        onChangeText={(v) => updateBilling('city', v)}
                                        placeholder="Montreal"
                                    />
                                </View>
                                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                    <Text style={styles.label}>{t('Province')}</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={billingAddress.province}
                                        onChangeText={(v) => updateBilling('province', v)}
                                    />
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                    <Text style={styles.label}>{t('Postal Code')}</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={billingAddress.postalCode}
                                        onChangeText={(v) => updateBilling('postalCode', v)}
                                        placeholder="H1A 1A1"
                                    />
                                </View>
                                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                    <Text style={styles.label}>{t('Country')}</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={billingAddress.country}
                                        onChangeText={(v) => updateBilling('country', v)}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Section 4: Additional Addresses */}
                        <View style={styles.card}>
                            <View style={styles.cardHeaderGeneric}>
                                <View style={styles.headerTitleRow}>
                                    <Ionicons name="map-outline" size={20} color={colors.text.secondary} />
                                    <Text style={styles.cardTitle}>{t('Additional Addresses')}</Text>
                                </View>
                                <TouchableOpacity style={styles.addAddressButton} onPress={addAdditionalAddress}>
                                    <Ionicons name="add" size={16} color={colors.text.secondary} />
                                    <Text style={styles.addAddressText}>{t('Add address')}</Text>
                                </TouchableOpacity>
                            </View>
                            {additionalAddresses.map((addr, index) => (
                                <View key={index} style={styles.additionalAddressBlock}>
                                    <View style={styles.addressHeader}>
                                        <TextInput
                                            style={[styles.input, { flex: 1, marginRight: 8 }]}
                                            value={addr.type}
                                            onChangeText={(v) => updateAdditionalAddress(index, 'type', v)}
                                            placeholder="TYPE (e.g. CHALET)"
                                        />
                                        <TouchableOpacity onPress={() => removeAdditionalAddress(index)}>
                                            <Ionicons name="trash-outline" size={20} color={colors.error} />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={styles.inputGroup}>
                                        <AddressAutocomplete
                                            value={addr.street}
                                            onSelect={(fullAddress: string) => {
                                                const parts = fullAddress.split(',').map((p: string) => p.trim());
                                                if (parts.length >= 3) {
                                                    // This handles standard "Street, City, Province, PostalCode" format
                                                    updateAdditionalAddress(index, 'street', parts[0]);
                                                    updateAdditionalAddress(index, 'city', parts[1]);

                                                    // Usually parts[2] is partial like "QC", but check length
                                                    if (parts[2].length === 2) {
                                                        updateAdditionalAddress(index, 'province', parts[2]);
                                                    }

                                                    // If we have a postal code part
                                                    if (parts[3] && parts[3].length >= 6) {
                                                        updateAdditionalAddress(index, 'postalCode', parts[3]);
                                                    }
                                                } else {
                                                    // Fallback for partial or manuals
                                                    updateAdditionalAddress(index, 'street', fullAddress);
                                                }
                                            }}
                                            placeholder="Address"
                                        />
                                    </View>

                                    <View style={styles.row}>
                                        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                            <TextInput
                                                style={styles.input}
                                                value={addr.city}
                                                onChangeText={(v) => updateAdditionalAddress(index, 'city', v)}
                                                placeholder="City"
                                            />
                                        </View>
                                        <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                            <TextInput
                                                style={styles.input}
                                                value={addr.province}
                                                onChangeText={(v) => updateAdditionalAddress(index, 'province', v)}
                                                placeholder="Prov"
                                            />
                                        </View>
                                    </View>

                                    <View style={styles.row}>
                                        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                            <TextInput
                                                style={styles.input}
                                                value={addr.postalCode}
                                                onChangeText={(v) => updateAdditionalAddress(index, 'postalCode', v)}
                                                placeholder="Postal Code"
                                            />
                                        </View>
                                        <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                            <TextInput
                                                style={styles.input}
                                                value={addr.country}
                                                onChangeText={(v) => updateAdditionalAddress(index, 'country', v)}
                                                placeholder="Country"
                                            />
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>

                        {/* Section 5: Management */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="clipboard-outline" size={20} color={colors.text.secondary} />
                                <Text style={styles.cardTitle}>{t('Management')}</Text>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Assigned Electrician')}</Text>
                                <View style={styles.pickerContainer}>
                                    {/* Mock Dropdown - In real app, use a Modal or Picker component */}
                                    <TouchableOpacity style={styles.pickerButton} onPress={() => {
                                        // Cycle through mock electricians for demo
                                        const currentIndex = MOCK_ELECTRICIANS.findIndex(e => e.id === assignedElectrician);
                                        const nextIndex = (currentIndex + 1) % (MOCK_ELECTRICIANS.length + 1);
                                        setAssignedElectrician(nextIndex === MOCK_ELECTRICIANS.length ? undefined : MOCK_ELECTRICIANS[nextIndex].id);
                                    }}>
                                        <Text style={[styles.pickerText, !assignedElectrician && { color: colors.text.tertiary }]}>
                                            {assignedElectrician
                                                ? MOCK_ELECTRICIANS.find(e => e.id === assignedElectrician)?.name
                                                : t('Select an electrician')}
                                        </Text>
                                        <Ionicons name="chevron-down" size={20} color={colors.text.secondary} />
                                    </TouchableOpacity>
                                </View>
                                <Text style={styles.helperText}>{t('Select the electrician responsible for this client')}</Text>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('Client Notes')}</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    value={notes}
                                    onChangeText={setNotes}
                                    multiline
                                    numberOfLines={3}
                                    placeholder={t('Internal notes about the client...')}
                                    textAlignVertical="top"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{t('To-Do Tasks')}</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    value={tasks}
                                    onChangeText={setTasks}
                                    multiline
                                    numberOfLines={3}
                                    placeholder={t('Tasks to do for this client...')}
                                    textAlignVertical="top"
                                />
                            </View>
                        </View>

                        {/* Footer */}
                        <View style={styles.footer}>
                            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelButton}>
                                <Text style={styles.cancelButtonText}>{t('Cancel')}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleSave} style={styles.saveButtonMain}>
                                {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.saveButtonMainText}>{isEditMode ? t('Update Client') : t('Save Client')}</Text>}
                            </TouchableOpacity>
                        </View>

                        <View style={{ height: 40 }} />
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View >
    );
}

const styles = RNStyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: colors.background,
    },
    headerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        padding: 8,
        borderRadius: 8,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    headerButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
    },
    content: {
        padding: 20,
        gap: 20,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.02,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    accountCard: {
        backgroundColor: '#EFF6FF', // Light Blue
        borderColor: '#BFDBFE',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 20,
    },
    cardHeaderGeneric: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
        marginBottom: 6,
    },
    required: {
        color: colors.error,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: colors.text.primary,
    },
    inputFlex: {
        flex: 1,
        height: '100%',
        fontSize: 14,
        color: colors.text.primary,
    },
    row: {
        flexDirection: 'row',
    },
    typeSelector: {
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderRadius: 8,
        padding: 4,
    },
    typeOption: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 6,
    },
    typeOptionActive: {
        backgroundColor: colors.surface,
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOpacity: 1,
        shadowRadius: 2,
        elevation: 1,
    },
    typeText: {
        fontSize: 13,
        fontWeight: '500',
        color: colors.text.secondary,
    },
    typeTextActive: {
        color: colors.text.primary,
        fontWeight: '600',
    },
    codeContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    codeInput: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    refreshButton: {
        width: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        backgroundColor: colors.surface,
    },
    helperText: {
        fontSize: 12,
        color: colors.text.tertiary,
        marginTop: 4,
    },
    inputWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        backgroundColor: colors.surface,
        paddingHorizontal: 12,
        height: 42,
    },
    iconButton: {
        padding: 4,
        backgroundColor: colors.background,
        borderRadius: 4,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    checkboxInfo: {
        flex: 1,
        marginTop: 4, // Align with switch top
    },
    checkboxLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    checkboxDesc: {
        fontSize: 12,
        color: colors.text.secondary,
        marginTop: 2,
    },
    addAddressButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 6,
    },
    addAddressText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    emptyStateText: {
        fontSize: 14,
        color: '#9CA3AF',
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    pickerText: {
        fontSize: 14,
        color: colors.text.primary,
    },
    textArea: {
        minHeight: 80,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
        paddingTop: 10,
    },
    cancelButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cancelButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    saveButtonMain: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: colors.primary, // Blue primary
        minWidth: 160,
        alignItems: 'center',
    },
    saveButtonMainText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFF',
    },
    additionalAddressBlock: {
        marginTop: 16,
        padding: 12,
        backgroundColor: '#F9FAFB',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    addressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
});
