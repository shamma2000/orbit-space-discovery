import React, { useMemo, useState } from 'react';
import {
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
  OrbitEmblem,
} from '../../../components/CosmicGraphics';
import { ThemeToggleButton } from '../../../components/ThemeToggleButton';
import { clearAuthError, loginThunk } from '../authSlice';
import { LoginFormValues, loginSchema } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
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
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (values: LoginFormValues) => {
    dispatch(loginThunk(values));
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <CelestialArcBackdrop width={260} height={220} />

      <View style={styles.topRow}>
        <Text style={styles.stationTag}>Observatory Access</Text>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.brandBlock}>
          <View style={styles.emblemWrap}>
            <OrbitEmblem size={48} />
          </View>
          <Text style={styles.title}>Orbit</Text>
          <Text style={styles.subtitle}>
            Sign in to explore curated spaceflight &amp; astronomy dispatches.
          </Text>
        </View>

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

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <CosmicInput
              label="Username"
              placeholder="Enter your username"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              leftIcon={
                <Feather
                  name="user"
                  size={17}
                  color={theme.colors.textMuted}
                />
              }
              onBlur={onBlur}
              onChangeText={text => {
                if (error) {
                  dispatch(clearAuthError());
                }
                onChange(text);
              }}
              value={value}
              error={errors.username?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <CosmicInput
              label="Password"
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={() => handleSubmit(onSubmit)()}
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
              onChangeText={text => {
                if (error) {
                  dispatch(clearAuthError());
                }
                onChange(text);
              }}
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        <CosmicButton
          label="Sign In"
          onPress={() => handleSubmit(onSubmit)()}
          loading={isLoading}
          style={styles.submitButton}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerPrompt}>New to Orbit?</Text>
          <Pressable
            style={({ pressed }) => [
              styles.linkButton,
              pressed && styles.pressed,
            ]}
            onPress={() => {
              dispatch(clearAuthError());
              navigation.navigate('Register');
            }}
            accessibilityRole="button">
            <Text style={styles.linkText}>Create an account</Text>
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
    stationTag: {
      ...theme.typography.micro,
      color: theme.colors.teal,
    },
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xxl,
      paddingTop: theme.spacing.lg,
      paddingBottom: Math.max(bottomInset, theme.spacing.xxl) + theme.spacing.lg,
    },
    brandBlock: {
      alignItems: 'flex-start',
    },
    emblemWrap: {
      marginBottom: theme.spacing.lg,
    },
    title: {
      ...theme.typography.display,
      fontSize: 32,
      lineHeight: 38,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      maxWidth: 310,
    },
    divider: {
      marginVertical: theme.spacing.xxl,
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
    eyeButton: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      alignItems: 'center',
    },
    submitButton: {
      marginTop: theme.spacing.sm,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: theme.spacing.xl,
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
