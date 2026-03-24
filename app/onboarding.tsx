import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/auth';
import { supabase } from '../lib/supabase';

const COLORS = {
  bg: '#0F1115',
  card: '#1C1F26',
  lime: '#A3FD3E',
  border: '#262931',
  textMain: '#FFFFFF',
  textSec: '#94A3B8',
};

export default function Onboarding() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const { session } = useAuth();
  const router = useRouter();

  const saveProfile = async () => {
    if (username.length < 3) return Alert.alert("Trop court !", "Ton pseudo doit faire au moins 3 caractères.");
    
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({ username: username.toLowerCase().trim() })
      .eq('id', session?.user.id);

    if (error) {
      Alert.alert("Oups", "Ce pseudo est déjà utilisé par un autre lifter.");
    } else {
      router.replace('/(tabs)/feed');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.inner}>
        {/* ICON / LOGO PLACEHOLDER */}
        <View style={styles.iconContainer}>
          <Feather name="user-plus" size={40} color={COLORS.lime} />
        </View>

        <Text style={styles.title}>Ton identité sur Wegym</Text>
        <Text style={styles.subtitle}>
          C'est ainsi que tes amis te trouveront pour valider tes PRs.
        </Text>

        <View style={styles.inputWrapper}>
          <Text style={styles.atSymbol}>@</Text>
          <TextInput 
            style={styles.input} 
            placeholder="username" 
            placeholderTextColor={COLORS.textSec}
            onChangeText={(text) => setUsername(text.replace(/\s/g, ''))} // Pas d'espaces
            value={username}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity 
          style={[styles.button, !username && styles.buttonDisabled]} 
          onPress={saveProfile}
          disabled={loading || !username}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.bg} />
          ) : (
            <Text style={styles.buttonText}>Commencer l'entraînement</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          Tu pourras le modifier plus tard dans tes réglages.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(163, 253, 62, 0.1)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    alignSelf: 'center',
  },

  title: { 
    color: COLORS.textMain, 
    fontSize: 28, 
    fontWeight: '900', 
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: { 
    color: COLORS.textSec, 
    fontSize: 15, 
    textAlign: 'center', 
    marginTop: 10,
    marginBottom: 40,
    lineHeight: 22,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 20,
    height: 65,
    marginBottom: 25,
  },
  atSymbol: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.lime,
    marginRight: 5,
  },
  input: {
    flex: 1,
    color: COLORS.textMain,
    fontSize: 18,
    fontWeight: '600',
  },

  button: { 
    backgroundColor: COLORS.lime, 
    height: 60, 
    borderRadius: 20, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: COLORS.lime,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.5,
    backgroundColor: COLORS.textSec,
  },
  buttonText: { 
    color: COLORS.bg,
    fontWeight: '800', 
    fontSize: 16,
    textTransform: 'uppercase',
  },

  footerNote: {
    color: COLORS.textSec,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.6,
  }
});