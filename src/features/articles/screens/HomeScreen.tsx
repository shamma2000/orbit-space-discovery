import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeList'>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const dispatch = useAppDispatch();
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

  const renderContent = () => {
    if (isLoading) {
      return <LoadingView message="Fetching latest space news..." />;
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
        keyboardShouldPersistTaps="handled"
        refreshing={isFetching && !isLoading}
        onRefresh={refetch}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            isFavourite={favouriteIds.has(item.id)}
            onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
            onPress={() => navigation.navigate('Details', { itemId: item.id })}
          />
        )}
        ListEmptyComponent={
          hasActiveFilters ? (
            <EmptyView
              title="No matching articles"
              message="Try a different keyword or reset your source filter."
              iconName="search"
              actionLabel="Clear Search & Filters"
              onAction={clearFilters}
            />
          ) : (
            <EmptyView
              title="No articles found"
              message="Pull down to refresh and check for new space stories."
              iconName="compass"
            />
          )
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <SearchFilterBar
        searchText={searchText}
        onChangeSearch={setSearchText}
        selectedSource={selectedSource}
        onSelectSource={setSelectedSource}
      />

      {isFetching && !isLoading ? (
        <View style={styles.updatingBar}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
          <Text style={styles.updatingText}>Updating results...</Text>
        </View>
      ) : null}

      {renderContent()}
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    updatingBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      backgroundColor: theme.colors.primaryLight,
    },
    updatingText: {
      ...theme.typography.caption,
      color: theme.colors.primary,
      fontWeight: '600',
    },
    listContent: {
      padding: theme.spacing.lg,
    },
    emptyList: {
      flexGrow: 1,
    },
  });
