import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavouritesStackParamList } from '../../../navigation/types';
import { ArticleCard } from '../../articles/components/ArticleCard';
import { EmptyView } from '../../../components/StateViews';
import { ThemeToggleButton } from '../../../components/ThemeToggleButton';
import { CelestialArcBackdrop } from '../../../components/CosmicGraphics';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleFavouriteThunk } from '../favouritesSlice';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';

type Props = NativeStackScreenProps<
  FavouritesStackParamList,
  'FavouritesList'
>;

export function FavouritesScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(
    () => createStyles(theme, insets.top),
    [theme, insets.top],
  );

  const dispatch = useAppDispatch();
  const favouriteItems = useAppSelector(state => state.favourites.items);
  const countFormatted = String(favouriteItems.length).padStart(2, '0');

  return (
    <View style={styles.container}>
      <CelestialArcBackdrop width={210} height={150} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.eyebrow}>Personal Archive</Text>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Favourites</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{countFormatted}</Text>
            </View>
          </View>
        </View>
        <ThemeToggleButton />
      </View>

      <FlatList
        data={favouriteItems}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          favouriteItems.length === 0 ? styles.emptyList : styles.listContent
        }
        renderItem={({ item, index }) => (
          <ArticleCard
            article={item}
            variant="archive"
            indexLabel={String(index + 1).padStart(2, '0')}
            isFavourite
            onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
            onPress={() => navigation.navigate('Details', { itemId: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyView
            title="Your archive is empty"
            message="Tap the heart icon on any spaceflight story to keep it here for later reading."
            variant="archive"
          />
        }
      />
    </View>
  );
}

const createStyles = (theme: AppTheme, topInset: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      paddingTop: Math.max(topInset, theme.spacing.md) + theme.spacing.sm,
      paddingHorizontal: theme.spacing.xl,
      paddingBottom: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    headerLeft: {
      flex: 1,
    },
    eyebrow: {
      ...theme.typography.micro,
      color: theme.colors.teal,
      marginBottom: 4,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    title: {
      ...theme.typography.display,
      fontSize: 25,
      lineHeight: 30,
      color: theme.colors.textPrimary,
    },
    countBadge: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingHorizontal: 9,
      paddingVertical: 3,
      borderRadius: theme.borderRadius.full,
    },
    countText: {
      ...theme.typography.metric,
      fontSize: 12,
      color: theme.colors.primary,
    },
    listContent: {
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.xxxl,
    },
    emptyList: {
      flexGrow: 1,
    },
  });
