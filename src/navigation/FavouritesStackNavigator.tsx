import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavouritesStackParamList } from './types';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../features/articles/screens/DetailsScreen';
import { useAppTheme } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStackNavigator() {
  const { theme } = useAppTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="FavouritesList" component={FavouritesScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}
