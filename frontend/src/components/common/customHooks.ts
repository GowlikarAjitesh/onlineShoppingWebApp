import { useState, useEffect } from "react";
import axios from "axios";

export const useAxios = (url:string, method = "GET", body = null, options = {}) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true; // to prevent state updates if component unmounts
    const controller = new AbortController(); // cancel requests if needed

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios({
          url,
          method,
          data: body,
          ...options,
          signal: controller.signal,
        });
        if (isMounted) setData(response.data);
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [url, method, body, options]);

  return { data, error, loading };
};
