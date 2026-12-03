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
import { lightTheme } from './src/theme';

function AppShell() {
  const dispatch = useAppDispatch();
  const { token, isRestoring } = useAppSelector(state => state.auth);

  useEffect(() => {
    dispatch(restoreSessionThunk());
    dispatch(loadFavouritesThunk());
  }, [dispatch]);

  if (isRestoring) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={lightTheme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <RootNavigator isAuthenticated={Boolean(token)} />
    </NavigationContainer>
  );
}

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppShell />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.background,
  },
});

export default App;
