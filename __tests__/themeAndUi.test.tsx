import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';
import {
  createNavigationTheme,
  darkColors,
  darkTheme,
  lightColors,
  lightTheme,
} from '../src/theme';
import { ThemeProvider, useAppTheme } from '../src/theme/ThemeContext';
import { CosmicButton } from '../src/components/CosmicButton';
import { CosmicInput } from '../src/components/CosmicInput';

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// Eagerly resolve RN lazy modules before timed tests run
void Pressable;
void StyleSheet;
void Text;
void TextInput;
void View;

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('Cosmic Minimal theme tokens', () => {
  it('defines exact Light Mode palette colors', () => {
    expect(lightColors.background).toBe('#F2F3F5');
    expect(lightColors.backgroundSecondary).toBe('#EAEDF2');
    expect(lightColors.surface).toBe('#FAFAFC');
    expect(lightColors.textPrimary).toBe('#202C43');
    expect(lightColors.textSecondary).toBe('#758094');
    expect(lightColors.primary).toBe('#536C96');
    expect(lightColors.secondary).toBe('#8998C2');
    expect(lightColors.teal).toBe('#6F9DAB');
    expect(lightColors.violet).toBe('#C3A7DC');
    expect(lightColors.border).toBe('#E0E4EB');
  });

  it('defines exact Dark Mode palette colors', () => {
    expect(darkColors.background).toBe('#141D2E');
    expect(darkColors.backgroundSecondary).toBe('#19243A');
    expect(darkColors.surface).toBe('#202C43');
    expect(darkColors.surfaceElevated).toBe('#27344D');
    expect(darkColors.textPrimary).toBe('#E9EDF5');
    expect(darkColors.textSecondary).toBe('#AAB5C8');
    expect(darkColors.primary).toBe('#9BAED8');
    expect(darkColors.secondary).toBe('#8296C6');
    expect(darkColors.teal).toBe('#82B5BC');
    expect(darkColors.violet).toBe('#B9A2DC');
    expect(darkColors.border).toBe('#303D55');
  });

  it('creates matching navigation themes for both modes', () => {
    const lightNav = createNavigationTheme(lightTheme);
    const darkNav = createNavigationTheme(darkTheme);

    expect(lightNav.dark).toBe(false);
    expect(lightNav.colors.background).toBe('#F2F3F5');
    expect(lightNav.colors.card).toBe('#FAFAFC');

    expect(darkNav.dark).toBe(true);
    expect(darkNav.colors.background).toBe('#141D2E');
    expect(darkNav.colors.card).toBe('#202C43');
  });
});

function ThemeToggleHarness() {
  const { mode, toggleTheme } = useAppTheme();
  return (
    <>
      <CosmicInput label="Search" value={mode} onChangeText={() => {}} />
      <CosmicButton label={`Mode: ${mode}`} onPress={toggleTheme} />
    </>
  );
}

describe('ThemeProvider and shared Cosmic UI controls', () => {
  it('switches cleanly between light and dark mode', async () => {
    let tree!: TestRenderer.ReactTestRenderer;

    await act(async () => {
      tree = TestRenderer.create(
        <ThemeProvider>
          <ThemeToggleHarness />
        </ThemeProvider>,
      );
    });

    const buttonBefore = tree.root.findByType(CosmicButton);
    expect(buttonBefore.props.label).toBe('Mode: light');

    await act(async () => {
      buttonBefore.props.onPress();
    });

    const buttonAfter = tree.root.findByType(CosmicButton);
    expect(buttonAfter.props.label).toBe('Mode: dark');
  }, 15000);
});
