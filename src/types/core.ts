export type Role = 'ADMIN' | 'DISTRIBUTOR' | 'ELECTRICIAN' | 'CLIENT';

export interface User {
    id: string;
    email: string;
    name?: string;
    role: Role;
    permissions: string[];
}



export interface Variant {
    id: string;
    sku: string;
    name: string;
    attributes: Record<string, string>; // e.g., { color: 'red', size: 'XL' }
    price: number; // Base price
    stock: number;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    brand: string;
    variants: Variant[];
    specs: Record<string, any>; // Flexible specs
    documents: string[]; // URLs to PDFs
}

export type TransactionType = 'QUOTE' | 'INVOICE';
export type TransactionStatus = 'DRAFT' | 'SENT' | 'PENDING' | 'PAID' | 'CANCELLED';

export interface TransactionLine {
    productId: string;
    variantId?: string;
    sku: string;
    name: string;
    description?: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface TransactionDocument {
    id: string;
    number: string; // e.g. SOU-0028
    type: TransactionType;
    status: TransactionStatus;
    clientId: string | null; // Nullable for drafts

    // Financials
    subtotal: number;
    taxes: {
        tps: number;
        tvq: number;
    };
    total: number;
    currency: string;
    paymentTerms?: string;

    items: TransactionLine[];

    // Metadata
    notes?: string;
    createdAt: string;
    updatedAt: string;
    validUntil?: string; // For quotes
}

export interface Address {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
    type?: string; // e.g., 'BILLING', 'SHIPPING'
}

export type ClientType = 'RESIDENTIAL' | 'COMMERCIAL' | 'AGRICULTURAL';

export interface Client {
    id: string;
    code: string; // Auto-generated
    type: ClientType;

    firstName: string;
    lastName: string;
    companyName?: string; // Required if COMMERCIAL or AGRICULTURAL

    email: string;
    secondaryEmails?: string[];

    phone: string;
    secondaryPhones?: string[];

    // Account Settings
    hasUserAccount: boolean;
    isInvitationSent: boolean;

    // Addresses
    billingAddress: Address;
    additionalAddresses?: Address[];

    // Relationships / Hierarchy
    contractId: string; // "Anchor"
    electricianId?: string; // Assigned Electrician
    distributorId?: string;

    // Management
    internalNotes?: string;
    tasks?: string;

    // Metadata
    createdAt: string;
    updatedAt: string;
}

export type ProjectStatus = 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'CLOSING' | 'COMPLETED';

export interface Project {
    id: string;
    code: string; // e.g. PRJ-24-001
    name: string;
    clientId: string; // Link to Client

    status: ProjectStatus;
    progress: number; // 0.0 to 1.0
    deadline?: string;

    address?: Address;

    // Financials (computed or stored)
    budget?: number;
    invoiced?: number;

    createdAt: string;
    updatedAt: string;
}
