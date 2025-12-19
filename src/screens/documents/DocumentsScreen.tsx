import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Data
const DOCUMENTS = [
    { id: '1', name: 'Project_Alpha_Specs.pdf', type: 'PDF', size: '2.4 MB', date: '2024-03-25', category: 'Specs' },
    { id: '2', name: 'Invoice_Q2024002.pdf', type: 'PDF', size: '156 KB', date: '2024-03-22', category: 'Finance' },
    { id: '3', name: 'Site_Safety_Regulation.docx', type: 'DOCX', size: '4.1 MB', date: '2024-03-20', category: 'Safety' },
    { id: '4', name: 'Contract_AcmeCorp_Signed.pdf', type: 'PDF', size: '1.2 MB', date: '2024-03-18', category: 'Contracts' },
    { id: '5', name: 'Meeting_Notes_Mar15.txt', type: 'TXT', size: '12 KB', date: '2024-03-15', category: 'General' },
    { id: '6', name: 'Full_Catalog_2024.pdf', type: 'PDF', size: '12.5 MB', date: '2024-01-10', category: 'Marketing' },
];

const getFileIcon = (type: string) => {
    switch (type) {
        case 'PDF': return { name: 'document-text', color: '#EF4444' }; // Red for PDF
        case 'DOCX': return { name: 'document', color: '#3B82F6' }; // Blue for Word
        case 'TXT': return { name: 'document-text-outline', color: '#6B7280' }; // Gray for Text
        default: return { name: 'document', color: '#6B7280' };
    }
};

export default function DocumentsScreen({ navigation }: any) {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');

    const renderItem = ({ item }: { item: typeof DOCUMENTS[0] }) => {
        const icon = getFileIcon(item.type);
        return (
            <TouchableOpacity style={styles.card} activeOpacity={0.7}>
                <View style={styles.iconContainer}>
                    <Ionicons name={icon.name as any} size={28} color={icon.color} />
                </View>
                <View style={styles.contentContainer}>
                    <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                    <View style={styles.detailsRow}>
                        <Text style={styles.details}>{item.date} • {item.size}</Text>
                        <View style={styles.categoryBadge}>
                            <Text style={styles.categoryText}>{item.category}</Text>
                        </View>
                    </View>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-vertical" size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor="#ea580c" />

            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView edges={['top', 'left', 'right']}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('home.modules.documents.title')}</Text>
                        <TouchableOpacity style={styles.filterButton}>
                            <Ionicons name="options" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder={t('shop.catalog.searchPlaceholder')}
                            placeholderTextColor="#9CA3AF"
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>
                </SafeAreaView>
            </View>

            <FlatList
                data={DOCUMENTS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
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
        backgroundColor: '#ea580c', // Orange for Documents
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000',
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
    filterButton: {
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
        color: '#111827',
    },
    list: {
        padding: 16,
        gap: 12,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#FFF7ED', // Light orange bg
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    details: {
        fontSize: 12,
        color: '#6B7280',
    },
    categoryBadge: {
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        marginLeft: 8,
    },
    categoryText: {
        fontSize: 10,
        color: '#4B5563',
        fontWeight: '500',
    },
    moreButton: {
        padding: 8,
    },
});
