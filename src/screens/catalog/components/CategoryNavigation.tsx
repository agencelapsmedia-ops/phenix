import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '../hooks/useCategories';

interface Props {
    categories: Category[];
    selectedId: string;
    onSelect: (id: string) => void;
    onViewAll?: () => void;
}

export const CategoryNavigation: React.FC<Props> = ({
    categories,
    selectedId,
    onSelect,
    onViewAll
}) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* "Categories" Button (Drawer Trigger) */}
                <TouchableOpacity style={styles.menuBtn} onPress={onViewAll}>
                    <Ionicons name="grid-outline" size={20} color={colors.text.secondary} />
                    <Text style={styles.menuText}>Categories</Text>
                </TouchableOpacity>

                <View style={styles.separator} />

                {categories.map((cat) => {
                    const isActive = cat.id === selectedId;
                    return (
                        <TouchableOpacity
                            key={cat.id}
                            style={[
                                styles.tab,
                                isActive && styles.tabActive
                            ]}
                            onPress={() => onSelect(cat.id)}
                        >
                            {cat.icon && (
                                <Ionicons
                                    name={cat.icon as any}
                                    size={16}
                                    color={isActive ? colors.primary : colors.text.secondary}
                                    style={{ marginBottom: 2 }} // Slight adjustment if icon exists
                                />
                            )}
                            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                                {cat.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingVertical: 12,
    },
    scrollContent: {
        paddingHorizontal: 16,
        alignItems: 'center',
        gap: 8,
    },
    menuBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        gap: 6,
        borderWidth: 1,
        borderColor: colors.border,
    },
    menuText: {
        fontWeight: '600',
        color: colors.text.primary,
        fontSize: 13,
    },
    separator: {
        width: 1,
        height: 24,
        backgroundColor: colors.border,
        marginHorizontal: 4,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: colors.background,
        gap: 6,
    },
    tabActive: {
        backgroundColor: '#E0F2FE', // Light blue
        borderWidth: 1,
        borderColor: '#BAE6FD',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text.secondary,
    },
    tabTextActive: {
        color: colors.primary,
        fontWeight: '700',
    },
});
