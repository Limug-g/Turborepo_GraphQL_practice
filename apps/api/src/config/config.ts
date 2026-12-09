import { existsSync } from 'node:fs';
import { z } from 'zod';

export const envSchema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'production', 'test'])
      .default('development'),
    PORT: z.coerce.number().min(1000).max(65535).default(5001),
    DATABASE_URL: z.url({ protocol: /^postgres(?:ql)?$/ }),
    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),
    KAKAO_CLIENT_ID: z.string().trim().min(1),
    KAKAO_CLIENT_SECRET: z.string().trim().min(1),
    KAKAO_REDIRECT_URI: z.url(),
    OAUTH_STATE_SECRET: z.string().min(32),
    FRONTEND_URL: z.url(),
    CORS_ORIGINS: z.string().optional().default(''),
  })
  .refine(
    ({ JWT_ACCESS_SECRET, JWT_REFRESH_SECRET }) =>
      JWT_ACCESS_SECRET !== JWT_REFRESH_SECRET,
    {
      message: 'Access Token과 Refresh Token 비밀키는 달라야 합니다.',
      path: ['JWT_REFRESH_SECRET'],
    },
  );

//infer를 사용해서 envSchema에 적힌 속성들을 그대로 가져야되는 타입으로 선언
export type Env = z.infer<typeof envSchema>;

const ENV_FILE = 'env/.env.development';
if (existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);

export const config = envSchema.parse(process.env);
