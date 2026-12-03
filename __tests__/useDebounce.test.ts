import React from 'react';
import { Text } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';
import { useDebounce } from '../src/features/articles/hooks/useDebounce';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

function DebounceHarness({ value, delay }: { value: string; delay: number }) {
  const debounced = useDebounce(value, delay);
  return React.createElement(Text, null, debounced);
}

describe('useDebounce hook', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('updates value only after the debounce delay elapses', () => {
    let tree!: TestRenderer.ReactTestRenderer;

    act(() => {
      tree = TestRenderer.create(
        React.createElement(DebounceHarness, { value: 'mars', delay: 400 }),
      );
    });

    expect(tree.root.findByType(Text).props.children).toBe('mars');

    act(() => {
      tree.update(
        React.createElement(DebounceHarness, { value: 'artemis', delay: 400 }),
      );
    });

    // Still holds previous value before 400ms passes
    act(() => {
      jest.advanceTimersByTime(399);
    });
    expect(tree.root.findByType(Text).props.children).toBe('mars');

    // Updates once 400ms elapses
    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(tree.root.findByType(Text).props.children).toBe('artemis');
  });
});
