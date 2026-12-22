import 'server-only';
import { z } from 'zod';

const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(
  source: Record<string, string | undefined>,
): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (result.success) return result.data;

  // Name only the invalid variables. Their values may be credentials.
  const invalidNames = [
    ...new Set(result.error.issues.map((issue) => String(issue.path[0]))),
  ];
  throw new Error(`Invalid server configuration: ${invalidNames.join(', ')}`);
}

let validatedEnv: ServerEnv | undefined;

// Parsed on first use rather than at import, so `next build` can load route modules
// without production secrets. src/instrumentation.ts calls this at server startup.
export function getServerEnv(): ServerEnv {
  validatedEnv ??= parseServerEnv(process.env);
  return validatedEnv;
}
