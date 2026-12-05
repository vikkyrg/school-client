import { useState, useEffect } from 'react';
import api from '../services/api';

export function useFetchData(endpoint, fallbackData = null) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchData = async () => {
      try {
        const res = await api.get(endpoint);
        if (active && res.data?.success) {
          setData(res.data.data);
        }
      } catch (err) {
        if (active) {
          setError(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      active = false;
    };
  }, [endpoint]);

  return { data, loading, error };
}
