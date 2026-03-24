import { Redirect } from 'expo-router';

export default function Index() {
  // Ce fichier ne sera "vu" que si le Stack ne redirige pas déjà
  // Il sert de sécurité physique pour Expo Router
  return <Redirect href="/(tabs)/feed" />;
}