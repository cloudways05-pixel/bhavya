import { MigrationInterface, QueryRunner } from "typeorm";

export class Init0001 implements MigrationInterface {
  name = "Init0001";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  role TEXT NOT NULL DEFAULT 'user',
  password_hash TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  display_name TEXT,
  age INTEGER,
  height_cm INTEGER,
  religion TEXT,
  community TEXT,
  caste TEXT,
  location TEXT,
  education TEXT,
  profession TEXT,
  income_annual INTEGER
);

CREATE TABLE IF NOT EXISTS preferences (
  user_id TEXT PRIMARY KEY REFERENCES users(id),
  min_age INTEGER,
  max_age INTEGER,
  religions TEXT,
  communities TEXT,
  castes TEXT,
  locations TEXT,
  education TEXT,
  professions TEXT
);

CREATE TABLE IF NOT EXISTS photos (
  id TEXT PRIMARY KEY,
  profile_id TEXT REFERENCES profiles(id),
  url TEXT,
  visibility TEXT CHECK (visibility IN ('public','contacts_only'))
);

CREATE TABLE IF NOT EXISTS interests (
  id TEXT PRIMARY KEY,
  sender_id TEXT REFERENCES profiles(id),
  receiver_id TEXT REFERENCES profiles(id),
  status TEXT CHECK (status IN ('sent','accepted','declined')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  thread_id TEXT,
  sender_id TEXT,
  receiver_id TEXT,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  plan TEXT,
  status TEXT,
  current_period_end TIMESTAMP
);
`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
DROP TABLE IF EXISTS subscriptions;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS interests;
DROP TABLE IF EXISTS photos;
DROP TABLE IF EXISTS preferences;
DROP TABLE IF EXISTS profiles;
DROP TABLE IF EXISTS users;
`);
  }
}

