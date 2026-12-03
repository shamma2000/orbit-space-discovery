import favouritesReducer, {
  FavouritesState,
  removeFavourite,
  toggleFavourite,
} from '../src/features/favourites/favouritesSlice';
import { Article } from '../src/features/articles/types';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const sampleArticle: Article = {
  id: 101,
  title: 'Artemis II Mission Update',
  url: 'https://example.com/artemis',
  image_url: 'https://example.com/artemis.jpg',
  news_site: 'NASA',
  summary: 'Crewed lunar flyby preparations continue.',
  published_at: '2026-11-01T12:00:00Z',
  updated_at: '2026-11-01T12:00:00Z',
  featured: false,
};

describe('favouritesSlice reducer', () => {
  const emptyState: FavouritesState = { items: [], isLoaded: true };

  it('adds an article when toggled and not present', () => {
    const next = favouritesReducer(emptyState, toggleFavourite(sampleArticle));
    expect(next.items).toHaveLength(1);
    expect(next.items[0].id).toBe(101);
  });

  it('removes an existing article instead of creating duplicates', () => {
    const populated: FavouritesState = {
      items: [sampleArticle],
      isLoaded: true,
    };
    const next = favouritesReducer(populated, toggleFavourite(sampleArticle));
    expect(next.items).toHaveLength(0);
  });

  it('removes an article by ID via removeFavourite', () => {
    const populated: FavouritesState = {
      items: [sampleArticle],
      isLoaded: true,
    };
    const next = favouritesReducer(populated, removeFavourite(101));
    expect(next.items).toEqual([]);
  });
});
