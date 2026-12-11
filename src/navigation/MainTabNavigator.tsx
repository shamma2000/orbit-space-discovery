import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { FavouritesStackNavigator } from './FavouritesStackNavigator';
import { useAppSelector } from '../store/hooks';
import { useAppTheme } from '../theme/ThemeContext';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabIconWrap({
  focused,
  children,
}: {
  focused: boolean;
  children: React.ReactNode;
}) {
  const { theme } = useAppTheme();
  return (
    <View
      style={[
        styles.iconPill,
        focused && { backgroundColor: theme.colors.primaryLight },
      ]}>
      {children}
    </View>
  );
}

function HomeTabIcon({ color, focused }: { color: string; focused: boolean }) {
  return (
    <TabIconWrap focused={focused}>
      <Feather name="compass" size={20} color={color} />
    </TabIconWrap>
  );
}

function FavouritesTabIcon({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) {
  const { theme } = useAppTheme();
  const favouriteCount = useAppSelector(state => state.favourites.items.length);

  return (
    <TabIconWrap focused={focused}>
      <View style={styles.heartWrap}>
        <Feather name="heart" size={20} color={color} />
        {favouriteCount > 0 ? (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: theme.colors.teal,
                borderColor: theme.colors.surface,
              },
            ]}>
            <Text
              style={[
                styles.badgeText,
                { color: theme.colors.primaryText },
              ]}>
              {favouriteCount > 99 ? '99' : favouriteCount}
            </Text>
          </View>
        ) : null}
      </View>
    </TabIconWrap>
  );
}

export function MainTabNavigator() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  const bottomPadding =
    Platform.OS === 'ios'
      ? Math.max(insets.bottom, 12)
      : Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarLabelStyle: {
          ...theme.typography.tabLabel,
          marginTop: 2,
        },
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 58 + bottomPadding,
          paddingTop: 8,
          paddingBottom: bottomPadding,
          elevation: 0,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: HomeTabIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{
          title: 'Favourites',
          tabBarIcon: FavouritesTabIcon,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconPill: {
    width: 48,
    height: 30,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartWrap: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -12,
    minWidth: 16,
    height: 16,
    borderRadius: 9999,
    borderWidth: 1.5,
    paddingHorizontal: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    lineHeight: 11,
  },
});
