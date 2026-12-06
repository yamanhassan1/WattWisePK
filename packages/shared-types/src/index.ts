export interface RequestMetadata {
  requestId: string;
}

export interface ApiSuccessResponse<TData = unknown> {
  success: true;
  data: TData;
  error: null;
  meta: RequestMetadata;
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown[];
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  error: ApiError;
  meta: RequestMetadata;
}

export interface HealthData {
  service: string;
  status: "healthy";
  timestamp: string;
  version: string;
  environment: string;
}

export type HealthResponse = ApiSuccessResponse<HealthData>;

export interface EventEnvelope {
  messageId: string;
  eventName: string;
  eventVersion: string;
  occurredAt: string;
  correlationId: string;
  producer: string;
  payload: unknown;
}