import { useEffect } from 'react';

export function getApiBaseUrl() {
  return (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
}

export default function useServerWarmup() {
  useEffect(() => {
    const controller = new AbortController();
    const apiBase = getApiBaseUrl();

    fetch(`${apiBase}/api/health`, {
      method: 'GET',
      signal: controller.signal,
    }).catch(() => {
      // Silent wake-up ping for sleeping free-tier backends
    });

    return () => controller.abort();
  }, []);
}
