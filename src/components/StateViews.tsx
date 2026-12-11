import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { AppTheme } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';
import { CosmicButton } from './CosmicButton';
import {
  EmptyConstellationGraphic,
  EmptyGraphicVariant,
  ObservatorySpinner,
} from './CosmicGraphics';

export function LoadingView({ message = 'Loading...' }: { message?: string }) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.center}>
      <ObservatorySpinner size={48} />
      <Text style={styles.loadingMessage}>{message}</Text>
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
      <View style={styles.graphicWrap}>
        <EmptyConstellationGraphic variant="signal" size={84} />
      </View>
      <Text style={styles.title}>Signal interrupted</Text>
      <Text style={styles.message}>{message}</Text>
      <CosmicButton
        label="Try Again"
        onPress={onRetry}
        icon={
          <Feather
            name="refresh-cw"
            size={16}
            color={theme.colors.primaryText}
          />
        }
      />
    </View>
  );
}

interface EmptyViewProps {
  title?: string;
  message?: string;
  iconName?: string;
  variant?: EmptyGraphicVariant;
  actionLabel?: string;
  onAction?: () => void;
}

function resolveVariant(
  variant?: EmptyGraphicVariant,
  iconName?: string,
): EmptyGraphicVariant {
  if (variant) {
    return variant;
  }
  if (iconName === 'search') {
    return 'search';
  }
  if (iconName === 'heart' || iconName === 'bookmark') {
    return 'archive';
  }
  return 'explore';
}

export function EmptyView({
  title = 'Nothing here yet',
  message = 'No items matched your request.',
  iconName,
  variant,
  actionLabel,
  onAction,
}: EmptyViewProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const graphicVariant = resolveVariant(variant, iconName);

  return (
    <View style={styles.center}>
      <View style={styles.graphicWrap}>
        <EmptyConstellationGraphic variant={graphicVariant} size={88} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <CosmicButton
          label={actionLabel}
          onPress={onAction}
          variant="secondary"
        />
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
      paddingHorizontal: theme.spacing.xxxl,
      paddingVertical: theme.spacing.section,
    },
    graphicWrap: {
      marginBottom: theme.spacing.lg,
    },
    loadingMessage: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.lg,
      textAlign: 'center',
    },
    title: {
      ...theme.typography.h2,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.sm,
      textAlign: 'center',
    },
    message: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      maxWidth: 300,
      marginBottom: theme.spacing.xxl,
    },
  });
