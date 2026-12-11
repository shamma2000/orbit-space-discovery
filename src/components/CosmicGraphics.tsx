import React, { useEffect, useState } from 'react';
import { Animated, Easing, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path } from 'react-native-svg';
import { useAppTheme } from '../theme/ThemeContext';

interface OrbitEmblemProps {
  size?: number;
}

/**
 * Precision astronomical brand mark — concentric orbital ring, celestial body,
 * and apogee node inspired by observatory astrolabes.
 */
export function OrbitEmblem({ size = 44 }: OrbitEmblemProps) {
  const { theme } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Subtle outer reference meridian */}
      <Circle
        cx="24"
        cy="24"
        r="21"
        stroke={theme.colors.orbitalLineStrong}
        strokeWidth="1"
        strokeDasharray="2.5 3.5"
      />
      {/* Inclined elliptical orbit */}
      <G rotation="-28" origin="24, 24">
        <Ellipse
          cx="24"
          cy="24"
          rx="19"
          ry="8.5"
          stroke={theme.colors.primary}
          strokeWidth="1.4"
        />
        {/* Apogee satellite node */}
        <Circle cx="42.5" cy="24" r="2.6" fill={theme.colors.teal} />
      </G>
      {/* Central celestial body */}
      <Circle
        cx="24"
        cy="24"
        r="6.2"
        fill={theme.colors.primary}
      />
      <Circle
        cx="22"
        cy="22"
        r="2"
        fill={theme.colors.surface}
        fillOpacity={theme.isDark ? 0.28 : 0.35}
      />
    </Svg>
  );
}

interface CelestialArcBackdropProps {
  style?: StyleProp<ViewStyle>;
  width?: number;
  height?: number;
}

/**
 * Restrained orbital coordinate arcs for quiet astronomical atmosphere
 * in header/entry corners. Non-interactive and ultra-subtle.
 */
export function CelestialArcBackdrop({
  style,
  width = 240,
  height = 200,
}: CelestialArcBackdropProps) {
  const { theme } = useAppTheme();

  return (
    <View pointerEvents="none" style={[styles.backdrop, style]}>
      <Svg width={width} height={height} viewBox="0 0 240 200" fill="none">
        <Circle
          cx="210"
          cy="24"
          r="152"
          stroke={theme.colors.orbitalLine}
          strokeWidth="1"
        />
        <Circle
          cx="210"
          cy="24"
          r="112"
          stroke={theme.colors.orbitalLine}
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <Circle
          cx="210"
          cy="24"
          r="72"
          stroke={theme.colors.orbitalLineStrong}
          strokeWidth="1"
        />
        {/* Meridian crosshair axis */}
        <Line
          x1="58"
          y1="24"
          x2="240"
          y2="24"
          stroke={theme.colors.orbitalLine}
          strokeWidth="0.75"
        />
        <Line
          x1="210"
          y1="0"
          x2="210"
          y2="176"
          stroke={theme.colors.orbitalLine}
          strokeWidth="0.75"
        />
        {/* Subtle orbital nodes */}
        <Circle cx="138" cy="24" r="2.5" fill={theme.colors.orbitalNode} />
        <Circle cx="131" cy="103" r="2" fill={theme.colors.violet} fillOpacity="0.6" />
        <Circle cx="210" cy="136" r="2" fill={theme.colors.primary} fillOpacity="0.45" />
      </Svg>
    </View>
  );
}

/**
 * Calm continuous orbital loading indicator.
 */
export function ObservatorySpinner({ size = 44 }: { size?: number }) {
  const { theme } = useAppTheme();
  const [spin] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 2400,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        style={StyleSheet.absoluteFill}>
        <Circle
          cx="24"
          cy="24"
          r="19"
          stroke={theme.colors.orbitalLineStrong}
          strokeWidth="1.25"
        />
        <Circle
          cx="24"
          cy="24"
          r="4.5"
          fill={theme.colors.primary}
          fillOpacity="0.85"
        />
      </Svg>
      <Animated.View style={{ width: size, height: size, transform: [{ rotate }] }}>
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Path
            d="M 24 5 A 19 19 0 0 1 43 24"
            stroke={theme.colors.primary}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <Circle cx="43" cy="24" r="3" fill={theme.colors.teal} />
        </Svg>
      </Animated.View>
    </View>
  );
}

export type EmptyGraphicVariant = 'search' | 'archive' | 'signal' | 'explore';

/**
 * Subtle geometric astronomical illustrations for empty & error states.
 */
export function EmptyConstellationGraphic({
  variant = 'explore',
  size = 84,
}: {
  variant?: EmptyGraphicVariant;
  size?: number;
}) {
  const { theme } = useAppTheme();

  if (variant === 'signal') {
    return (
      <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
        <Circle
          cx="44"
          cy="44"
          r="34"
          stroke={theme.colors.orbitalLineStrong}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <Circle
          cx="44"
          cy="44"
          r="20"
          stroke={theme.colors.danger}
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
        <Line
          x1="28"
          y1="60"
          x2="60"
          y2="28"
          stroke={theme.colors.danger}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <Circle cx="44" cy="44" r="4" fill={theme.colors.danger} />
      </Svg>
    );
  }

  if (variant === 'archive') {
    return (
      <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
        <Circle
          cx="44"
          cy="44"
          r="35"
          stroke={theme.colors.orbitalLine}
          strokeWidth="1"
        />
        <Ellipse
          cx="44"
          cy="44"
          rx="30"
          ry="13"
          rotation="-24"
          origin="44, 44"
          stroke={theme.colors.orbitalLineStrong}
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Minimal constellation triangle */}
        <Path
          d="M 28 52 L 44 26 L 61 48 Z"
          stroke={theme.colors.primary}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <Circle cx="44" cy="26" r="3.2" fill={theme.colors.violet} />
        <Circle cx="28" cy="52" r="2.6" fill={theme.colors.teal} />
        <Circle cx="61" cy="48" r="2.6" fill={theme.colors.primary} />
      </Svg>
    );
  }

  if (variant === 'search') {
    return (
      <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
        <Circle
          cx="40"
          cy="40"
          r="22"
          stroke={theme.colors.primary}
          strokeWidth="1.5"
        />
        <Circle
          cx="40"
          cy="40"
          r="13"
          stroke={theme.colors.orbitalLineStrong}
          strokeWidth="1"
          strokeDasharray="2.5 3.5"
        />
        <Line
          x1="56"
          y1="56"
          x2="70"
          y2="70"
          stroke={theme.colors.primary}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Circle cx="40" cy="40" r="2.5" fill={theme.colors.teal} />
      </Svg>
    );
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
      <Circle
        cx="44"
        cy="44"
        r="34"
        stroke={theme.colors.orbitalLineStrong}
        strokeWidth="1"
      />
      <G rotation="-30" origin="44, 44">
        <Ellipse
          cx="44"
          cy="44"
          rx="32"
          ry="12"
          stroke={theme.colors.primary}
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <Circle cx="76" cy="44" r="3" fill={theme.colors.teal} />
      </G>
      <Circle cx="44" cy="44" r="6" fill={theme.colors.primary} />
    </Svg>
  );
}

/**
 * Editorial astronomical hairline divider with a centered orbital dot.
 */
export function EditorialDivider({ style }: { style?: StyleProp<ViewStyle> }) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.dividerRow, style]}>
      <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
      <View style={[styles.dividerDot, { backgroundColor: theme.colors.teal }]} />
      <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerDot: {
    width: 5,
    height: 5,
    borderRadius: 9999,
    opacity: 0.75,
  },
});
