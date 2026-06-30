import { useEffect, useState } from "react";

export function useFetch(url, { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState(immediate ? "loading" : "idle");
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url || !immediate) return undefined;

    const controller = new AbortController();

    async function loadData() {
      setStatus("loading");
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const json = await response.json();
        setData(json);
        setStatus("success");
      } catch (requestError) {
        if (requestError.name === "AbortError") return;
        setError(requestError.message || "Unable to load data.");
        setStatus("error");
      }
    }

    loadData();

    return () => controller.abort();
  }, [url, immediate, reloadKey]);

  return {
    data,
    error,
    status,
    loading: status === "loading",
    success: status === "success",
    refetch: () => setReloadKey((key) => key + 1),
  };
}
