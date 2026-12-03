import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FavouritesStackParamList } from '../../../navigation/types';
import { ArticleCard } from '../../articles/components/ArticleCard';
import { EmptyView } from '../../../components/StateViews';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../favouritesSlice';
import { lightTheme } from '../../../theme';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>;

export function FavouritesScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const favouriteItems = useAppSelector(state => state.favourites.items);

  return (
    <View style={styles.container}>
      <FlatList
        data={favouriteItems}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={
          favouriteItems.length === 0 ? styles.emptyList : styles.listContent
        }
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            isFavourite
            onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
            onPress={() => navigation.navigate('Details', { itemId: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyView
            title="No favourites yet"
            message="Tap the heart icon on any space article to save it here for later."
            iconName="heart"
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
