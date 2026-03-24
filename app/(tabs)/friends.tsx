import { Feather, Octicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const COLORS = {
  bg: '#0F1115',
  card: '#1C1F26',
  lime: '#A3FD3E',
  border: '#262931',
  textMain: '#FFFFFF',
  textSec: '#94A3B8',
};

const INITIAL_FRIENDS = [
  { id: '1', name: 'Alex Strong', lastPR: 'Deadlift 220kg', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Sarah Fit', lastPR: 'Squat 125kg', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Jordan Lift', lastPR: 'Bench 140kg', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Mike Heavy', lastPR: 'OHP 90kg', avatar: 'https://i.pravatar.cc/150?u=4' },
];

const REQUESTS = [
  { id: '5', name: 'Lucas Power', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export default function FriendsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredFriends = INITIAL_FRIENDS.filter(friend => 
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Friends</Text>
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color={COLORS.textSec} />
          <TextInput 
            placeholder="Search a lifter..." 
            placeholderTextColor={COLORS.textSec}
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* SECTION : REQUESTS (Design épuré mais prioritaire) */}
        {REQUESTS.length > 0 && searchQuery === '' && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Pending Requests</Text>
            {REQUESTS.map(req => (
              <View key={req.id} style={styles.requestItem}>
                <Image source={{ uri: req.avatar }} style={styles.avatarSmall} />
                <Text style={styles.userName}>{req.name}</Text>
                <View style={styles.requestActions}>
                  <TouchableOpacity style={styles.actionCircleAccept}>
                     <Feather name="check" size={18} color={COLORS.bg} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionCircleDecline}>
                     <Feather name="x" size={18} color={COLORS.textSec} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* SECTION : ALL FRIENDS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>
                {searchQuery ? 'Search Results' : 'My Lifters'}
              </Text>
              <View style={styles.badgeCount}>
                <Text style={styles.countText}>{filteredFriends.length}</Text>
              </View>
          </View>
          
          {filteredFriends.length > 0 ? (
            filteredFriends.map(friend => (
              <TouchableOpacity key={friend.id} style={styles.friendItem}>
                <Image source={{ uri: friend.avatar }} style={styles.avatarLarge} />
                <View style={styles.friendInfo}>
                  <Text style={styles.userName}>{friend.name}</Text>
                  <View style={styles.prRow}>
                    <Octicons name="trophy" size={12} color={COLORS.lime} />
                    <Text style={styles.prText}>{friend.lastPR}</Text>
                  </View>
                </View>
                <Feather name="chevron-right" size={20} color={COLORS.border} />
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noResultText}>No lifter found.</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  headerTitle: { fontSize: 32, fontWeight: '900', color: COLORS.textMain, letterSpacing: -1, marginBottom: 15 },
  
  searchBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.card, 
    paddingHorizontal: 16, 
    height: 52, 
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  searchInput: { flex: 1, color: COLORS.textMain, marginLeft: 12, fontSize: 16, fontWeight: '500' },
  
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  section: { marginBottom: 30 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  sectionLabel: { fontSize: 12, fontWeight: '800', color: COLORS.textSec, textTransform: 'uppercase', letterSpacing: 1.5, paddingBottom: 12 },
  badgeCount: { backgroundColor: COLORS.border, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  countText: { color: COLORS.lime, fontSize: 11, fontWeight: '900' },

  // Design épuré pour les requêtes
  requestItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10,
    backgroundColor: COLORS.card, 
    padding: 12, 
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarSmall: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.border },
  requestActions: { flexDirection: 'row', gap: 8, marginLeft: 'auto' },
  actionCircleAccept: { backgroundColor: COLORS.lime, width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  actionCircleDecline: { backgroundColor: COLORS.bg, width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },

  // Design type "Liste" pour les amis
  friendItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarLarge: { width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.card },
  friendInfo: { flex: 1, marginLeft: 16 },
  userName: { color: COLORS.textMain, fontSize: 17, fontWeight: '700' },
  prRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  prText: { color: COLORS.textSec, fontSize: 13, fontWeight: '500' },
  
  noResultText: { color: COLORS.textSec, textAlign: 'center', marginTop: 40, fontSize: 15 },
});