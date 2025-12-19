import { Role } from '@/src/types/core';
import React, { createContext, useContext, useMemo, useState } from 'react';

// Enhanced User Model for Admin Context
export interface AdminUser {
    id: string;
    email: string;
    name: string;
    role: Role;
    phone?: string;
    status: 'ACTIVE' | 'SUSPENDED';
    createdAt: string;
    lastLoginAt: string;
    orgId?: string;
}

export interface AdminSettings {
    maintenanceMode: boolean;
    allowRegistrations: boolean;
    supportEmail: string;
    privacyPolicyUrl: string;
}

type AdminContextValue = {
    users: AdminUser[];
    settings: AdminSettings;
    loading: boolean;
    updateUser: (userId: string, data: Partial<AdminUser>) => Promise<void>;
    deleteUser: (userId: string) => Promise<void>;
    updateSetting: <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => Promise<void>;
};

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

// Mock Initial Data
const INITIAL_USERS: AdminUser[] = [
    {
        id: 'user-001',
        email: 'admin@phenix.com',
        name: 'Super Admin',
        role: 'ADMIN',
        status: 'ACTIVE',
        createdAt: '2023-01-01T10:00:00Z',
        lastLoginAt: new Date().toISOString(),
    },
    {
        id: 'user-002',
        email: 'john.doe@example.com',
        name: 'John Doe',
        phone: '514-555-0199',
        role: 'CLIENT',
        status: 'ACTIVE',
        createdAt: '2023-06-15T14:30:00Z',
        lastLoginAt: '2023-12-18T09:00:00Z',
    },
    {
        id: 'user-003',
        email: 'alice.spark@electric.com',
        name: 'Alice Spark',
        role: 'ELECTRICIAN',
        status: 'ACTIVE',
        createdAt: '2023-03-10T08:15:00Z',
        lastLoginAt: '2023-12-19T07:45:00Z',
    },
    {
        id: 'user-004',
        email: 'distributor@supply.com',
        name: 'Mega Supply Co.',
        role: 'DISTRIBUTOR',
        status: 'SUSPENDED',
        createdAt: '2022-11-20T11:00:00Z',
        lastLoginAt: '2023-11-01T16:20:00Z',
    },
];

const INITIAL_SETTINGS: AdminSettings = {
    maintenanceMode: false,
    allowRegistrations: true,
    supportEmail: 'support@phenix.com',
    privacyPolicyUrl: 'https://phenix.com/privacy',
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
    const [settings, setSettings] = useState<AdminSettings>(INITIAL_SETTINGS);
    const [loading, setLoading] = useState(false);

    // Mock API delay
    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const updateUser = async (userId: string, data: Partial<AdminUser>) => {
        setLoading(true);
        await delay(500);
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...data } : u));
        setLoading(false);
    };

    const deleteUser = async (userId: string) => {
        setLoading(true);
        await delay(500);
        setUsers(prev => prev.filter(u => u.id !== userId));
        setLoading(false);
    };

    const updateSetting = async <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => {
        setLoading(true);
        await delay(300);
        setSettings(prev => ({ ...prev, [key]: value }));
        setLoading(false);
    };

    const value = useMemo(() => ({
        users,
        settings,
        loading,
        updateUser,
        deleteUser,
        updateSetting,
    }), [users, settings, loading]);

    return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export const useAdmin = () => {
    const ctx = useContext(AdminContext);
    if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
    return ctx;
};
