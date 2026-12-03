import React, { useEffect } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store/hooks';
import { restoreSessionThunk } from './src/features/auth/authSlice';
import { loadFavouritesThunk } from './src/features/favourites/favouritesSlice';
import { ThemeProvider, useAppTheme } from './src/theme/ThemeContext';

function AppShell() {
  const dispatch = useAppDispatch();
  const { theme, isDark } = useAppTheme();
  const { token, isRestoring } = useAppSelector(state => state.auth);

  useEffect(() => {
    dispatch(restoreSessionThunk());
    dispatch(loadFavouritesThunk());
  }, [dispatch]);

  if (isRestoring) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme.colors.background },
        ]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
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
