import { AdminProvider } from '@/src/context/AdminContext';
import AdminScreen from '@/src/screens/admin/AdminScreen';
import AdminSettingsScreen from '@/src/screens/admin/AdminSettingsScreen';
import UserEditScreen from '@/src/screens/admin/UserEditScreen';
import UsersScreen from '@/src/screens/admin/UsersScreen';
import CatalogScreen from '@/src/screens/catalog/CatalogScreen';
import AddClientScreen from '@/src/screens/crm/AddClientScreen';
import ClientDetailScreen from '@/src/screens/crm/ClientDetailScreen';
import ClientsScreen from '@/src/screens/crm/ClientsScreen';
import DocumentsScreen from '@/src/screens/documents/DocumentsScreen';
import HomeScreen from '@/src/screens/HomeScreen';
import PaymentsScreen from '@/src/screens/payments/PaymentsScreen';
import PricingScreen from '@/src/screens/pricing/PricingScreen';
import AddProjectScreen from '@/src/screens/projects/AddProjectScreen';
import ProjectDetailScreen from '@/src/screens/projects/ProjectDetailScreen';
import ProjectsScreen from '@/src/screens/projects/ProjectsScreen';
import QuoteDetailScreen from '@/src/screens/quotes/QuoteDetailScreen';
import QuotesScreen from '@/src/screens/quotes/QuotesScreen';
import SettingsScreen from '@/src/screens/SettingsScreen';
import CartScreen from '@/src/screens/shop/CartScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

const Stack = createNativeStackNavigator();

import { CartProvider } from '@/src/context/CartContext';
import { TransactionProvider } from '@/src/context/TransactionContext';

export default function AppStack() {
  return (
    <AdminProvider>
      <TransactionProvider>
        <CartProvider>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Catalog" component={CatalogScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ headerShown: false, presentation: 'modal' }} />
            <Stack.Screen name="Quotes" component={QuotesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="QuoteDetail" component={QuoteDetailScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Projects" component={ProjectsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ProjectDetail" component={ProjectDetailScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddProject" component={AddProjectScreen} options={{ headerShown: false, presentation: 'modal' }} />
            <Stack.Screen name="Documents" component={DocumentsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Clients" component={ClientsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ClientDetail" component={ClientDetailScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddClient" component={AddClientScreen} options={{ headerShown: false, presentation: 'modal' }} />

            {/* Admin Module */}
            <Stack.Screen name="Admin" component={AdminScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AdminUsers" component={UsersScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UserEdit" component={UserEditScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AdminSettings" component={AdminSettingsScreen} options={{ headerShown: false }} />

            <Stack.Screen name="Payments" component={PaymentsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Pricing" component={PricingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </CartProvider>
      </TransactionProvider>
    </AdminProvider>
  );
}
