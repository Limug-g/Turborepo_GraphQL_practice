import { Module } from "@nestjs/common";
import { TokenService } from "./token.service.js";

@Module({
  imports: [],
  controllers: [],  //이 모듈이 받는 외부 요청
  providers: [TokenService],   //이 모듈이 만들고 관리하는 Service(도구)
  exports: [TokenService],    //이 모듈이 다른 모듈에 빌려줄 Service나 다른 기능
})

export class AuthModule {}