export interface ApiEnvelope<T> {
  data: T;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface ApiError {
  code?: string;
  message?: string;
  status: number;
  title?: string;
  detail?: string;
  path?: string;
  timestamp?: string;
  fieldErrors?: Array<{ field: string; message: string }>;
}
