import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Category } from '../hooks/useCategories';

interface Props {
    visible: boolean;
    onClose: () => void;
    categories: Category[];
    selectedCategory: string;
    onSelect: (id: string) => void;
}

export const CategoriesSheet: React.FC<Props> = ({
    visible,
    onClose,
    categories,
    selectedCategory,
    onSelect
}) => {
    const [search, setSearch] = useState('');

    const filteredCategories = categories.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.sheet}>
                    <View style={styles.header}>
                        <Text style={styles.title}>All Categories</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <Ionicons name="close" size={24} color={colors.text.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color={colors.text.tertiary} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Find a category..."
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>

                    <ScrollView style={styles.content}>
                        {filteredCategories.map((cat) => {
                            const isSelected = selectedCategory === cat.id;
                            return (
                                <TouchableOpacity
                                    key={cat.id}
                                    style={[styles.row, isSelected && styles.rowSelected]}
                                    onPress={() => {
                                        onSelect(cat.id);
                                        onClose();
                                    }}
                                >
                                    <View style={styles.rowLeft}>
                                        <View style={[styles.iconBox, isSelected && styles.iconBoxSelected]}>
                                            <Ionicons
                                                name={(cat.icon as any) || 'folder-outline'}
                                                size={20}
                                                color={isSelected ? colors.primary : colors.text.secondary}
                                            />
                                        </View>
                                        <Text style={[styles.catName, isSelected && styles.catNameSelected]}>
                                            {cat.name}
                                        </Text>
                                    </View>
                                    <View style={styles.rowRight}>
                                        <Text style={styles.count}>{cat.count} items</Text>
                                        <Ionicons name="chevron-forward" size={16} color={colors.text.tertiary} />
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        height: '80%',
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
    },
    closeBtn: {
        padding: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderRadius: 12,
        alignItems: 'center',
        paddingHorizontal: 12,
        height: 44,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
        color: colors.text.primary,
        height: '100%',
    },
    content: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    rowSelected: {
        backgroundColor: '#F0F9FF',
        marginHorizontal: -20,
        paddingHorizontal: 20,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconBoxSelected: {
        backgroundColor: '#BAE6FD',
    },
    catName: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.text.primary,
    },
    catNameSelected: {
        fontWeight: '700',
        color: colors.primary,
    },
    rowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    count: {
        fontSize: 12,
        color: colors.text.tertiary,
    },
});
