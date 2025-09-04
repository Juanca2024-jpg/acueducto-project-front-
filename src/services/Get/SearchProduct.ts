import type { AxiosResponse } from 'axios';
import { GetProducto } from '@/interfaces/GetProducto.interface';
import { httpClient } from '../httpClient';

type ApiResponse<T> = {
  message: string;
  success: boolean;
  data: T;
  palindrome?: boolean;
};

export const SearchProductos = async (
  { limit, search }: { limit: number; search: string }
): Promise<{ items: GetProducto[]; palindrome: boolean }> => {
  const res: AxiosResponse<ApiResponse<GetProducto[]>> = await httpClient.get('/products/search', {
    params: { limit, search },
  });

  return {
    items: res.data.data,
    palindrome: Boolean(res.data.palindrome),
  };
};
