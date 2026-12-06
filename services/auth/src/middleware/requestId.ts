import type { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";

declare module "express-serve-static-core" {
  interface Request {
    id?: string;
  }
}

export function requestId(req: Request, res: Response, next: NextFunction) {
  const incoming = req.headers["x-request-id"];
  const id =
    typeof incoming === "string" && incoming.length > 0
      ? incoming.slice(0, 128)
      : randomUUID();
  req.id = id;
  res.setHeader("X-Request-Id", id);
  next();
}
