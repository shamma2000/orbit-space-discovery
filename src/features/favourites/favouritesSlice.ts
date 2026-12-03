import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Article } from '../articles/types';
import { loadFavourites, saveFavourites } from './favouritesStorage';

export interface FavouritesState {
  items: Article[];
  isLoaded: boolean;
}

const initialState: FavouritesState = {
  items: [],
  isLoaded: false,
};

export const loadFavouritesThunk = createAsyncThunk(
  'favourites/load',
  async () => {
    return loadFavourites();
  },
);

export const toggleFavouriteThunk = createAsyncThunk(
  'favourites/toggleAndPersist',
  async (article: Article, { dispatch, getState }) => {
    dispatch(toggleFavourite(article));
    const state = getState() as { favourites: FavouritesState };
    await saveFavourites(state.favourites.items);
  },
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<Article>) {
      const exists = state.items.some(item => item.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
      } else {
        state.items.unshift(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFavouritesThunk.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoaded = true;
      })
      .addCase(loadFavouritesThunk.rejected, state => {
        state.isLoaded = true;
      });
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
