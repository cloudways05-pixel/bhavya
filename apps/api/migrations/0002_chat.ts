import { MigrationInterface, QueryRunner } from "typeorm";

export class ChatMvp0002 implements MigrationInterface {
  name = "ChatMvp0002";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS conversations (
        id TEXT PRIMARY KEY,
        user_a_id TEXT NOT NULL,
        user_b_id TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        unread_count_a INTEGER NOT NULL DEFAULT 0,
        unread_count_b INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_message_at TIMESTAMP
      );
    `);
    await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS conversations_pair_unique ON conversations (user_a_id, user_b_id);`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS conversations_last_message_idx ON conversations (last_message_at DESC);`);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS blocks (
        id TEXT PRIMARY KEY,
        blocker_id TEXT NOT NULL,
        blocked_id TEXT NOT NULL,
        reason TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS blocks_pair_unique ON blocks (blocker_id, blocked_id);`);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS reports (
        id TEXT PRIMARY KEY,
        reporter_id TEXT NOT NULL,
        reported_user_id TEXT NOT NULL,
        message_id TEXT,
        reason TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'open',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await queryRunner.query(`ALTER TABLE messages ADD COLUMN IF NOT EXISTS conversation_id TEXT;`);
    await queryRunner.query(`ALTER TABLE messages ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'sent';`);
    await queryRunner.query(`ALTER TABLE messages ADD COLUMN IF NOT EXISTS meta JSONB;`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS messages_conversation_time_idx ON messages (conversation_id, created_at);`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS messages_conversation_time_idx;`);
    await queryRunner.query(`ALTER TABLE messages DROP COLUMN IF EXISTS meta;`);
    await queryRunner.query(`ALTER TABLE messages DROP COLUMN IF EXISTS status;`);
    await queryRunner.query(`ALTER TABLE messages DROP COLUMN IF EXISTS conversation_id;`);
    await queryRunner.query(`DROP TABLE IF EXISTS reports;`);
    await queryRunner.query(`DROP INDEX IF EXISTS blocks_pair_unique;`);
    await queryRunner.query(`DROP TABLE IF EXISTS blocks;`);
    await queryRunner.query(`DROP INDEX IF EXISTS conversations_last_message_idx;`);
    await queryRunner.query(`DROP INDEX IF EXISTS conversations_pair_unique;`);
    await queryRunner.query(`DROP TABLE IF EXISTS conversations;`);
  }
}

