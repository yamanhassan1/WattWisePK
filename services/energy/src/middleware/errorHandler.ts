import type { Request, Response, NextFunction } from "express";

export interface ErrorResponseInput {
  status: number;
  code: string;
  message: string;
  details?: unknown[];
  requestId?: string;
}

export function sendErrorResponse(
  res: Response,
  input: ErrorResponseInput
) {
  const { status, code, message, details, requestId } = input;
  const error: { code: string; message: string; details?: unknown[] } = {
    code,
    message
  };
  if (details) {
    error.details = details;
  }
  res.status(status).json({
    success: false,
    data: null,
    error,
    meta: { requestId: requestId ?? null }
  });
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
    status: isMalformedJson ? 400 : status,
    code,
    message: status >= 500 ? "An unexpected error occurred." : err.message,
    details: err.details,
    requestId: req.id
  });
}