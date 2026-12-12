import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; 
import type { Env } from '../config/config.js';
import { createDb } from './db.js';

export const DB = Symbol('DB'); // 주입받을 때 쓰는 이름표

@Global()
@Module({
  providers: [
    {
      provide: DB,
      inject: [ConfigService], // ConfigService를 nest/config로 부터 받아서 아래 함수에 넘겨 준다
      useFactory: (config: ConfigService<Env, true>) =>
        createDb(config.get('DATABASE_URL', { infer: true })),
    },
  ],
  exports: [DB],
})
export class PrismaModule {}
