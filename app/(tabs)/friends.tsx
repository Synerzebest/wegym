import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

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
  
  // Logique de filtrage : on filtre la liste en fonction de ce qu'on tape
  const filteredFriends = INITIAL_FRIENDS.filter(friend => 
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* HEADER + SEARCH BAR */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Friends</Text>
          <View style={styles.searchContainer}>
            <Feather name="search" size={18} color="#6B7280" />
            <TextInput 
              placeholder="Search a lifter..." 
              placeholderTextColor="#6B7280"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery} // Met à jour la recherche
            />
          </View>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContent}
        >
          
          {/* SECTION : PENDING REQUESTS */}
          {REQUESTS.length > 0 && searchQuery === '' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Requests</Text>
              {REQUESTS.map(req => (
                <View key={req.id} style={styles.requestCard}>
                  <View style={styles.userInfo}>
                    <Image source={{ uri: req.avatar }} style={styles.avatar} />
                    <Text style={styles.userName}>{req.name}</Text>
                  </View>
                  <View style={styles.requestActions}>
                    <TouchableOpacity style={styles.acceptBtn}>
                       <Feather name="check" size={18} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.declineBtn}>
                       <Feather name="x" size={18} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* SECTION : MY FRIENDS */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  {searchQuery ? 'Results' : 'All Friends'}
                </Text>
                <Text style={styles.countText}>{filteredFriends.length}</Text>
            </View>
            
            {filteredFriends.length > 0 ? (
              filteredFriends.map(friend => (
                <TouchableOpacity key={friend.id} style={styles.friendCard}>
                  <View style={styles.userInfo}>
                    <Image source={{ uri: friend.avatar }} style={styles.avatar} />
                    <View>
                      <Text style={styles.userName}>{friend.name}</Text>
                      <View style={styles.prBadge}>
                          <MaterialCommunityIcons name="trophy-variant" size={12} color="#A3FD3E" />
                          <Text style={styles.prText}>{friend.lastPR}</Text>
                      </View>
                    </View>
                  </View>
                  <Feather name="chevron-right" size={20} color="#2D323C" />
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noResultText}>No lifter found with this name.</Text>
            )}
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F1115' },
  container: { flex: 1, paddingHorizontal: 16 },
  header: { marginTop: 10, marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#FFF', marginBottom: 15 },
  
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#1C1F26', 
    paddingHorizontal: 15, 
    height: 48, 
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2D323C'
  },
  searchInput: { flex: 1, color: '#FFF', marginLeft: 10, fontSize: 16 },
  
  scrollContent: { paddingBottom: 120 }, // On laisse de la place pour la TabBar flottante
  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 15 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1 },
  countText: { backgroundColor: '#2D323C', color: '#A3FD3E', fontSize: 12, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, fontWeight: '700' },
  noResultText: { color: '#6B7280', textAlign: 'center', marginTop: 20, fontSize: 15 },

  requestCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    backgroundColor: '#1C1F26', 
    padding: 12, 
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#A3FD3E' 
  },
  requestActions: { flexDirection: 'row', gap: 10 },
  acceptBtn: { backgroundColor: '#A3FD3E', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  declineBtn: { backgroundColor: '#2D323C', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },

  friendCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    backgroundColor: '#1C1F26', 
    padding: 14, 
    borderRadius: 16, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2D323C'
  },
  userInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2D323C' },
  userName: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  prBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  prText: { color: '#6B7280', fontSize: 13 },
});