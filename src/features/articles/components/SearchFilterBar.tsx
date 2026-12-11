import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
  resultCount?: number;
  isUpdating?: boolean;
}

export function SearchFilterBar({
  searchText,
  onChangeSearch,
  selectedSource,
  onSelectSource,
  resultCount,
  isUpdating = false,
}: SearchFilterBarProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [isFocused, setIsFocused] = useState(false);

  const countLabel = useMemo(() => {
    if (resultCount === undefined) {
      return null;
    }
    const noun = resultCount === 1 ? 'dispatch' : 'dispatches';
    if (selectedSource !== 'All') {
      return `${selectedSource} · ${resultCount} ${noun}`;
    }
    return `${resultCount} ${noun}`;
  }, [resultCount, selectedSource]);

  return (
    <View style={styles.wrapper}>
      <View style={[styles.searchBox, isFocused && styles.searchBoxFocused]}>
        <Feather
          name="search"
          size={17}
          color={isFocused ? theme.colors.primary : theme.colors.textMuted}
        />
        <TextInput
          style={styles.input}
          placeholder="Search missions, telescopes, orbits..."
          placeholderTextColor={theme.colors.textMuted}
          selectionColor={theme.colors.primary}
          value={searchText}
          onChangeText={onChangeSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchText.length > 0 ? (
          <Pressable
            style={({ pressed }) => [
              styles.clearButton,
              pressed && styles.pressed,
            ]}
            onPress={() => onChangeSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Clear search">
            <View style={styles.clearPill}>
              <Feather
                name="x"
                size={14}
                color={theme.colors.textSecondary}
              />
            </View>
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}>
        {NEWS_SOURCE_CHIPS.map(source => {
          const isActive = selectedSource === source;
          return (
            <Pressable
              key={source}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.pressed,
              ]}
              onPress={() => onSelectSource(source)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}>
              <Text
                style={[styles.chipText, isActive && styles.chipTextActive]}>
                {source}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {countLabel || isUpdating ? (
        <View style={styles.telemetryRow}>
          <Text style={styles.telemetryCount}>
            {countLabel ?? 'Observatory feed'}
          </Text>
          {isUpdating ? (
            <View style={styles.syncPill}>
              <ActivityIndicator size="small" color={theme.colors.teal} />
              <Text style={styles.syncText}>Updating</Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    wrapper: {
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xs,
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.backgroundSecondary,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      marginHorizontal: theme.spacing.xl,
      paddingHorizontal: theme.spacing.md,
      minHeight: theme.minTouchTarget,
      gap: theme.spacing.sm,
    },
    searchBoxFocused: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.primary,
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
      marginRight: -theme.spacing.md,
    },
    clearPill: {
      width: 24,
      height: 24,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chipsContainer: {
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
      gap: theme.spacing.sm,
    },
    chip: {
      minHeight: 44,
      paddingHorizontal: 14,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surface,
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
      ...theme.typography.label,
      color: theme.colors.textSecondary,
    },
    chipTextActive: {
      color: theme.colors.primaryText,
    },
    pressed: {
      opacity: 0.78,
    },
    telemetryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.xs,
      paddingBottom: theme.spacing.xs,
    },
    telemetryCount: {
      ...theme.typography.metric,
      color: theme.colors.textMuted,
    },
    syncPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    syncText: {
      ...theme.typography.micro,
      color: theme.colors.teal,
    },
  });
