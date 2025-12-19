import { AuthProvider, useAuth } from '@/src/context/AuthContext';
import { ClientProvider } from '@/src/context/ClientContext';
import { ProductProvider } from '@/src/context/ProductContext';
import { ProjectProvider } from '@/src/context/ProjectContext';
import { TransactionProvider } from '@/src/context/TransactionContext';
import AppStack from '@/src/navigation/AppStack';
import AuthStack from '@/src/navigation/AuthStack';
import React from 'react';

function Inner() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <AppStack /> : <AuthStack />;
}

// Note: Expo Router fournit déjà le NavigationContainer.
export default function RootNavigator() {
  return (
    <AuthProvider>
      <ProductProvider>
        <ClientProvider>
          <TransactionProvider>
            <ProjectProvider>
              <Inner />
            </ProjectProvider>
          </TransactionProvider>
        </ClientProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

