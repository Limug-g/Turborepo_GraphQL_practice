import { Global, Module } from '@nestjs/common';
import { db } from './db.js';

export const DB = Symbol('DB'); // 주입받을 때 쓰는 이름표

@Global()
@Module({
  providers: [
    {
      provide: DB,
      useValue: db,
    },
  ],
  exports: [DB],
})
export class PrismaModule {}
