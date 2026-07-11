import {ApiResponse, ServiceError} from "../types"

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


export function createServiceError(
  message:string,
  statusCode:number,
  code?:string,
  details?:string,
) :ServiceError{
  return new ServiceError(message, statusCode, code, details);
}