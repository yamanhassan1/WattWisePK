import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(8005),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
  MONGODB_URI_SCENARIOS: z.string().min(1),
  ENERGY_SERVICE_URL: z.string().min(1),
  REQUEST_BODY_LIMIT_BYTES: z.coerce.number().int().positive().default(1048576),
  SECURITY_HEADERS_ENABLED: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .default("true")
});

export type ScenarioEnv = z.infer<typeof envSchema>;

export function validateEnv(config: NodeJS.ProcessEnv = process.env) {
  const parsed = envSchema.safeParse(config);
  if (!parsed.success) {
    throw new Error(JSON.stringify(parsed.error.issues, null, 2));
  }
  return parsed.data;
}

export const env = validateEnv();