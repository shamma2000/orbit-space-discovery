import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigation/types';
import { lightTheme } from '../../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeList'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Space News</Text>
      <Text style={styles.subtitle}>Articles will appear here in Step 4</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Details', { itemId: 1 })}>
        <Text style={styles.buttonText}>Test Details Navigation</Text>
      </TouchableOpacity>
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
    marginBottom: lightTheme.spacing.xl,
  },
  button: {
    minHeight: lightTheme.minTouchTarget,
    backgroundColor: lightTheme.colors.primary,
    paddingHorizontal: lightTheme.spacing.lg,
    borderRadius: lightTheme.borderRadius.md,
    justifyContent: 'center',
  },
  buttonText: {
    ...lightTheme.typography.label,
    color: lightTheme.colors.primaryText,
  },
});
