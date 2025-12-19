import { colors } from '@/src/constants/colors';
import { Product } from '@/src/types/core';
import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { ViewMode } from '../hooks/useCatalog';
import { ProductCard } from './ProductCard';

interface Props {
    products: Product[];
    viewMode: ViewMode;
    onAddToCart: (product: Product, qty: number) => void;
    ListHeaderComponent?: React.ComponentType | React.ReactElement;
    isLoading?: boolean;
}

export const ProductList: React.FC<Props> = ({
    products,
    viewMode,
    onAddToCart,
    ListHeaderComponent,
    isLoading
}) => {

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (products.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                {ListHeaderComponent}
                <View style={styles.emptyContent}>
                    <Text style={styles.emptyTitle}>No products found</Text>
                    <Text style={styles.emptySubtitle}>Try adjusting your search or filters.</Text>
                </View>
            </View>
        );
    }

    return (
        <FlatList
            key={viewMode} // Force re-render when switching modes
            data={products}
            keyExtractor={item => item.id}
            numColumns={viewMode === 'GRID' ? 2 : 1}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={viewMode === 'GRID' ? styles.columnWrapper : undefined}
            ListHeaderComponent={ListHeaderComponent}
            renderItem={({ item }) => (
                <ProductCard
                    product={item}
                    viewMode={viewMode}
                    onAdd={(qty) => onAddToCart(item, qty)}
                />
            )}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
    },
    listContent: {
        padding: 10,
        paddingBottom: 40,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    emptyContainer: {
        flex: 1,
    },
    emptyContent: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 8,
    },
    emptySubtitle: {
        color: colors.text.secondary,
        fontSize: 14,
    },
});
