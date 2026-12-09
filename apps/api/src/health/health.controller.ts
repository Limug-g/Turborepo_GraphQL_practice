import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealthCheck(): string {
    return 'Hello, 서버가 연결되었습니다!'
  }
}
