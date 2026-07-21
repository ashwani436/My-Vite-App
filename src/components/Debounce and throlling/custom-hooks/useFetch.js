import { useState, useEffect, useCallback } from "react";


// Custom hook accepting a `url` string as its only argument
export function useFetch(url) {

  const [data, setData] = useState(null);  // `data` holds the fetched response; starts as null (not [] ) to distinguish "not yet loaded" from "empty result"

  const [loading, setLoading] = useState(true);  // `loading` tracks whether a request is in-flight; initialized to true so UI shows spinner immediately on mount

  const [error, setError] = useState(null);  // `error` holds any error message string; null means no error has occurred yet

  const fetchData = useCallback(async () => {  // Defines an async function `fetchData`, wrapped in useCallback so it's only re-created when `url` changes
    setLoading(true);  // Mark request as started — re-enables spinner on every refetch (including manual ones)
    setError(null);  // Clear any previous error before each new request so stale errors don't persist

    try {
      const res = await fetch(url);  // Fires the actual HTTP GET request to the given `url` and waits for the response headers

      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);  // res.ok is false for 400/500 status codes — manually throw so catch block handles them uniformly

      const json = await res.json();   // Parses the response body as JSON (second await — this reads the body stream separately from headers)

      setData(json);  // Stores the parsed JSON into state, triggering a re-render with the fresh data

    } catch (err) {
      setError(err.message); // Catches both network failures and the manually thrown HTTP errors; saves only the message string

    } finally {
      setLoading(false);  // Always runs — turns off the spinner whether the request succeeded or failed
    }

  }, [url]);  // useCallback dependency: fetchData is re-created only when `url` prop changes

  useEffect(() => {
    fetchData(); // Calls fetchData automatically whenever the component mounts or `url` changes

  }, [fetchData]);  // fetchData is the dependency — since it's memoized by useCallback, this won't cause infinite loops

  return { data, loading, error, refetch: fetchData };  // Exposes state values + `refetch` so the consumer can manually re-trigger the request (e.g. a Retry button)
}