import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { HomeStackParamList } from '../../../navigation/types';
import { useGetArticlesQuery } from '../articlesApi';
import { ArticleCard } from '../components/ArticleCard';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { useDebounce } from '../hooks/useDebounce';
import {
  EmptyView,
  ErrorView,
  LoadingView,
} from '../../../components/StateViews';
import { ThemeToggleButton } from '../../../components/ThemeToggleButton';
import {
  CelestialArcBackdrop,
  OrbitEmblem,
} from '../../../components/CosmicGraphics';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { logoutThunk } from '../../auth/authSlice';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { AppTheme, MIN_TOUCH_TARGET } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeList'>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme, insets.top), [theme, insets.top]);

  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const favouriteItems = useAppSelector(state => state.favourites.items);
  const favouriteIds = useMemo(
    () => new Set(favouriteItems.map(item => item.id)),
    [favouriteItems],
  );

  const [searchText, setSearchText] = useState('');
  const [selectedSource, setSelectedSource] = useState('All');
  const debouncedSearch = useDebounce(searchText, 400);

  const { data, isLoading, isFetching, isError, refetch } = useGetArticlesQuery(
    {
      search: debouncedSearch,
      newsSite: selectedSource,
    },
  );

  const hasActiveFilters =
    debouncedSearch.trim().length > 0 || selectedSource !== 'All';

  const clearFilters = () => {
    setSearchText('');
    setSelectedSource('All');
  };

  const articles = data?.results ?? [];
  const greeting = user ? `Hi, ${user.firstName}` : 'Orbit Dispatch';

  const renderContent = () => {
    if (isLoading) {
      return <LoadingView message="Receiving spaceflight dispatches..." />;
    }

    if (isError) {
      return (
        <ErrorView
          message="Could not fetch space news. Please check your internet connection."
          onRetry={refetch}
        />
      );
    }

    return (
      <FlatList
        data={articles}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={
          articles.length === 0 ? styles.emptyList : styles.listContent
        }
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={() => {
              refetch();
            }}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        renderItem={({ item, index }) => {
          const isLeadFeature = index === 0 && !debouncedSearch.trim();

          if (isLeadFeature) {
            return (
              <View style={styles.featuredSection}>
                <ArticleCard
                  article={item}
                  variant="featured"
                  isFavourite={favouriteIds.has(item.id)}
                  onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
                  onPress={() =>
                    navigation.navigate('Details', { itemId: item.id })
                  }
                />
                {articles.length > 1 ? (
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Latest Dispatches</Text>
                    <View style={styles.sectionRule} />
                  </View>
                ) : null}
              </View>
            );
          }

          return (
            <ArticleCard
              article={item}
              variant="editorial"
              isFavourite={favouriteIds.has(item.id)}
              onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
              onPress={() =>
                navigation.navigate('Details', { itemId: item.id })
              }
            />
          );
        }}
        ListEmptyComponent={
          hasActiveFilters ? (
            <EmptyView
              title="No matching dispatches"
              message="Try a different keyword or reset your source filter."
              variant="search"
              actionLabel="Clear Search & Filters"
              onAction={clearFilters}
            />
          ) : (
            <EmptyView
              title="Quiet across the feed"
              message="Pull down to refresh and check for new spaceflight stories."
              variant="explore"
            />
          )
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <CelestialArcBackdrop width={220} height={160} />

      <View style={styles.masthead}>
        <View style={styles.mastheadLeft}>
          <View style={styles.datelineRow}>
            <OrbitEmblem size={20} />
            <Text style={styles.datelineText}>Orbit</Text>
          </View>
          <Text style={styles.greeting} numberOfLines={1}>
            {greeting}
          </Text>
        </View>

        <View style={styles.mastheadActions}>
          <ThemeToggleButton />
          <Pressable
            style={({ pressed }) => [
              styles.logoutTouchTarget,
              pressed && styles.pressed,
            ]}
            onPress={() => dispatch(logoutThunk())}
            accessibilityRole="button"
            accessibilityLabel="Log out">
            <View style={styles.logoutPill}>
              <Feather
                name="log-out"
                size={16}
                color={theme.colors.textSecondary}
              />
            </View>
          </Pressable>
        </View>
      </View>

      <SearchFilterBar
        searchText={searchText}
        onChangeSearch={setSearchText}
        selectedSource={selectedSource}
        onSelectSource={setSelectedSource}
        resultCount={!isLoading && !isError ? articles.length : undefined}
        isUpdating={isFetching && !isLoading}
      />

      {renderContent()}
    </View>
  );
}

const createStyles = (theme: AppTheme, topInset: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    masthead: {
      paddingTop: Math.max(topInset, theme.spacing.md) + theme.spacing.sm,
      paddingHorizontal: theme.spacing.xl,
      paddingBottom: theme.spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    mastheadLeft: {
      flex: 1,
      paddingRight: theme.spacing.md,
    },
    datelineRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      marginBottom: 4,
    },
    datelineText: {
      ...theme.typography.micro,
      color: theme.colors.teal,
    },
    greeting: {
      ...theme.typography.display,
      fontSize: 25,
      lineHeight: 30,
      color: theme.colors.textPrimary,
    },
    mastheadActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logoutTouchTarget: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: -6,
    },
    logoutPill: {
      width: 38,
      height: 38,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    pressed: {
      opacity: 0.72,
      transform: [{ scale: 0.96 }],
    },
    listContent: {
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xxxl,
    },
    emptyList: {
      flexGrow: 1,
    },
    featuredSection: {
      marginBottom: theme.spacing.xs,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      marginTop: theme.spacing.xxl,
      marginBottom: theme.spacing.xs,
    },
    sectionTitle: {
      ...theme.typography.micro,
      color: theme.colors.textSecondary,
    },
    sectionRule: {
      flex: 1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: theme.colors.border,
    },
  });
