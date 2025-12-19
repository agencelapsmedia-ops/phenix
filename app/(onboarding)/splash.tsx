import { colors } from '@/src/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Dimensions, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const fadeAnim = new Animated.Value(0);
    const slideAnim = new Animated.Value(50);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
    };

    const handleContinue = () => {
        router.push('/(onboarding)/role-select');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="flash" size={64} color={colors.primary} />
                        </View>
                        <Text style={styles.appName}>PHÉNIX</Text>
                        <Text style={styles.tagline}>Powering your electrical business</Text>
                    </Animated.View>

                    <Animated.View style={[styles.bottomSection, { opacity: fadeAnim }]}>
                        <Text style={styles.label}>{t('Select Language')}</Text>
                        <View style={styles.langContainer}>
                            <TouchableOpacity
                                style={[styles.langButton, i18n.language === 'fr' && styles.langButtonActive]}
                                onPress={() => changeLanguage('fr')}
                            >
                                <Text style={[styles.langText, i18n.language === 'fr' && styles.langTextActive]}>Français</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.langButton, i18n.language === 'en' && styles.langButtonActive]}
                                onPress={() => changeLanguage('en')}
                            >
                                <Text style={[styles.langText, i18n.language === 'en' && styles.langTextActive]}>English</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleContinue}>
                            <Text style={styles.buttonText}>{t('Get Started')}</Text>
                            <Ionicons name="arrow-forward" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </Animated.View>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        padding: 24,
    },
    logoContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
        elevation: 10,
    },
    appName: {
        fontSize: 42,
        fontWeight: '800',
        color: '#FFF',
        letterSpacing: 2,
    },
    tagline: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
        textAlign: 'center',
    },
    bottomSection: {
        gap: 24,
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    langContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 16,
        padding: 4,
    },
    langButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 12,
    },
    langButtonActive: {
        backgroundColor: '#FFF',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    langText: {
        fontSize: 16,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.9)',
    },
    langTextActive: {
        color: colors.primary,
    },
    button: {
        backgroundColor: '#FFF',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },
});
