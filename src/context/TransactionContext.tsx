import { TransactionDocument, TransactionType } from '@/src/types/core';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

const INITIAL_TRANSACTIONS: TransactionDocument[] = [
    {
        id: 'mock-1',
        number: 'SOU-0010',
        type: 'QUOTE',
        status: 'DRAFT',
        clientId: '1', // Matches mock client
        subtotal: 1000,
        taxes: { tps: 50, tvq: 99.75 },
        total: 1149.75,
        currency: 'CAD',
        items: [
            { productId: 'prod-1', sku: 'W-100', name: 'Wire Spool 100m', quantity: 10, unitPrice: 100, total: 1000 }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: 'mock-2',
        number: 'INV-2023',
        type: 'INVOICE',
        status: 'PAID',
        clientId: '2',
        subtotal: 500,
        taxes: { tps: 25, tvq: 49.88 },
        total: 574.88,
        currency: 'CAD',
        items: [
            { productId: 'prod-2', sku: 'S-PANEL', name: 'Smart Panel', quantity: 1, unitPrice: 500, total: 500 }
        ],
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
    }
];

type TransactionContextValue = {
    transactions: TransactionDocument[];
    addTransaction: (doc: TransactionDocument) => Promise<void>;
    updateTransaction: (id: string, updates: Partial<TransactionDocument>) => Promise<void>;
    getTransactionsByClient: (clientId: string) => TransactionDocument[];
    getNextNumber: (type: TransactionType) => string;
};

const TransactionContext = createContext<TransactionContextValue | undefined>(undefined);

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [transactions, setTransactions] = useState<TransactionDocument[]>(INITIAL_TRANSACTIONS);

    // Persistence
    useEffect(() => {
        if (Platform.OS === 'web') {
            try {
                const saved = localStorage.getItem('phenix_transactions');
                if (saved) {
                    setTransactions(JSON.parse(saved));
                }
            } catch (e) { console.error("Failed to load transactions", e); }
        }
    }, []);

    useEffect(() => {
        if (Platform.OS === 'web') {
            localStorage.setItem('phenix_transactions', JSON.stringify(transactions));
        }
    }, [transactions]);

    const addTransaction = async (doc: TransactionDocument) => {
        setTransactions(prev => [doc, ...prev]);
    };

    const updateTransaction = async (id: string, updates: Partial<TransactionDocument>) => {
        setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t));
    };

    const getTransactionsByClient = (clientId: string) => {
        return transactions.filter(t => t.clientId === clientId);
    };

    const getNextNumber = (type: TransactionType) => {
        const prefix = type === 'QUOTE' ? 'SOU' : 'INV';
        const count = transactions.filter(t => t.type === type).length;
        const num = (count + 1).toString().padStart(4, '0');
        return `${prefix}-${num}`;
    };

    const value = useMemo(() => ({
        transactions,
        addTransaction,
        updateTransaction,
        getTransactionsByClient,
        getNextNumber
    }), [transactions]);

    return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
};

export const useTransactions = () => {
    const ctx = useContext(TransactionContext);
    if (!ctx) throw new Error('useTransactions must be used within TransactionProvider');
    return ctx;
};
