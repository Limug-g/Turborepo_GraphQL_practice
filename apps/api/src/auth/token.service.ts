import type { Env } from '../config/config.js';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_TTL_SECONDS,
} from './constants/index.js';
import { MINUTE_IN_SECONDS } from './constants/time.js';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import type { User } from '../interfaces/index.js';
//위 User 타입: contract.prisma에서 User테이블의 컬럼을 그대로 타입으로 정한것
//스키마를 작성하면 contract.d.ts가 생기는데 그 안에 Models.public_User라는 타입이 자동으로 만들어지는데 그걸 쓴거임

//토큰 검증을 하고 반환하는 페이로드를 payload.userId 이렇게 검증할 때 타입 오류가 나기 때문에 여기서 미리 타입을 정해둔다
type TokenPayload = JwtPayload & { userId: number };

@Injectable()
export class TokenService {
  //readonly는 외부에서 접근하여 바꿀 수 없게 한다
  readonly #accessSecret;
  readonly #refreshSecret;

  //ConfigService를 외부(nest)로부터 주입 받는다 그래서 생성자에 넣어준다
  constructor(config: ConfigService<Env, true>) {
    //{infer: true} -> config에서 get으로 꺼내오는 타입을 추론하여 맞춰준다
    this.#accessSecret = config.get('JWT_ACCESS_SECRET', { infer: true });
    this.#refreshSecret = config.get('JWT_REFRESH_SECRET', { infer: true });
  }

  // Access Token 생성 (15분 유효)
  generateAccessToken(user: User) {
    return jwt.sign({ userId: user.id }, this.#accessSecret, {
      expiresIn: ACCESS_TOKEN_TTL_SECONDS,
    });
  }

  //Refresh Token 생성(7일 유효)
  generateRefreshToken(user: User) {
    return jwt.sign({ userId: user.id }, this.#refreshSecret, {
      expiresIn: REFRESH_TOKEN_TTL_SECONDS,
    });
  }

  //둘다 동시 생성
  generateTokens(user: User) {
    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken(user);
    return { accessToken, refreshToken };
  }

  //토큰 검증
  verifyAccessToken(token: string) {
    return this.#verifyToken(token, this.#accessSecret);
  }

  verifyRefreshToken(token: string) {
    return this.#verifyToken(token, this.#refreshSecret);
  }

  //여기서 jwt.verify가 반환하는 값은 ()안의 값을 검증하고 토큰 안의 내용을 반환하는데 {userId, iat, exp} 이다
  #verifyToken(token: string, secret: string): TokenPayload | null {
    try {
      const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });

      if(typeof payload === 'string') {
        return null;
      }
      return payload as TokenPayload; 
    } catch {
      return null;
    }
  }

  //토큰 갱신해야되는지 검증 -> payload의 만기일을 검사
  //payload는 위에 jwt.verify() 의 반환값이다
  //그리고 jsonwebtoken에서 payload에 JwtPayload 타입(안에 exp, iat 등 기본값이 있음)을 지원한다.
  //if 조건문안에 !payload || !payload.exp -> 아래처럼 줄일 수 있다.
  shouldRefreshToken(payload: JwtPayload | null) {
    if (!payload?.exp) {
      return false;
    }

    const expiresIn = payload.exp - Math.floor(Date.now() / 1000);
    return expiresIn <= MINUTE_IN_SECONDS * 5 && expiresIn > 0;
    //반환값을 참 거짓으로 전달 (5분 이내 참 / 5분 이상 거짓)
  }
}
