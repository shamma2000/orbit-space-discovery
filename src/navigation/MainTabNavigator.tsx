import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from '@expo/vector-icons/Feather';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { FavouritesStackNavigator } from './FavouritesStackNavigator';
import { useAppTheme } from '../theme/ThemeContext';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderHomeIcon({ color, size }: { color: string; size: number }) {
  return <Feather name="home" size={size} color={color} />;
}

function renderFavouritesIcon({ color, size }: { color: string; size: number }) {
  return <Feather name="heart" size={size} color={color} />;
}

export function MainTabNavigator() {
  const { theme } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          minHeight: 60,
          paddingBottom: 6,
        },
        headerShown: false,
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{
          title: 'Favourites',
          tabBarIcon: renderFavouritesIcon,
        }}
      />
    </Tab.Navigator>
  );
}
