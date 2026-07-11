import {ApiResponse} from "../types"

export function createApiResponse<T>(
  success: boolean,
  message: string,
  data?: T,
  error?: string,
): ApiResponse<T> {
  return {
    success,
    message,
    data,
    error,
  };
}
