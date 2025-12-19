import { colors } from '@/src/constants/colors';
import { useAuth } from '@/src/context/AuthContext';
import { Role } from '@/src/types/core';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Dimensions, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

type ModuleKey = 'catalog' | 'quotes' | 'projects' | 'documents' | 'payments' | 'pricing' | 'crm' | 'admin';

interface Module {
  key: ModuleKey;
  title: string;
  desc: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  allowedRoles: (Role | 'ALL')[];
}

const modules: Module[] = [
  { key: 'catalog', title: 'home.modules.catalog.title', desc: 'home.modules.catalog.desc', icon: 'grid-outline', color: colors.primary, allowedRoles: ['ALL'] }, // Everyone can see catalog
  { key: 'quotes', title: 'home.modules.quotes.title', desc: 'home.modules.quotes.desc', icon: 'document-text-outline', color: '#0284c7', allowedRoles: ['ADMIN', 'DISTRIBUTOR', 'ELECTRICIAN'] },
  { key: 'projects', title: 'home.modules.projects.title', desc: 'home.modules.projects.desc', icon: 'briefcase-outline', color: '#7c3aed', allowedRoles: ['ADMIN', 'DISTRIBUTOR', 'ELECTRICIAN'] },
  { key: 'documents', title: 'home.modules.documents.title', desc: 'home.modules.documents.desc', icon: 'folder-open-outline', color: '#ea580c', allowedRoles: ['ALL'] },
  { key: 'payments', title: 'home.modules.payments.title', desc: 'home.modules.payments.desc', icon: 'card-outline', color: '#16a34a', allowedRoles: ['ALL'] }, // Or Admin/Distributor depending on flow
  { key: 'pricing', title: 'home.modules.pricing.title', desc: 'home.modules.pricing.desc', icon: 'pricetag-outline', color: '#db2777', allowedRoles: ['ADMIN', 'DISTRIBUTOR'] },
  { key: 'crm', title: 'home.modules.crm.title', desc: 'home.modules.crm.desc', icon: 'people-outline', color: colors.primary, allowedRoles: ['ADMIN', 'DISTRIBUTOR'] },
  { key: 'admin', title: 'home.modules.admin.title', desc: 'home.modules.admin.desc', icon: 'settings-outline', color: '#4b5563', allowedRoles: ['ADMIN'] },
];

export default function HomeScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { user, logout, hasRole } = useAuth();

  // ... handleLogout ...
  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      const confirm = window.confirm(t('Are you sure you want to logout?'));
      if (confirm) {
        await logout();
        window.location.href = '/Landing';
      }
    } else {
      Alert.alert(
        t('Disconnect'),
        t('Are you sure you want to logout?'),
        [
          { text: t('Cancel'), style: 'cancel' },
          { text: t('Logout'), style: 'destructive', onPress: logout },
        ]
      );
    }
  };

  const formattedModules = useMemo(() => {
    if (!user) return [];
    return modules.filter(m => {
      if (m.allowedRoles.includes('ALL')) return true;
      return m.allowedRoles.includes(user.role);
    });
  }, [user]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      {/* Header Section */}
      <View style={styles.headerContainer}>
        <SafeAreaView edges={['top', 'left', 'right']}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>{t('home.hero.title')}</Text>
              <Text style={styles.userName}>{user?.name || user?.email}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Settings')}
                style={styles.logoutButton}
              >
                <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleLogout}
                style={styles.logoutButton}
              >
                <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>{t('home.hero.subtitle')}</Text>

        <View style={styles.grid}>
          {formattedModules.map((m) => (
            <TouchableOpacity
              key={m.key}
              style={[styles.card, { margin: 8 }]} // Use margin instead of gap
              activeOpacity={0.6}
              onPress={() => {
                console.log('Navigating to:', m.key);
                switch (m.key) {
                  case 'catalog': navigation.navigate('Catalog'); break;
                  case 'quotes': navigation.navigate('Quotes'); break;
                  case 'projects': navigation.navigate('Projects'); break;
                  case 'documents': navigation.navigate('Documents'); break;
                  case 'crm': navigation.navigate('Clients'); break;
                  case 'admin': navigation.navigate('Admin'); break;
                  case 'payments': navigation.navigate('Payments'); break;
                  case 'pricing': navigation.navigate('Pricing'); break;
                  default: break;
                }
              }}
            >
              <View style={[styles.iconContainer, { backgroundColor: `${m.color}15` }]}>
                <Ionicons name={m.icon} size={28} color={m.color} />
              </View>
              <Text style={styles.cardTitle} numberOfLines={1}>{t(m.title)}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{t(m.desc)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}




const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    backgroundColor: colors.primary, // Changed from Green to Blue
    paddingBottom: 24,
    borderBottomLeftRadius: 32, // More rounded for modern feel
    borderBottomRightRadius: 32,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    marginBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 12,
  },
  greeting: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 4,
    letterSpacing: -0.5,
  },
  logoutButton: {
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 8,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 16,
    marginLeft: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -10,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
});


