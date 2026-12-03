# AI Usage Log

## Tools Used
- **Antigravity / Gemini AI Assistant** was used as a pair-programming tool during development of **Orbit**.

## What AI Was Used For
- Designing the feature-based project structure (`src/features/{auth,articles,favourites}`) and centralized theme tokens (`src/theme/`).
- Scaffolding TypeScript types, typed React Navigation route parameter lists, and Redux Toolkit (`authSlice`, `favouritesSlice`, `articlesApi`).
- Creating UI components (`ArticleCard`, `SearchFilterBar`, `StateViews`) and writing Jest unit tests for validation rules, reducers, date utilities, and `useDebounce`.

## Cases Where AI Output Was Corrected or Changed (and Why)

1. **Switching from React Native CLI native packages to Expo Go-compatible packages:**
   - **Initial AI output:** The initial project setup used React Native CLI with `react-native-keychain` and `react-native-vector-icons`, which required a local Android SDK (`ANDROID_HOME` / `adb`) to build and run.
   - **Change made:** Because the app needed to be tested directly on a physical device via **Expo Go** without an Android Studio SDK setup, I migrated the project to Expo (`OrbitExpo`), replacing `react-native-keychain` with `expo-secure-store` (still backed by Keystore/Keychain) and `react-native-vector-icons` with `@expo/vector-icons/Feather`.

2. **Fixing React Navigation & React Hook Form TypeScript/ESLint errors:**
   - **Issue in generated code:** Putting an inline `headerRight: () => <HeaderLogoutButton />` inside `HomeStackNavigator` triggered ESLint's `react/no-unstable-nested-components` warning, and passing `handleSubmit(onSubmit)` directly to `TouchableOpacity.onPress` caused a React 19 `GestureResponderEvent` vs. `BaseSyntheticEvent` TypeScript error.
   - **Change made:** Extracted `renderHeaderRight` outside the navigator component and wrapped form submission as `onPress={() => handleSubmit(onSubmit)()}` so ESLint and `tsc --noEmit` both pass cleanly.

3. **Verifying Spaceflight News API `news_site` filter chip names:**
   - **Issue:** Generic source names like `"Space News"` do not match the exact `news_site` strings expected by the Spaceflight News API v4 query parameter.
   - **Change made:** Queried `https://api.spaceflightnewsapi.net/v4/info/` directly to verify the exact `news_sites` strings (`NASA`, `ESA`, `NASASpaceflight`, `Blue Origin`, `Arstechnica`) before finalizing `NEWS_SOURCE_CHIPS` in `SearchFilterBar.tsx`.
