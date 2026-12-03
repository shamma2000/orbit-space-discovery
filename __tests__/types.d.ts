declare module 'react-test-renderer' {
  import type * as React from 'react';

  export interface ReactTestInstance {
    props: Record<string, any>;
    findByType: (type: React.ElementType) => ReactTestInstance;
  }

  export interface ReactTestRenderer {
    root: ReactTestInstance;
    update: (nextElement: React.ReactElement) => void;
    unmount: () => void;
  }

  export function create(element: React.ReactElement): ReactTestRenderer;
  export function act(callback: () => void | Promise<void>): void;
}
