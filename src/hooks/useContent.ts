"use client";

import { useEffect, useState } from "react";

export type ContentState<T> = {
  loading: boolean;
  error: boolean;
  items: T[];
};

export function useContent<T>(type: string): ContentState<T> {
  const [state, setState] = useState<ContentState<T>>({
    loading: true,
    error: false,
    items: [],
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/content.php?type=${encodeURIComponent(type)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !payload.ok) throw new Error("Unavailable");
        setState({ loading: false, error: false, items: payload.items ?? [] });
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") {
          setState({ loading: false, error: true, items: [] });
        }
      });

    return () => controller.abort();
  }, [type]);

  return state;
}
