import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Feather from '@expo/vector-icons/Feather';
import { Article } from '../types';
import { formatArticleDate } from '../utils/dateUtils';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';
import { OrbitEmblem } from '../../../components/CosmicGraphics';

export type ArticleCardVariant = 'featured' | 'editorial' | 'archive';

interface ArticleCardProps {
  article: Article;
  onPress: () => void;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
  variant?: ArticleCardVariant;
  indexLabel?: string;
}

export function ArticleCard({
  article,
  onPress,
  isFavourite = false,
  onToggleFavourite,
  variant = 'editorial',
  indexLabel,
}: ArticleCardProps) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [imageError, setImageError] = useState(false);

  const formattedDate = formatArticleDate(article.published_at);
  const hasImage = Boolean(article.image_url) && !imageError;

  if (variant === 'featured') {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.featuredCard,
          pressed && styles.pressed,
        ]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Read featured article ${article.title}`}>
        <View style={styles.featuredMediaWrap}>
          {hasImage ? (
            <Image
              source={{ uri: article.image_url }}
              style={styles.featuredImage}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.featuredFallback}>
              <OrbitEmblem size={52} />
            </View>
          )}

          <LinearGradient
            colors={[
              theme.colors.scrimTop,
              theme.colors.scrimMid,
              theme.colors.scrimBottom,
            ]}
            locations={[0, 0.52, 1]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.featuredTopRow}>
            <View style={styles.featuredBadge}>
              <View
                style={[
                  styles.featuredDot,
                  {
                    backgroundColor: article.featured
                      ? theme.colors.violet
                      : theme.colors.teal,
                  },
                ]}
              />
              <Text style={styles.featuredBadgeText}>
                {article.featured ? 'Featured' : 'Lead Dispatch'}
              </Text>
            </View>

            {onToggleFavourite ? (
              <Pressable
                style={({ pressed }) => [
                  styles.featuredFavTarget,
                  pressed && styles.pressed,
                ]}
                onPress={onToggleFavourite}
                accessibilityRole="button"
                accessibilityLabel={
                  isFavourite ? 'Remove from favourites' : 'Add to favourites'
                }>
                <View style={styles.featuredFavCircle}>
                  <Feather
                    name="heart"
                    size={17}
                    color={
                      isFavourite
                        ? theme.colors.favourite
                        : theme.colors.imageOverlayText
                    }
                  />
                </View>
              </Pressable>
            ) : null}
          </View>

          <View style={styles.featuredOverlayCopy}>
            <View style={styles.featuredMetaRow}>
              <Text style={styles.featuredSource}>{article.news_site}</Text>
              {formattedDate ? (
                <>
                  <View style={styles.overlayDot} />
                  <Text style={styles.featuredDate}>{formattedDate}</Text>
                </>
              ) : null}
            </View>
            <Text style={styles.featuredTitle} numberOfLines={3}>
              {article.title}
            </Text>
          </View>
        </View>

        <View style={styles.featuredFooter}>
          <Text style={styles.featuredSummary} numberOfLines={2}>
            {article.summary || 'Tap to inspect the complete mission dispatch.'}
          </Text>
        </View>
      </Pressable>
    );
  }

  if (variant === 'archive') {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.archiveCard,
          pressed && styles.pressed,
        ]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Read saved article ${article.title}`}>
        {indexLabel ? (
          <Text style={styles.archiveIndex}>{indexLabel}</Text>
        ) : null}

        <View style={styles.archiveBody}>
          <View style={styles.metaInline}>
            <Text style={styles.sourceLabel} numberOfLines={1}>
              {article.news_site}
            </Text>
            {formattedDate ? (
              <>
                <Text style={styles.metaSep}>·</Text>
                <Text style={styles.dateLabel}>{formattedDate}</Text>
              </>
            ) : null}
          </View>

          <Text style={styles.archiveTitle} numberOfLines={2}>
            {article.title}
          </Text>

          <Text style={styles.archiveSummary} numberOfLines={1}>
            {article.summary || 'Saved spaceflight dispatch'}
          </Text>
        </View>

        <View style={styles.archiveRight}>
          {hasImage ? (
            <Image
              source={{ uri: article.image_url }}
              style={styles.archiveThumb}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.archiveThumbFallback}>
              <OrbitEmblem size={28} />
            </View>
          )}

          {onToggleFavourite ? (
            <Pressable
              style={({ pressed }) => [
                styles.archiveFavTarget,
                pressed && styles.pressed,
              ]}
              onPress={onToggleFavourite}
              accessibilityRole="button"
              accessibilityLabel={
                isFavourite ? 'Remove from favourites' : 'Add to favourites'
              }>
              <Feather
                name="heart"
                size={17}
                color={
                  isFavourite ? theme.colors.favourite : theme.colors.textMuted
                }
              />
            </Pressable>
          ) : null}
        </View>
      </Pressable>
    );
  }

  // Default: Editorial List Row (Home feed)
  return (
    <Pressable
      style={({ pressed }) => [
        styles.editorialRow,
        pressed && styles.editorialRowPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Read ${article.title}`}>
      <View style={styles.editorialTop}>
        <View style={styles.editorialCopy}>
          <View style={styles.metaInline}>
            <Text style={styles.sourceLabel} numberOfLines={1}>
              {article.news_site}
            </Text>
            {formattedDate ? (
              <>
                <Text style={styles.metaSep}>·</Text>
                <Text style={styles.dateLabel}>{formattedDate}</Text>
              </>
            ) : null}
          </View>

          <Text style={styles.editorialTitle} numberOfLines={2}>
            {article.title}
          </Text>

          <Text style={styles.editorialSummary} numberOfLines={2}>
            {article.summary || 'Tap to read the full spaceflight summary.'}
          </Text>
        </View>

        <View style={styles.editorialRight}>
          {hasImage ? (
            <Image
              source={{ uri: article.image_url }}
              style={styles.editorialThumb}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.editorialThumbFallback}>
              <OrbitEmblem size={32} />
            </View>
          )}
        </View>
      </View>

      {onToggleFavourite ? (
        <View style={styles.editorialFooter}>
          <Text style={styles.editorialCatalogId}>#{article.id}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.inlineFavTarget,
              pressed && styles.pressed,
            ]}
            onPress={onToggleFavourite}
            accessibilityRole="button"
            accessibilityLabel={
              isFavourite ? 'Remove from favourites' : 'Add to favourites'
            }>
            <Feather
              name="heart"
              size={17}
              color={
                isFavourite ? theme.colors.favourite : theme.colors.textMuted
              }
            />
          </Pressable>
        </View>
      ) : null}
    </Pressable>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    pressed: {
      opacity: 0.85,
    },

    // Featured Hero Card
    featuredCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      overflow: 'hidden',
      ...theme.shadows.subtle,
    },
    featuredMediaWrap: {
      width: '100%',
      height: 238,
      backgroundColor: theme.colors.backgroundSecondary,
      justifyContent: 'space-between',
    },
    featuredImage: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      width: '100%',
      height: '100%',
    },
    featuredFallback: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.backgroundSecondary,
    },
    featuredTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: theme.spacing.md,
      paddingLeft: theme.spacing.md,
      paddingRight: theme.spacing.xs,
    },
    featuredBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.imageOverlayButton,
    },
    featuredDot: {
      width: 6,
      height: 6,
      borderRadius: 9999,
    },
    featuredBadgeText: {
      ...theme.typography.micro,
      color: theme.colors.imageOverlayText,
    },
    featuredFavTarget: {
      minWidth: theme.minTouchTarget,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
    },
    featuredFavCircle: {
      width: 36,
      height: 36,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.imageOverlayButton,
      justifyContent: 'center',
      alignItems: 'center',
    },
    featuredOverlayCopy: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.lg,
    },
    featuredMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 6,
    },
    featuredSource: {
      ...theme.typography.micro,
      color: theme.colors.teal,
    },
    overlayDot: {
      width: 3,
      height: 3,
      borderRadius: 9999,
      backgroundColor: theme.colors.imageOverlayDot,
    },
    featuredDate: {
      ...theme.typography.metric,
      fontSize: 12,
      color: theme.colors.imageOverlayTextMuted,
    },
    featuredTitle: {
      ...theme.typography.h2,
      color: theme.colors.imageOverlayText,
    },
    featuredFooter: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: 14,
      backgroundColor: theme.colors.surface,
    },
    featuredSummary: {
      ...theme.typography.caption,
      fontSize: 14,
      lineHeight: 20,
      color: theme.colors.textSecondary,
    },

    // Editorial List Row (Home Feed)
    editorialRow: {
      paddingVertical: theme.spacing.lg,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    editorialRowPressed: {
      opacity: 0.72,
    },
    editorialTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.lg,
    },
    editorialCopy: {
      flex: 1,
    },
    metaInline: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 5,
    },
    sourceLabel: {
      ...theme.typography.micro,
      color: theme.colors.primary,
      flexShrink: 1,
    },
    metaSep: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    dateLabel: {
      ...theme.typography.metric,
      fontSize: 12,
      color: theme.colors.textMuted,
    },
    editorialTitle: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      marginBottom: 5,
    },
    editorialSummary: {
      ...theme.typography.caption,
      fontSize: 13.5,
      lineHeight: 19,
      color: theme.colors.textSecondary,
    },
    editorialRight: {
      paddingTop: 2,
    },
    editorialThumb: {
      width: 92,
      height: 88,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.backgroundSecondary,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
    },
    editorialThumbFallback: {
      width: 92,
      height: 88,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.backgroundSecondary,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    editorialFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    editorialCatalogId: {
      ...theme.typography.metric,
      fontSize: 11,
      color: theme.colors.textMuted,
    },
    inlineFavTarget: {
      minWidth: theme.minTouchTarget,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'flex-end',
      marginVertical: -12,
      marginRight: -4,
      paddingRight: 4,
    },

    // Archive Card (Favourites Screen)
    archiveCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingLeft: theme.spacing.md,
      paddingRight: theme.spacing.sm,
      paddingVertical: theme.spacing.md,
      marginBottom: theme.spacing.md,
      gap: theme.spacing.md,
    },
    archiveIndex: {
      ...theme.typography.metric,
      fontSize: 13,
      color: theme.colors.teal,
      width: 24,
      alignSelf: 'flex-start',
      paddingTop: 2,
    },
    archiveBody: {
      flex: 1,
    },
    archiveTitle: {
      ...theme.typography.h3,
      fontSize: 15,
      lineHeight: 20,
      color: theme.colors.textPrimary,
      marginBottom: 4,
    },
    archiveSummary: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
    },
    archiveRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },
    archiveThumb: {
      width: 64,
      height: 64,
      borderRadius: theme.borderRadius.sm,
      backgroundColor: theme.colors.backgroundSecondary,
    },
    archiveThumbFallback: {
      width: 64,
      height: 64,
      borderRadius: theme.borderRadius.sm,
      backgroundColor: theme.colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    archiveFavTarget: {
      minWidth: 44,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
