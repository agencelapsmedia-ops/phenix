import { colors } from '@/src/constants/colors';
import React from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;

const FEATURED_ITEMS = [
    { id: '1', title: 'New Smart Panel', subtitle: 'Energy Monitoring Ready', image: 'https://placehold.co/600x400/7c3aed/ffffff?text=Smart+Panel' },
    { id: '2', title: 'Bulk Wire Deal', subtitle: 'Save 15% on 1000m spools', image: 'https://placehold.co/600x400/ea580c/ffffff?text=Wire+Sale' },
    { id: '3', title: 'Fluke Multimeter', subtitle: 'Pro Series X1000', image: 'https://placehold.co/600x400/16a34a/ffffff?text=Fluke+Pro' },
];

export const FeaturedCarousel = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Featured & Deals</Text>
            <FlatList
                data={FEATURED_ITEMS}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={CARD_WIDTH + 16}
                decelerationRate="fast"
                contentContainerStyle={styles.listContent}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <View style={styles.overlay}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.subtitle}>{item.subtitle}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginLeft: 16,
        marginBottom: 12,
    },
    listContent: {
        paddingHorizontal: 16,
        gap: 16,
    },
    card: {
        width: CARD_WIDTH,
        height: 160,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#000',
    },
    image: {
        width: '100%',
        height: '100%',
        opacity: 0.8,
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    title: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    subtitle: {
        color: '#E2E8F0',
        fontSize: 14,
        fontWeight: '500',
    },
});
