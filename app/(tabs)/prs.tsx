import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Données basées sur ton screenshot
const MY_PRS = [
  { id: '1', name: 'Bench Press', weight: 100, date: '2026-03-20', status: 'Valid', icon: 'weight-lifter' },
  { id: '2', name: 'Back Squat', weight: 140, date: '2026-03-18', status: 'Valid', icon: 'arm-flex' },
  { id: '3', name: 'Deadlift', weight: 180, date: '2026-03-15', status: 'Valid', icon: 'flash' },
  { id: '4', name: 'Overhead Press', weight: 65, date: '2026-03-10', status: 'Pending', icon: 'hand-back-left' },
];

export default function PRsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* HEADER + SEARCH BAR */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mes PRs</Text>
            <TouchableOpacity style={styles.logButton}>
                <Feather name="plus" size={20} color="#000" />
                <Text style={styles.logButtonText}>Log PR</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {MY_PRS.map((pr) => (
            <View key={pr.id} style={styles.prCard}>
              <View style={styles.prLeft}>
                <View style={styles.iconContainer}>
                   <MaterialCommunityIcons name={pr.icon as any} size={24} color="#FFD700" />
                </View>
                <View>
                  <Text style={styles.prName}>{pr.name}</Text>
                  <Text style={styles.prDate}>{pr.date}</Text>
                </View>
              </View>

              <View style={styles.prRight}>
                <Text style={styles.prWeight}>{pr.weight} kg</Text>
                <View style={styles.statusRow}>
                  {pr.status === 'Valid' ? (
                    <>
                      <Feather name="check" size={14} color="#A3FD3E" />
                      <Text style={[styles.statusText, { color: '#A3FD3E' }]}>Valid</Text>
                    </>
                  ) : (
                    <>
                      <MaterialCommunityIcons name="timer-sand" size={14} color="#FFA500" />
                      <Text style={[styles.statusText, { color: '#FFA500' }]}>Pending</Text>
                    </>
                  )}
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F1115', // Fond ultra sombre
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 60,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#FFF', marginBottom: 15 },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#A3FD3E',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A3FD3E',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 4,
  },
  logButtonText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
  scrollContent: {
    gap: 12,
    paddingBottom: 40,
  },
  prCard: {
    backgroundColor: '#1C1F26', // Gris bleuté sombre
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2D323C',
  },
  prLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#2D323C',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prName: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '700',
  },
  prDate: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 2,
  },
  prRight: {
    alignItems: 'flex-end',
  },
  prWeight: {
    color: '#A3FD3E',
    fontSize: 20,
    fontWeight: '800',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});