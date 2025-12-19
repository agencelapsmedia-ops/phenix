import { colors } from '@/src/constants/colors';
import { useCart } from '@/src/context/CartContext';
import { Product } from '@/src/types/core';
import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { CatalogHeader } from './components/CatalogHeader';
import { CategoriesSheet } from './components/CategoriesSheet';
import { CategoryNavigation } from './components/CategoryNavigation';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { FilterSheet } from './components/FilterSheet';
import { ProductList } from './components/ProductList';
import { ReorderRow } from './components/ReorderRow';
import { SimpleToast } from './components/SimpleToast';
import { SortSheet } from './components/SortSheet';
import { useCatalog } from './hooks/useCatalog';

export default function CatalogScreen() {
    const {
        products,
        categories,
        brands,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        viewMode,
        setViewMode,
        filters,
        setFilters,
        isFilterSheetOpen,
        setIsFilterSheetOpen,
        sort,
        setSort,
        isSortSheetOpen,
        setIsSortSheetOpen,
        isCategorySheetOpen,
        setIsCategorySheetOpen,
        isLoading
    } = useCatalog();

    const { addToCart } = useCart();
    const [toastMessage, setToastMessage] = useState('');
    const [showToast, setShowToast] = useState(false);

    const handleAddToCart = (product: Product, qty: number) => {
        addToCart(product, qty);
        setToastMessage(`${qty} x ${product.name} added`);
        setShowToast(true);
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            <CatalogHeader
                searchQuery={searchQuery}
                viewMode={viewMode}
                onSearchChange={setSearchQuery}
                onScanPress={() => console.log('Scan')}
                onFilterPress={() => setIsFilterSheetOpen(true)}
                onSortPress={() => setIsSortSheetOpen(true)}
                onToggleView={() => setViewMode(prev => prev === 'GRID' ? 'LIST' : 'GRID')}
            />

            <View style={styles.content}>
                <ProductList
                    products={products}
                    viewMode={viewMode}
                    isLoading={isLoading}
                    onAddToCart={handleAddToCart}
                    ListHeaderComponent={
                        <View>
                            <CategoryNavigation
                                categories={categories}
                                selectedId={selectedCategory}
                                onSelect={setSelectedCategory}
                                onViewAll={() => setIsCategorySheetOpen(true)}
                            />
                            {/* Only show promos when no search/filter active for cleaner UX, or always? Let's show always for now */}
                            <View style={{ marginTop: 16 }}>
                                <ReorderRow />
                                <FeaturedCarousel />
                            </View>
                            <Text style={styles.allProductsTitle}>All Products</Text>
                        </View>
                    }
                />
            </View>

            <FilterSheet
                visible={isFilterSheetOpen}
                onClose={() => setIsFilterSheetOpen(false)}
                filters={filters}
                brands={brands}
                onApply={(newFilters) => setFilters(prev => ({ ...prev, ...newFilters }))}
            />

            <SortSheet
                visible={isSortSheetOpen}
                onClose={() => setIsSortSheetOpen(false)}
                selectedSort={sort}
                onApply={setSort}
            />

            <CategoriesSheet
                visible={isCategorySheetOpen}
                onClose={() => setIsCategorySheetOpen(false)}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
            />

            <SimpleToast
                visible={showToast}
                message={toastMessage}
                onHide={() => setShowToast(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
    },
    allProductsTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginLeft: 16,
        marginBottom: 12,
        marginTop: 8,
    },
});
