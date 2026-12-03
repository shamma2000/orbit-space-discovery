import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { lightTheme } from '../../../theme';

export function FavouritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourites</Text>
      <Text style={styles.subtitle}>Saved space articles will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.background,
    padding: lightTheme.spacing.xl,
  },
  title: {
    ...lightTheme.typography.h2,
    color: lightTheme.colors.textPrimary,
    marginBottom: lightTheme.spacing.sm,
  },
  subtitle: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
  },
});
