import { useState, useEffect, useCallback } from "react";

// Asked in Pubicis Sapient interview for React Developer role --> Custom hook for fetching data with loading and error states

export function useFetch(url) {
  const [data, setData] = useState(null); // null instead of [] for better loading state
  const [loading, setLoading] = useState(true); // start true
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      const json = await res.json();
      setData(json);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();

  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}