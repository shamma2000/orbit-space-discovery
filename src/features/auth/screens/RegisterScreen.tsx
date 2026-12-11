import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { AuthStackParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { AppTheme, MIN_TOUCH_TARGET } from '../../../theme';
import { useAppTheme } from '../../../theme/ThemeContext';
import { CosmicButton } from '../../../components/CosmicButton';
import { CosmicInput } from '../../../components/CosmicInput';
import {
  CelestialArcBackdrop,
  EditorialDivider,
} from '../../../components/CosmicGraphics';
import { ThemeToggleButton } from '../../../components/ThemeToggleButton';
import { clearAuthError, registerThunk } from '../authSlice';
import { RegisterFormValues, registerSchema } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(
    () => createStyles(theme, insets.top, insets.bottom),
    [theme, insets.top, insets.bottom],
  );

  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector(state => state.auth);
  const [showPassword, setShowPassword] = useState(false);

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
        'Your account has been created. Please sign in with your username and password.',
        [{ text: 'Go to Login', onPress: () => navigation.navigate('Login') }],
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <CelestialArcBackdrop width={240} height={190} />

      <View style={styles.topRow}>
        <Pressable
          style={({ pressed }) => [
            styles.backTouchTarget,
            pressed && styles.pressed,
          ]}
          onPress={() => {
            dispatch(clearAuthError());
            navigation.goBack();
          }}
          accessibilityRole="button"
          accessibilityLabel="Back to sign in">
          <View style={styles.backPill}>
            <Feather
              name="arrow-left"
              size={18}
              color={theme.colors.textPrimary}
            />
          </View>
        </Pressable>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>New Observer</Text>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>
          Join Orbit to save your favourite spaceflight stories and scientific
          dispatches.
        </Text>

        <EditorialDivider style={styles.divider} />

        {error ? (
          <View style={styles.errorBanner}>
            <Feather
              name="alert-circle"
              size={18}
              color={theme.colors.danger}
            />
            <Text style={styles.errorBannerText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.nameRow}>
          <View style={styles.nameCol}>
            <Controller
              control={control}
              name="firstName"
              render={({ field: { onChange, onBlur, value } }) => (
                <CosmicInput
                  label="First Name"
                  placeholder="Ada"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.firstName?.message}
                />
              )}
            />
          </View>

          <View style={styles.nameCol}>
            <Controller
              control={control}
              name="lastName"
              render={({ field: { onChange, onBlur, value } }) => (
                <CosmicInput
                  label="Last Name"
                  placeholder="Lovelace"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.lastName?.message}
                />
              )}
            />
          </View>
        </View>

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <CosmicInput
              label="Username"
              placeholder="adalovelace"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={
                <Feather
                  name="user"
                  size={17}
                  color={theme.colors.textMuted}
                />
              }
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.username?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <CosmicInput
              label="Email"
              placeholder="ada@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={
                <Feather
                  name="mail"
                  size={17}
                  color={theme.colors.textMuted}
                />
              }
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <CosmicInput
              label="Password"
              placeholder="At least 6 characters"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              leftIcon={
                <Feather
                  name="lock"
                  size={17}
                  color={theme.colors.textMuted}
                />
              }
              rightAccessory={
                <Pressable
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(prev => !prev)}
                  accessibilityRole="button"
                  accessibilityLabel="Toggle password visibility">
                  <Feather
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={17}
                    color={theme.colors.textSecondary}
                  />
                </Pressable>
              }
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        <CosmicButton
          label="Register"
          onPress={() => handleSubmit(onSubmit)()}
          loading={isLoading}
          style={styles.submitButton}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerPrompt}>Already have an account?</Text>
          <Pressable
            style={({ pressed }) => [
              styles.linkButton,
              pressed && styles.pressed,
            ]}
            onPress={() => {
              dispatch(clearAuthError());
              navigation.goBack();
            }}
            accessibilityRole="button">
            <Text style={styles.linkText}>Sign In</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (theme: AppTheme, topInset: number, bottomInset: number) =>
  StyleSheet.create({
    flex: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topRow: {
      paddingTop: Math.max(topInset, theme.spacing.md) + theme.spacing.xs,
      paddingHorizontal: theme.spacing.xl,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    backTouchTarget: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'flex-start',
      marginLeft: -4,
    },
    backPill: {
      width: 38,
      height: 38,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      flexGrow: 1,
      paddingHorizontal: theme.spacing.xxl,
      paddingTop: theme.spacing.md,
      paddingBottom: Math.max(bottomInset, theme.spacing.xxl) + theme.spacing.lg,
    },
    eyebrow: {
      ...theme.typography.micro,
      color: theme.colors.teal,
      marginBottom: 4,
    },
    title: {
      ...theme.typography.display,
      fontSize: 28,
      lineHeight: 34,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      maxWidth: 320,
    },
    divider: {
      marginVertical: theme.spacing.xl,
    },
    errorBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.dangerLight,
      borderWidth: 1,
      borderColor: theme.colors.danger,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.lg,
    },
    errorBannerText: {
      ...theme.typography.caption,
      color: theme.colors.danger,
      flex: 1,
    },
    nameRow: {
      flexDirection: 'row',
      gap: theme.spacing.md,
    },
    nameCol: {
      flex: 1,
    },
    eyeButton: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'center',
    },
    submitButton: {
      marginTop: theme.spacing.xs,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: theme.spacing.lg,
      gap: 4,
    },
    footerPrompt: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
    },
    linkButton: {
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xs,
    },
    linkText: {
      ...theme.typography.label,
      color: theme.colors.primary,
    },
    pressed: {
      opacity: 0.72,
    },
  });
