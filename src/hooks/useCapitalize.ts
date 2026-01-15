import { useCallback } from 'react';

export function useCapitalize() {
  const capitalize = useCallback((text: string): string => {
    if (!text || typeof text !== 'string') return '';
    const normalized = text.trim().toLowerCase();
    if (normalized.length === 0) return '';
    return normalized.replace(/(^\s*\w|[.!?]\s*\s*\w)/g, match =>
      match.toUpperCase(),
    );
  }, []);

  return { capitalize };
}
