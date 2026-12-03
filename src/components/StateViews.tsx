import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { AppTheme } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

export function LoadingView({ message = 'Loading...' }: { message?: string }) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

interface ErrorViewProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorView({
  message = 'Something went wrong while loading data.',
  onRetry,
}: ErrorViewProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.center}>
      <View style={styles.iconBadgeError}>
        <Feather name="alert-triangle" size={28} color={theme.colors.danger} />
      </View>
      <Text style={styles.title}>Unable to load</Text>
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
        <Feather name="refresh-cw" size={16} color={theme.colors.primaryText} />
        <Text style={styles.retryText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}

interface EmptyViewProps {
  title?: string;
  message?: string;
  iconName?: React.ComponentProps<typeof Feather>['name'];
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyView({
  title = 'Nothing here yet',
  message = 'No items matched your request.',
  iconName = 'inbox',
  actionLabel,
  onAction,
}: EmptyViewProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.center}>
      <View style={styles.iconBadgeNeutral}>
        <Feather name={iconName} size={28} color={theme.colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <TouchableOpacity style={styles.retryButton} onPress={onAction}>
          <Text style={styles.retryText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.xl,
    },
    iconBadgeError: {
      width: 60,
      height: 60,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.dangerLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    iconBadgeNeutral: {
      width: 60,
      height: 60,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    title: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
      textAlign: 'center',
    },
    message: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
      marginBottom: theme.spacing.lg,
    },
    retryButton: {
      minHeight: theme.minTouchTarget,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    retryText: {
      ...theme.typography.label,
      color: theme.colors.primaryText,
    },
  });
