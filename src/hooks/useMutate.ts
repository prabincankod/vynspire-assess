import { useState } from "react";

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export default function useMutate<TResponse, TBody = unknown>(
  url: string,
  method: Method = "POST",
) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (body?: TBody): Promise<TResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        ...(method !== "GET" && body !== undefined
          ? { body: JSON.stringify(body) }
          : {}),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Request failed");
      }

      const json = (await res.json()) as TResponse;
      setData(json);
      return json;
    } catch (err) {
      console.error("Mutation error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, data, error, mutate };
}
