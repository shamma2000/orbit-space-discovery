import React, { useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigation/types';
import { useGetArticlesQuery } from '../articlesApi';
import { ArticleCard } from '../components/ArticleCard';
import {
  EmptyView,
  ErrorView,
  LoadingView,
} from '../../../components/StateViews';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { lightTheme } from '../../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeList'>;

export function HomeScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const favouriteItems = useAppSelector(state => state.favourites.items);
  const favouriteIds = useMemo(
    () => new Set(favouriteItems.map(item => item.id)),
    [favouriteItems],
  );

  const { data, isLoading, isFetching, isError, refetch } =
    useGetArticlesQuery();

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

  const articles = data?.results ?? [];

  return (
    <View style={styles.container}>
      <FlatList
        data={articles}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={
          articles.length === 0 ? styles.emptyList : styles.listContent
        }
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
          <EmptyView
            title="No articles found"
            message="Pull down to refresh and check for new space stories."
            iconName="compass"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  listContent: {
    padding: lightTheme.spacing.lg,
  },
  emptyList: {
    flexGrow: 1,
  },
});
