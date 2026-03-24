import { Feather, Octicons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = {
  bg: '#0F1115',
  card: '#1C1F26',
  lime: '#A3FD3E',
  border: '#262931',
  textMain: '#FFFFFF',
  textSec: '#94A3B8',
};

const FRIEND_FEED = [
  {
    id: '1',
    user: 'Alex Strong',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    exercise: 'Deadlift',
    value: '220 kg',
    message: 'Nouveau record perso ! La séance était intense. 🔥',
    time: '12m',
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    user: 'Sarah Fit',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    exercise: 'Back Squat',
    value: '125 kg',
    message: 'Leg day terminé. Les 125 sont passés crème !',
    time: '1h',
    likes: 18,
    comments: 2,
  },
  {
    id: '3',
    user: 'Sarah Fit',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    exercise: 'Back Squat',
    value: '125 kg',
    message: 'Leg day terminé. Les 125 sont passés crème !',
    time: '1h',
    likes: 18,
    comments: 2,
  },
  {
    id: '4',
    user: 'je suis homo',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    exercise: 'Back Squat',
    value: '125 kg',
    message: 'Leg day terminé. Les 125 sont passés crème !',
    time: '1h',
    likes: 18,
    comments: 2,
  },
];

export default function FeedScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feed</Text>
        <TouchableOpacity style={styles.searchCircle}>
          <Feather name="search" size={20} color={COLORS.lime} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {FRIEND_FEED.map((post) => (
          <View key={post.id} style={styles.postContainer}>
            
            {/* HEADER DU POST */}
            <View style={styles.postHeader}>
              <Image source={{ uri: post.avatar }} style={styles.avatar} />
              <View style={styles.headerText}>
                <Text style={styles.userName}>{post.user}</Text>
                <Text style={styles.postTime}>{post.time}</Text>
              </View>
              <TouchableOpacity>
                <Feather name="more-horizontal" size={20} color={COLORS.textSec} />
              </TouchableOpacity>
            </View>

            {/* MESSAGE */}
            <Text style={styles.postMessage}>{post.message}</Text>

            {/* PERFORMANCE BOX (Ton identité visuelle forte) */}
            <View style={styles.perfBox}>
              <View style={styles.perfInfo}>
                <Text style={styles.exerciseLabel}>{post.exercise}</Text>
                <Text style={styles.exerciseValue}>{post.value}</Text>
              </View>
              <View style={styles.trophyCircle}>
                <Octicons name="trophy" size={20} color={COLORS.bg} />
              </View>
            </View>

            {/* ACTIONS ÉPURÉES */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.actionItem}>
                <Feather name="heart" size={20} color={COLORS.textMain} />
                <Text style={styles.actionNumber}>{post.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionItem}>
                <Feather name="message-circle" size={20} color={COLORS.textMain} />
                <Text style={styles.actionNumber}>{post.comments}</Text>
              </TouchableOpacity>

              <View style={{ flex: 1 }} />

              <TouchableOpacity>
                <Feather name="share-2" size={20} color={COLORS.textSec} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { paddingBottom: 20 },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 70,
  },
  headerTitle: { fontSize: 32, fontWeight: '900', color: COLORS.textMain, letterSpacing: -1 },
  searchCircle: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.card,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  postContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.card },
  headerText: { flex: 1, marginLeft: 12 },
  userName: { color: COLORS.textMain, fontSize: 16, fontWeight: '700' },
  postTime: { color: COLORS.textSec, fontSize: 12, marginTop: 2 },

  postMessage: {
    color: COLORS.textMain,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    opacity: 0.9,
  },

  perfBox: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  exerciseLabel: { color: COLORS.textSec, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  exerciseValue: { color: COLORS.lime, fontSize: 24, fontWeight: '900', marginTop: 2 },
  trophyCircle: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.lime,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.lime,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionNumber: { color: COLORS.textMain, fontSize: 14, fontWeight: '600' },
});