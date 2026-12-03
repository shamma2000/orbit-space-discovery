import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Article, ArticlesResponse, GetArticlesParams } from './types';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4/',
  }),
  endpoints: builder => ({
    getArticles: builder.query<ArticlesResponse, GetArticlesParams | void>({
      query: params => {
        const queryParams: Record<string, string | number> = {
          limit: params?.limit ?? 20,
        };
        if (params?.search?.trim()) {
          queryParams.search = params.search.trim();
        }
        if (params?.newsSite && params.newsSite !== 'All') {
          queryParams.news_site = params.newsSite;
        }
        return {
          url: 'articles/',
          params: queryParams,
        };
      },
    }),
    getArticleById: builder.query<Article, number>({
      query: id => `articles/${id}/`,
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleByIdQuery } = articlesApi;
