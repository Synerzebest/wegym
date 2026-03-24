import { useAuth } from '@/context/auth';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- COULEURS DU DESIGN (On reste sur ton Slate & Lime) ---
const COLORS = {
  bg: '#111317', // Fond sombre tiré de tes images
  card: '#1C1F26', // Gris bleuté pour les cartes
  lime: '#A3FD3E', // Vert fluo
  textMain: '#FFFFFF', // Texte principal
  textSec: '#6B7280', // Texte secondaire/gris
  border: '#2D323C', // Couleur des bordures subtiles
};

// --- DONNÉES FACTICES (Pour le MVP) ---
const STATS = [
  { label: 'PR SCORE', value: '485', icon: 'trophy-outline' as any, lib: MaterialCommunityIcons },
  { label: 'VALIDATED', value: '3', icon: 'trending-up' as any, lib: Feather },
  { label: 'FRIENDS', value: '4', icon: 'users' as any, lib: Feather },
];

const BEST_PRS = [
  { id: '1', name: 'Deadlift', bodyPart: 'Back', weight: 180, icon: 'arm-flex' },
  { id: '2', name: 'Back Squat', bodyPart: 'Legs', weight: 140, icon: 'dumbbell' },
  { id: '3', name: 'Bench Press', bodyPart: 'Chest', weight: 100, icon: 'weight-lifter' },
];

const LEVELS = [
  { id: 1, name: 'Starter' },
  { id: 2, name: 'Regular' },
  { id: 3, name: 'Strong' }, // Niveau actuel
  { id: 4, name: 'Beast' },
  { id: 5, name: 'Legend' },
];

// --- COMPOSANTS INTERNES STYLÉS ---

const StatCard = ({ label, value, icon, lib: IconLib }: any) => (
  <View style={styles.statCard}>
    <View style={styles.statHeader}>
      <IconLib name={icon} size={20} color={COLORS.lime} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const EvolutionStep = ({ level, name, active, completed }: any) => (
  <View style={styles.stepContainer}>
    <View style={[
      styles.stepCircle, 
      active && styles.activeStepCircle, 
      completed && styles.completedStepCircle
    ]}>
      <Text style={[
        styles.stepNumber, 
        active && styles.activeStepNumber, 
        completed && styles.completedStepNumber
      ]}>{level}</Text>
    </View>
    <Text style={[styles.stepName, active && styles.activeStepName]}>{name}</Text>
  </View>
);

const BestPRCard = ({ name, bodyPart, weight, icon }: any) => (
  <View style={styles.bestPrCard}>
    <View style={styles.bestPrLeft}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name={icon} size={24} color={COLORS.lime} />
      </View>
      <View>
        <Text style={styles.prName}>{name}</Text>
        <Text style={styles.prBodyPart}>{bodyPart}</Text>
      </View>
    </View>
    <Text style={styles.prWeight}>{weight} kg</Text>
  </View>
);

// --- COMPOSANT PRINCIPAL (profile.tsx) ---

export default function ProfileScreen() {
  const { username } = useLocalSearchParams(); // Récupère le pseudo depuis l'URL
  const { session } = useAuth();
  const currentLevelId = 3; // L'utilisateur est Strong (Lvl 3)
  const router = useRouter();

  const isMyProfile = session?.user.user_metadata?.username === username;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topHeader}>
        <Text style={styles.userName}>@{username}</Text>
        {isMyProfile && (
           <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/settings')}>
             <Feather name="settings" size={24} color={COLORS.textSec} />
           </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* SECTION 1 : ZONE AVATAR (Placeholder) */}
        <View style={styles.avatarZoneContainer}>
          {/* CERCLE DE L'AVATAR (Comme sur ton image) */}
          <View style={styles.avatarCircleBorder}>
            <View style={styles.avatarPlaceholder}>
              {/* Plus tard, ici on intégrera le composant d'avatar 3D */}
              <MaterialCommunityIcons name="robot-outline" size={60} color={COLORS.border} />
              <Text style={styles.placeholderText}>Zone Avatar 3D</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>You</Text>
          <Text style={styles.userTag}>@lifter</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Level {currentLevelId} • Strong</Text>
          </View>
        </View>

        {/* SECTION 2 : CARTES DE STATS */}
        <View style={styles.statsContainer}>
          {STATS.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </View>

        {/* SECTION 3 : ÉVOLUTION DE L'AVATAR */}
        <View style={styles.evolutionCard}>
          <Text style={styles.sectionTitle}>Avatar Evolution</Text>
          
          {/* LIGNE DE PROGRESSION (Les cercles) */}
          <View style={styles.stepsRow}>
            {LEVELS.map((lvl) => (
              <EvolutionStep 
                key={lvl.id} 
                {...lvl} 
                active={lvl.id === currentLevelId} 
                completed={lvl.id < currentLevelId} 
              />
            ))}
          </View>
          
          {/* BARRE DE PROGRESSION (Le fond vert) */}
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(currentLevelId / LEVELS.length) * 100}%` }]} />
          </View>
          
          <Text style={styles.evolutionCallToAction}>Hit bigger PRs to evolve your avatar!</Text>
        </View>

        {/* SECTION 4 : MEILLEURS PRs */}
        <View style={styles.bestPrsSection}>
          <View style={styles.sectionHeaderTitle}>
            <Text style={styles.sectionTitle}>Best PRs</Text>
            <TouchableOpacity>
                <Feather name="chevron-right" size={20} color={COLORS.lime} />
            </TouchableOpacity>
          </View>
          
          {BEST_PRS.map(pr => (
            <BestPRCard key={pr.id} {...pr} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- LES STYLES ---

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 100 }, // Espace pour la TabBar flottante

  // Avatar Zone
  avatarZoneContainer: { alignItems: 'center', marginTop: 30, marginBottom: 25 },
  avatarCircleBorder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 125,
    height: 125,
    borderRadius: 62.5,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  placeholderText: { color: COLORS.border, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  userName: { color: COLORS.textMain, fontSize: 28, fontWeight: '900' },
  userTag: { color: COLORS.textSec, fontSize: 14, marginTop: 2, marginBottom: 10 },
  levelBadge: { backgroundColor: 'rgba(163, 253, 62, 0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  levelText: { color: COLORS.lime, fontWeight: '700', fontSize: 13 },

  // Stats Container
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  statCard: { backgroundColor: COLORS.card, width: '31%', borderRadius: 16, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statHeader: { marginBottom: 10 },
  statValue: { color: COLORS.textMain, fontSize: 30, fontWeight: '900' },
  statLabel: { color: COLORS.textSec, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginTop: 4 },

  // Evolution Card
  evolutionCard: { backgroundColor: COLORS.card, borderRadius: 20, padding: 20, marginBottom: 25, borderWidth: 1, borderColor: COLORS.border },
  sectionTitle: { color: COLORS.textMain, fontSize: 18, fontWeight: '800', marginBottom: 20 },
  
  // Steps Row
  stepsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  stepContainer: { alignItems: 'center', gap: 6 },
  stepCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#242831', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.border },
  activeStepCircle: { borderColor: COLORS.lime, backgroundColor: 'rgba(163, 253, 62, 0.1)' },
  completedStepCircle: { backgroundColor: COLORS.lime, borderColor: COLORS.lime },
  stepNumber: { color: COLORS.textSec, fontWeight: '800', fontSize: 14 },
  activeStepNumber: { color: COLORS.lime },
  completedStepNumber: { color: '#000' },
  stepName: { color: COLORS.textSec, fontSize: 10, fontWeight: '600' },
  activeStepName: { color: COLORS.textMain, fontWeight: '800' },

  // ProgressBar
  progressBarBg: { width: '100%', height: 6, backgroundColor: '#242831', borderRadius: 3, overflow: 'hidden', marginBottom: 15 },
  progressBarFill: { height: '100%', backgroundColor: COLORS.lime },
  evolutionCallToAction: { color: COLORS.textSec, textAlign: 'center', fontSize: 13, fontWeight: '600' },

  // Best PRs Section
  bestPrsSection: { gap: 10 },
  sectionHeaderTitle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  
  // Best PR Card
  bestPrCard: { 
    backgroundColor: COLORS.card, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16, 
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border 
  },
  bestPrLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(163, 253, 62, 0.05)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prName: { color: COLORS.textMain, fontSize: 17, fontWeight: '700' },
  prBodyPart: { color: COLORS.textSec, fontSize: 13, marginTop: 2 },
  prWeight: { color: COLORS.lime, fontSize: 18, fontWeight: '900' },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 10,
    zIndex: 10,
  },
  settingsButton: {
    width: 45,
    height: 45,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});