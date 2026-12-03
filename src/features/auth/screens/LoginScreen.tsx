import React, { useState } from 'react';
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
import { lightTheme } from '../../../theme';
import { clearAuthError, loginThunk } from '../authSlice';
import { LoginFormValues, loginSchema } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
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
            <Feather
              name="compass"
              size={32}
              color={lightTheme.colors.primary}
            />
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
              color={lightTheme.colors.danger}
            />
            <Text style={styles.errorBannerText}>{error}</Text>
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
              <Feather
                name="user"
                size={18}
                color={lightTheme.colors.textMuted}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your username"
                placeholderTextColor={lightTheme.colors.textMuted}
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
              <Feather
                name="lock"
                size={18}
                color={lightTheme.colors.textMuted}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={lightTheme.colors.textMuted}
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
                  color={lightTheme.colors.textSecondary}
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
            <ActivityIndicator color={lightTheme.colors.primaryText} />
          ) : (
            <Text style={styles.primaryButtonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.demoButton} onPress={fillDemoUser}>
          <Text style={styles.demoButtonText}>
            Fill DummyJSON demo user (emilys)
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

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: lightTheme.colors.background },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: lightTheme.spacing.xl,
  },
  brandBox: {
    alignItems: 'center',
    marginBottom: lightTheme.spacing.xl,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: lightTheme.borderRadius.full,
    backgroundColor: lightTheme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: lightTheme.spacing.md,
  },
  title: {
    ...lightTheme.typography.h1,
    color: lightTheme.colors.textPrimary,
  },
  subtitle: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
    textAlign: 'center',
    marginTop: lightTheme.spacing.xs,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
    backgroundColor: lightTheme.colors.dangerLight,
    padding: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    marginBottom: lightTheme.spacing.lg,
  },
  errorBannerText: {
    ...lightTheme.typography.caption,
    color: lightTheme.colors.danger,
    flex: 1,
  },
  label: {
    ...lightTheme.typography.label,
    color: lightTheme.colors.textPrimary,
    marginBottom: lightTheme.spacing.xs,
    marginTop: lightTheme.spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    borderRadius: lightTheme.borderRadius.md,
    paddingHorizontal: lightTheme.spacing.md,
    minHeight: lightTheme.minTouchTarget,
    gap: lightTheme.spacing.sm,
  },
  inputError: {
    borderColor: lightTheme.colors.danger,
  },
  input: {
    flex: 1,
    ...lightTheme.typography.body,
    color: lightTheme.colors.textPrimary,
    paddingVertical: lightTheme.spacing.sm,
  },
  eyeButton: {
    minWidth: lightTheme.minTouchTarget,
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -lightTheme.spacing.sm,
  },
  fieldError: {
    ...lightTheme.typography.caption,
    color: lightTheme.colors.danger,
    marginTop: lightTheme.spacing.xs,
  },
  primaryButton: {
    minHeight: lightTheme.minTouchTarget,
    backgroundColor: lightTheme.colors.primary,
    borderRadius: lightTheme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: lightTheme.spacing.xl,
  },
  disabledButton: {
    opacity: 0.7,
  },
  primaryButtonText: {
    ...lightTheme.typography.bodyBold,
    color: lightTheme.colors.primaryText,
  },
  demoButton: {
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: lightTheme.spacing.sm,
  },
  demoButtonText: {
    ...lightTheme.typography.caption,
    color: lightTheme.colors.textSecondary,
    textDecorationLine: 'underline',
  },
  linkButton: {
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: lightTheme.spacing.xs,
  },
  linkText: {
    ...lightTheme.typography.label,
    color: lightTheme.colors.primary,
  },
});
