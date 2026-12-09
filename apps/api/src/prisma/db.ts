//postgres: DB 연결 객체를 만드는 함수 , PostgresClient: 그 객체의 타입
//JSON 설계도를 prisma가 쓸 수 있게 바꿔주는 함수
//contract.prisma의 계약 내용이 담긴 파일
//Contract: contract.d.ts에 있는 타입이다
import postgres, { type PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import contractJson from './contract.json' with { type: 'json' };
import type { Contract } from './contract.js';

//계약 설계도를 만듦 + 타입
const contract = contractFromJson<Contract>(contractJson);

//DATABASE_URL을 받아서 DB에 연결할 객체를 만드는 함수 (호출은 PrismaModule이 한다)
export const createDb = (url: string): PostgresClient<Contract> =>
  postgres({ contract, url });

//db 객체의 타입 (다른 파일에서 주입받을 때 사용)
export type Db = PostgresClient<Contract>;
