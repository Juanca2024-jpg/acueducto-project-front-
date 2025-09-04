import type { AxiosResponse } from 'axios';
import { GetProducto } from '@/interfaces/GetProducto.interface';
import { httpClient } from '../httpClient';

type ApiResponse<T> = {
  message: string;
  success: boolean;
  data: T;
};

export const GetProductos = async (
  { limit }: { limit: number }
): Promise<GetProducto[]> => {
  const res: AxiosResponse<ApiResponse<GetProducto[]>> = await httpClient.get('/products', {
    params: { limit },
  });
  
  return res.data.data;
};

