import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Données fictives des amis
const FRIEND_FEED = [
  {
    id: '1',
    user: 'Alex Strong',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    exercise: 'Deadlift',
    value: '220 kg',
    message: 'Nouveau record perso ! La séance était intense. 🔥',
    time: 'Il y a 12m',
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
    time: 'Il y a 1h',
    likes: 18,
    comments: 2,
  },
  {
    id: '3',
    user: 'Jordan Lift',
    avatar: 'https://i.pravatar.cc/150?u=jordan',
    exercise: 'Bench Press',
    value: '140 kg',
    message: 'Road to 150kg. Merci pour les conseils @Alex.',
    time: 'Il y a 3h',
    likes: 42,
    comments: 12,
  },
];

export default function FeedScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Feed</Text>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="search" size={22} color="#FFF" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {FRIEND_FEED.map((post) => (
            <View key={post.id} style={styles.postCard}>
              
              {/* TOP : USER INFO */}
              <View style={styles.userInfo}>
                <Image source={{ uri: post.avatar }} style={styles.avatar} />
                <View style={styles.userTextContainer}>
                  <Text style={styles.userName}>{post.user}</Text>
                  <Text style={styles.postTime}>{post.time}</Text>
                </View>
                <TouchableOpacity>
                  <Feather name="more-horizontal" size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {/* CENTER : ACHIEVEMENT BOX */}
              <View style={styles.achievementBox}>
                <View>
                  <Text style={styles.exerciseLabel}>{post.exercise}</Text>
                  <Text style={styles.exerciseValue}>{post.value}</Text>
                </View>
                <View style={styles.badge}>
                  <MaterialCommunityIcons name="trophy-outline" size={24} color="#A3FD3E" />
                </View>
              </View>

              {/* MESSAGE */}
              <Text style={styles.postMessage}>{post.message}</Text>

              {/* BOTTOM : ACTIONS */}
              <View style={styles.actionRow}>
                <View style={styles.leftActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Feather name="heart" size={20} color="#FFF" />
                    <Text style={styles.actionText}>{post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Feather name="message-circle" size={20} color="#FFF" />
                    <Text style={styles.actionText}>{post.comments}</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity>
                  <Feather name="share-2" size={20} color="#6B7280" />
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
  safeArea: {
    flex: 1,
    backgroundColor: '#0F1115',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 60,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  iconButton: {
    backgroundColor: '#1C1F26',
    padding: 10,
    borderRadius: 12,
  },
  scrollContent: {
    paddingBottom: 40,
    gap: 16,
  },
  postCard: {
    backgroundColor: '#1C1F26',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2D323C',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2D323C',
  },
  userTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  postTime: {
    color: '#6B7280',
    fontSize: 12,
  },
  achievementBox: {
    backgroundColor: '#0F1115',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#A3FD3E',
    marginBottom: 12,
  },
  exerciseLabel: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  exerciseValue: {
    color: '#A3FD3E',
    fontSize: 24,
    fontWeight: '900',
  },
  badge: {
    backgroundColor: 'rgba(163, 253, 62, 0.1)',
    padding: 10,
    borderRadius: 50,
  },
  postMessage: {
    color: '#E5E7EB',
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 16,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#2D323C',
  },
  leftActions: {
    flexDirection: 'row',
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
});