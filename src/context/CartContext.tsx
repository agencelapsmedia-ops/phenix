import { useAuth } from '@/src/context/AuthContext';
import { Product, TransactionDocument, TransactionLine, TransactionType } from '@/src/types/core';
import React, { createContext, useContext, useMemo, useState } from 'react';
import { useTransactions } from './TransactionContext';

interface CartItem extends TransactionLine {
    product: Product;
}

type CartMode = TransactionType; // 'QUOTE' | 'INVOICE' (Sale)

type CartContextValue = {
    items: CartItem[];
    selectedClientId: string | null;
    mode: CartMode;
    subtotal: number;
    taxes: { tps: number; tvq: number };
    total: number;

    // Actions
    addToCart: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    setClient: (clientId: string | null) => void;
    setMode: (mode: CartMode) => void;
    clearCart: () => void;

    // Finalize
    saveTransaction: (asPaid?: boolean) => Promise<string | undefined>; // Returns ID
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { addTransaction, getNextNumber } = useTransactions();
    const { user } = useAuth();

    const [items, setItems] = useState<CartItem[]>([]);
    const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
    const [mode, setMode] = useState<CartMode>('QUOTE'); // Default is Soumission

    // Calculations
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tps = subtotal * 0.05;
    const tvq = subtotal * 0.09975;
    const total = subtotal + tps + tvq;

    const addToCart = (product: Product, quantity = 1) => {
        setItems(prev => {
            const existing = prev.find(i => i.productId === product.id);
            if (existing) {
                const newQty = existing.quantity + quantity;
                return prev.map(i => i.productId === product.id
                    ? { ...i, quantity: newQty, total: newQty * i.unitPrice }
                    : i);
            }
            // Add new
            // Default price from first variant or base price
            const price = product.variants?.[0]?.price || 0;
            return [...prev, {
                productId: product.id,
                variantId: product.variants?.[0]?.id,
                sku: product.variants?.[0]?.sku || 'UNKNOWN',
                name: product.name,
                description: product.description,
                quantity,
                unitPrice: price,
                total: quantity * price,
                product
            }];
        });
    };

    const removeItem = (productId: string) => {
        setItems(prev => prev.filter(i => i.productId !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(productId);
            return;
        }
        setItems(prev => prev.map(i => i.productId === productId
            ? { ...i, quantity, total: quantity * i.unitPrice }
            : i));
    };

    const clearCart = () => {
        setItems([]);
        setSelectedClientId(null);
    };

    const saveTransaction = async (asPaid = false) => {
        if (items.length === 0) return;

        let finalClientId = selectedClientId;

        // If Electrician (or plain Client), they ARE the client.
        // We assume their user.id maps to a client.id (mock logic for now).
        if (user && (user.role === 'ELECTRICIAN' || user.role === 'CLIENT')) {
            finalClientId = user.id;
        }

        if (!finalClientId) {
            // If creating a Quote Draft, maybe optional? But let's enforce client ID if possible.
            // Allow drafting without client only if it's strictly a draft scenario
            if (mode === 'INVOICE') {
                console.warn("No client selected for transaction");
                return;
            }
        }

        const doc: TransactionDocument = {
            id: Math.random().toString(36).substr(2, 9),
            number: getNextNumber(mode),
            type: mode,
            status: asPaid ? 'PAID' : 'DRAFT',
            clientId: finalClientId || 'UNKNOWN',
            subtotal,
            taxes: { tps, tvq },
            total,
            currency: 'CAD',
            items: items.map(({ product, ...rest }) => rest), // Remove full product object
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        await addTransaction(doc);
        clearCart();
        return doc.id;
    };

    const value = useMemo(() => ({
        items, selectedClientId, mode,
        subtotal, taxes: { tps, tvq }, total,
        addToCart, removeItem, updateQuantity,
        setClient: setSelectedClientId,
        setMode, clearCart, saveTransaction
    }), [items, selectedClientId, mode]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};
