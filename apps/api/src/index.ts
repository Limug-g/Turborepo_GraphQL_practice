import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createSchema, createYoga } from "graphql-yoga";

const typeDefs = readFileSync(
  new URL("./schema.graphql", import.meta.url),
  "utf-8",
);

const users = [
  { id: "u1", nickname: "캣맘김씨", email: "kim@example.com" },
  { id: "u2", nickname: "동네집사", email: "park@example.com" },
];

const cats = [
  { id: "1", name: "치즈", place: "공원 앞 벤치", protectorId: 'u1' },
  { id: "2", name: "고등어", place: "편의점 뒤", protectorId: 'u2' },
];

const yoga = createYoga({
  schema: createSchema({
    typeDefs, //무엇을 가져올지 schema.graphql을 읽는 역할
    resolvers: {
      //어떤 값을  골라서 불러올지 정한다
      Query: {
        //백엔드의 schema.grapql에 적어놓은 Query와 연결
        cats: () => cats, // 실제 프로젝트에선 여기서 Prisma로 DB 조회
        users: () => users,
        user: (_parents, args) => users.find((u) => u.id === args.id),
      },
      Cat: {
        protector: (parent) => users.find((u) => u.id === parent.protectorId),
      },
      User: {
        cats: (parent) => cats.filter((c) => c.protectorId === parent.id),
      },
    },
  }),
});

createServer(yoga).listen(4000, () => {
  console.log("GraphQL: http://localhost:4000/graphql");
});
