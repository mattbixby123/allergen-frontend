import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';

interface UseApiState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

interface UseApiReturn<T, P extends any[]> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  execute: (...args: P) => Promise<T | null>;
  reset: () => void;
}

/**
 * Custom hook for handling API calls with loading, error, and success states
 * 
 * @param apiFunction - The API function to execute
 * @param options - Configuration options
 * @returns Object containing data, loading state, error, and execute function
 * 
 * @example
 * const { data, isLoading, error, execute } = useApi(
 *   allergenApi.analyzeProduct,
 *   { 
 *     onSuccess: (data) => console.log('Success:', data),
 *     showErrorToast: true 
 *   }
 * );
 * 
 * // Execute the API call
 * await execute({ productName: 'CeraVe' });
 */
export const useApi = <T, P extends any[]>(
  apiFunction: (...args: P) => Promise<T>,
  options?: {
    onSuccess?: (data: T) => void;
    onError?: (error: string) => void;
    showSuccessToast?: boolean;
    showErrorToast?: boolean;
    successMessage?: string;
  }
): UseApiReturn<T, P> => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: P): Promise<T | null> => {
      setState({ data: null, isLoading: true, error: null });

      try {
        const result = await apiFunction(...args);
        
        setState({ data: result, isLoading: false, error: null });

        // Show success toast if enabled
        if (options?.showSuccessToast) {
          toast.success(options.successMessage || 'Success!');
        }

        // Call success callback
        if (options?.onSuccess) {
          options.onSuccess(result);
        }

        return result;
      } catch (error) {
        const errorMessage = getErrorMessage(error);
        
        setState({ data: null, isLoading: false, error: errorMessage });

        // Show error toast if enabled (default is true)
        if (options?.showErrorToast !== false) {
          toast.error(errorMessage);
        }

        // Call error callback
        if (options?.onError) {
          options.onError(errorMessage);
        }

        return null;
      }
    },
    [apiFunction, options]
  );

  const reset = useCallback(() => {
    setState({ data: null, isLoading: false, error: null });
  }, []);

  return {
    data: state.data,
    isLoading: state.isLoading,
    error: state.error,
    execute,
    reset,
  };
};

/**
 * Extract error message from various error types
 */
const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    // API error response
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    // Network error
    if (error.message) {
      return error.message;
    }
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};

/**
 * Hook for paginated API calls
 */
export const usePaginatedApi = <T>(
  apiFunction: (page: number, limit: number) => Promise<{ data: T[]; total: number }>,
  options?: {
    initialPage?: number;
    limit?: number;
  }
) => {
  const [page, setPage] = useState(options?.initialPage || 1);
  const [limit] = useState(options?.limit || 10);
  const [total, setTotal] = useState(0);

  const { data, isLoading, error, execute } = useApi(
    (page: number, limit: number) => apiFunction(page, limit),
    {
      onSuccess: (result) => {
        setTotal(result.total);
      },
    }
  );

  const loadPage = useCallback(
    async (newPage: number) => {
      setPage(newPage);
      await execute(newPage, limit);
    },
    [execute, limit]
  );

  const nextPage = useCallback(() => {
    if (data && page * limit < total) {
      loadPage(page + 1);
    }
  }, [data, page, limit, total, loadPage]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      loadPage(page - 1);
    }
  }, [page, loadPage]);

  return {
    data: data?.data || null,
    total,
    page,
    limit,
    isLoading,
    error,
    loadPage,
    nextPage,
    prevPage,
    hasNextPage: page * limit < total,
    hasPrevPage: page > 1,
  };
};

export default useApi;