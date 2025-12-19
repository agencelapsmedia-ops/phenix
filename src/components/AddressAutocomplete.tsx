import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface AddressAutocompleteProps {
    value: string;
    onSelect: (address: string) => void;
    placeholder?: string;
    containerStyle?: any;
}

// Mock Database of Quebec Addresses/Cities for demo
const MOCK_ADDRESSES = [
    '123 RUE PRINCIPALE, MONTRÉAL, QC, H1A 1A1',
    '456 BOULEVARD RENÉ-LÉVESQUE, MONTRÉAL, QC, H2Z 1A2',
    '789 AVENUE DES PINS, QUÉBEC, QC, G1R 4P5',
    '101 CHEMIN SAINTE-FOY, QUÉBEC, QC, G1S 2L2',
    '555 BOULEVARD CHOMEDEY, LAVAL, QC, H7V 3Z4',
    '202 RUE SHERBROOKE, SHERBROOKE, QC, J1H 5C1',
    '999 BOULEVARD TALBOT, CHICOUTIMI, QC, G7H 4B5',
    '88 RUE RACINE, SAGUENAY, QC, G7B 3C9',
    '777 BOULEVARD TASCHEREAU, BROSSARD, QC, J4Z 1A7',
    '333 RUE SAINT-JOSEPH, GATINEAU, QC, J8Y 3Z2'
];

export default function AddressAutocomplete({ value, onSelect, placeholder = 'Search address...', containerStyle }: AddressAutocompleteProps) {
    const [query, setQuery] = useState(value);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleChange = (text: string) => {
        const upperText = text.toUpperCase();
        setQuery(upperText);
        onSelect(upperText); // Propagate text even if not selected

        if (upperText.length > 2) {
            const matches = MOCK_ADDRESSES.filter(addr => addr.toUpperCase().includes(upperText));
            setSuggestions(matches);
            setShowSuggestions(matches.length > 0);
        } else {
            setShowSuggestions(false);
        }
    };

    const handleSelect = (item: string) => {
        setQuery(item);
        onSelect(item);
        setShowSuggestions(false);
    };

    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.inputContainer}>
                <Ionicons name="search-outline" size={20} color={colors.text.secondary} style={styles.icon} />
                <TextInput
                    style={styles.input}
                    value={query}
                    onChangeText={handleChange}
                    placeholder={placeholder}
                    placeholderTextColor={colors.text.tertiary}
                />
                {query.length > 0 && (
                    <TouchableOpacity onPress={() => handleChange('')}>
                        <Ionicons name="close-circle" size={20} color={colors.text.tertiary} />
                    </TouchableOpacity>
                )}
            </View>

            {showSuggestions && (
                <View style={styles.suggestionsList}>
                    {suggestions.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.suggestionItem}
                            onPress={() => handleSelect(item)}
                        >
                            <Ionicons name="location-outline" size={16} color={colors.text.secondary} />
                            <Text style={styles.suggestionText}>{item}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        zIndex: 10,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 44,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: colors.text.primary,
    },
    suggestionsList: {
        position: 'absolute',
        top: 48,
        left: 0,
        right: 0,
        backgroundColor: colors.surface,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
        zIndex: 1000,
    },
    suggestionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        gap: 8,
    },
    suggestionText: {
        fontSize: 14,
        color: colors.text.primary,
    },
});
