import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { lightTheme } from '../theme';

export function LoadingView({ message = 'Loading...' }: { message?: string }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={lightTheme.colors.primary} />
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
  return (
    <View style={styles.center}>
      <View style={styles.iconBadgeError}>
        <Feather
          name="alert-triangle"
          size={28}
          color={lightTheme.colors.danger}
        />
      </View>
      <Text style={styles.title}>Unable to load</Text>
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
        <Feather
          name="refresh-cw"
          size={16}
          color={lightTheme.colors.primaryText}
        />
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
  return (
    <View style={styles.center}>
      <View style={styles.iconBadgeNeutral}>
        <Feather
          name={iconName}
          size={28}
          color={lightTheme.colors.primary}
        />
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

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: lightTheme.spacing.xl,
  },
  iconBadgeError: {
    width: 60,
    height: 60,
    borderRadius: lightTheme.borderRadius.full,
    backgroundColor: lightTheme.colors.dangerLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: lightTheme.spacing.md,
  },
  iconBadgeNeutral: {
    width: 60,
    height: 60,
    borderRadius: lightTheme.borderRadius.full,
    backgroundColor: lightTheme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: lightTheme.spacing.md,
  },
  title: {
    ...lightTheme.typography.h3,
    color: lightTheme.colors.textPrimary,
    marginBottom: lightTheme.spacing.xs,
    textAlign: 'center',
  },
  message: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
    textAlign: 'center',
    marginTop: lightTheme.spacing.xs,
    marginBottom: lightTheme.spacing.lg,
  },
  retryButton: {
    minHeight: lightTheme.minTouchTarget,
    paddingHorizontal: lightTheme.spacing.lg,
    backgroundColor: lightTheme.colors.primary,
    borderRadius: lightTheme.borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
  },
  retryText: {
    ...lightTheme.typography.label,
    color: lightTheme.colors.primaryText,
  },
});
