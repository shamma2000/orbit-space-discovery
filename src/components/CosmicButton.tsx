import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { AppTheme } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'favourite';

interface CosmicButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function CosmicButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
  accessibilityLabel,
}: CosmicButtonProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const isDisabled = disabled || loading;

  const spinnerColor =
    variant === 'primary'
      ? theme.colors.primaryText
      : variant === 'favourite'
        ? theme.colors.favourite
        : theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <>
          {icon && iconPosition === 'left' ? icon : null}
          <Text style={[styles.textBase, styles[`${variant}Text`]]} numberOfLines={1}>
            {label}
          </Text>
          {icon && iconPosition === 'right' ? icon : null}
        </>
      )}
    </Pressable>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    base: {
      minHeight: theme.minTouchTarget,
      paddingHorizontal: theme.spacing.xl,
      borderRadius: theme.borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
    },
    primary: {
      backgroundColor: theme.colors.primary,
    },
    secondary: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    ghost: {
      backgroundColor: 'transparent',
      paddingHorizontal: theme.spacing.md,
    },
    favourite: {
      backgroundColor: theme.colors.favouriteLight,
      borderWidth: 1,
      borderColor: theme.colors.favourite,
    },
    pressed: {
      opacity: 0.84,
      transform: [{ scale: 0.99 }],
    },
    disabled: {
      opacity: 0.55,
    },
    textBase: {
      ...theme.typography.bodyBold,
    },
    primaryText: {
      color: theme.colors.primaryText,
    },
    secondaryText: {
      color: theme.colors.textPrimary,
    },
    ghostText: {
      ...theme.typography.label,
      color: theme.colors.primary,
    },
    favouriteText: {
      color: theme.colors.favourite,
    },
  });
