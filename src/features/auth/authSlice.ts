import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginWithDummyJson, registerWithDummyJson } from './authApi';
import {
  clearAuthSession,
  findRegisteredUser,
  loadAuthSession,
  saveAuthSession,
  saveRegisteredUser,
} from './authStorage';
import { AuthUser, LoginRequest, RegisterRequest } from './types';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isRestoring: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isRestoring: true,
  isLoading: false,
  error: null,
};

export const restoreSessionThunk = createAsyncThunk(
  'auth/restoreSession',
  async () => {
    return loadAuthSession();
  },
);

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await loginWithDummyJson(credentials);
      const user: AuthUser = {
        id: response.id,
        username: response.username,
        firstName: response.firstName,
        lastName: response.lastName,
        email: response.email,
        image: response.image,
      };
      await saveAuthSession(response.accessToken, user);
      return { token: response.accessToken, user };
    } catch (err) {
      const registeredUser = await findRegisteredUser(
        credentials.username,
        credentials.password,
      );
      if (registeredUser) {
        const sessionToken = `orbit-session-${registeredUser.id}-${Date.now()}`;
        await saveAuthSession(sessionToken, registeredUser);
        return { token: sessionToken, user: registeredUser };
      }

      const message =
        err instanceof Error ? err.message : 'Unable to sign in';
      return rejectWithValue(message);
    }
  },
);

export const registerThunk = createAsyncThunk(
  'auth/register',
  async (payload: RegisterRequest, { rejectWithValue }) => {
    try {
      const createdUser = await registerWithDummyJson(payload);
      await saveRegisteredUser(createdUser, payload.password);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to register';
      return rejectWithValue(message);
    }
  },
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await clearAuthSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreSessionThunk.pending, state => {
        state.isRestoring = true;
      })
      .addCase(restoreSessionThunk.fulfilled, (state, action) => {
        state.isRestoring = false;
        if (action.payload) {
          state.token = action.payload.token;
          state.user = action.payload.user;
        }
      })
      .addCase(restoreSessionThunk.rejected, state => {
        state.isRestoring = false;
      })
      .addCase(loginThunk.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Sign in failed';
      })
      .addCase(registerThunk.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, state => {
        state.isLoading = false;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Registration failed';
      })
      .addCase(logoutThunk.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
