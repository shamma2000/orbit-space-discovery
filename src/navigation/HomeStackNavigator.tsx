import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Feather from '@expo/vector-icons/Feather';
import { HomeStackParamList } from './types';
import { HomeScreen } from '../features/articles/screens/HomeScreen';
import { DetailsScreen } from '../features/articles/screens/DetailsScreen';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logoutThunk } from '../features/auth/authSlice';
import { lightTheme } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HeaderLogoutButton() {
  const dispatch = useAppDispatch();
  return (
    <TouchableOpacity
      style={styles.logoutButton}
      onPress={() => dispatch(logoutThunk())}
      accessibilityLabel="Log out">
      <Feather name="log-out" size={20} color={lightTheme.colors.danger} />
    </TouchableOpacity>
  );
}

function renderHeaderRight() {
  return <HeaderLogoutButton />;
}

export function HomeStackNavigator() {
  const user = useAppSelector(state => state.auth.user);
  const greeting = user ? `Hi, ${user.firstName}` : 'Orbit Space News';

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: lightTheme.colors.surface },
        headerTintColor: lightTheme.colors.textPrimary,
      }}>
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{
          title: greeting,
          headerRight: renderHeaderRight,
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article Details' }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  logoutButton: {
    minWidth: lightTheme.minTouchTarget,
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
