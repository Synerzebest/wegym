import { Feather, Octicons } from '@expo/vector-icons';
import { MaterialTabs } from '../../components/MaterialTabs';

export default function TabLayout() {
  return (
    <MaterialTabs
      tabBarPosition="bottom"
      initialRouteName="feed"
      screenOptions={{
        tabBarActiveTintColor: '#A3FD3E',
        tabBarInactiveTintColor: '#888',
        tabBarShowLabel: true,
        tabBarIndicatorStyle: { height: 0 },
        tabBarStyle: {
          backgroundColor: '#1C1F26',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 85,
          borderTopWidth: 0,
          elevation: 5,
        },
      }}
    >
      <MaterialTabs.Screen
        name="feed"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <Octicons name="home" size={22} color={color} />,
        }}
      />
      <MaterialTabs.Screen
        name="friends"
        options={{
          title: 'Ami(e)s',
          tabBarIcon: ({ color }) => <Feather name="users" size={22} color={color} />,
        }}
      />
      <MaterialTabs.Screen
        name="prs"
        options={{
          title: 'PRs',
          tabBarIcon: ({ color }) => <Octicons name="trophy" size={22} color={color} />,
        }}
      />
      <MaterialTabs.Screen
        name="validate"
        options={{
          title: 'Valider',
          tabBarIcon: ({ color }) => <Feather name="check-circle" size={22} color={color} />,
        }}
      />
      <MaterialTabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Feather name="user" size={22} color={color} />,
        }}
      />
    </MaterialTabs>
  );
}