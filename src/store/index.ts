import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import { articlesApi } from '../features/articles/articlesApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [articlesApi.reducerPath]: articlesApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(articlesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
