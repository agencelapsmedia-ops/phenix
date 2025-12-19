import { Client, ClientType } from '@/src/types/core';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { useAuth } from './AuthContext';

// Mock Initial Clients
const INITIAL_CLIENTS: Client[] = [
    {
        id: '1',
        code: 'LAPL10',
        type: 'RESIDENTIAL',
        firstName: 'Jonathan',
        lastName: 'Laplante',
        email: 'jonathan@example.com',
        phone: '514-555-0101',
        hasUserAccount: true,
        isInvitationSent: true,
        billingAddress: {
            street: '123 Rue Principale',
            city: 'Montreal',
            province: 'QC',
            postalCode: 'H1A 1A1',
            country: 'Canada'
        },
        electricianId: 'e1',
        contractId: 'ctr-123',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '2',
        code: 'ACME10',
        type: 'COMMERCIAL',
        firstName: 'Jane',
        lastName: 'Doe',
        companyName: 'Acme Corp',
        email: 'jane@acme.com',
        phone: '514-555-0202',
        hasUserAccount: false,
        isInvitationSent: false,
        billingAddress: {
            street: '456 Business Blvd',
            city: 'Laval',
            province: 'QC',
            postalCode: 'H7T 2T2',
            country: 'Canada'
        },
        distributorId: 'd1',
        contractId: 'ctr-456',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
    }
];

type ClientContextValue = {
    clients: Client[];
    addClient: (data: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
    updateClient: (id: string, data: Partial<Client>) => Promise<void>;
    deleteClient: (id: string) => Promise<void>;
    getClientsByRole: () => Client[];
    generateClientCode: (type: ClientType, lastName: string, companyName?: string) => string;
    getClientById: (id: string) => Client | undefined;
};

const ClientContext = createContext<ClientContextValue | undefined>(undefined);

export const ClientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);

    // Persistence for Web
    useEffect(() => {
        if (Platform.OS === 'web') {
            try {
                const saved = localStorage.getItem('phenix_clients');
                if (saved) {
                    setClients(JSON.parse(saved));
                }
            } catch (e) {
                console.error("Failed to load clients", e);
            }
        }
    }, []);

    useEffect(() => {
        if (Platform.OS === 'web') {
            try {
                localStorage.setItem('phenix_clients', JSON.stringify(clients));
            } catch (e) {
                console.error("Failed to save clients", e);
            }
        }
    }, [clients]);

    // Filter clients based on the logged-in user's role and ID
    const getClientsByRole = () => {
        if (!user) return [];

        switch (user.role) {
            case 'ADMIN':
                return clients; // Sees all
            case 'DISTRIBUTOR':
                return clients;
            case 'ELECTRICIAN':
                return clients;
            case 'CLIENT':
                return clients.filter(c => c.email === user.email); // Simple email match for now
            default:
                return [];
        }
    };

    const generateClientCode = (type: ClientType, lastName: string, companyName?: string) => {
        let base = '';
        if (type === 'RESIDENTIAL') {
            base = lastName.substring(0, 4).toUpperCase();
        } else {
            base = (companyName || lastName).substring(0, 4).toUpperCase();
        }

        const existingCodes = clients.map(c => c.code).filter(c => c.startsWith(base));

        let increment = 10;
        while (existingCodes.includes(`${base}${increment}`)) {
            increment += 10;
        }

        return `${base}${increment}`;
    };

    const addClient = async (data: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => {
        // Auto-assign roles based on creator if not specified
        let enrichment = {};
        if (user?.role === 'ELECTRICIAN') {
            enrichment = { electricianId: user.id };
        } else if (user?.role === 'DISTRIBUTOR') {
            enrichment = { distributorId: user.id };
        }

        const newClient: Client = {
            id: Math.random().toString(36).substr(2, 9),
            ...data,
            ...enrichment,
            contractId: `ctr-${Math.random().toString(36).substr(2, 5)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        setClients(prev => [...prev, newClient]);
    };

    const updateClient = async (id: string, data: Partial<Client>) => {
        setClients(prev => prev.map(c => c.id === id ? { ...c, ...data, updatedAt: new Date().toISOString() } : c));
    };

    const deleteClient = async (id: string) => {
        setClients(prev => prev.filter(c => c.id !== id));
    };

    const getClientById = (id: string) => clients.find(c => c.id === id);

    const value = useMemo(() => ({
        clients,
        addClient,
        updateClient,
        deleteClient,
        getClientsByRole,
        generateClientCode,
        getClientById
    }), [clients, user]);

    return <ClientContext.Provider value={value}>{children}</ClientContext.Provider>;
};

export const useClients = () => {
    const ctx = useContext(ClientContext);
    if (!ctx) throw new Error('useClients must be used within ClientProvider');
    return ctx;
};
