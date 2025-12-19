import { colors } from '@/src/constants/colors';
import { useCart } from '@/src/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
    searchQuery: string;
    viewMode: 'GRID' | 'LIST';
    onSearchChange: (text: string) => void;
    onScanPress?: () => void;
    onFilterPress: () => void;
    onSortPress: () => void;
    onToggleView: () => void;
}

export const CatalogHeader: React.FC<Props> = ({
    searchQuery,
    viewMode,
    onSearchChange,
    onScanPress,
    onFilterPress,
    onSortPress,
    onToggleView
}) => {
    const { t } = useTranslation();
    const navigation = useNavigation<any>();
    const { items } = useCart();

    const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top', 'left', 'right']}>
                <View style={styles.topRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>

                    <Text style={styles.title}>{t('home.modules.catalog.title')}</Text>

                    <TouchableOpacity
                        style={styles.cartBtn}
                        onPress={() => navigation.navigate('Cart')}
                    >
                        <Ionicons name="cart-outline" size={24} color="#FFF" />
                        {totalItems > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{totalItems}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                <View style={styles.searchRow}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color={colors.text.tertiary} />
                        <TextInput
                            style={styles.input}
                            placeholder={t('shop.catalog.searchPlaceholder') || 'Search products...'}
                            placeholderTextColor={colors.text.tertiary}
                            value={searchQuery}
                            onChangeText={onSearchChange}
                        />
                        {/* Barcode Scan Mock */}
                        <TouchableOpacity onPress={onScanPress}>
                            <Ionicons name="barcode-outline" size={20} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.filterBtn} onPress={onToggleView}>
                        <Ionicons name={viewMode === 'GRID' ? "list" : "grid"} size={24} color="#FFF" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.filterBtn} onPress={onSortPress}>
                        <Ionicons name="swap-vertical" size={24} color="#FFF" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.filterBtn} onPress={onFilterPress}>
                        <Ionicons name="options-outline" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primary,
        paddingBottom: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
        zIndex: 100,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 12,
        paddingTop: 8,
    },
    title: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
    iconBtn: {
        padding: 4,
    },
    cartBtn: {
        position: 'relative',
        padding: 4,
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#F59E0B', // Gold/Orange equivalent to accent
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.primary,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    searchRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 12,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderRadius: 12,
        alignItems: 'center',
        paddingHorizontal: 12,
        height: 48,
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOpacity: 1,
        shadowRadius: 4,
        elevation: 2,
    },
    input: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
        color: colors.text.primary,
        height: '100%',
    },
    filterBtn: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
