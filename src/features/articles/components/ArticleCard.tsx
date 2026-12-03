import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Article } from '../types';
import { lightTheme } from '../../../theme';

interface ArticleCardProps {
  article: Article;
  onPress: () => void;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
}

export function formatArticleDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ArticleCard({
  article,
  onPress,
  isFavourite = false,
  onToggleFavourite,
}: ArticleCardProps) {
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
          <Feather
            name="image"
            size={32}
            color={lightTheme.colors.textMuted}
          />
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
                  isFavourite
                    ? lightTheme.colors.danger
                    : lightTheme.colors.textMuted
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: lightTheme.borderRadius.lg,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    overflow: 'hidden',
    marginBottom: lightTheme.spacing.md,
  },
  image: {
    width: '100%',
    height: 170,
    backgroundColor: lightTheme.colors.surfaceSecondary,
  },
  imageFallback: {
    width: '100%',
    height: 170,
    backgroundColor: lightTheme.colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: lightTheme.spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: lightTheme.spacing.sm,
    gap: lightTheme.spacing.sm,
  },
  sourceBadge: {
    backgroundColor: lightTheme.colors.primaryLight,
    paddingHorizontal: lightTheme.spacing.sm,
    paddingVertical: lightTheme.spacing.xs,
    borderRadius: lightTheme.borderRadius.sm,
  },
  sourceText: {
    ...lightTheme.typography.caption,
    fontWeight: '600',
    color: lightTheme.colors.primary,
  },
  dateText: {
    ...lightTheme.typography.caption,
    color: lightTheme.colors.textMuted,
    flex: 1,
  },
  favButton: {
    minWidth: lightTheme.minTouchTarget,
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: -lightTheme.spacing.sm,
    marginRight: -lightTheme.spacing.sm,
  },
  title: {
    ...lightTheme.typography.h3,
    color: lightTheme.colors.textPrimary,
    marginBottom: lightTheme.spacing.xs,
  },
  summary: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
  },
});
