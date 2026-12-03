import React, { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

export const NEWS_SOURCE_CHIPS = [
  'All',
  'NASA',
  'ESA',
  'NASASpaceflight',
  'Blue Origin',
  'Arstechnica',
] as const;

interface SearchFilterBarProps {
  searchText: string;
  onChangeSearch: (text: string) => void;
  selectedSource: string;
  onSelectSource: (source: string) => void;
}

export function SearchFilterBar({
  searchText,
  onChangeSearch,
  selectedSource,
  onSelectSource,
}: SearchFilterBarProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.searchBox}>
        <Feather name="search" size={18} color={theme.colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Search space news (e.g. Mars, Artemis)..."
          placeholderTextColor={theme.colors.textMuted}
          value={searchText}
          onChangeText={onChangeSearch}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchText.length > 0 ? (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => onChangeSearch('')}
            accessibilityLabel="Clear search">
            <Feather name="x" size={18} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}>
        {NEWS_SOURCE_CHIPS.map(source => {
          const isActive = selectedSource === source;
          return (
            <TouchableOpacity
              key={source}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => onSelectSource(source)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}>
              <Text
                style={[styles.chipText, isActive && styles.chipTextActive]}>
                {source}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surfaceSecondary,
      borderRadius: theme.borderRadius.md,
      marginHorizontal: theme.spacing.lg,
      paddingHorizontal: theme.spacing.md,
      minHeight: theme.minTouchTarget,
      gap: theme.spacing.sm,
    },
    input: {
      flex: 1,
      ...theme.typography.body,
      color: theme.colors.textPrimary,
      paddingVertical: theme.spacing.sm,
    },
    clearButton: {
      minWidth: theme.minTouchTarget,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: -theme.spacing.sm,
    },
    chipsContainer: {
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.xs,
      gap: theme.spacing.sm,
    },
    chip: {
      minHeight: 44,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surfaceSecondary,
      borderWidth: 1,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chipActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    chipText: {
      ...theme.typography.caption,
      fontWeight: '600',
      color: theme.colors.textSecondary,
    },
    chipTextActive: {
      color: theme.colors.primaryText,
    },
  });
