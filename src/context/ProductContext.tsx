import { Product } from '@/src/types/core';
import React, { createContext, useContext, useMemo, useState } from 'react';

// Mock Data (Centralized Source of Truth)
const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Industrial Valve X100',
        description: 'High pressure industrial valve',
        category: 'Valves',
        brand: 'Acme',
        specs: { pressure: '100psi' },
        documents: [],
        variants: [
            { id: 'v1', sku: 'VLV-X100-S', name: 'Valve Small', attributes: { size: 'S' }, price: 1200, stock: 10 },
            { id: 'v2', sku: 'VLV-X100-L', name: 'Valve Large', attributes: { size: 'L' }, price: 1500, stock: 5 },
        ],
    },
    {
        id: '2',
        name: 'Hydraulic Pump Pro',
        description: 'Heavy duty hydraulic pump',
        category: 'Pumps',
        brand: 'Stark',
        specs: { power: '500W' },
        documents: [],
        variants: [
            { id: 'v3', sku: 'PMP-HYD-20', name: 'Pump Standard', attributes: { type: 'Std' }, price: 2450, stock: 8 },
        ],
    },
    {
        id: '3',
        name: 'Control Panel V2',
        description: 'Digital control panel with touch controls',
        category: 'Electronics',
        brand: 'Wayne',
        specs: {},
        documents: [],
        variants: [
            { id: 'v4', sku: 'CP-V2-500', name: 'Control Panel', attributes: {}, price: 899, stock: 8 },
        ]
    },
    {
        id: '4',
        name: 'Heavy Duty Motor',
        description: '3000 RPM Motor',
        category: 'Motors',
        brand: 'Cyberdyne',
        specs: {},
        documents: [],
        variants: [
            { id: 'v5', sku: 'MTR-HD-50', name: 'Motor 3000', attributes: {}, price: 3100, stock: 2 },
        ]
    },
    {
        id: '5',
        name: 'Sensor Array Type A',
        description: 'Multi-point sensor array',
        category: 'Sensors',
        brand: 'Massive',
        specs: {},
        documents: [],
        variants: [
            { id: 'v6', sku: 'SSR-A-10', name: 'Sensor Array', attributes: {}, price: 450, stock: 25 },
        ]
    },
];

type ProductContextValue = {
    products: Product[];
    categories: string[];
    brands: string[];
    getProduct: (id: string) => Product | undefined;
    getProductBySku: (sku: string) => Product | undefined;
    search: (query: string) => Product[];
};

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [products] = useState<Product[]>(MOCK_PRODUCTS);

    const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products]);
    const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))), [products]);

    const getProduct = (id: string) => products.find((p) => p.id === id);

    const getProductBySku = (sku: string) =>
        products.find((p) => p.variants.some((v) => v.sku === sku));

    const search = (query: string) => {
        const q = query.toLowerCase();
        return products.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                p.variants.some((v) => v.sku.toLowerCase().includes(q)),
        );
    };

    const value = useMemo(
        () => ({ products, categories, brands, getProduct, getProductBySku, search }),
        [products, categories, brands],
    );

    return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

export const useProducts = () => {
    const ctx = useContext(ProductContext);
    if (!ctx) throw new Error('useProducts must be used within ProductProvider');
    return ctx;
};
