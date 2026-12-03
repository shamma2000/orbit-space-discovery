import React from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { clearAuthError, registerThunk } from '../authSlice';
import { RegisterFormValues, registerSchema } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector(state => state.auth);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    const result = await dispatch(registerThunk(values));
    if (registerThunk.fulfilled.match(result)) {
      Alert.alert(
        'Account Created',
        'Registration simulated via DummyJSON. Please sign in with your credentials (or use the demo user).',
        [{ text: 'Go to Login', onPress: () => navigation.navigate('Login') }],
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Join Orbit to save your favourite space stories
        </Text>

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

        <Text style={styles.label}>First Name</Text>
        <Controller
          control={control}
          name="firstName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.firstName && styles.inputError]}
              placeholder="Ada"
              placeholderTextColor={lightTheme.colors.textMuted}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.firstName ? (
          <Text style={styles.fieldError}>{errors.firstName.message}</Text>
        ) : null}

        <Text style={styles.label}>Last Name</Text>
        <Controller
          control={control}
          name="lastName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.lastName && styles.inputError]}
              placeholder="Lovelace"
              placeholderTextColor={lightTheme.colors.textMuted}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.lastName ? (
          <Text style={styles.fieldError}>{errors.lastName.message}</Text>
        ) : null}

        <Text style={styles.label}>Username</Text>
        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.username && styles.inputError]}
              placeholder="adalovelace"
              placeholderTextColor={lightTheme.colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.username ? (
          <Text style={styles.fieldError}>{errors.username.message}</Text>
        ) : null}

        <Text style={styles.label}>Email</Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="ada@example.com"
              placeholderTextColor={lightTheme.colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.email ? (
          <Text style={styles.fieldError}>{errors.email.message}</Text>
        ) : null}

        <Text style={styles.label}>Password</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.password && styles.inputError]}
              placeholder="At least 6 characters"
              placeholderTextColor={lightTheme.colors.textMuted}
              secureTextEntry
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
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
            <Text style={styles.primaryButtonText}>Register</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => {
            dispatch(clearAuthError());
            navigation.goBack();
          }}>
          <Text style={styles.linkText}>Already have an account? Sign In</Text>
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
  title: {
    ...lightTheme.typography.h1,
    color: lightTheme.colors.textPrimary,
  },
  subtitle: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
    marginTop: lightTheme.spacing.xs,
    marginBottom: lightTheme.spacing.lg,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.sm,
    backgroundColor: lightTheme.colors.dangerLight,
    padding: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    marginBottom: lightTheme.spacing.md,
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
  input: {
    backgroundColor: lightTheme.colors.surface,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    borderRadius: lightTheme.borderRadius.md,
    paddingHorizontal: lightTheme.spacing.md,
    minHeight: lightTheme.minTouchTarget,
    ...lightTheme.typography.body,
    color: lightTheme.colors.textPrimary,
  },
  inputError: {
    borderColor: lightTheme.colors.danger,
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
  linkButton: {
    minHeight: lightTheme.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: lightTheme.spacing.sm,
  },
  linkText: {
    ...lightTheme.typography.label,
    color: lightTheme.colors.primary,
  },
});
