import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createSchema, createYoga } from 'graphql-yoga';

const typeDefs = readFileSync(new URL('./schema.graphql', import.meta.url), 'utf-8');

const cats = [
  { id: '1', name: '치즈', location: '공원 앞 벤치' },
  { id: '2', name: '고등어', location: '편의점 뒤' },
];

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers: {
      Query: {
        cats: () => cats, // 실제 프로젝트에선 여기서 Prisma로 DB 조회
      },
    },
  }),
});

createServer(yoga).listen(4000, () => {
  console.log('GraphQL: http://localhost:4000/graphql');
});