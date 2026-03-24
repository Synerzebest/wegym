import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from "../context/auth";
import { supabase } from "../lib/supabase";

function RootLayoutNav() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [hasUsername, setHasUsername] = useState<boolean | null>(null);

  // 1. Vérifier si l'utilisateur a un pseudo dans la table 'profiles'
  useEffect(() => {
    async function checkUsername() {
      if (!session?.user) {
        setHasUsername(null);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', session.user.id)
        .single();

      if (data?.username) {
        setHasUsername(true);
      } else {
        setHasUsername(false);
      }
    }

    checkUsername();
  }, [session]);

  // 2. Logique de redirection (Le Gardien)
  useEffect(() => {
    if (loading || hasUsername === null) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inOnboarding = segments[0] === "onboarding";

    if (!session && !inAuthGroup) {
      // Pas connecté -> Login
      router.replace("/(auth)/login");
    } else if (session && hasUsername === false && !inOnboarding) {
      // Connecté mais pas de pseudo -> Onboarding forcé
      router.replace("/onboarding");
    } else if (session && hasUsername === true && (inAuthGroup || inOnboarding)) {
      // Connecté + pseudo -> Go Feed
      router.replace("/(tabs)/feed");
    }
  }, [session, hasUsername, segments, loading]);

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="index" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}