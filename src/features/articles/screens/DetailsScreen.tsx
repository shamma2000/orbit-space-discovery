import React, { useMemo, useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Feather from '@expo/vector-icons/Feather';
import {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../navigation/types';
import { useGetArticleByIdQuery } from '../articlesApi';
import { formatArticleDate } from '../utils/dateUtils';
import { ErrorView, LoadingView } from '../../../components/StateViews';
import { CosmicButton } from '../../../components/CosmicButton';
import {
  CelestialArcBackdrop,
  EditorialDivider,
  OrbitEmblem,
} from '../../../components/CosmicGraphics';
import { ThemeToggleButton } from '../../../components/ThemeToggleButton';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { AppTheme, MIN_TOUCH_TARGET } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

type DetailsRouteProp = RouteProp<
  HomeStackParamList & FavouritesStackParamList,
  'Details'
>;

export function DetailsScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const styles = useMemo(
    () => createStyles(theme, insets.top, insets.bottom),
    [theme, insets.top, insets.bottom],
  );

  const route = useRoute<DetailsRouteProp>();
  const { itemId } = route.params;
  const dispatch = useAppDispatch();

  const { data: article, isLoading, isError, refetch } =
    useGetArticleByIdQuery(itemId);
  const isFavourite = useAppSelector(state =>
    state.favourites.items.some(item => item.id === itemId),
  );
  const [imageError, setImageError] = useState(false);

  const renderFloatingTopBar = (overImage: boolean) => (
    <View style={[styles.topBar, overImage && styles.topBarOverImage]}>
      <Pressable
        style={({ pressed }) => [
          styles.iconTouchTarget,
          pressed && styles.pressed,
        ]}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Go back">
        <View
          style={[
            styles.circleButton,
            overImage ? styles.circleOverImage : styles.circleSurface,
          ]}>
          <Feather
            name="arrow-left"
            size={18}
            color={
              overImage
                ? theme.colors.imageOverlayText
                : theme.colors.textPrimary
            }
          />
        </View>
      </Pressable>

      <View style={styles.topRightActions}>
        {article ? (
          <Pressable
            style={({ pressed }) => [
              styles.iconTouchTarget,
              pressed && styles.pressed,
            ]}
            onPress={() => dispatch(toggleFavouriteThunk(article))}
            accessibilityRole="button"
            accessibilityLabel={
              isFavourite ? 'Remove from favourites' : 'Save to favourites'
            }>
            <View
              style={[
                styles.circleButton,
                overImage ? styles.circleOverImage : styles.circleSurface,
              ]}>
              <Feather
                name="heart"
                size={17}
                color={
                  isFavourite
                    ? theme.colors.favourite
                    : overImage
                      ? theme.colors.imageOverlayText
                      : theme.colors.textPrimary
                }
              />
            </View>
          </Pressable>
        ) : null}
        <ThemeToggleButton />
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        {renderFloatingTopBar(false)}
        <LoadingView message="Loading mission dispatch..." />
      </View>
    );
  }

  if (isError || !article) {
    return (
      <View style={styles.container}>
        {renderFloatingTopBar(false)}
        <ErrorView
          message="Could not load this article's details."
          onRetry={refetch}
        />
      </View>
    );
  }

  const publishedFormatted = formatArticleDate(article.published_at);
  const updatedFormatted = formatArticleDate(article.updated_at);
  const showUpdated =
    Boolean(updatedFormatted) && updatedFormatted !== publishedFormatted;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrap}>
          {article.image_url && !imageError ? (
            <Image
              source={{ uri: article.image_url }}
              style={styles.heroImage}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.heroFallback}>
              <CelestialArcBackdrop width={260} height={220} />
              <OrbitEmblem size={56} />
            </View>
          )}

          {/* Subtle top scrim for floating back/bookmark controls */}
          <LinearGradient
            colors={[
              theme.colors.heroTopScrimStart,
              theme.colors.heroTopScrimEnd,
            ]}
            style={styles.topScrim}
            pointerEvents="none"
          />

          {/* Seamless bottom blend into canvas */}
          <LinearGradient
            colors={[
              theme.colors.backgroundTransparent,
              theme.colors.background,
            ]}
            locations={[0.25, 1]}
            style={styles.bottomBlend}
            pointerEvents="none"
          />

          {renderFloatingTopBar(true)}
        </View>

        <View style={styles.body}>
          <View style={styles.tagsRow}>
            <View style={styles.sourcePill}>
              <Text style={styles.sourceText}>{article.news_site}</Text>
            </View>
            {article.featured ? (
              <View style={styles.featuredPill}>
                <Text style={styles.featuredText}>Featured</Text>
              </View>
            ) : null}
            <Text style={styles.catalogId}>ID #{article.id}</Text>
          </View>

          <Text style={styles.title}>{article.title}</Text>

          <View style={styles.telemetryStrip}>
            <View style={styles.telemetryCell}>
              <Text style={styles.telemetryLabel}>Published</Text>
              <Text style={styles.telemetryValue}>
                {publishedFormatted || '—'}
              </Text>
            </View>
            <View style={styles.telemetrySeparator} />
            <View style={styles.telemetryCell}>
              <Text style={styles.telemetryLabel}>
                {showUpdated ? 'Updated' : 'Publisher'}
              </Text>
              <Text style={styles.telemetryValue} numberOfLines={1}>
                {showUpdated ? updatedFormatted : article.news_site}
              </Text>
            </View>
          </View>

          <EditorialDivider style={styles.divider} />

          <Text style={styles.summary}>
            {article.summary ||
              'No summary was provided for this dispatch. Open the full story below to read directly from the source.'}
          </Text>

          <View style={styles.actions}>
            <CosmicButton
              label={isFavourite ? 'Saved in Favourites' : 'Save to Favourites'}
              variant={isFavourite ? 'favourite' : 'secondary'}
              onPress={() => dispatch(toggleFavouriteThunk(article))}
              icon={
                <Feather
                  name="heart"
                  size={17}
                  color={
                    isFavourite
                      ? theme.colors.favourite
                      : theme.colors.textPrimary
                  }
                />
              }
            />

            <CosmicButton
              label="Read Full Story"
              variant="primary"
              iconPosition="right"
              onPress={() => Linking.openURL(article.url)}
              icon={
                <Feather
                  name="arrow-up-right"
                  size={18}
                  color={theme.colors.primaryText}
                />
              }
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: AppTheme, topInset: number, bottomInset: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    flex: {
      flex: 1,
    },
    contentContainer: {
      paddingBottom: Math.max(bottomInset, theme.spacing.xl) + theme.spacing.xxl,
    },
    heroWrap: {
      width: '100%',
      height: 296,
      backgroundColor: theme.colors.backgroundSecondary,
      position: 'relative',
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    heroFallback: {
      width: '100%',
      height: '100%',
      backgroundColor: theme.colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    topScrim: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: topInset + 72,
    },
    bottomBlend: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 76,
    },
    topBar: {
      paddingTop: Math.max(topInset, theme.spacing.md) + theme.spacing.xs,
      paddingHorizontal: theme.spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    topBarOverImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
    },
    topRightActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconTouchTarget: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'center',
    },
    circleButton: {
      width: 38,
      height: 38,
      borderRadius: theme.borderRadius.full,
      justifyContent: 'center',
      alignItems: 'center',
    },
    circleOverImage: {
      backgroundColor: theme.colors.imageOverlayButton,
    },
    circleSurface: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    pressed: {
      opacity: 0.72,
      transform: [{ scale: 0.95 }],
    },
    body: {
      paddingHorizontal: theme.spacing.xl,
      marginTop: -theme.spacing.sm,
    },
    tagsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    sourcePill: {
      backgroundColor: theme.colors.tealLight,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: theme.borderRadius.sm,
    },
    sourceText: {
      ...theme.typography.micro,
      color: theme.colors.teal,
    },
    featuredPill: {
      backgroundColor: theme.colors.violetLight,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: theme.borderRadius.sm,
    },
    featuredText: {
      ...theme.typography.micro,
      color: theme.isDark ? theme.colors.violet : theme.colors.primary,
    },
    catalogId: {
      ...theme.typography.metric,
      fontSize: 12,
      color: theme.colors.textMuted,
      marginLeft: 'auto',
    },
    title: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.lg,
    },
    telemetryStrip: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
    },
    telemetryCell: {
      flex: 1,
    },
    telemetrySeparator: {
      width: 1,
      height: 28,
      backgroundColor: theme.colors.border,
      marginHorizontal: theme.spacing.md,
    },
    telemetryLabel: {
      ...theme.typography.micro,
      color: theme.colors.textMuted,
      marginBottom: 2,
    },
    telemetryValue: {
      ...theme.typography.metric,
      color: theme.colors.textPrimary,
    },
    divider: {
      marginVertical: theme.spacing.xxl,
    },
    summary: {
      ...theme.typography.bodyLead,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xxxl,
    },
    actions: {
      gap: theme.spacing.md,
    },
  });
