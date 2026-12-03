import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavouritesStackParamList } from './types';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../features/articles/screens/DetailsScreen';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import { useAppTheme } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

function renderHeaderRight() {
  return <ThemeToggleButton />;
}

export function FavouritesStackNavigator() {
  const { theme } = useAppTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.textPrimary,
      }}>
      <Stack.Screen
        name="FavouritesList"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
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
