import { useProducts } from '@/src/context/ProductContext'; // Added this import
import { useDebounce } from '@/src/hooks/useDebounce';
import { useEffect, useMemo, useState } from 'react';
import { useCategories } from './useCategories';

// Assuming Product type is defined elsewhere or within ProductContext
// For demonstration, if not defined, it would look something like this:
// interface ProductVariant {
//     sku: string;
//     price: number;
//     stock: number;
// }
//
// export interface Product {
//     id: string;
//     name: string;
//     category: string;
//     variants: ProductVariant[];
//     // Add other properties as needed based on usage in the catalog logic
// }

export type ViewMode = 'GRID' | 'LIST';
export type SortOption = 'RELEVANCE' | 'PRICE_ASC' | 'PRICE_DESC' | 'NEW' | 'STOCK';

interface FilterState {
    inStockOnly: boolean;
    priceRange: [number, number];
    selectedBrands: string[];
}

export const useCatalog = () => {
    const { products, brands } = useProducts();
    const { selectedCategory, setSelectedCategory, categories } = useCategories();

    const [searchQuery, setSearchQuery] = useState('');
    const debouncedQuery = useDebounce(searchQuery, 300); // 300ms debounce
    const [isLoading, setIsLoading] = useState(false);

    const [viewMode, setViewMode] = useState<ViewMode>('GRID');
    const [sort, setSort] = useState<SortOption>('RELEVANCE');

    // Filters State
    const [filters, setFilters] = useState<FilterState>({
        inStockOnly: false,
        priceRange: [0, 10000],
        selectedBrands: [],
    });

    const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
    const [isSortSheetOpen, setIsSortSheetOpen] = useState(false);
    const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);

    // Derived State: Filtered & Sorted Products
    const catalogData = useMemo(() => {
        let result = [...products];

        // 1. Search
        if (debouncedQuery) {
            const q = debouncedQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.variants.some(v => v.sku.toLowerCase().includes(q))
            );
        }

        // 2. Category
        if (selectedCategory && selectedCategory !== 'all') {
            // Mock category matching logic
            // In real app, we would match IDs. Here we simulate basic matching
            const catName = categories.find(c => c.id === selectedCategory)?.name.split(' ')[0].toLowerCase();
            if (catName) {
                result = result.filter(p => p.category.toLowerCase().includes(catName));
            }
        }

        // 3. Filters
        if (filters.inStockOnly) {
            result = result.filter(p => p.variants.some(v => v.stock > 0));
        }

        if (filters.selectedBrands.length > 0) {
            result = result.filter(p => filters.selectedBrands.includes(p.brand));
        }

        // 4. Sort
        switch (sort) {
            case 'PRICE_ASC':
                result.sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0));
                break;
            case 'PRICE_DESC':
                result.sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0));
                break;
            case 'STOCK':
                result.sort((a, b) => {
                    const stockA = a.variants.reduce((acc, v) => acc + v.stock, 0);
                    const stockB = b.variants.reduce((acc, v) => acc + v.stock, 0);
                    return stockB - stockA;
                });
                break;
            // Add NEW later based on dates
        }

        return result;

    }, [products, debouncedQuery, selectedCategory, filters, sort, categories]);

    // Simulate loading when query changes
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 400); // Fake network delay
        return () => clearTimeout(timer);
    }, [debouncedQuery, selectedCategory, filters, sort]);

    return {
        // Data
        products: catalogData,
        categories,
        brands,

        // State Accessors
        searchQuery, setSearchQuery,
        selectedCategory, setSelectedCategory,
        viewMode, setViewMode,
        sort, setSort,
        filters, setFilters,
        isLoading,

        // UI State
        isFilterSheetOpen, setIsFilterSheetOpen,
        isSortSheetOpen, setIsSortSheetOpen,
        isCategorySheetOpen, setIsCategorySheetOpen
    };
};
