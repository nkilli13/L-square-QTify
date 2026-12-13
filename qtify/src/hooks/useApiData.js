import { useEffect, useState } from 'react';

function useApiData(endpoint) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    async function loadData() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status}).`);

        const payload = await response.json();
        const result = Array.isArray(payload) ? payload : payload.data;
        if (!Array.isArray(result)) {
          throw new Error('The service returned an unexpected response.');
        }
        setData(result);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unable to load data right now.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadData();
    return () => controller.abort();
  }, [endpoint, retryCount]);

  return {
    data,
    error,
    loading,
    retry: () => setRetryCount((count) => count + 1),
  };
}

export default useApiData;
