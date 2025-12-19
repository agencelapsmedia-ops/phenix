import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Mock Previous Orders or Frequent Items
const REORDER_ITEMS = [
    { id: '101', name: 'Wire Nut Red', sku: 'CONN-RED', image: 'https://placehold.co/100x100/png?text=Nut' },
    { id: '102', name: 'Tape White', sku: 'TAPE-WHT', image: 'https://placehold.co/100x100/png?text=Tape' },
    { id: '103', name: 'Box 2-Gang', sku: 'BOX-2G', image: 'https://placehold.co/100x100/png?text=Box' },
    { id: '104', name: 'Breaker 15A', sku: 'BRK-15', image: 'https://placehold.co/100x100/png?text=15A' },
];

export const ReorderRow = () => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Buy Again</Text>
                <TouchableOpacity>
                    <Text style={styles.seeAll}>See History</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {REORDER_ITEMS.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.item}>
                        <View style={styles.imageBox}>
                            <Image source={{ uri: item.image }} style={styles.image} />
                            <View style={styles.addBtn}>
                                <Ionicons name="add" size={16} color="#FFF" />
                            </View>
                        </View>
                        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.sku}>{item.sku}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    seeAll: {
        fontSize: 14,
        color: colors.primary,
        fontWeight: '600',
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 16,
    },
    item: {
        width: 80,
    },
    imageBox: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#FFF',
        marginBottom: 8,
        position: 'relative',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
    addBtn: {
        position: 'absolute',
        bottom: -6,
        right: -6,
        backgroundColor: colors.primary,
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    name: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text.primary,
    },
    sku: {
        fontSize: 10,
        color: colors.text.secondary,
    },
});
