import React, { useState } from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Feather from '@expo/vector-icons/Feather';
import {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../navigation/types';
import { useGetArticleByIdQuery } from '../articlesApi';
import { formatArticleDate } from '../components/ArticleCard';
import { ErrorView, LoadingView } from '../../../components/StateViews';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { lightTheme } from '../../../theme';

type DetailsRouteProp = RouteProp<
  HomeStackParamList & FavouritesStackParamList,
  'Details'
>;

export function DetailsScreen() {
  const route = useRoute<DetailsRouteProp>();
  const { itemId } = route.params;
  const dispatch = useAppDispatch();

  const { data: article, isLoading, isError, refetch } =
    useGetArticleByIdQuery(itemId);
  const isFavourite = useAppSelector(state =>
    state.favourites.items.some(item => item.id === itemId),
  );
  const [imageError, setImageError] = useState(false);

  if (isLoading) {
    return <LoadingView message="Loading article details..." />;
  }

  if (isError || !article) {
    return (
      <ErrorView
        message="Could not load this article's details."
        onRetry={refetch}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}>
      {article.image_url && !imageError ? (
        <Image
          source={{ uri: article.image_url }}
          style={styles.heroImage}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={styles.heroFallback}>
          <Feather
            name="image"
            size={40}
            color={lightTheme.colors.textMuted}
          />
        </View>
      )}

      <View style={styles.body}>
        <View style={styles.metaRow}>
          <View style={styles.sourceBadge}>
            <Text style={styles.sourceText}>{article.news_site}</Text>
          </View>
          <Text style={styles.dateText}>
            {formatArticleDate(article.published_at)}
          </Text>
        </View>

        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.summary}>{article.summary}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.favouriteButton,
              isFavourite && styles.favouriteButtonActive,
            ]}
            onPress={() => dispatch(toggleFavouriteThunk(article))}>
            <Feather
              name="heart"
              size={18}
              color={
                isFavourite
                  ? lightTheme.colors.danger
                  : lightTheme.colors.textPrimary
              }
            />
            <Text
              style={[
                styles.favouriteButtonText,
                isFavourite && styles.favouriteButtonTextActive,
              ]}>
              {isFavourite ? 'Saved in Favourites' : 'Save to Favourites'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.externalButton}
            onPress={() => Linking.openURL(article.url)}>
            <Feather
              name="external-link"
              size={18}
              color={lightTheme.colors.primaryText}
            />
            <Text style={styles.externalButtonText}>Read Full Story</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  contentContainer: {
    paddingBottom: lightTheme.spacing.xxl,
  },
  heroImage: {
    width: '100%',
    height: 240,
    backgroundColor: lightTheme.colors.surfaceSecondary,
  },
  heroFallback: {
    width: '100%',
    height: 240,
    backgroundColor: lightTheme.colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    padding: lightTheme.spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
    marginBottom: lightTheme.spacing.md,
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
  },
  title: {
    ...lightTheme.typography.h2,
    color: lightTheme.colors.textPrimary,
    marginBottom: lightTheme.spacing.md,
  },
  summary: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
    marginBottom: lightTheme.spacing.xl,
  },
  actions: {
    gap: lightTheme.spacing.md,
  },
  favouriteButton: {
    minHeight: lightTheme.minTouchTarget,
    backgroundColor: lightTheme.colors.surface,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    borderRadius: lightTheme.borderRadius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
    paddingHorizontal: lightTheme.spacing.lg,
  },
  favouriteButtonActive: {
    backgroundColor: lightTheme.colors.dangerLight,
    borderColor: lightTheme.colors.danger,
  },
  favouriteButtonText: {
    ...lightTheme.typography.bodyBold,
    color: lightTheme.colors.textPrimary,
  },
  favouriteButtonTextActive: {
    color: lightTheme.colors.danger,
  },
  externalButton: {
    minHeight: lightTheme.minTouchTarget,
    backgroundColor: lightTheme.colors.primary,
    borderRadius: lightTheme.borderRadius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
    paddingHorizontal: lightTheme.spacing.lg,
  },
  externalButtonText: {
    ...lightTheme.typography.bodyBold,
    color: lightTheme.colors.primaryText,
  },
});
