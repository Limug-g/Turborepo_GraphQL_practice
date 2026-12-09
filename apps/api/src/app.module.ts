import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthController } from './health/health.controller.js';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './config/config.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, //전역으로 설정
      envFilePath: 'env/.env.development', //읽을 파일의 경로
      validationSchema: envSchema, //검사 규칙
    }),
    PrismaModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
