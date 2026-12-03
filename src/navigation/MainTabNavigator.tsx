import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from '@expo/vector-icons/Feather';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { lightTheme } from '../theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderHomeIcon({ color, size }: { color: string; size: number }) {
  return <Feather name="home" size={size} color={color} />;
}

function renderFavouritesIcon({ color, size }: { color: string; size: number }) {
  return <Feather name="heart" size={size} color={color} />;
}

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: lightTheme.colors.primary,
        tabBarInactiveTintColor: lightTheme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: lightTheme.colors.surface,
          borderTopColor: lightTheme.colors.border,
          minHeight: 60,
          paddingBottom: 6,
        },
        headerStyle: { backgroundColor: lightTheme.colors.surface },
        headerTintColor: lightTheme.colors.textPrimary,
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
          tabBarIcon: renderFavouritesIcon,
        }}
      />
    </Tab.Navigator>
  );
}
