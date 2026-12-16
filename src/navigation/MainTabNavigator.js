import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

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

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          const [activeIcon, inactiveIcon] = ICONS[route.name];
          return <Ionicons name={focused ? activeIcon : inactiveIcon} size={22} color={color} />;
        },
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: colors.SURFACE,
          borderTopWidth: 1,
          borderTopColor: colors.BORDER,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
        },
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
