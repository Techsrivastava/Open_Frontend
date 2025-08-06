import { useState, useEffect } from 'react';
import { fetchData, fetchWithRetry } from '../utils/dataFetching';

export const useDataFetching = (endpoint, params = {}, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { 
    retry = false,
    retryCount = 3,
    initialData = null,
    dependencies = [],
    onSuccess,
    onError
  } = options;

  useEffect(() => {
    let isMounted = true;

    const fetchDataFromApi = async () => {
      try {
        setLoading(true);
        setError(null);

        const fetchFunction = retry ? fetchWithRetry : fetchData;
        const result = await fetchFunction(endpoint, params, retryCount);

        if (isMounted) {
          setData(result);
          onSuccess?.(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          onError?.(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (initialData) {
      setData(initialData);
      setLoading(false);
    } else {
      fetchDataFromApi();
    }

    return () => {
      isMounted = false;
    };
  }, [endpoint, JSON.stringify(params), ...dependencies]);

  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchData(endpoint, params);
      setData(result);
      onSuccess?.(result);
    } catch (err) {
      setError(err);
      onError?.(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    refetch
  };
};

// Hook for fetching multiple endpoints
export const useBatchFetching = (endpoints, options = {}) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { 
    initialData = {},
    dependencies = [],
    onSuccess,
    onError
  } = options;

  useEffect(() => {
    let isMounted = true;

    const fetchAllData = async () => {
      try {
        setLoading(true);
        setError(null);

        const results = await Promise.all(
          endpoints.map(endpoint => fetchData(endpoint))
        );

        const combinedData = endpoints.reduce((acc, endpoint, index) => {
          acc[endpoint] = results[index];
          return acc;
        }, {});

        if (isMounted) {
          setData(combinedData);
          onSuccess?.(combinedData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          onError?.(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (Object.keys(initialData).length > 0) {
      setData(initialData);
      setLoading(false);
    } else {
      fetchAllData();
    }

    return () => {
      isMounted = false;
    };
  }, [...endpoints, ...dependencies]);

  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await Promise.all(
        endpoints.map(endpoint => fetchData(endpoint))
      );
      const combinedData = endpoints.reduce((acc, endpoint, index) => {
        acc[endpoint] = results[index];
        return acc;
      }, {});
      setData(combinedData);
      onSuccess?.(combinedData);
    } catch (err) {
      setError(err);
      onError?.(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    refetch
  };
}; 