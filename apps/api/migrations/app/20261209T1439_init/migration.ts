#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/fbf13b6dee3e9a374812fe632646f8209749d84420eadcb9a75ddd1bcae98442/contract';
import endContract from '../../snapshots/fbf13b6dee3e9a374812fe632646f8209749d84420eadcb9a75ddd1bcae98442/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'user',
        columns: [
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nickname', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provider', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provider_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('user_provider_check_c0cd2358', sql`"provider" IN ('KAKAO', 'NAVER')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'user',
        constraint: 'user_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'user',
        constraint: 'user_nickname_key',
        columns: ['nickname'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'user',
        constraint: 'user_provider_provider_id_key',
        columns: ['provider', 'provider_id'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
