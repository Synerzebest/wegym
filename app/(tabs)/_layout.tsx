import { Feather, Octicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#A3FD3E', // Ton vert fluo
      tabBarInactiveTintColor: '#888',
      tabBarShowLabel: true, // Garde les textes sous les icônes
      tabBarStyle: {
        backgroundColor: '#1C1F26', // Gris bleuté très sombre
        borderTopWidth: 0,
        elevation: 0,
        position: 'absolute', // Indispensable pour décoller la barre
        bottom: 0,           // Distance par rapport au bas de l'écran
        left: 20,             // Marges latérales pour l'effet "flottant"
        right: 20,            
        height: 85,           // On augmente un peu la hauteur
        shadowColor: '#000',  // Petite ombre pour la profondeur
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
    }}>
      <Tabs.Screen
        name="feed"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <Octicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: 'Ami(e)s',
          tabBarIcon: ({ color }) => <Feather name="users" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="prs"
        options={{
          title: 'PRs',
          tabBarIcon: ({ color }) => <Octicons name="trophy" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="validate"
        options={{
          title: 'Valider',
          tabBarIcon: ({ color }) => <Feather name="check-circle" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
        }}
      />
      {/* On cache l'index fantôme si nécessaire */}
      <Tabs.Screen name="index" options={{ href: null }} />
    </Tabs>
  );
}