# Orbit — Space & Science Discovery App

IN3210 Mobile Applications Development · Assignment 2  
**Index Number:** `234167`  
- **Domain (last digit `7`):** Space & Science — *Orbit* (using [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/))
- **Twist (2nd-last digit `6`):** Smart Search — debounced search input (400 ms) + source filter chips + clear empty state
- **Bonus Feature:** Persistent Dark Mode toggle remembered across app restarts

---

## Setup Steps

1. **Prerequisites:** Node.js (`>= 22`), npm, and the **Expo Go** app on Android or iOS.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the Expo dev server:**
   ```bash
   npx expo start
   ```
   Scan the QR code with **Expo Go** (ensure your phone and computer are on the same Wi-Fi, or run `npx expo start --tunnel`).
4. **Authentication:**
   - Register a new account inside the app (simulated via DummyJSON `POST /users/add` and persisted securely with `expo-secure-store`), **or** sign in with an existing DummyJSON test user (e.g., `emilys` / `emilyspass`).
5. **Run Linter, TypeScript Check, and Tests:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm test
   ```

---

## Screenshots

> Add your screenshots to `docs/screenshots/` before final submission:

| Login | Home | Details |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Favourites | Smart Search | Dark Mode (Bonus) |
| :---: | :---: | :---: |
| ![Favourites](docs/screenshots/favourites.png) | ![Smart Search](docs/screenshots/smart-search.png) | ![Dark Mode](docs/screenshots/dark-mode.png) |

---

## Architecture Overview

The app uses a **feature-based folder structure** that separates UI screens, state management, API calls, and persistence:

```text
src/
├── components/              # Shared UI (StateViews, ThemeToggleButton)
├── features/
│   ├── auth/                # Login/Register screens, Zod schemas, DummyJSON API, SecureStore wrapper, authSlice
│   ├── articles/            # RTK Query API, Home/Details screens, ArticleCard, SearchFilterBar, useDebounce
│   └── favourites/          # Favourites screen, favouritesSlice, AsyncStorage persistence
├── navigation/              # Typed Auth, Home, Favourites, MainTabs, and Root navigators
├── store/                   # Redux store configuration and typed hooks
└── theme/                   # Light/Dark color tokens, spacing, typography, ThemeContext
```

- **Authentication:** `react-hook-form` + `zod` validate Login and Register forms against DummyJSON (`/auth/login`, `/users/add`). Access tokens are stored securely in Android Keystore / iOS Keychain via `expo-secure-store`.
- **Navigation:** Typed React Navigation flows (`RootNavigator` → `AuthNavigator` or `MainTabNavigator` with `HomeStackNavigator` and `FavouritesStackNavigator`). `Details` receives only `{ itemId: number }`.
- **Styling:** Centralized tokens in `src/theme/` with `ThemeProvider` persisting light/dark mode in `AsyncStorage`, `Feather` icons throughout, and `>= 48 dp` touch targets.

---

## State Management Choice

I used **Redux Toolkit** combining **RTK Query** and **`createAsyncThunk`**:
- **RTK Query (`articlesApi`)** manages Spaceflight News API requests (`getArticles`, `getArticleById`), giving built-in response caching, automatic `isLoading`/`isFetching`/`isError` states, `refetch` retry support, and declarative query invalidation/refetching when debounced search or filter chip parameters change.
- **`createAsyncThunk` (`authSlice`, `favouritesSlice`)** manages session restoration from `expo-secure-store`, DummyJSON login/registration, and toggling/persisting favourites in `AsyncStorage`.

---

## Key Decisions

1. **RTK Query for API data vs. Thunks for local/auth state:**  
   Instead of writing manual `isLoading`/`error`/cache boilerplate for Spaceflight News endpoints, RTK Query handles caching and parameterized re-fetching cleanly when search terms or source chips change. Meanwhile, `createAsyncThunk` was a better fit for `authSlice` and `favouritesSlice` because they coordinate imperative side effects (`expo-secure-store` and `AsyncStorage`) with Redux state.
2. **Feature-based folder structure (`src/features/`):**  
   Grouping files by feature (`auth`, `articles`, `favourites`) rather than by file type (`all-screens/`, `all-reducers/`) keeps related API clients, validation rules, storage helpers, and screens together. This makes each feature decoupled and easy to unit-test in isolation.
3. **How the Smart Search twist works:**  
   `HomeScreen` stores immediate input text (`searchText`) so typing feels instant, while a custom `useDebounce` hook delays updating `debouncedSearch` by **400 ms**. Only `debouncedSearch` and `selectedSource` (`All`, `NASA`, `ESA`, `NASASpaceflight`, `Blue Origin`, `Arstechnica`) are passed to `useGetArticlesQuery`, preventing API spam on every keystroke. `SearchFilterBar` is mounted above the `FlatList` so the input keeps focus while results update, and an explicit empty state with a **"Clear Search & Filters"** button appears when no articles match.
4. **SecureStore for tokens vs. AsyncStorage for preferences:**  
   Auth tokens are sensitive credentials, so they are stored exclusively in `expo-secure-store` (Keystore/Keychain) and cleared on logout. Non-sensitive data (saved favourite articles and the dark mode preference) are stored in `AsyncStorage` so they persist across app restarts.
