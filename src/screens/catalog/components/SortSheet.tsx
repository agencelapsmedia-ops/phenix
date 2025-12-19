import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SortOption } from '../hooks/useCatalog';

interface Props {
    visible: boolean;
    onClose: () => void;
    selectedSort: SortOption;
    onApply: (sort: SortOption) => void;
}

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
    { id: 'RELEVANCE', label: 'Relevance' },
    { id: 'PRICE_ASC', label: 'Price: Low to High' },
    { id: 'PRICE_DESC', label: 'Price: High to Low' },
    { id: 'NEW', label: 'Newest Arrivals' },
    { id: 'STOCK', label: 'Stock Level' },
];

export const SortSheet: React.FC<Props> = ({ visible, onClose, selectedSort, onApply }) => {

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
                        <Text style={styles.title}>Sort By</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <Ionicons name="close" size={24} color={colors.text.primary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content}>
                        {SORT_OPTIONS.map((option) => {
                            const isSelected = selectedSort === option.id;
                            return (
                                <TouchableOpacity
                                    key={option.id}
                                    style={styles.optionRow}
                                    onPress={() => {
                                        onApply(option.id);
                                        onClose();
                                    }}
                                >
                                    <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                                        {option.label}
                                    </Text>
                                    {isSelected && (
                                        <Ionicons name="checkmark" size={20} color={colors.primary} />
                                    )}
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
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
    },
    closeBtn: {
        padding: 4,
    },
    content: {

    },
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    optionLabel: {
        fontSize: 16,
        color: colors.text.primary,
    },
    optionLabelSelected: {
        fontWeight: '700',
        color: colors.primary,
    },
});
