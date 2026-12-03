import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Article } from '../types';
import { formatArticleDate } from '../utils/dateUtils';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

interface ArticleCardProps {
  article: Article;
  onPress: () => void;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
}

export function ArticleCard({
  article,
  onPress,
  isFavourite = false,
  onToggleFavourite,
}: ArticleCardProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Read ${article.title}`}>
      {article.image_url && !imageError ? (
        <Image
          source={{ uri: article.image_url }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={styles.imageFallback}>
          <Feather name="image" size={32} color={theme.colors.textMuted} />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.metaRow}>
          <View style={styles.sourceBadge}>
            <Text style={styles.sourceText}>{article.news_site}</Text>
          </View>
          <Text style={styles.dateText}>
            {formatArticleDate(article.published_at)}
          </Text>
          {onToggleFavourite ? (
            <TouchableOpacity
              style={styles.favButton}
              onPress={onToggleFavourite}
              accessibilityLabel={
                isFavourite ? 'Remove from favourites' : 'Add to favourites'
              }>
              <Feather
                name="heart"
                size={20}
                color={
                  isFavourite ? theme.colors.danger : theme.colors.textMuted
                }
              />
            </TouchableOpacity>
          ) : null}
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {article.summary || 'Tap to read the full space news summary.'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      overflow: 'hidden',
      marginBottom: theme.spacing.md,
    },
    image: {
      width: '100%',
      height: 170,
      backgroundColor: theme.colors.surfaceSecondary,
    },
    imageFallback: {
      width: '100%',
      height: 170,
      backgroundColor: theme.colors.surfaceSecondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      padding: theme.spacing.lg,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
      gap: theme.spacing.sm,
    },
    sourceBadge: {
      backgroundColor: theme.colors.primaryLight,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.sm,
    },
    sourceText: {
      ...theme.typography.caption,
      fontWeight: '600',
      color: theme.colors.primary,
    },
    dateText: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      flex: 1,
    },
    favButton: {
      minWidth: theme.minTouchTarget,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: -theme.spacing.sm,
      marginRight: -theme.spacing.sm,
    },
    title: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
    },
    summary: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
  });
