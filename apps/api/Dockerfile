# =========1. base: 공통 기반 ========
FROM node:26-slim AS base
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable
WORKDIR /app

# ========== 2. pruner: api에 필요한 것만 골라내기 ==========
FROM base AS pruner
RUN npm install -g turbo@2.11.13
COPY . .
RUN turbo prune api --docker

# ========== 3. runner: 설치하고 실행하기 ==========
FROM base AS runner
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
EXPOSE 4000
CMD ["pnpm", "--filter", "api", "start"]