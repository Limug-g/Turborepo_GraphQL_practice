import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../api/src/schema.graphql", //백엔드에서 만든 스키마를 읽는다
  documents: ["app/**/*.tsx"], //프론트 폴더 경로의 모든 .tsx파일에서 query를 쓴 파일들
  generates: {
    "./gql/": { preset: "client" }, //생성된 타입이 들어갈 폴더 경로
  },
  ignoreNoDocuments: true,
  watch: true,
};

export default config;
