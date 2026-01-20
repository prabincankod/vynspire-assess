import { useEffect, useState } from "react";

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export default function useQuery<Success_Type>(
  url: string,
  method: Method = "GET",
  body?: {} | [],
) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Success_Type | null>(null);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    setLoading(true);

    fetch(url, { method: method, body: JSON.stringify(body) })
      .then(async (response) => {
        if (response.ok) {
          setData(await response.json());
        }
      })
      .catch((error) => {
        console.log("Error occured: ", error);
        setError("Something Went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url, method, body]);

  return { loading, data, error };
}
