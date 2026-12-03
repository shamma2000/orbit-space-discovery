import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { MIN_TOUCH_TARGET } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

export function ThemeToggleButton() {
  const { isDark, theme, toggleTheme } = useAppTheme();

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={toggleTheme}
      accessibilityLabel={
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      }>
      <Feather
        name={isDark ? 'sun' : 'moon'}
        size={20}
        color={theme.colors.textPrimary}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
