import { useMemo, type MutableRefObject, type Ref, type RefCallback } from 'react';

type ReactRef<T> = Ref<T> | MutableRefObject<T> | RefCallback<T>;

export function mergeRefs<T>(...refs: (ReactRef<T> | null | undefined)[]) {
  return (node: T | null): void => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        (ref as MutableRefObject<T | null>).current = node;
      }
    });
  };
}

export function useMergedRef<T>(...refs: (ReactRef<T> | null | undefined)[]) {
  return useMemo(() => mergeRefs<T>(...refs), refs);
}