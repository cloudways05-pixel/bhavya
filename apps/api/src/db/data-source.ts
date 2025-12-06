import { DataSource } from "typeorm";
import path from "path";
// no import.meta usage in commonjs build

const url = process.env.DATABASE_URL;
const host = process.env.DB_HOST || "localhost";
const port = Number(process.env.DB_PORT || 5432);
const username = process.env.DB_USER || "postgres";
const password = process.env.DB_PASSWORD || "postgres";
const database = process.env.DB_NAME || "vibecodding";

// __dirname is available in commonjs; use it directly

export const AppDataSource = new DataSource({
  type: "postgres",
  url: url,
  host: url ? undefined : host,
  port: url ? undefined : port,
  username: url ? undefined : username,
  password: url ? undefined : password,
  database: url ? undefined : database,
  synchronize: false,
  logging: false,
  entities: [path.join(__dirname, "../entities/*.ts")],
  migrations: [path.join(__dirname, "../migrations/*.ts")],
  ssl: url ? { rejectUnauthorized: false } : undefined,
  extra: url ? { ssl: { rejectUnauthorized: false } } : undefined,
});
