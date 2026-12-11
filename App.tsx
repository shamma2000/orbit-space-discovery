import React, { useEffect, useMemo } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { useFonts } from 'expo-font';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store/hooks';
import { restoreSessionThunk } from './src/features/auth/authSlice';
import { loadFavouritesThunk } from './src/features/favourites/favouritesSlice';
import { createNavigationTheme } from './src/theme';
import { ThemeProvider, useAppTheme } from './src/theme/ThemeContext';
import { ObservatorySpinner } from './src/components/CosmicGraphics';

function AppShell() {
  const dispatch = useAppDispatch();
  const { theme, isDark, isThemeLoaded } = useAppTheme();
  const { token, isRestoring } = useAppSelector(state => state.auth);

  const [fontsLoaded, fontError] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  useEffect(() => {
    dispatch(restoreSessionThunk());
    dispatch(loadFavouritesThunk());
  }, [dispatch]);

  const navigationTheme = useMemo(() => createNavigationTheme(theme), [theme]);

  const isBooting =
    isRestoring || !isThemeLoaded || (!fontsLoaded && !fontError);

  if (isBooting) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme.colors.background },
        ]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <ObservatorySpinner size={52} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <RootNavigator isAuthenticated={Boolean(token)} />
    </NavigationContainer>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <AppShell />
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
