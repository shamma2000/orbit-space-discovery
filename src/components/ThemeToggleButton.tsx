import React, { useMemo } from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { AppTheme, MIN_TOUCH_TARGET } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

interface ThemeToggleButtonProps {
  style?: StyleProp<ViewStyle>;
}

export function ThemeToggleButton({ style }: ThemeToggleButtonProps) {
  const { isDark, theme, toggleTheme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      style={({ pressed }) => [styles.touchTarget, pressed && styles.pressed, style]}
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      }>
      <View style={styles.pill}>
        <Feather
          name={isDark ? 'sun' : 'moon'}
          size={17}
          color={isDark ? theme.colors.primary : theme.colors.textPrimary}
        />
      </View>
    </Pressable>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    touchTarget: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'center',
    },
    pill: {
      width: 38,
      height: 38,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    pressed: {
      opacity: 0.72,
      transform: [{ scale: 0.95 }],
    },
  });
