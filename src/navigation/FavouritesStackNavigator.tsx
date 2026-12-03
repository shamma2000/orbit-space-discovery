import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavouritesStackParamList } from './types';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../features/articles/screens/DetailsScreen';
import { lightTheme } from '../theme';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: lightTheme.colors.surface },
        headerTintColor: lightTheme.colors.textPrimary,
      }}>
      <Stack.Screen
        name="FavouritesList"
        component={FavouritesScreen}
        options={{ title: 'Favourites' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article Details' }}
      />
    </Stack.Navigator>
  );
}
