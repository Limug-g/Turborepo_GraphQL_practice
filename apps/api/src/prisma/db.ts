//postgres: DB 연결 객체를 만드는 함수 , PostgresClient: 그 객체의 타입
import postgres, { type PostgresClient } from '@prisma/orm-postgres/runtime';
//JSON 설계도를 prisma가 쓸 수 있게 바꿔주는 함수
import { contractFromJson } from '@prisma/orm-postgres/static';
//contract.prisma의 계약 내용이 담긴 파일
import contractJson from './contract.json' with { type: 'json' };
//Contract: contract.d.ts에 있는 타입이다 
import type { Contract } from './contract.js';
import { config } from '../config/config.js';

//계약 설계도를 만듦 + 타입
const contract = contractFromJson<Contract>(contractJson);

//postgres함수로 DB에 연결할 객체를 만든다
export const db: PostgresClient<Contract> = postgres({
  contract,
  url: config.DATABASE_URL,
});

//db 객체의 타입 생성
export type Db = typeof db;
