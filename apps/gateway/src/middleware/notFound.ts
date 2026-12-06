import type { Request, Response } from "express";
import { sendErrorResponse } from "./errorHandler";

export function notFoundHandler(req: Request, res: Response) {
  sendErrorResponse(res, {
    status: 404,
    code: "NOT_FOUND",
    message: "Route not found.",
    requestId: req.id
  });
}