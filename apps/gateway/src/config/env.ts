import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(8000),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
  CORS_ORIGINS: z.string().min(1).default("http://localhost:5173"),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(300),
  RATE_LIMIT_AUTH_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  RATE_LIMIT_AUTH_MAX: z.coerce.number().int().positive().default(10),
  REQUEST_BODY_LIMIT_BYTES: z.coerce.number().int().positive().default(1048576),
  GATEWAY_TIMEOUT_MS: z.coerce.number().int().positive().default(30000),
  UPSTREAM_TIMEOUT_MS: z.coerce.number().int().positive().default(10000),
  JWT_ISSUER: z.string().min(1),
  JWT_PUBLIC_KEY: z.string().min(1),
  JWT_TTL_SECONDS: z.coerce.number().int().positive().default(900),
  SECURITY_HEADERS_ENABLED: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .default("true")
});

export type GatewayEnv = z.infer<typeof envSchema>;

export function validateEnv(config: NodeJS.ProcessEnv = process.env) {
  const parsed = envSchema.safeParse(config);
  if (!parsed.success) {
    throw new Error(JSON.stringify(parsed.error.issues, null, 2));
  }
  return parsed.data;
}

export const env = validateEnv();
