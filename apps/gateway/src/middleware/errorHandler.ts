import type { Request, Response, NextFunction } from "express";
import type { ApiError, ApiErrorResponse } from "@wattwise/shared-types";

export interface ErrorResponseInput {
  status: number;
  code: string;
  message: string;
  details?: unknown[];
  requestId?: string;
}

export function sendErrorResponse(res: Response, input: ErrorResponseInput) {
  const error: ApiError = { code: input.code, message: input.message };
  if (input.details) {
    error.details = input.details;
  }
  const body: ApiErrorResponse = {
    success: false,
    data: null,
    error,
    meta: { requestId: input.requestId ?? "" }
  };
  res.status(input.status).json(body);
}

export function errorHandler(
  err: Error & {
    status?: number;
    code?: string;
    details?: unknown[];
    type?: string;
  },
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const status = err.status ?? 500;
  const isMalformedJson =
    err.type === "entity.parse.failed" ||
    (err instanceof SyntaxError && err.status === 400);
  const code = err.code ?? (isMalformedJson ? "VALIDATION_ERROR" : "INTERNAL_SERVER_ERROR");
  sendErrorResponse(res, {
    status,
    code,
    message: status >= 500 ? "An unexpected error occurred." : err.message,
    details: err.details,
    requestId: req.id
  });
}