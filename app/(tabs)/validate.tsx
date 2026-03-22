import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const PENDING_VALIDATIONS = [
  {
    id: '1',
    user: 'Marc Muscu',
    exercise: 'Back Squat',
    weight: '160 kg',
    videoPlaceholder: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000', // Image simulant une vidéo
    time: 'Il y a 5m',
  },
  {
    id: '2',
    user: 'Léa Lift',
    exercise: 'Deadlift',
    weight: '140 kg',
    videoPlaceholder: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000',
    time: 'Il y a 15m',
  },
];

export default function ValidateScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Validation</Text>
          <View style={styles.badgeCount}>
            <Text style={styles.badgeText}>{PENDING_VALIDATIONS.length} en attente</Text>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {PENDING_VALIDATIONS.map((item) => (
            <View key={item.id} style={styles.validationCard}>
              
              {/* INFOS UTILISATEUR */}
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.user} <Text style={styles.actionText}>demande une validation</Text></Text>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>

              {/* ZONE VIDÉO (Placeholder) */}
              <View style={styles.videoContainer}>
                <Image source={{ uri: item.videoPlaceholder }} style={styles.videoPreview} />
                <View style={styles.playOverlay}>
                  <Feather name="play" size={40} color="#FFF" />
                </View>
                <View style={styles.weightTag}>
                  <Text style={styles.weightTagText}>{item.exercise} • {item.weight}</Text>
                </View>
              </View>

              {/* BOUTONS DE DÉCISION */}
              <View style={styles.decisionRow}>
                <TouchableOpacity style={[styles.decisionButton, styles.rejectButton]}>
                  <Feather name="x" size={24} color="#FF4444" />
                  <Text style={styles.rejectText}>No Rep</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.decisionButton, styles.validateButton]}>
                  <Feather name="check" size={24} color="#000" />
                  <Text style={styles.validateButtonText}>Validé</Text>
                </TouchableOpacity>
              </View>

            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F1115' },
  container: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', height: 60, gap: 12 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#FFF' },
  badgeCount: { backgroundColor: '#2D323C', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: '#A3FD3E', fontSize: 12, fontWeight: '700' },
  
  scrollContent: { paddingBottom: 40, gap: 20 },
  
  validationCard: { backgroundColor: '#1C1F26', borderRadius: 24, padding: 16, borderWidth: 1, borderColor: '#2D323C' },
  userInfo: { marginBottom: 12 },
  userName: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  actionText: { color: '#6B7280', fontWeight: '400' },
  timeText: { color: '#6B7280', fontSize: 12, marginTop: 2 },

  videoContainer: { width: '100%', height: 220, borderRadius: 16, overflow: 'hidden', backgroundColor: '#000', position: 'relative' },
  videoPreview: { width: '100%', height: '100%', opacity: 0.7 },
  playOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  weightTag: { position: 'absolute', bottom: 12, left: 12, backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  weightTagText: { color: '#A3FD3E', fontWeight: '800', fontSize: 14 },

  decisionRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  decisionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, gap: 8 },
  rejectButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#FF4444' },
  validateButton: { backgroundColor: '#A3FD3E' },
  rejectText: { color: '#FF4444', fontWeight: '700', fontSize: 16 },
  validateButtonText: { color: '#000', fontWeight: '700', fontSize: 16 },
});