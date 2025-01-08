import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
        tabBarActiveTintColor: '#f4a5ae',
        headerStyle:{
            backgroundColor: '#25292e',
        },
        headerShadowVisible: true,
        headerTintColor: '#fff',
        tabBarStyle:{
            backgroundColor: '#25292e',
        }, 
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="star" color={color} />,
        }}
      />
      <Tabs.Screen
        name="plans"
        options={{
          title: 'Training Plans',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="list" color={color} />,
        }}
      />
      <Tabs.Screen
        name="createPlan"
        options={{
          title: 'Create Plan',
          href: null,
        }}
      />
      <Tabs.Screen
        name="planDetails"
        options={{
          title: 'Plan Details',
          href: null,
        }}
      />
      <Tabs.Screen
        name="exerciseDetails"
        options={{
          title: 'Exercise Details',
          href: null,
        }}
      />
      <Tabs.Screen
        name="favoriteExerciseDetails"
        options={{
          title: 'Exercise Details',
          href: null,
        }}
      />
      <Tabs.Screen
        name="planExerciseDetails"
        options={{
          title: 'Exercise Details',
          href: null,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          href: null,
        }}
      />
      <Tabs.Screen
        name="searchExerciseDetails"
        options={{
          title: 'Exercise Details',
          href: null,
        }}
      />
      <Tabs.Screen
        name="planStart"
        options={{
          title: 'Start Plan',
          href: null,
        }}
      />
      <Tabs.Screen
        name="planEdit"
        options={{
          title: 'Edit Plan',
          href: null,
        }}
      />
    </Tabs>
  );
}