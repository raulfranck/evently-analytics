import 'dotenv/config';
import {z} from 'zod';

export const envSchema = z.object({
  PORT: z.string().default('3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  DATABASE_URL: z.string(),
  REDIS_URL: z.string()
});

const env = envSchema.parse(process.env);

export default env;