import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import PetsScreen from '../screens/PetsScreen';
import FeedingScreen from '../screens/FeedingScreen';
import CalendarScreen from '../screens/CalendarScreen';
import HealthScreen from '../screens/HealthScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: ['home', 'home-outline'],
  Pets: ['paw', 'paw-outline'],
  Feeding: ['restaurant', 'restaurant-outline'],
  Calendar: ['calendar', 'calendar-outline'],
  Health: ['heart', 'heart-outline'],
  Profile: ['person', 'person-outline'],
};

export default function AppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          const [activeIcon, inactiveIcon] = ICONS[route.name];
          return <Ionicons name={focused ? activeIcon : inactiveIcon} size={22} color={color} />;
        },
        tabBarActiveTintColor: '#1C1C1E',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: { height: 65, paddingBottom: 8, paddingTop: 6 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Главная' }} />
      <Tab.Screen name="Pets" component={PetsScreen} options={{ title: 'Питомцы' }} />
      <Tab.Screen name="Feeding" component={FeedingScreen} options={{ title: 'Кормление' }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ title: 'Календарь' }} />
      <Tab.Screen name="Health" component={HealthScreen} options={{ title: 'Здоровье' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
    </Tab.Navigator>
  );
}



