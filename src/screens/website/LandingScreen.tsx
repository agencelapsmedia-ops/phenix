import { colors } from '@/src/constants/colors';
import { useNavigation } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import React from 'react';
import { Dimensions, Linking, Platform, Image as RNImage, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Web-specific styles helper
const webStyle = (style: any) => Platform.OS === 'web' ? style : {};

export default function LandingScreen() {
    const navigation = useNavigation<any>();
    const { width } = Dimensions.get('window');
    const isMobile = width < 900;

    const handleLogin = () => {
        navigation.navigate('Login');
    };

    const handleDemo = () => {
        Linking.openURL('mailto:demo@phenix.com');
    };

    return (
        <View style={styles.root}>
            {/* Background Gradients (Web Optimized) */}
            <View style={[styles.backgroundContainer, webStyle({
                backgroundImage: `
                    radial-gradient(1200px 600px at 20% 0%, rgba(45,107,255,0.22), transparent 60%),
                    radial-gradient(900px 500px at 85% 10%, rgba(85,214,255,0.16), transparent 55%),
                    linear-gradient(180deg, #0b1220, #060a14 70%)
                `
            })]} />

            {/* NAV */}
            <View style={styles.navWrapper}>
                {Platform.OS === 'web' ? (
                    <View style={[styles.navBlur, webStyle({ backdropFilter: 'blur(10px)' })]} />
                ) : (
                    <BlurView intensity={20} style={styles.navBlur} tint="dark" />
                )}
                <View style={styles.navInner}>
                    <View style={styles.brand}>
                        <View style={styles.logo}>
                            <RNImage source={require('@/src/assets/images/logo.png')} style={{ width: 60, height: 60 }} resizeMode="contain" />
                        </View>
                        <View>
                            <Text style={styles.brandName}>PHENIX</Text>
                            <Text style={styles.brandTag}>CRM opérationnel et transactionnel</Text>
                        </View>
                    </View>
                    <View style={styles.navActions}>
                        <TouchableOpacity onPress={handleLogin} style={styles.btnGhost}>
                            <Text style={styles.btnGhostText}>Accès test</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleDemo} style={styles.btnPrimary}>
                            <Text style={styles.btnPrimaryText}>Demander une démo</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* HERO */}
                <View style={[styles.section, styles.heroSection]}>
                    <View style={[styles.heroGrid, isMobile && { flexDirection: 'column' }]}>
                        <View style={styles.heroContent}>
                            <View style={styles.pill}>
                                <Text style={styles.pillText}>📱 Application mobile • ⚡ Bilingue FR/EN • ✨ Expérience premium</Text>
                            </View>

                            <Text style={styles.h1}>
                                Centraliser le feu de tout votre écosystème opérationnel au même endroit.
                            </Text>

                            <Text style={styles.lead}>
                                À l’image du phénix, la plateforme canalise l’intensité des opérations quotidiennes pour la transformer en un moteur de croissance contrôlé.
                                Clients, employés, tâches, soumissions, commandes, transactions, documents, paie, comptabilité et suivi se réunissent dans une solution fluide.
                            </Text>

                            <View style={styles.heroActions}>
                                <TouchableOpacity onPress={handleDemo} style={styles.btnPrimaryLarge}>
                                    <Text style={styles.btnPrimaryText}>Demander une démo</Text>
                                </TouchableOpacity>
                            </View>

                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickLinks}>
                                {['✨ Fonctionnalités', '👥 Rôles', '🧭 Comment ça marche', '❓ FAQ'].map((link, i) => (
                                    <View key={i} style={styles.quickBtn}>
                                        <Text style={styles.quickBtnText}>{link}</Text>
                                    </View>
                                ))}
                            </ScrollView>

                            <Text style={styles.summaryLine}>
                                ✅ Rôles & permissions • ✅ Transactions & documents • ✅ Gestion opérationnelle
                            </Text>
                        </View>

                        {/* DASHBOARD PREVIEW */}
                        <View style={styles.dashboardPreview}>
                            <Text style={styles.dashboardTitle}>Aperçu — Dashboard</Text>

                            <View style={[styles.kpiRow, isMobile && { flexDirection: 'column' }]}>
                                <KPI value="26" label="Clients actifs" sub="Dossiers en suivi" />
                                <KPI value="60" label="Soumissions" sub="Activité récente" />
                                <KPI value="$66,763" label="Revenu total" sub="Période courante" />
                            </View>

                            <View style={[styles.kanbanRow, isMobile && { gridTemplateColumns: 'repeat(2, 1fr)' }]}>
                                <KanbanItem title="Garanties" status="À traiter" count={13} />
                                <KanbanItem title="Soumissions" status="En cours" count={8} />
                                <KanbanItem title="Subventions" status="Docs" count={2} />
                                <KanbanItem title="Dossiers" status="Terminé" count={42} />
                            </View>
                        </View>
                    </View>
                </View>

                {/* HOW IT WORKS */}
                <View style={styles.section}>
                    <Text style={styles.h2}>Comment PHENIX fonctionne</Text>
                    <Text style={styles.p}>
                        Une logique simple : tu crées (ou choisis) un client, tu ajoutes des produits/services, tu génères une soumission,
                        puis tu la convertis en commande.
                    </Text>
                    <View style={[styles.grid3, isMobile && { flexDirection: 'column' }]}>
                        <FeatureCard title="1) Centraliser" desc="Tout est relié : clients, employés, tâches, documents, transactions." />
                        <FeatureCard title="2) Exécuter vite" desc="Créer, convertir, envoyer (PDF) et suivre… avec une interface pensée pour le terrain." />
                        <FeatureCard title="3) Suivre clairement" desc="Statuts, alertes et listes récentes te montrent ce qui avance." />
                    </View>
                </View>

                {/* FEATURES */}
                <View style={styles.section}>
                    <Text style={styles.h2}>Fonctionnalités clés</Text>
                    <View style={[styles.grid3, isMobile && { flexDirection: 'column' }]}>
                        <FeatureCard title="CRM & clients" desc="Fiches clients, liens distributeur/électricien, historique." />
                        <FeatureCard title="Tâches & terrain" desc="Kanban, priorités, échéances, pièces jointes." />
                        <FeatureCard title="Soumissions & commandes" desc="Créer, modifier, convertir, envoyer PDF." />
                        <FeatureCard title="Transactions" desc="Historique complet, statuts, filtres, et traçabilité." />
                        <FeatureCard title="Boutique B2B" desc="Catalogue, variations, specs techniques, panier." />
                        <FeatureCard title="Garanties & subventions" desc="Demandes structurées et suivi après-vente." />
                    </View>
                </View>

                {/* ROLES */}
                <View style={styles.section}>
                    <Text style={styles.h2}>Une expérience par rôle</Text>
                    <View style={[styles.rolesContainer, isMobile && { flexDirection: 'column' }]}>
                        <View style={styles.ctaBox}>
                            <Text style={styles.h3}>Tu veux une démo ?</Text>
                            <Text style={styles.pSmall}>On te montre PHENIX en 10 minutes, selon ton rôle.</Text>
                            <View style={styles.ctaRow}>
                                <TouchableOpacity onPress={handleLogin} style={styles.btnGhost}>
                                    <Text style={styles.btnGhostText}>Accès test</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleDemo} style={styles.btnPrimary}>
                                    <Text style={styles.btnPrimaryText}>Démo</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.roleList}>
                            <RoleItem color={colors.primary} title="Administrateur" desc="Vue complète : configuration, gestion avancée, suivi global." />
                            <RoleItem color="#55d6ff" title="Distributeur" desc="Clients liés, commandes, transactions, suivi des dossiers." />
                            <RoleItem color="#19c37d" title="Électricien" desc="Mobile-first : tâches terrain, clients assignés, soumissions." />
                            <RoleItem color="#ffb020" title="Client" desc="Accès simple aux documents, suivi des demandes, historique." />
                        </View>
                    </View>
                </View>

                {/* FAQ */}
                <View style={styles.section}>
                    <Text style={styles.h2}>FAQ</Text>
                    <View style={[styles.grid2, isMobile && { flexDirection: 'column' }]}>
                        <FAQItem q="PHENIX est-il bilingue ?" a="Oui. L’application est pensée pour FR/EN." />
                        <FAQItem q="Est-ce une app mobile ou un site ?" a="Application iOS/Android (Expo/React Native) + Web." />
                        <FAQItem q="Est-ce que les rôles sont séparés ?" a="Oui. Les menus et données sont adaptés au rôle connecté." />
                        <FAQItem q="Peut-on générer et envoyer des PDF ?" a="Oui. Soumissions, commandes, documents." />
                    </View>
                </View>

                {/* FOOTER */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>© {new Date().getFullYear()} PHENIX — CRM opérationnel et transactionnel</Text>
                    <View style={styles.footerLinks}>
                        <TouchableOpacity onPress={handleLogin}><Text style={styles.footerLink}>Accès test</Text></TouchableOpacity>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

// Sub-components
const KPI = ({ value, label, sub }: any) => (
    <View style={styles.kpi}>
        <Text style={styles.kpiValue}>{value}</Text>
        <Text style={styles.kpiLabel}>{label}</Text>
        <Text style={styles.kpiSub}>{sub}</Text>
    </View>
);

const KanbanItem = ({ title, status, count }: any) => (
    <View style={styles.kanbanCol}>
        <View style={styles.kanbanHead}>
            <Text style={styles.kanbanStatus}>{status}</Text>
            <View style={styles.kanbanBadge}><Text style={styles.kanbanBadgeText}>{count}</Text></View>
        </View>
        <View style={styles.kanbanCard}>
            <Text style={styles.kanbanCardTitle}>{title}</Text>
        </View>
    </View>
);

const FeatureCard = ({ title, desc }: any) => (
    <View style={styles.featureCard}>
        <Text style={styles.h3}>{title}</Text>
        <Text style={styles.pSmall}>{desc}</Text>
    </View>
);

const RoleItem = ({ color, title, desc }: any) => (
    <View style={styles.roleItem}>
        <View style={[styles.roleDot, { backgroundColor: color }]} />
        <View>
            <Text style={styles.roleTitle}>{title}</Text>
            <Text style={styles.roleDesc}>{desc}</Text>
        </View>
    </View>
);

const FAQItem = ({ q, a }: any) => (
    <View style={styles.faqItem}>
        <Text style={styles.faqQ}>{q}</Text>
        <Text style={styles.faqA}>{a}</Text>
    </View>
);

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#0b1220', // Fallback
    },
    backgroundContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: -1,
    },
    navWrapper: {
        ...webStyle({ position: 'sticky', top: 0 }),
        zIndex: 100,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.08)',
    },
    navBlur: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(6,10,20,0.7)',
    },
    navInner: {
        maxWidth: 1120,
        alignSelf: 'center',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    brand: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    logo: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 18,
        fontWeight: '900',
        color: '#FFF',
    },
    brandName: {
        fontSize: 14,
        fontWeight: '800',
        color: '#eaf0ff',
    },
    brandTag: {
        fontSize: 12,
        fontWeight: '600',
        color: '#a9b7d6',
    },
    navActions: {
        flexDirection: 'row',
        gap: 10,
    },
    btnGhost: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.14)',
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
    btnGhostText: {
        color: '#eaf0ff',
        fontWeight: '700',
        fontSize: 14,
    },
    btnPrimary: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 14,
        backgroundColor: colors.primary,
        shadowColor: colors.primary,
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    btnPrimaryText: {
        color: '#061022',
        fontWeight: '800',
        fontSize: 14,
    },
    scrollContent: {
        maxWidth: 1120,
        alignSelf: 'center',
        width: '100%',
        paddingHorizontal: 20,
        paddingBottom: 60,
    },
    section: {
        paddingVertical: 40,
    },
    heroSection: {
        paddingTop: 60,
    },
    heroGrid: {
        flexDirection: 'row',
        gap: 40,
    },
    heroContent: {
        flex: 1.15,
    },
    pill: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignSelf: 'flex-start',
        marginBottom: 16,
    },
    pillText: {
        color: '#a9b7d6',
        fontWeight: '700',
        fontSize: 12,
    },
    h1: {
        fontSize: 42,
        fontWeight: '800',
        color: '#eaf0ff',
        lineHeight: 48,
        marginBottom: 16,
    },
    h2: {
        fontSize: 28,
        fontWeight: '800',
        color: '#eaf0ff',
        marginBottom: 12,
    },
    h3: {
        fontSize: 18,
        fontWeight: '800',
        color: '#eaf0ff',
        marginBottom: 6,
    },
    lead: {
        fontSize: 18,
        color: '#a9b7d6',
        lineHeight: 28,
        marginBottom: 24,
    },
    p: {
        fontSize: 16,
        color: 'rgba(169,183,214,0.9)',
        lineHeight: 24,
        marginBottom: 20,
    },
    pSmall: {
        fontSize: 14,
        color: 'rgba(169,183,214,0.9)',
    },
    heroActions: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    btnPrimaryLarge: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 14,
        backgroundColor: colors.primary,
        shadowColor: colors.primary,
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    quickLinks: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    quickBtn: {
        marginRight: 10,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.14)',
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
    quickBtnText: {
        color: '#eaf0ff',
        fontWeight: '700',
        fontSize: 13,
    },
    summaryLine: {
        color: 'rgba(169,183,214,0.9)',
        fontWeight: '700',
        fontSize: 12,
        marginTop: 10,
    },
    dashboardPreview: {
        flex: 0.85,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 22,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        padding: 20,
    },
    dashboardTitle: {
        color: 'rgba(169,183,214,0.9)',
        fontSize: 13,
        fontWeight: '800',
        marginBottom: 14,
        textTransform: 'uppercase',
    },
    kpiRow: {
        flexDirection: 'row',
        gap: 14,
        marginBottom: 18,
    },
    kpi: {
        flex: 1,
        backgroundColor: 'rgba(6,10,20,0.28)',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        padding: 16,
    },
    kpiValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#eaf0ff',
    },
    kpiLabel: {
        fontSize: 12,
        color: 'rgba(169,183,214,0.85)',
        marginTop: 4,
    },
    kpiSub: {
        fontSize: 10,
        color: 'rgba(169,183,214,0.5)',
    },
    kanbanRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    kanbanCol: {
        flex: 1,
        minWidth: 80,
        backgroundColor: 'rgba(6,10,20,0.28)',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        padding: 12,
    },
    kanbanHead: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    kanbanStatus: {
        fontSize: 11,
        fontWeight: '800',
        color: 'rgba(169,183,214,0.9)',
    },
    kanbanBadge: {
        backgroundColor: 'rgba(255,255,255,0.04)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
    },
    kanbanBadgeText: {
        fontSize: 10,
        color: '#eaf0ff',
    },
    kanbanCard: {
        backgroundColor: 'rgba(255,255,255,0.025)',
        padding: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    kanbanCardTitle: {
        fontSize: 11,
        fontWeight: '700',
        color: '#eaf0ff',
    },
    grid3: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },
    featureCard: {
        flex: 1,
        minWidth: 280,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        padding: 20,
        borderRadius: 18,
    },
    rolesContainer: {
        flexDirection: 'row',
        gap: 20,
    },
    ctaBox: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 18,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
    },
    ctaRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 16,
    },
    roleList: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        gap: 16,
    },
    roleItem: {
        flexDirection: 'row',
        gap: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.08)',
    },
    roleDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginTop: 4,
    },
    roleTitle: {
        fontWeight: '800',
        color: '#eaf0ff',
        fontSize: 14,
    },
    roleDesc: {
        color: 'rgba(169,183,214,0.9)',
        fontSize: 13,
        marginTop: 2,
    },
    grid2: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },
    faqItem: {
        flex: 1,
        minWidth: 300,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        padding: 20,
        borderRadius: 18,
    },
    faqQ: {
        fontWeight: '800',
        color: '#eaf0ff',
        marginBottom: 8,
        fontSize: 15,
    },
    faqA: {
        color: 'rgba(169,183,214,0.9)',
        lineHeight: 22,
    },
    footer: {
        marginTop: 40,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
    },
    footerText: {
        color: 'rgba(169,183,214,0.6)',
        fontSize: 12,
    },
    footerLinks: {
        flexDirection: 'row',
        gap: 16,
    },
    footerLink: {
        color: 'rgba(169,183,214,0.9)',
        fontSize: 12,
    },
});
