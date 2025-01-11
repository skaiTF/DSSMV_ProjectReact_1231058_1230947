import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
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
          title: 'Exercises',
          tabBarIcon: ({ color }) => <FontAwesome6 size={24} name="dumbbell" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => <FontAwesome size={25} name="star" color={color} />,
        }}
      />
      <Tabs.Screen
        name="plans"
        options={{
          title: 'Training Plans',
          tabBarIcon: ({ color }) => <FontAwesome size={25} name="list" color={color} />,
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