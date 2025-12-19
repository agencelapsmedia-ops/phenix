import { colors } from '@/src/constants/colors';
import { Product } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { ViewMode } from '../hooks/useCatalog';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}



interface Props {
    product: Product;
    viewMode: ViewMode;
    onAdd: (qty: number) => void;
}

export const ProductCard: React.FC<Props> = ({ product, viewMode, onAdd }) => {
    // Derived Data
    const mainVariant = product.variants[0];
    const stock = product.variants.reduce((acc, v) => acc + v.stock, 0);
    const price = mainVariant?.price || 0;
    const sku = mainVariant?.sku || 'UNKNOWN';
    const isLowStock = stock < 10;
    const isOutOfStock = stock === 0;

    // Image Mock
    const imageUri = 'https://placehold.co/300x300/e2e8f0/1e293b?text=' + encodeURIComponent(product.name.substring(0, 3));

    // Internal Qty State (simple)
    const [qty, setQty] = useState(0);

    const handleInc = () => {
        setQty(q => q + 1);
    };

    const handleDec = () => {
        if (qty > 0) setQty(q => q - 1);
    };

    const handleAdd = () => {
        const toAdd = qty > 0 ? qty : 1;
        onAdd(toAdd);
        setQty(0); // Reset after add
        // Simple animation trigger could go here
    };

    if (viewMode === 'LIST') {
        return (
            <View style={styles.listCard}>
                <Image source={{ uri: imageUri }} style={styles.listImage} />

                <View style={styles.listContent}>
                    <View style={styles.headerRow}>
                        <Text style={styles.sku}>{sku}</Text>
                        {isLowStock && !isOutOfStock && (
                            <View style={styles.badgeLow}>
                                <Text style={styles.badgeTextLow}>Low Stock</Text>
                            </View>
                        )}
                        {isOutOfStock && (
                            <View style={styles.badgeOut}>
                                <Text style={styles.badgeTextOut}>Out of Stock</Text>
                            </View>
                        )}
                    </View>

                    <Text style={styles.listName} numberOfLines={1}>{product.name}</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.price}>${price.toFixed(2)}</Text>
                        <Text style={styles.unit}> / ea</Text>
                    </View>
                </View>

                {/* Actions */}
                <View style={styles.listActions}>
                    <View style={styles.qtyContainer}>
                        <TouchableOpacity onPress={handleDec} style={styles.qtyBtn} disabled={qty === 0}>
                            <Ionicons name="remove" size={16} color={qty === 0 ? colors.text.tertiary : colors.text.primary} />
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{qty || 1}</Text>
                        <TouchableOpacity onPress={handleInc} style={styles.qtyBtn} disabled={isOutOfStock}>
                            <Ionicons name="add" size={16} color={isOutOfStock ? colors.text.tertiary : colors.text.primary} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={[styles.addButton, isOutOfStock && styles.disabledBtn]}
                        onPress={handleAdd}
                        disabled={isOutOfStock}
                    >
                        <Ionicons name="cart-outline" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    // GRID MODE
    return (
        <View style={styles.gridCard}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: imageUri }} style={styles.gridImage} />
                {stock < 10 && (
                    <View style={[styles.badgeBase, isOutOfStock ? styles.badgeOut : styles.badgeLow]}>
                        <Text style={[styles.badgeTextBase, isOutOfStock ? styles.badgeTextOut : styles.badgeTextLow]}>
                            {isOutOfStock ? 'Out' : 'Low'}
                        </Text>
                    </View>
                )}
            </View>

            <View style={styles.gridContent}>
                <Text style={styles.sku}>{sku}</Text>
                <Text style={styles.gridName} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.price}>${price.toFixed(2)}</Text>

                <TouchableOpacity
                    style={[styles.gridAddBtn, isOutOfStock && styles.disabledBtn]}
                    onPress={handleAdd}
                    disabled={isOutOfStock}
                >
                    <Text style={styles.addText}>Add</Text>
                    <Ionicons name="add" size={16} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    // LIST STYLES
    listCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    listImage: {
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: '#F1F5F9',
    },
    listContent: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    sku: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.text.secondary,
        textTransform: 'uppercase',
    },
    listName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 4,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primary,
    },
    unit: {
        fontSize: 12,
        color: colors.text.tertiary,
    },
    listActions: {
        alignItems: 'center',
        gap: 8,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: 8,
        height: 32,
    },
    qtyBtn: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyText: {
        fontSize: 14,
        fontWeight: '600',
        width: 20,
        textAlign: 'center',
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledBtn: {
        backgroundColor: colors.text.tertiary,
    },

    // GRID STYLES
    gridCard: {
        flex: 1,
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 8,
        margin: 6,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    imageContainer: {
        position: 'relative',
        marginBottom: 8,
    },
    gridImage: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
    },
    badgeBase: {
        position: 'absolute',
        top: 6,
        left: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    gridContent: {
        paddingHorizontal: 4,
        paddingBottom: 4,
    },
    gridName: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.text.primary,
        marginVertical: 4,
        height: 36, // Force 2 lines approx
    },
    gridAddBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        paddingVertical: 8,
        borderRadius: 8,
        marginTop: 8,
        gap: 4,
    },
    addText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
    },

    // Badges
    badgeLow: { backgroundColor: '#FEF3C7' },
    badgeTextLow: { color: '#D97706', fontSize: 9, fontWeight: '700' },
    badgeOut: { backgroundColor: '#FEE2E2' },
    badgeTextOut: { color: '#DC2626', fontSize: 9, fontWeight: '700' },
    badgeTextBase: { color: '#FFF', fontSize: 9, fontWeight: '700' }, // Added default
});
