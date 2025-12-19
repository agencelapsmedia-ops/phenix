import { useState } from 'react';

export interface Category {
    id: string;
    name: string;
    icon?: string;
    parentId?: string | null;
    count?: number;
}

const MOCK_CATEGORIES: Category[] = [
    { id: 'all', name: 'All Products', icon: 'grid', count: 120 },
    { id: 'wiring', name: 'Wiring & Cables', icon: 'flash', count: 45 },
    { id: 'controls', name: 'Smart Controls', icon: 'settings', count: 22 },
    { id: 'panels', name: 'Panels & Breakers', icon: 'albums', count: 15 },
    { id: 'lighting', name: 'Lighting', icon: 'bulb', count: 38 },
];

export const useCategories = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    return {
        categories: MOCK_CATEGORIES,
        selectedCategory,
        setSelectedCategory,
    };
};
