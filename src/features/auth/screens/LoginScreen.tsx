import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@expo/vector-icons/Feather';
import { AuthStackParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { AppTheme } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';
import { clearAuthError, loginThunk } from '../authSlice';
import { LoginFormValues, loginSchema } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector(state => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (values: LoginFormValues) => {
    dispatch(loginThunk(values));
  };

  const fillDemoUser = () => {
    setValue('username', 'emilys', { shouldValidate: true });
    setValue('password', 'emilyspass', { shouldValidate: true });
    dispatch(clearAuthError());
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
        <View style={styles.brandBox}>
          <View style={styles.logoCircle}>
            <Feather name="compass" size={32} color={theme.colors.primary} />
          </View>
          <Text style={styles.title}>Orbit</Text>
          <Text style={styles.subtitle}>
            Sign in to explore space &amp; science news
          </Text>
        </View>

        {error ? (
          <View style={styles.errorBanner}>
            <Feather
              name="alert-circle"
              size={18}
              color={theme.colors.danger}
            />
            <Text style={styles.errorBannerText}>
              {error} — DummyJSON only accepts built-in demo accounts (e.g.
              emilys / emilyspass). Registration is simulated.
            </Text>
          </View>
        ) : null}

        <Text style={styles.label}>Username</Text>
        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <View
              style={[
                styles.inputWrapper,
                errors.username && styles.inputError,
              ]}>
              <Feather name="user" size={18} color={theme.colors.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="Enter your username"
                placeholderTextColor={theme.colors.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                onBlur={onBlur}
                onChangeText={text => {
                  if (error) {
                    dispatch(clearAuthError());
                  }
                  onChange(text);
                }}
                value={value}
              />
            </View>
          )}
        />
        {errors.username ? (
          <Text style={styles.fieldError}>{errors.username.message}</Text>
        ) : null}

        <Text style={styles.label}>Password</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View
              style={[
                styles.inputWrapper,
                errors.password && styles.inputError,
              ]}>
              <Feather name="lock" size={18} color={theme.colors.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={theme.colors.textMuted}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={text => {
                  if (error) {
                    dispatch(clearAuthError());
                  }
                  onChange(text);
                }}
                value={value}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(prev => !prev)}
                accessibilityLabel="Toggle password visibility">
                <Feather
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={18}
                  color={theme.colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
          )}
        />
        {errors.password ? (
          <Text style={styles.fieldError}>{errors.password.message}</Text>
        ) : null}

        <TouchableOpacity
          style={[styles.primaryButton, isLoading && styles.disabledButton]}
          onPress={() => handleSubmit(onSubmit)()}
          disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color={theme.colors.primaryText} />
          ) : (
            <Text style={styles.primaryButtonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.demoButton} onPress={fillDemoUser}>
          <Text style={styles.demoButtonText}>
            Tap to fill DummyJSON test account (emilys / emilyspass)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => {
            dispatch(clearAuthError());
            navigation.navigate('Register');
          }}>
          <Text style={styles.linkText}>
            Don&apos;t have an account? Register
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: theme.colors.background },
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: theme.spacing.xl,
    },
    brandBox: {
      alignItems: 'center',
      marginBottom: theme.spacing.xl,
    },
    logoCircle: {
      width: 64,
      height: 64,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    title: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
    },
    subtitle: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
    },
    errorBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.dangerLight,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.lg,
    },
    errorBannerText: {
      ...theme.typography.caption,
      color: theme.colors.danger,
      flex: 1,
    },
    label: {
      ...theme.typography.label,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
      marginTop: theme.spacing.sm,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      minHeight: theme.minTouchTarget,
      gap: theme.spacing.sm,
    },
    inputError: {
      borderColor: theme.colors.danger,
    },
    input: {
      flex: 1,
      ...theme.typography.body,
      color: theme.colors.textPrimary,
      paddingVertical: theme.spacing.sm,
    },
    eyeButton: {
      minWidth: theme.minTouchTarget,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: -theme.spacing.sm,
    },
    fieldError: {
      ...theme.typography.caption,
      color: theme.colors.danger,
      marginTop: theme.spacing.xs,
    },
    primaryButton: {
      minHeight: theme.minTouchTarget,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: theme.spacing.xl,
    },
    disabledButton: {
      opacity: 0.7,
    },
    primaryButtonText: {
      ...theme.typography.bodyBold,
      color: theme.colors.primaryText,
    },
    demoButton: {
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: theme.spacing.sm,
    },
    demoButtonText: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      textDecorationLine: 'underline',
    },
    linkButton: {
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: theme.spacing.xs,
    },
    linkText: {
      ...theme.typography.label,
      color: theme.colors.primary,
    },
  });
