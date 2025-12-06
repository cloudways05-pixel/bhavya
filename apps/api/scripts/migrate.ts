import "dotenv/config";
import { AppDataSource } from "../src/db/data-source";

async function main() {
  const revert = process.argv.includes("--revert");
  await AppDataSource.initialize();
  if (revert) {
    await AppDataSource.undoLastMigration();
    // eslint-disable-next-line no-console
    console.log("Migration reverted");
  } else {
    await AppDataSource.runMigrations();
    // eslint-disable-next-line no-console
    console.log("Migrations applied");
  }
  await AppDataSource.destroy();
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

