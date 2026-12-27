import { useEffect, useState } from 'react';

const BASE = 'https://fakestoreapi.com';

export function useFetch(path) {
  const [result, setResult] = useState({ path: null, data: null, error: false });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(BASE + path, { signal: controller.signal });
        if (!res.ok) throw new Error('Request failed');
        const text = await res.text(); // unknown ids can return an empty body
        setResult({ path, data: text ? JSON.parse(text) : null, error: false });
      } catch (err) {
        if (err.name !== 'AbortError') setResult({ path, data: null, error: true });
      }
    }

    load();
    return () => controller.abort();
  }, [path]);

  const loading = result.path !== path;
  return { data: loading ? null : result.data, error: !loading && result.error, loading };
}
