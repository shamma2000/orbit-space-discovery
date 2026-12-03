import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Feather from '@expo/vector-icons/Feather';
import { HomeStackParamList } from './types';
import { HomeScreen } from '../features/articles/screens/HomeScreen';
import { DetailsScreen } from '../features/articles/screens/DetailsScreen';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logoutThunk } from '../features/auth/authSlice';
import { MIN_TOUCH_TARGET } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HeaderActions() {
  const dispatch = useAppDispatch();
  const { theme } = useAppTheme();

  return (
    <View style={styles.actionsRow}>
      <ThemeToggleButton />
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => dispatch(logoutThunk())}
        accessibilityLabel="Log out">
        <Feather name="log-out" size={20} color={theme.colors.danger} />
      </TouchableOpacity>
    </View>
  );
}

function renderHeaderRight() {
  return <HeaderActions />;
}

export function HomeStackNavigator() {
  const { theme } = useAppTheme();
  const user = useAppSelector(state => state.auth.user);
  const greeting = user ? `Hi, ${user.firstName}` : 'Orbit Space News';

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.textPrimary,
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
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButton: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
