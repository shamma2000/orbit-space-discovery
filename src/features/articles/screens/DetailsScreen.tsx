import React, { useMemo, useState } from 'react';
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
import { formatArticleDate } from '../utils/dateUtils';
import { ErrorView, LoadingView } from '../../../components/StateViews';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

type DetailsRouteProp = RouteProp<
  HomeStackParamList & FavouritesStackParamList,
  'Details'
>;

export function DetailsScreen() {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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
    return (
      <View style={styles.container}>
        <LoadingView message="Loading article details..." />
      </View>
    );
  }

  if (isError || !article) {
    return (
      <View style={styles.container}>
        <ErrorView
          message="Could not load this article's details."
          onRetry={refetch}
        />
      </View>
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
          <Feather name="image" size={40} color={theme.colors.textMuted} />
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
                isFavourite ? theme.colors.danger : theme.colors.textPrimary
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
              color={theme.colors.primaryText}
            />
            <Text style={styles.externalButtonText}>Read Full Story</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    contentContainer: {
      paddingBottom: theme.spacing.xxl,
    },
    heroImage: {
      width: '100%',
      height: 240,
      backgroundColor: theme.colors.surfaceSecondary,
    },
    heroFallback: {
      width: '100%',
      height: 240,
      backgroundColor: theme.colors.surfaceSecondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    body: {
      padding: theme.spacing.lg,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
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
    },
    title: {
      ...theme.typography.h2,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.md,
    },
    summary: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xl,
    },
    actions: {
      gap: theme.spacing.md,
    },
    favouriteButton: {
      minHeight: theme.minTouchTarget,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
    },
    favouriteButtonActive: {
      backgroundColor: theme.colors.dangerLight,
      borderColor: theme.colors.danger,
    },
    favouriteButtonText: {
      ...theme.typography.bodyBold,
      color: theme.colors.textPrimary,
    },
    favouriteButtonTextActive: {
      color: theme.colors.danger,
    },
    externalButton: {
      minHeight: theme.minTouchTarget,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
    },
    externalButtonText: {
      ...theme.typography.bodyBold,
      color: theme.colors.primaryText,
    },
  });
