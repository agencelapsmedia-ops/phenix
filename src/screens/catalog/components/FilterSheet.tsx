import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

interface Props {
    visible: boolean;
    onClose: () => void;
    filters: {
        inStockOnly: boolean;
        selectedBrands: string[];
    };
    brands?: string[];
    onApply: (filters: { inStockOnly: boolean; selectedBrands: string[] }) => void;
}

export const FilterSheet: React.FC<Props> = ({ visible, onClose, filters, brands = [], onApply }) => {
    const { t } = useTranslation();
    const [localFilters, setLocalFilters] = React.useState(filters);

    React.useEffect(() => {
        if (visible) {
            setLocalFilters(filters);
        }
    }, [visible, filters]);

    const handleApply = () => {
        onApply(localFilters);
        onClose();
    };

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
                        <Text style={styles.title}>{t('shop.filters.title') || 'Filters'}</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <Ionicons name="close" size={24} color={colors.text.primary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content}>
                        {/* In Stock Toggle */}
                        <View style={styles.filterRow}>
                            <View>
                                <Text style={styles.filterLabel}>{t('shop.filters.inStock') || 'In Stock Only'}</Text>
                                <Text style={styles.filterDesc}>Show only products available now</Text>
                            </View>
                            <Switch
                                value={localFilters.inStockOnly}
                                onValueChange={(val) => setLocalFilters(prev => ({ ...prev, inStockOnly: val }))}
                                trackColor={{ false: '#E2E8F0', true: colors.primaryLight }}
                                thumbColor={localFilters.inStockOnly ? colors.primary : '#FFF'}
                            />
                        </View>

                        {/* Placeholder for Price Range */}
                        <View style={[styles.filterRow, { opacity: 0.5 }]}>
                            <View>
                                <Text style={styles.filterLabel}>Price Range</Text>
                                <Text style={styles.filterDesc}>Coming soon</Text>
                            </View>
                        </View>

                        {/* Brand Filter */}
                        <View style={styles.filterRow}>
                            <View>
                                <Text style={styles.filterLabel}>Brands</Text>
                                <Text style={styles.filterDesc}>{localFilters.selectedBrands.length} selected</Text>
                            </View>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandList}>
                            {brands.map(brand => {
                                const isSelected = localFilters.selectedBrands.includes(brand);
                                return (
                                    <TouchableOpacity
                                        key={brand}
                                        style={[styles.brandChip, isSelected && styles.brandChipSelected]}
                                        onPress={() => {
                                            setLocalFilters(prev => {
                                                const newBrands = isSelected
                                                    ? prev.selectedBrands.filter(b => b !== brand)
                                                    : [...prev.selectedBrands, brand];
                                                return { ...prev, selectedBrands: newBrands };
                                            });
                                        }}
                                    >
                                        <Text style={[styles.brandText, isSelected && styles.brandTextSelected]}>
                                            {brand}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
                            <Text style={styles.applyText}>{t('action.apply') || 'Apply Filters'}</Text>
                        </TouchableOpacity>
                    </View>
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
        height: '60%',
        padding: 20,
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
        flex: 1,
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    filterLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 4,
    },
    filterDesc: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    footer: {
        marginTop: 20,
        paddingBottom: 20, // SafeArea
    },
    applyBtn: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    applyText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
    brandList: {
        gap: 8,
        paddingBottom: 16,
    },
    brandChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
    },
    brandChipSelected: {
        backgroundColor: colors.primaryLight,
        borderColor: colors.primary,
    },
    brandText: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    brandTextSelected: {
        color: colors.primary,
        fontWeight: '700',
    },
});
