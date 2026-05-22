export class ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };

  constructor(statusCode: number, message: string, data?: T, meta?: ApiResponse['meta']) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }

  static success<T>(data: T, message = 'Success'): ApiResponse<T> {
    return new ApiResponse(200, message, data);
  }

  static created<T>(data: T, message = 'Created successfully'): ApiResponse<T> {
    return new ApiResponse(201, message, data);
  }

  static paginated<T>(
    data: T,
    meta: { page: number; limit: number; total: number }
  ): ApiResponse<T> {
    return new ApiResponse(200, 'Success', data, {
      ...meta,
      totalPages: Math.ceil(meta.total / meta.limit),
    });
  }
}
